import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const skills = new URL("../skills/", import.meta.url);

// Execute the documented commands with shell stubs, never real providers.
function example(role) {
  const text = readFileSync(new URL(role + "/SKILL.md", skills), "utf8");
  const block = text.match(/^```sh\r?\n([\s\S]*?)^```/m);
  assert.ok(block, role);
  return block[1];
}

for (const [role, thinking, tools] of [
  ["scout", "low", "read,grep,find,ls"],
  ["worker", "high", "read,grep,find,ls,edit,write"],
]) {
  test(role + " uses the intended model, thinking and only approved tools", () => {
    const cmd = example(role).replace("set --", "set -- --provider demo --model org/test --thinking " + thinking);
    const stub = `pi() {
      if [ "$1" = --offline ]; then echo "demo $candidate"; return "$status_code"; fi
      printf "%s\\n" "$@"
    }\n`;
    const run = (candidate, status_code = "0") => spawnSync("bash", ["-c", stub + cmd],
      { encoding: "utf8", env: { PATH: "/usr/bin:/bin", candidate, status_code } });
    const missing = run("org/test-near-match");
    assert.equal(missing.status, 2);
    assert.equal(missing.stdout, "");
    const failed = run("org/test", "1");
    assert.equal(failed.status, 2, "a failed listing must not launch a child");
    assert.equal(failed.stdout, "");
    const result = run("org/test");
    assert.equal(result.status, 0, result.stderr);
    const args = result.stdout.trim().split("\n");
    const prompt = args.pop();
    assert.ok(prompt?.trim(), "missing system prompt");
    assert.deepEqual(args, [
      "--print", "--no-approve", "--no-session", "--no-extensions", "--no-mcp", "--no-skills",
      "--no-prompt-templates", "--no-context-files", "--tools", tools,
      "--provider", "demo", "--model", "org/test",
      "--thinking", thinking, "--system-prompt",
    ]);
  });
}

test("Researcher works from a relocated skill with no profile links or network", t => {
  const dir = mkdtempSync(join(tmpdir(), "pi skill "));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, "research.sh"), readFileSync(new URL("researcher/research.sh", skills)));
  writeFileSync(join(dir, "agy"), '#!/bin/sh\nprintf "%s\\n" "$@"\n', { mode: 0o700 });
  const options = { cwd: dir, encoding: "utf8", env: { HOME: dir, PATH: dir + ":/usr/bin:/bin" } };
  const run = spawnSync("bash", ["-c", example("researcher").replace(" MODEL", " test-neon")], options);
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /test-neon/);
  assert.match(run.stdout, /--sandbox/);
  assert.match(run.stdout, /Public question: \S/);

  for (const [mode, limit] of [["quick", "90s"], ["deep", "300s"]]) {
    const result = spawnSync("bash", ["./research.sh", mode, "custom-model"], { ...options, input: "test" });
    assert.equal(result.status, 0, result.stderr);
    assert.ok(result.stdout.includes("custom-model"));
    assert.ok(result.stdout.includes(limit));
  }

  for (const [mode, input, error] of [
    ["unknown", "test", /Expected quick/],
    ["standard", "  \n", /Missing public question/],
  ]) {
    const bad = spawnSync("bash", ["./research.sh", mode, "custom-model"], { ...options, input });
    assert.equal(bad.status, 2);
    assert.match(bad.stderr, error);
  }
});

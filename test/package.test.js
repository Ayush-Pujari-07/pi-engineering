import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const manifest = JSON.parse(read("package.json"));

test("package exposes the expected skills, prompts and extension", () => {
  const skills = ["code-review", "feature-development", "project-onboarding", "researcher",
    "scout", "systematic-debugging", "verification", "worker"];
  const prompts = ["handoff", "learn", "plan", "review", "verify"];
  assert.deepEqual(manifest.pi, {
    extensions: ["./engineering.js"], skills: ["./skills"], prompts: ["./prompts"],
  });
  assert.ok(read("engineering.js").trim());
  assert.deepEqual(readdirSync(new URL("skills/", root), { withFileTypes: true })
    .filter(entry => entry.isDirectory()).map(entry => entry.name).sort(), skills);
  assert.deepEqual(readdirSync(new URL("prompts/", root)).filter(f => f.endsWith(".md")).sort(),
    prompts.map(name => name + ".md"));

  function checkResource(path, name) {
    const text = read(path);
    const header = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
    assert.ok(header, path);
    assert.match(header[1], /^description:[ \t]+\S/m, path);
    if (name) assert.equal(header[1].match(/^name: (.+)$/m)?.[1], name, path);
    assert.ok(text.slice(header[0].length).trim(), path);
    assert.doesNotMatch(text, /(?:\/Users\/|\/home\/|~\/\.pi\/agent\/|\$HOME\/\.pi\/agent\/)/, path);
  }
  for (const name of skills) checkResource("skills/" + name + "/SKILL.md", name);
  for (const name of prompts) checkResource("prompts/" + name + ".md");
});

test("current version has release notes", () => {
  assert.ok(read("CHANGELOG.md").split(/\r?\n/).includes("## [" + manifest.version + "]"));
});

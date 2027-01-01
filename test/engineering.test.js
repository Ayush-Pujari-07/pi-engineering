import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import engineering from "../engineering.js";

const preferences = readFileSync(new URL("../AGENTS.md", import.meta.url), "utf8").trim();

function run(systemPrompt) {
  const sections = { other: "existing" };
  engineering({
    on(name, handler) {
      assert.equal(name, "before_agent_start");
      handler({ systemPrompt, systemPromptOptions: { sections } });
    },
  });
  return sections;
}

test("adds preferences alongside other sections", () => {
  assert.deepEqual(run("Project instructions"), { other: "existing", pi_engineering: preferences });
});

test("does not duplicate existing global preferences", () => {
  assert.deepEqual(run("Already loaded:\n" + preferences), { other: "existing" });
});

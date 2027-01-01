import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import test from "node:test";
import { tmpdir } from "node:os";
import { join } from "node:path";
import engineering from "../engineering.js";

const preferences = readFileSync(new URL("../AGENTS.md", import.meta.url), "utf8").trim();

function run(systemPrompt) {
  const sections = { other: "existing" };
  const ctx = { modelRegistry: { getAvailable: () => [] } };
  engineering({
    registerCommand(name) { assert.equal(name, "engineering"); },
    getSettings: () => ({}), getActiveTools: () => [], getAllTools: () => [],
    on(name, handler) {
      assert.equal(name, "before_agent_start");
      handler({ systemPrompt, systemPromptOptions: { sections } }, ctx);
    },
  });
  const { pi_engineering_routes, ...rest } = sections;
  assert.match(pi_engineering_routes, /Primary only/);
  return rest;
}

test("adds preferences alongside other sections", () => {
  assert.deepEqual(run("Project instructions"), { other: "existing", pi_engineering: preferences });
});

test("does not duplicate existing global preferences", () => {
  assert.deepEqual(run("Already loaded:\n" + preferences), { other: "existing" });
});

test("settings from a custom profile reach the prompt and honor project restrictions", t => {
  const dir = mkdtempSync(join(tmpdir(), "pi-config-"));
  const previous = process.env.PI_CODING_AGENT_DIR;
  t.after(() => {
    if (previous === undefined) delete process.env.PI_CODING_AGENT_DIR;
    else process.env.PI_CODING_AGENT_DIR = previous;
    rmSync(dir, { recursive: true, force: true });
  });
  process.env.PI_CODING_AGENT_DIR = dir;
  const settings = { piEngineering: { delegation: { researcher: { backend: "tools" } } } };
  writeFileSync(join(dir, "settings.json"), JSON.stringify(settings));
  let start, command;
  engineering({
    registerCommand(_name, options) { command = options; },
    on(_name, handler) { start = handler; },
    getSettings: () => settings,
    getActiveTools: () => ["web_search"],
    getAllTools: () => [],
  });
  const sections = {};
  const ctx = { hasUI: true, thinkingLevel: "low", ui: { notify(message) { ctx.message = message; } } };
  command.handler("", { hasUI: false });
  command.handler("", ctx);
  assert.match(ctx.message, /\/login/);
  assert.match(ctx.message, /researcher: tools: web_search/);
  command.handler("help", ctx);
  assert.match(ctx.message, /\/plan/);
  const runTurn = () => start({ systemPrompt: preferences, systemPromptOptions: { sections } }, ctx);
  start({ systemPrompt: preferences, systemPromptOptions: { sections, selectedTools: [] } }, ctx);
  assert.match(sections.pi_engineering_routes, /Primary only/);
  runTurn();
  assert.match(sections.pi_engineering_routes, /researcher: tools: web_search/);
  settings.piEngineering.delegation.researcher.enabled = false;
  runTurn();
  assert.match(sections.pi_engineering_routes, /Primary only/);
});

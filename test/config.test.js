import test from "node:test";
import assert from "node:assert/strict";
import { resolveRoles } from "../config.js";

const model = { provider: "example", id: "org/flash:small", reasoning: true };
const user = {
  scout: { model: "example/org/flash:small", thinking: "low" },
  worker: { model: "example/org/flash:small", thinking: "high" },
  researcher: { backend: "agy", model: "neon-1" },
};
function resolve(config = user, overrides = {}) {
  return resolveRoles({ user: config, effective: config, primary: { provider: "other", id: "one" },
    models: [model], active: ["bash"], tools: [], has: () => true, ...overrides });
}
function direct(roles) {
  assert.ok(Object.values(roles).every(role => !role.route && role.reason));
}

test("empty, disabled and project-only settings never enable delegation", () => {
  direct(resolve({}));
  direct(resolve({}, { effective: user }));
  direct(resolve({ ...user, enabled: false }, { effective: user }));
  direct(resolve(user, { effective: { ...user, enabled: false } }));
  direct(resolve(user, { active: [] }));
  direct(resolve(user, { has: () => false }));
});

test("projects can restrict individual roles but not replace destinations", () => {
  const effective = { ...user, scout: { ...user.scout, enabled: false },
    researcher: { backend: "tools" } };
  const roles = resolve(user, { effective, active: ["bash", "web_search"] });
  assert.equal(roles.scout.route, undefined);
  assert.equal(roles.researcher.route, undefined);
  assert.equal(roles.worker.route, "--provider example --model org/flash:small --thinking high");
  assert.equal(resolve(user, { effective: { ...user, worker: user.scout } }).worker.route, undefined);
});

test("exact nested IDs, model defaults, non-reasoning models and same-model fallback", () => {
  assert.equal(resolve().scout.route, "--provider example --model org/flash:small --thinking low");
  assert.equal(resolve().researcher.route, "agy: neon-1");
  assert.equal(resolve({ scout: { model: user.scout.model } }).scout.route, "--provider example --model org/flash:small");
  assert.match(resolve(user, { models: [{ ...model, reasoning: false }] }).worker.route, /--thinking off$/);
  assert.equal(resolve(user, { primary: model }).worker.route, undefined);
  assert.equal(resolve(user, { models: [{ ...model, id: model.id + "-fast" }] }).scout.route, undefined);
});

test("invalid configuration does not enter prompts", () => {
  direct(resolve({ scout: { model: "x/a;echo wrong" }, worker: { ...user.worker, thinking: "high\n!" },
    researcher: { backend: "agy", model: "--bad" } }));
  direct(resolve({ researcher: { backend: "off" } }));
});

test("tools backend only offers reachable web tools, with no shell required", () => {
  const config = { researcher: { backend: "tools" } };
  const custom = { researcher: { backend: "tools", tools: ["my_search"] } };
  assert.equal(resolve(custom, { active: ["my_search", "web_fetch"] }).researcher.route, "tools: my_search");
  direct(resolve(custom, { effective: config, active: ["my_search", "web_fetch"] }));
  const tools = [{ name: "web_search", exposure: "deferred" }, { name: "google_search", exposure: "hidden" }];
  direct(resolve(config, { active: ["read"], tools }));
  assert.equal(resolve(config, { active: ["codemode"], tools }).researcher.route, "tools: web_search");
  assert.equal(resolve(config, { active: ["tool_search", "web_fetch"], tools }).researcher.route,
    "tools: web_fetch, web_search");
  assert.equal(resolve(config, { active: ["web_search"] }).researcher.route, "tools: web_search");
});

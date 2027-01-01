import { accessSync, constants, readFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { delimiter, join } from "node:path";

// Pi's getSettings() includes project overrides. Only the user file can
// nominate destinations; never authorize a route from merged settings alone.
export function userDelegation() {
  const dir = process.env.PI_CODING_AGENT_DIR || join(homedir(), ".pi", "agent");
  try {
    const path = join(dir.replace(/^~(?=\/|$)/, () => homedir()), "settings.json");
    return JSON.parse(readFileSync(path, "utf8").replace(/^\uFEFF/, "")).piEngineering?.delegation;
  } catch {
    return undefined;
  }
}

export function onPath(name) {
  return (process.env.PATH ?? "").split(delimiter).some(dir => {
    if (!dir) return false;
    try {
      const file = join(dir, name);
      accessSync(file, constants.X_OK);
      return statSync(file).isFile();
    } catch {
      return false;
    }
  });
}

const levels = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
const token = /^[a-zA-Z0-9][a-zA-Z0-9._+@:-]*$/;
const modelId = value => typeof value === "string" && value.length <= 240 &&
  value.split("/").every(part => token.test(part));
const enabled = config => config && typeof config === "object" && !Array.isArray(config)
  && (config.enabled === undefined || config.enabled === true);

export function webTools(active, tools, names) {
  const available = new Set(active);
  for (const { name, exposure } of tools) {
    if (exposure === "deferred" && active.includes("tool_search")) available.add(name);
    if ((exposure === "codemode" || exposure === "deferred") && active.includes("codemode")) available.add(name);
  }
  if (names !== undefined) {
    if (!Array.isArray(names)) return [];
    return names.filter(name => typeof name === "string" && token.test(name) && available.has(name));
  }
  return [...available].filter(name => token.test(name) &&
    /(?:^|__)(?:web_search|search_web|google_search|web_fetch|read_url_content|fetch_url|exa_web_search|brave_web_search|tavily_search)$/.test(name));
}

export function resolveRoles({ user, effective, models, primary, active, tools, has = onPath }) {
  const shell = active.includes("bash");
  const skip = reason => ({ reason });

  function resolve(name) {
    if (!user || !user[name]) return skip("not configured");
    const role = user[name];
    const merged = effective?.[name];
    if (![user, effective, role, merged].every(enabled)) return skip("disabled or invalid");
    if (["backend", "model", "thinking"].some(key => role[key] !== merged[key])) {
      return skip("project override rejected");
    }
    if (name === "researcher") {
      if (role.backend === "off") return skip("disabled");
      if (role.backend === "tools") {
        if (JSON.stringify(role.tools) !== JSON.stringify(merged.tools)) return skip("project override rejected");
        const web = webTools(active, tools, role.tools);
        return web.length ? { route: "tools: " + web.join(", ") } : skip("no web tools");
      }
      if (role.backend !== "agy" || !modelId(role.model)) return skip("invalid agy configuration");
      if (!shell || !has("bash") || !has("agy")) return skip("bash or agy unavailable");
      return { route: "agy: " + role.model };
    }

    if (!modelId(role.model) || !role.model.includes("/")) return skip("expected provider/model");
    if (role.thinking !== undefined && !levels.includes(role.thinking)) return skip("invalid thinking");
    const [provider, ...rest] = role.model.split("/");
    const id = rest.join("/");
    if (!token.test(provider) || provider.includes(":")) return skip("invalid provider");
    const match = models.find(m => m.provider === provider && m.id === id);
    if (!match) return skip("model unavailable");
    if (primary?.provider === provider && primary.id === id) return skip("same as primary");
    if (!shell || !has("pi") || !has("awk")) return skip("bash tool, pi or awk unavailable");
    // Pi clamps requested levels to each model's supported range.
    const thinking = match.reasoning === false ? "off" : role.thinking;
    const flags = "--provider " + provider + " --model " + id;
    return { route: flags + (thinking ? " --thinking " + thinking : "") };
  }
  return Object.fromEntries(["scout", "worker", "researcher"].map(name => [name, resolve(name)]));
}

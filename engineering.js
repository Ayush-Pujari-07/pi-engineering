import { readFileSync } from "node:fs";
import { resolveRoles, userDelegation, webTools, onPath } from "./config.js";

export default function engineering(pi) {
  const preferences = readFileSync(new URL("./AGENTS.md", import.meta.url), "utf8").trim();
  const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
  const user = userDelegation();

  function roles(ctx) {
    return resolveRoles({
      user, effective: pi.getSettings().piEngineering?.delegation,
      models: ctx.modelRegistry.getAvailable(), primary: ctx.model,
      active: pi.getActiveTools(), tools: pi.getAllTools(),
    });
  }

  pi.registerCommand("engineering", {
    description: "Show Pi Engineering roles and local availability (no model calls)",
    handler(_args, ctx) {
      const primary = ctx.model ? ctx.model.provider + "/" + ctx.model.id : "none";
      const lines = Object.entries(roles(ctx)).map(([name, role]) =>
        name + ": " + (role.route ?? "primary only (" + role.reason + ")"));
      const web = webTools(pi.getActiveTools(), pi.getAllTools(), user?.researcher?.tools);
      ctx.ui.notify(["Pi Engineering " + version, "Primary: " + primary + " · " + pi.getThinkingLevel(),
        ...lines, "Web tools: " + (web.join(", ") || "none detected"),
        "agy on PATH: " + (onPath("agy") ? "yes" : "no"),
        "Local checks only. Routes are not permission to share source."].join("\n"), "info");
    },
  });

  pi.on("before_agent_start", (event, ctx) => {
    const sections = event.systemPromptOptions.sections;
    if (!event.systemPrompt.includes(preferences)) sections.pi_engineering = preferences;
    const routes = Object.entries(roles(ctx)).filter(([, role]) => role.route)
      .map(([name, role]) => name + ": " + role.route);
    sections.pi_engineering_routes = routes.length
      ? "Configured routes only; consent still required. Unlisted roles: primary only.\n" + routes.join("\n")
      : "Primary only. No delegation routes available.";
  });
}

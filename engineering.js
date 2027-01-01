import { readFileSync } from "node:fs";
import { resolveRoles, userDelegation, webTools, onPath } from "./config.js";

export default function engineering(pi) {
  const preferences = readFileSync(new URL("./AGENTS.md", import.meta.url), "utf8").trim();
  const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
  const user = userDelegation();

  function roles(ctx, active, tools) {
    return resolveRoles({
      user, effective: user && pi.getSettings().piEngineering?.delegation,
      models: user?.scout || user?.worker ? ctx.modelRegistry.getAvailable() : [],
      primary: ctx.model, active, tools,
    });
  }

  pi.registerCommand("engineering", {
    description: "Check Pi Engineering locally or type /engineering help",
    getArgumentCompletions(prefix) {
      return "help".startsWith(prefix) ? [{ value: "help", label: "help" }] : null;
    },
    handler(args, ctx) {
      if (!ctx.hasUI) return;
      if (args.trim()) {
        ctx.ui.notify([
          "/engineering — check local availability without calling a model",
          "/plan <goal> — investigate before editing",
          "/review — inspect changes · /verify — run checks",
          "/handoff — summarize work · /learn — propose lessons",
          "Primary only is normal. Optional roles: see docs/CONFIGURATION.md in the package.",
          "After changing settings, run /reload then /engineering.",
        ].join("\n"), "info");
        return;
      }
      const active = pi.getActiveTools();
      const tools = pi.getAllTools();
      const primary = !ctx.model || (ctx.model.provider === "unknown" && ctx.model.id === "unknown")
        ? "not selected — try /login then /model"
        : ctx.model.provider + "/" + ctx.model.id + " · " + (ctx.thinkingLevel ?? pi.getThinkingLevel());
      const lines = Object.entries(roles(ctx, active, tools)).map(([name, role]) =>
        name + ": " + (role.route ?? "primary only (" + role.reason + ")"));
      const web = webTools(active, tools, user?.researcher?.tools);
      ctx.ui.notify(["Pi Engineering " + version, "Primary: " + primary,
        ...lines, "Web tools: " + (web.join(", ") || "none detected"),
        "agy on PATH: " + (onPath("agy") ? "yes" : "no"),
        "Local checks only. Routes are not permission to share source.",
        "Primary only is normal. Try /engineering help."].join("\n"), "info");
    },
  });

  pi.on("before_agent_start", (event, ctx) => {
    const sections = event.systemPromptOptions.sections;
    if (!event.systemPrompt.includes(preferences)) sections.pi_engineering = preferences;
    const active = event.systemPromptOptions.selectedTools ?? pi.getActiveTools();
    const tools = user?.researcher?.backend === "tools" ? pi.getAllTools() : [];
    const routes = Object.entries(roles(ctx, active, tools)).filter(([, role]) => role.route)
      .map(([name, role]) => name + ": " + role.route);
    sections.pi_engineering_routes = routes.length
      ? "Configured routes only; consent still required. Unlisted roles: primary only.\n" + routes.join("\n")
      : "Primary only. No delegation routes available.";
  });
}

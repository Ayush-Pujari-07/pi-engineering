import { readFileSync } from "node:fs";

export default function engineering(pi) {
  const preferences = readFileSync(new URL("./AGENTS.md", import.meta.url), "utf8").trim();

  pi.on("before_agent_start", (event) => {
    // The development checkout may already be linked as Pi's global AGENTS.md.
    if (event.systemPrompt.includes(preferences)) return;
    event.systemPromptOptions.sections.pi_engineering = preferences;
  });
}

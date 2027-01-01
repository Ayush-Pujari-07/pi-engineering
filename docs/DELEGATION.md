# Native delegation

Any model selected in Pi is the orchestrator. It retains its settings, owns
the plan, and decides whether a child will save substantial work. This is a
model-driven preference, not a guaranteed routing rule. It also works when
the selected model is DeepSeek, though another call may not save money.

## Examples

After authorizing the project for DeepSeek via Vercel AI Gateway:

- “Trace checkout from cart to pricing.” Scout can gather file and line references.
- “Implement matching filters for the other three tables using Contacts as
  the reference.” Worker can draft routine files. The primary checks the
  changes and tests them in the actual project.
- “Primary only: implement the new permissions policy.” No child runs.
- To explicitly request a role, prefix the task with `/skill:scout` or
  `/skill:worker`. A skill request does not override project restrictions.

## What gets sent

The [Scout](../skills/scout/SKILL.md) and [Worker](../skills/worker/SKILL.md)
skills run `pi --print` with provider `vercel-ai-gateway` and model
`deepseek/deepseek-v4.1-flash-1214`. Each call sends the assignment and
source read by the child, not the parent transcript. Local session saving,
extensions (including their protections), MCP, skills, prompt templates
and context files are disabled. The primary must pass relevant constraints.
Children have no shell tool. Scout has read tools; Worker adds edit and write.

Only use trusted, non-sensitive files. A scratch directory reduces accidental
changes; **it is not a sandbox**. Tool paths, timeouts and the handoff process
are governed by instructions, not enforced by this package. Do not use when
strict isolation is necessary. On unavailable credentials or failed delegation,
continue directly rather than silently selecting another provider.

Child usage is separate from the parent session. Compare gateway usage plus
parent costs and review time against direct execution before claiming savings.

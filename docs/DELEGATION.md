# Native delegation

Any model selected in Pi is the orchestrator. It retains its settings, owns
the plan, and decides whether a child will save substantial work. This is a
model-driven preference, not a guaranteed routing rule. [Configure roles](CONFIGURATION.md) in the user profile.
Unconfigured roles and exact matches to the primary model stay direct.

## Examples

Prefer deterministic tools first. Delegate one bounded task at a time only
when likely to save more work than setup and review. Skip all delegation on
“primary only”. For Scout and Worker, obtain user approval for the project's
source and configured provider/model; this is not required to work directly.

- “Trace checkout from cart to pricing.” Scout can gather file and line references.
- “Implement matching filters for the other three tables using Contacts as
  the reference.” Worker can draft routine files. The primary checks the
  changes and tests them in the actual project.
- “Primary only: implement the new permissions policy.” No child runs.
- To explicitly request a role, prefix the task with `/skill:scout` or
  `/skill:worker`. A skill request does not override project restrictions.

## Researcher: public questions only

When external research is permitted, try `/skill:researcher Compare SQLite
WAL and rollback journals for concurrent readers`. The primary sends a
sanitized public question, never source, logs, private names or history.
It must independently check consequential citations. This role is separate
from permission to send source to a Scout or Worker model.

With the tools backend, the primary uses available search or fetch tools
directly; URL fetching alone is not a live search. With the agy backend,
the [Researcher skill](../skills/researcher/SKILL.md) invokes its adjacent
[helper](../skills/researcher/research.sh) using Bash. Install and sign in
to `agy` with access to the configured model first. Quick, standard and deep
adjust length and time limits, not the model. The helper starts in an empty
directory with `--sandbox`; web-only behavior is requested, not guaranteed.
Account settings and retention apply. Report missing search evidence or
failed calls rather than silently substituting a different provider.

## Scout and Worker: what gets sent

The [Scout](../skills/scout/SKILL.md) and [Worker](../skills/worker/SKILL.md)
skills check the exact provider and model in the restricted child CLI before
running `pi --print` with the configured flags. Each call sends the assignment and
source read by the child, not the parent transcript. Local session saving,
extensions (including their protections), MCP, skills, prompt templates
and context files are disabled. Both child commands ignore trust-gated
project settings (`--no-approve`); user profile settings still apply. The primary must pass relevant constraints.
Children have no shell tool. Scout has read tools; Worker adds edit and write.

Only use trusted, non-sensitive files. A scratch directory reduces accidental
changes; **it is not a sandbox**. Tool paths, timeouts and the handoff process
are governed by instructions, not enforced by this package. Do not use when
strict isolation is necessary. On unavailable credentials or failed delegation,
continue directly rather than silently selecting another provider.

Child usage is separate from the parent session. Compare gateway usage plus
parent costs and review time against direct execution before claiming savings.

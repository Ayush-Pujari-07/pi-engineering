# Pi Engineering roadmap

**Goal:** more reliable completion with fewer repeated corrections, without
adding unnecessary context, dependencies or approval steps.

## Current state

V1.3: eight skills, five prompts and the `/engineering` status command.
[Role settings](CONFIGURATION.md) are opt-in. No external backend is assumed. See the
[README](../README.md) for setup and [changelog](../CHANGELOG.md) for history.
Hold off on additional roles until the next evaluation.

### Measure delegation before adding more

During the next 20–30 sessions, count eligible tasks, actual delegation by
role, fallback reasons and repeated corrections. With user permission,
compare similar work against primary-only runs using the same starting
files, primary model and thinking level. Record only sanitized aggregates.

| Measure | Compare per accepted task |
| --- | --- |
| Cost | Parent plus child charges, including retries and rework. Record plan quota separately; unavailable prices are unknown, not zero. |
| Time | Elapsed time through verification and acceptance, including setup and review. |
| Quality | Scout references checked, Worker fixes needed, Researcher citations verified, and relevant final checks passed. |

Report sample sizes and medians by role. Retain a workflow if it saves time,
cost or context without reducing quality; simplify it if setup dominates.
No savings are established yet. See [delegation](DELEGATION.md) for limits.

## Next: check whether final edits are verified

After 20–30 new top-level sessions, review an approved local sample. Start
with the question: **when Pi makes a late fix, does it recheck the affected
behavior before claiming completion?** Do not add automation by default.

Historical pre-V1 audit: 52 top-level sessions across five projects, 240
user messages. Of 27 sessions with directly observed edit/write calls:

| Command signal | Sessions |
| --- | ---: |
| Git inspection before first edit | 26/27 |
| Recognizable verification command | 24/27 |
| Recognizable verification after last edit | 20/27 |

These were command heuristics, not confirmed passes. They can miss indirect
tool calls or count unrelated commands. Keep raw counts separate from
judgments about actual behavior. The original audit script was not retained.

1. With permission, inspect only relevant sessions locally. Exclude nested
   runs and this maintenance work. Record the sample size and Pi version.
2. For each edited session, identify the last meaningful change. Classify
   verification as relevant pass, failure reported, blocked and disclosed,
   missed, or not applicable. Note unsupported success claims separately.
3. Report counts and denominators. Aim for relevant checks in at least 90%
   of applicable cases where checks were feasible. Never count blocked
   checks as passes. This is a new measure, not a direct comparison to 20/27.
4. If a failure repeats, capture a sanitized example, try one small change,
   and retest. If no pattern emerges, leave the defaults alone.

## Candidates, not commitments

- Repeated UI misses: test a rendered-state checklist in the verification
  skill before adding browser tooling.
- Lost context after handoffs: test whether a fresh session can identify
  the next approved action without repeating completed work.
- Risky operations: consider an explicit confirmation mechanism if guidance
  proves insufficient. Instructions alone are not an enforcement boundary.

Defer automatic memory writes, model routing and multi-agent orchestration
until a concrete problem justifies the added complexity. Keep learning
human-approved and project knowledge local.

## Record a decision

For each meaningful experiment, append a short entry here. Keep only durable
conclusions; use Git history for implementation details.

> Date / version — Problem and evidence → change tried → result and limitations
> → keep, revise or revert → next action (if any).

See the [maintainer guide](MAINTAINING.md) for checks and release steps.

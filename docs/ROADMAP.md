# Pi Engineering roadmap

**Goal:** more reliable completion with fewer repeated corrections, without
adding unnecessary context, dependencies or approval steps.

## Current state

V1 (1.0.0, package commit `51e2ed5`) ships engineering preferences, five
skills, five prompts and a small injection hook. Tested with Pi 1.12.0.
See [README](../README.md) for usage. Installation and discovery were checked;
improvement in real task outcomes has not yet been measured.

### V1.1: native Scout and Worker

[Delegation](DELEGATION.md) uses two Pi skills, not a routing extension.
Compare similar tasks with and without delegation: measure combined costs,
latency, citation accuracy and rework after reviewing drafts. High thinking
may cost more than direct edits. No savings established yet.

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

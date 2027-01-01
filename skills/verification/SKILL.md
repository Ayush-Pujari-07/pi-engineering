---
name: verification
description: Validate changed behavior before reporting completion, select project-specific checks, or investigate whether an implementation meets acceptance criteria.
---
1. Identify the requested outcome and current changes, including staged, unstaged and relevant new files. Map each meaningful behavior to a check that would catch a broken implementation.
2. Discover commands from project instructions, manifests, CI and existing tests. Inspect unfamiliar scripts before running them. Prefer targeted, non-destructive checks; avoid deployments, shared data and automatic fixes.
3. Start with the affected path. Expand to integration checks, type checking or builds when shared contracts or dependencies change. Do not equate a passing build with working behavior.
   - UI: exercise the interaction and inspect rendered states at relevant sizes, including failure or empty states.
   - API: check a valid request and a relevant invalid or unauthorized case using safe fixtures.
   - Data: use a disposable environment; check compatibility and recovery where applicable.
4. Check exit status and whether relevant tests actually ran. Investigate failures; only label them pre-existing with evidence. If verification alone was requested, report failures without fixing them.
5. After fixes, rerun affected checks against the final state. Inspect the final diff for incidental changes. Summarize concrete results, skipped checks, blockers and remaining risk. Never invent a pass.

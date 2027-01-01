---
name: code-review
description: Review a diff, branch or implementation for actionable defects, regressions and missing coverage. Read-only unless fixes are explicitly requested.
---
1. Establish scope, baseline and intended behavior. For local changes inspect staged and unstaged diffs and relevant untracked files. For branches use the appropriate merge base. Do not switch branches or modify the index.
2. Read enough surrounding code to trace callers, contracts and tests. Check whether each suspected issue exists in the baseline. Separate existing problems from regressions.
3. Prioritize incorrect outcomes, data loss, permission failures, compatibility, concurrency, error recovery and demonstrable performance problems. Avoid speculative risks and style preferences.
4. For each finding identify a realistic trigger, the incorrect outcome, a precise file and line, and a minimal fix or regression test. Validate assumptions against the code. Keep uncertain concerns separate.
5. Lead with findings ordered by impact. If none are substantiated, say so. State important coverage gaps and distinguish checks run from static inspection. Do not silently apply fixes.

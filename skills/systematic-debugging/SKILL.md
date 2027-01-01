---
name: systematic-debugging
description: Diagnose bugs, regressions, failing checks or intermittent behavior, especially when an earlier fix failed.
---
1. Pin down expected versus actual behavior and the smallest triggering input. Check recent relevant changes and versions. Avoid reproductions that affect real users or data.
2. Reproduce safely with a focused test, command or UI interaction. Record the failure signal. If blocked, identify missing evidence and label any diagnosis provisional.
3. Trace one failing example from input to the first incorrect state. Compare with a working case. Rank plausible causes and choose the cheapest observation that distinguishes them.
4. Test one hypothesis at a time. If it fails, update the hypothesis; after repeated failures revisit assumptions, environment and boundaries. Do not pile on speculative fixes.
5. If diagnosis alone was requested, stop with evidence and a proposed fix. Otherwise add a regression case where practical, demonstrate it fails for the intended reason, and fix the cause at its source.
6. Repeat the original reproduction, check an adjacent working case and inspect the diff. Report the cause, evidence, fix and remaining uncertainty.

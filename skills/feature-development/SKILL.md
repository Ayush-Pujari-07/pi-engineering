---
name: feature-development
description: Plan or implement multi-step features and behavior-preserving refactors spanning components, APIs or data boundaries.
---
- Translate the request into observable acceptance criteria and explicit non-goals. For a refactor, identify behavior and public contracts to preserve.
- Trace the current flow through its callers, data and output. Find a nearby implementation and existing test harness. Identify compatibility, permissions, failure states and migration concerns only where relevant.
- Choose the simplest design that fits. Break risky work into independently checkable slices; for persistent changes identify recovery or rollback before execution.
- If planning only, stop with a recommendation, ordered steps, checks and unresolved decisions. Otherwise proceed within the approved scope.
- Implement one working path end to end, then handle relevant edge cases. Reuse established patterns. Keep unrelated cleanup out of the diff.
- Verify each criterion against the integrated result, including an important failure path. Review the final change for scope, compatibility and test coverage. State any gaps.

---
name: project-onboarding
description: Orient in an unfamiliar repository or assess missing project guidance, build commands, architecture and conventions.
---
- Start read-only. Identify the repository root, applicable instructions, working state and requested scope. In a monorepo focus on the relevant package.
- Read the smallest useful set of docs, manifests, lockfiles, CI definitions and representative source files. Skip secrets, generated files and dependency trees unless specifically needed.
- Trace one representative flow from entry point to output. Identify important boundaries, ownership of state and local patterns for similar changes.
- Locate setup, run, test and build commands. Cite their source and distinguish discovered commands from commands actually run. Flag external services or side effects.
- Summarize the map, constraints and recommended next step. If guidance is missing, propose a minimal project-specific addition with a destination. Link to existing sources of truth instead of duplicating them. Do not create files without approval.

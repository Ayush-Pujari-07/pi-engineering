# Changelog

## [1.3.1]

- Added `/engineering help` and first-login guidance. Status remains local.
- Respect per-run tool selection and recognize deferred web tools via codemode.
- Scout and Worker stop on failed model listings and ignore trust-gated project configuration in child processes.

## [1.3.0]

- Delegation is opt-in through user settings. Existing users must configure roles after upgrading. No model or research backend is assumed.
- Added `/engineering` to inspect local role availability. Missing or restricted roles fall back to the selected model.
- Researcher can use existing web tools instead of the Antigravity CLI. The configured CLI model stays fixed across research depths.

## [1.2.0]

- Added Researcher for cited public research using Gemini Neon via the optional Antigravity CLI (`agy`). Resolve its helper beside the installed skill, including in custom profiles.
- Prefer targeted context and deterministic local tools before delegation. Skip Scout and Worker when required protections would be disabled.
- Added offline package and delegation checks and a plan for measuring cost, time and quality.

## [1.1.0]

- Added read-only Scout and draft-only Worker workflows using DeepSeek Flash via Pi.

## [1.0.0]

- Packaged shared engineering preferences, five skills and five workflow prompts.

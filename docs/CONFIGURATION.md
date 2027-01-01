# Configuring Pi Engineering

Install the package, not just the Markdown files. Start Pi or run `/reload`,
then `/engineering`. With no configuration, all roles default to primary-only.
The status command reads local state; it makes no inference or quota requests.

## User settings

Merge the following **example** into your agent directory's `settings.json`
(normally `~/.pi/agent/settings.json`). Keep your other settings. Remove any
role you don't need. Run `/reload` after changes. Do not add credentials here.

```json
{
  "piEngineering": {
    "delegation": {
      "enabled": true,
      "scout": {
        "model": "vercel-ai-gateway/deepseek/deepseek-v4.1-flash-1214",
        "thinking": "low"
      },
      "worker": {
        "model": "vercel-ai-gateway/deepseek/deepseek-v4.1-flash-1214",
        "thinking": "high"
      },
      "researcher": {
        "backend": "agy",
        "model": "gemini-4-neon-high"
      }
    }
  }
}
```

The selected model stays in charge. To disable all delegation use
`"delegation": { "enabled": false }` under `piEngineering`. You can also
set `"enabled": false` inside a role, or say **primary only** in chat.
These settings guide the agent, not a security boundary.

### Scout and Worker

- Pick a tool-capable model using its exact `provider/model-id` from
  `pi --offline --no-extensions --no-mcp --list-models`. Extra slashes in
  the ID are allowed. No aliases, wildcards, shell strings or credentials.
- Optional `thinking`: off, minimal, low, medium, high, xhigh or max.
  Omitting it leaves the child default to Pi. Pi clamps unsupported levels.
  The primary's thinking level and model never change.
- Use an approved project and destination. For example: “I approve this
  project's source for DeepSeek V4.1 Flash through Vercel AI Gateway for
  this session.” Selecting a model does **not** grant this approval.
- The status check uses the parent registry. Children additionally check the
  restricted CLI listing before inference. Extension-only providers can be
  unavailable there. The skills require Pi, a shell and awk. Missing tools,
  invalid settings, matching the primary, auth errors or failed checks mean
  work directly; do not auto-select another destination.

### Researcher

Pick one role object under `piEngineering.delegation`:

- `"researcher": { "backend": "tools" }` uses recognized active web tools
  in the primary session, including reachable deferred tools. For unusual
  names specify an exact list, e.g. `"tools": ["my_search", "my_fetch"]`
  in the researcher object. Confirm that tools are trusted. A fetch tool
  alone needs a known public URL.
- `"researcher": { "backend": "agy", "model": "gemini-4-neon-high" }`
  requires Bash and an authenticated Antigravity CLI on PATH. Use an ID
  supported by your CLI. Availability checks do not establish access or quota.
- `"researcher": { "backend": "off" }` or omit the role for no delegation.
  Missing tools or CLI never trigger installation or silent provider changes.

## Project restrictions

Trusted projects can narrow the user's routes in `.pi/settings.json`, e.g.:

```json
{ "piEngineering": { "delegation": { "worker": { "enabled": false } } } }
```

The extension compares Pi's merged settings to the user's own configuration.
Projects cannot add destinations or re-enable a globally disabled role.
Changing a role's destination or thinking level in a project disables that
route instead. Project instructions and user restrictions still apply.
See [delegation](DELEGATION.md) for data sharing and limits.

# Pi Engineering

Pi Engineering adds five workflow shortcuts, eight skills and a local
status command to [Pi](https://pi.dev). Your selected model can plan,
review and verify work without any extra provider, helper CLI or build step.

## First run on a new computer

1. **In a terminal**, check `git --version` and `pi --version`. Install
   [Git](https://git-scm.com/downloads) if missing. For Pi, follow the
   [quickstart](https://pi.dev/docs/quickstart) or, with Node.js 22.19+
   and npm, run `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`.
   Tested with Pi 1.12.0.
2. Review the source before installing: extensions run with your account's
   permissions. From a project you trust, run these **terminal commands**:

   ```sh
   pi install git:github.com/Ayush-Pujari-07/pi-engineering
   pi list
   pi
   ```

3. **Inside Pi**, enter `/reload` if Pi was already open, then
   `/engineering`. Look for the package version and three role lines.
   **Primary only (not configured) is success**, not an error. This check
   does not call a model. Use `/engineering help` for a quick reminder.
4. If needed, sign in with `/login` and choose a model with `/model`.
   Try `/plan Explain how to run this project's tests`. Expect a plan,
   not file edits. Unlike status, workflow prompts use your model and
   may incur charges.

Repeat the install and sign-in on each machine. Don't copy your agent
directory: it can contain credentials, session history and machine-specific
paths. For one run **instead of installing**, use
`pi -e git:github.com/Ayush-Pujari-07/pi-engineering`.

## Workflows inside Pi

- `/plan <goal>` — investigate and recommend a plan without editing.
- `/review [scope]` — examine changes for actionable defects.
- `/verify [behavior]` — run relevant checks without applying fixes.
- `/handoff [focus]` — prepare a continuation brief in chat.
- `/learn [focus]` — propose lessons; persistence requires approval.

Pi can select skills as needed. Invoke one explicitly with
`/skill:systematic-debugging`, `/skill:feature-development`,
`/skill:code-review`, `/skill:verification` or `/skill:project-onboarding`.

## How it works

Pi discovers the extension, prompts and skills from [package.json](package.json).
A shortcut expands into a request to your model. Skills are instructions
loaded on demand, not background processes. The extension reads the bundled AGENTS.md and adds a separate prompt section
before each run unless the same text is already present. It never writes to
your own instructions. Project rules still apply. These preferences guide the
model; they are not a sandbox or a permission gate.

## Optional delegation

**No configuration required.** By default the selected model works directly.
Use `/engineering` for a read-only check of local capabilities and routes.
To opt in, follow [configuration](docs/CONFIGURATION.md) and run `/reload`.
Upgrading from 1.2? The old fixed destinations are no longer defaults.

| Skill | Optional configuration | Job |
| --- | --- | --- |
| `/skill:scout` | A Pi model | Trace a flow across files, read-only |
| `/skill:worker` | A Pi model | Draft routine changes in a temporary copy |
| `/skill:researcher` | Existing web tools or an authenticated `agy` CLI | Verify public claims |

Configuration is not consent to share code. Approve the project and destination
before using Scout or Worker. Say **primary only** to skip delegation. The
primary verifies results. See [delegation](docs/DELEGATION.md) for risks and costs.

See the [changelog](CHANGELOG.md) for release notes.

## Improving this package

Start with the [roadmap and evaluation baseline](docs/ROADMAP.md), then use
the [maintainer guide](docs/MAINTAINING.md) to choose where to make a change
and how to test it. These notes are for maintainers, not global instructions.

## Troubleshooting and removal

- **No /engineering:** check `pi list` in the same terminal/profile.
  Restart Pi without `--no-extensions`. Check startup warnings and
  `pi config` for disabled resources or duplicate installations.
- **Same as primary:** the selected model already matches that role.
  No second call is needed. See [role diagnostics](docs/CONFIGURATION.md).
- **Missing shortcut:** check `pi config` and other extensions. A command
  with the same name takes priority over a prompt template.

In a terminal, **update just this Git install** with
`pi update git:github.com/Ayush-Pujari-07/pi-engineering` **or uninstall**
with `pi remove git:github.com/Ayush-Pujari-07/pi-engineering`.
Then run `/reload` in Pi. Remove any optional `piEngineering` settings
separately if no longer wanted.

For development, use `pi install /absolute/path/to/checkout`
instead of the Git install. Use only one installation method per profile.
Direct Markdown links alone do not load the routing extension. Replace only
links you own with the local package install; avoid duplicate resources. Make shared edits in the source
repository, not Pi's managed Git cache.

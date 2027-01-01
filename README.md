# Pi Engineering

A personal Pi package with eight skills, five commands and engineering defaults.
Tested with Pi 1.12.0. No build or extra npm dependencies. Delegation is optional.

## Install on another machine

With Pi and Git installed, run the following command. No GitHub login is required.

```sh
pi install git:github.com/Ayush-Pujari-07/pi-engineering
```

Start Pi or run `/reload` in an existing session. Check `pi list` for the
package. To try it for one run instead of installing:

```sh
pi -e git:github.com/Ayush-Pujari-07/pi-engineering
```

## Workflows

- `/plan <goal>` — investigate and recommend a plan without editing.
- `/review [scope]` — examine changes for actionable defects.
- `/verify [behavior]` — run relevant checks without applying fixes.
- `/handoff [focus]` — prepare a continuation brief in chat.
- `/learn [focus]` — propose lessons; persistence requires approval.

Pi can select skills as needed. Invoke one explicitly with
`/skill:systematic-debugging`, `/skill:feature-development`,
`/skill:code-review`, `/skill:verification` or `/skill:project-onboarding`.

The extension reads the bundled AGENTS.md and adds a separate prompt section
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

## Maintenance

```sh
pi update --extensions
pi remove git:github.com/Ayush-Pujari-07/pi-engineering
```

These are separate actions: the first updates managed packages, the second
uninstalls this one. For development, use `pi install /absolute/path/to/checkout`
instead of the Git install. Use only one installation method per profile.
Direct Markdown links alone do not load the routing extension. Replace only
links you own with the local package install; avoid duplicate resources. Make shared edits in the source
repository, not Pi's managed Git cache.

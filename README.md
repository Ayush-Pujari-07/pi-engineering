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

Your selected model stays in charge. After `/reload`, tell Pi:
“I approve DeepSeek via Vercel AI Gateway for this project's source this session.”
This approval covers Scout and Worker. Researcher is for public questions
only, where external research is allowed. Say **primary only** to skip all three.

| Skill | Model and thinking | Job |
| --- | --- | --- |
| `/skill:scout` | DeepSeek V4.1 Flash · low | Trace a flow across files, read-only |
| `/skill:worker` | DeepSeek V4.1 Flash · high | Draft routine changes in a temporary copy |
| `/skill:researcher` | Gemini Neon · high by default | Research public questions with citations |

Scout and Worker need Pi configured for DeepSeek V4.1 Flash through Vercel AI
Gateway. Researcher needs Bash and the authenticated Antigravity CLI (`agy`)
with Gemini Neon access. These services can incur separate charges. The
selected model stays in charge and verifies results.
See [delegation](docs/DELEGATION.md) for examples, limitations and costs.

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
If you already link the instructions, prompts and skills directly, keep those
links or switch to the package, not both. Make shared edits in the source
repository, not Pi's managed Git cache.

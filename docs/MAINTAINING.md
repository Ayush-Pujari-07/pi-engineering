# Maintaining Pi Engineering

## Resume in a new session

Open the source checkout (original development machine: `~/.pi/engineering`).
On another machine, clone the repository separately from Pi's managed
install. Start Pi there and ask:

> Read README.md, docs/ROADMAP.md and docs/MAINTAINING.md. Check Git status
> and recent commits. Recommend the smallest improvement supported by evidence.
> Don't edit until we agree on the scope.

Use `git status -sb` and `git log -5 --oneline` to distinguish shipped work
from local experiments. The roadmap records priorities, not authorization.

## Where a change belongs

| Need | Edit | Constraint |
| --- | --- | --- |
| Stable cross-project behavior | AGENTS.md | Always in context. Replace redundant text before adding rules. |
| A reusable method | skills/<name>/SKILL.md | Describe when to load it; keep detailed steps here. |
| A user-invoked shortcut | prompts/<name>.md | Delegate to a skill instead of copying its procedure. |
| Runtime behavior Markdown cannot provide | engineering.js and test/ | Check installed Pi docs and test compatibility first. |
| Resource discovery or version | package.json | Keep the manifest and README in sync. |
| A convention for just one project | That project's docs | Never promote project details into global instructions. |

The original machine links AGENTS.md, prompts/ and skills/ into Pi. Editing
them affects that machine after reload. Those links **do not load engineering.js**.
A package install loads the extension, which adds the bundled preferences
before a run unless the same text is already present. Don't install both
ways in one profile. Keep maintenance notes here, not in the injected file.

## Validate a change

1. Define a failing example and an unaffected case first. For a prompt change,
   try both with the same model and reasoning level before and after.
2. From the checkout run `node --test` and `git diff --check`. The offline tests
   cover prompt injection, package resources, CLI arguments and a relocated
   Researcher using stubs. They do not prove model behavior or Pi discovery.
   Run them in a POSIX environment with Bash and Node.js.
3. For packaging or extension changes, smoke-test outside the checkout with
   a fresh agent directory. Starting inside the checkout can mask missing
   injection because Pi also discovers the repository's AGENTS.md.

```sh
# From the source checkout, in a POSIX shell
(
  set -e
  source_dir="$PWD"
  scratch="$(mktemp -d)"
  cd "$scratch"
  export PI_CODING_AGENT_DIR="$scratch/agent"
  pi install "$source_dir"
  printf '%s\n' '{"type":"get_commands"}' | pi --offline --no-session --mode rpc
)
```

Compare the returned commands with README.md. Each prompt and skill should
appear once. No model request is needed; a fresh profile may warn about
missing credentials. Discovery alone does not prove the hook ran.
4. Inspect the final diff and new files. Never include session transcripts,
   credentials, or private project details in examples. Record significant
   evidence and the decision in [ROADMAP.md](ROADMAP.md).

## Share and recover

Commit and push only when authorized. For a release, update the package
version and add a matching heading in [CHANGELOG.md](../CHANGELOG.md). On a second machine run
`pi update --extensions` (updates managed packages), reload, and check the
changed workflow. For a regression, revert the offending commit in the
source checkout, verify again and share the fix after approval. Don't patch
the managed cache or reset unrelated work.

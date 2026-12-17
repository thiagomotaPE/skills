# Install with skills.sh

[Português do Brasil](skills-sh.pt-BR.md) · [CLI and agent IDs](https://github.com/vercel-labs/skills)

Use Node.js with npx and Git in your project. No Notion credentials are needed.
Use one channel per agent. Before migrating, move manual copies of all three
skills outside both project and user skill directories and disable any duplicate
plugin. Keep `~/.config/notion-skills/` intact, including `config.json` and
`repos/`.

Replace `cursor` with your agent ID. List the available skills, then install the
full Notion set in the project. Confirm the selection if prompted.

```sh
npx skills add thiagomotaPE/skills --list
npx skills add thiagomotaPE/skills -a cursor --skill setup-notion create-notion-spec create-notion-task
```

For a smaller installation, choose **one** of the following commands. Both
publishers read rules from `setup-notion/references/`, so include `setup-notion`
even if you already configured Notion. Setup alone also works.

```sh
# Specs
npx skills add thiagomotaPE/skills -a cursor --skill setup-notion create-notion-spec
# Tasks
npx skills add thiagomotaPE/skills -a cursor --skill setup-notion create-notion-task
```

Restart your agent and check that each selected skill appears once. For updates
from main, review the [releases](https://github.com/thiagomotaPE/skills/releases)
and rerun your install command in the same project. If a required reference
is missing, expect the agent to name it and stop before writing. Reinstall
the full set in one command so all files come from the same revision, reload
and retry the original issue.

## Verification

Skills CLI 1.11.0 on Windows with Node 24 discovered all three skills from a
local checkout. In fresh profiles, all three selections installed for Cursor.
Reinstallation restored a missing validation file and preserved global and
repository settings byte for byte. To repeat, set `SKILLS_CLI` to the absolute
path of `node_modules/skills/bin/cli.mjs` and run
`node --test tests/skills-sh.test.mjs`.

Pending after merge to main — run the GitHub commands above in a clean project
and follow the [first-use scenario](../../tests/9.md) with simulated connectors.
Check that both previews read the installed references. Approve only the setup
needed for each issue, verify the same issue resumes, cancel both previews and
check for zero external writes. Repeat after removing the installed
`setup-notion/references/validation.md` in this disposable profile and recovering
as described above.

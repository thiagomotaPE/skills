# Thiago Mota’s agent skills

[Português do Brasil](README.pt-BR.md)

Turn a GitHub issue into a business spec in Notion and its direct sub-issues into linked tasks. Review the proposed changes before each publication. GitHub remains the source of requirements.

## Install

Choose **one channel per agent**. Installation needs no Notion credentials. If migrating, back up manual copies outside both project and user skill directories and disable duplicate plugins. Keep `~/.config/notion-skills/` intact. Open your agent’s guide for prerequisites, verification and updates.

| Agent and guide | Quick install |
| --- | --- |
| [Codex CLI](docs/install/codex.md) | `codex plugin marketplace add thiagomotaPE/skills --ref main`<br>`codex plugin add thiagomotape-skills@thiagomotape` |
| [Claude Code](docs/install/claude.md) | `claude plugin marketplace add thiagomotaPE/skills`<br>`claude plugin install thiagomotape-skills@thiagomotape` |
| [GitHub Copilot CLI](docs/install/copilot.md) | `copilot plugin marketplace add thiagomotaPE/skills`<br>`copilot plugin install thiagomotape-skills@thiagomotape` |
| [VS Code](docs/install/copilot.md) | `Chat: Install Plugin from Source` → `thiagomotaPE/skills` → install `thiagomotape-skills` |
| [Gemini CLI](docs/install/gemini.md) | `gemini skills install https://github.com/thiagomotaPE/skills.git --path skills/notion` |
| [skills.sh](docs/install/skills-sh.md) (other agents) | `npx skills add thiagomotaPE/skills -a cursor --skill setup-notion create-notion-spec create-notion-task` |

For skills.sh, replace `cursor` with your agent ID. Both publishers read [shared rules](skills/notion/setup-notion/references/) from `setup-notion`. Include it even when selecting just one publisher. Restart and check that each selected skill appears once. If a reference is missing, stop before writing, reinstall all three from the same revision, reload and retry the original request.

**Manual installation** — Download or clone this repository. Copy the complete `setup-notion`, `create-notion-spec` and `create-notion-task` folders from [skills/notion/](skills/notion/) side by side into the user skills directory for your agent. Include every `SKILL.md` and all of `setup-notion/references/`. Reload and check all three names. To update, replace the three folders together from the same checkout of `main`.

## Catalog

### Notion

Replace the sample repository and issue numbers with yours.

| Skill | Purpose | Example request |
| --- | --- | --- |
| [setup-notion](skills/notion/setup-notion/SKILL.md) | Choose a workspace and map properties globally or per repository. | Use setup-notion to configure only Tasks for loja/app. |
| [create-notion-spec](skills/notion/create-notion-spec/SKILL.md) | Preview a new business spec or update an existing one. | Use create-notion-spec to preview https://github.com/loja/app/issues/17 in English. |
| [create-notion-task](skills/notion/create-notion-task/SKILL.md) | Preview one task or a batch for the spec’s direct sub-issues. | In loja/app, use create-notion-task #17 to preview all tasks for this spec. |

## First preview

1. Authenticate GitHub and Notion through your agent’s connectors. GitHub must read the current issue title and body, plus parent and direct child relationships for tasks. Notion must read the workspace, source schemas, default page format and existing pages, including nested blocks. It must search all results by full issue URL.
2. Try the spec example. In loja/app you can also say “Use create-notion-spec 17”, or just “Use create-notion-spec” after Matt Pocock’s to-spec publishes a single spec issue in this conversation. If settings are missing, accept the offered setup for just the workspace and Specs. Choose the data source and map a writable title and a searchable, writable URL or text property. A confirmed blank default uses the issue structure. A structured default requires native template support. Projects are optional.
3. Confirm **only setup**. The same issue resumes. Check the source, destination, properties and content. Conversation language sets the spec language unless you request another for this operation. Ask for edits or cancel to finish without publishing. **Publication needs separate approval** and Notion write access.
4. For tasks, first publish the parent business spec or locate it by issue URL. Map the task title, searchable sub-issue URL and relation to that same Specs source. If configured, the project relation must target the spec’s project source. A missing parent or relation must be resolved before publication. Give a child number for just one task. Task titles and content stay in Portuguese.

## Settings and updates

Only setup-notion saves [private settings](skills/notion/setup-notion/references/settings.md). Global defaults live in `~/.config/notion-skills/config.json`. Ask “Use setup-notion to map the issue URL to Fonte only for loja/app” and then “Validate only Specs for loja/app”. Only the override goes in `~/.config/notion-skills/repos/github.com/loja/app.json`. Other repositories retain the global mapping. Remove the override to inherit it again. With no local storage, confirm temporary settings and repeat setup next session.

Review [release notes](https://github.com/thiagomotaPE/skills/releases) and follow the update steps in your installation guide for changes from `main`. Plugin updates include future categories. Reopen the agent and validate your saved mappings before retrying a preview.

## Updating a page and sharing its link

The publisher checks the entire chosen source by issue URL. An incomplete search blocks creation. Select the correct page if several match. Review conflicts individually and choose which manual contributions to keep. Updates require targeted edits that preserve comments, tasks and embedded views. The skill verifies the result before returning the link.

To share the spec link, GitHub must expose repository visibility and all issue comments and allow commenting. Private repositories receive the link once. Public repositories require separate permission. If commenting fails, keep the verified link and ask “Resume only the comment”. The agent rechecks the page, issue, visibility and comments before retrying without rewriting Notion.

Try the [isolated walkthrough](tests/9.md) with [mock connectors](tests/29.md) to practice without live data.

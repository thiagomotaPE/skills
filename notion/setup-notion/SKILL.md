---
name: setup-notion
description: Configure or validate an existing Notion workspace, Projects and Specs databases and native spec template for shared use by Notion skills.
---

Speak Brazilian Portuguese throughout. Use read-only Notion operations. Leave authentication to the connector. Never ask for credentials, provision resources or modify Notion.

## Identify the resources

List accessible workspaces or inspect the connected workspace identity. Ask the user to choose when ambiguous. Verify access and identity through the connector. Request missing links to Projetos, Specs and the native spec template.

Resolve each database link to its underlying data source, asking which one if necessary. Verify all resources belong to the chosen workspace and the native template belongs to the Specs source. If anything is inaccessible, mismatched or unverifiable, identify the affected resource and ask for a corrected link, access or a connector with the missing capability. Stop before saving until resolved.

## Validate the mapping

Read both live schemas (IDs, names, types, options and relation targets) and inspect the native template including its headings and embedded content. Propose the following defaults. Show actual matches and let the user redirect any field or section before saving. Require distinct, unambiguous targets. Resolve existing property IDs first so renames survive.

| Property key | Suggested name | Required capability |
| --- | --- | --- |
| projects.properties.repository | Repositorio | URL or text containing a repository URL |
| specs.properties.title | Spec | title |
| specs.properties.project | Projeto | relation targeting the exact Projetos source ID |
| specs.properties.issue | Issue Github | URL |
| specs.properties.category | Categoria | select or multi-select with available options |
| specs.properties.priority | Prioridade | select with available options |
| specs.properties.due | Prazo | date |
| specs.properties.owner | Responsável | people |
| specs.properties.status | Status | status or select |
| specs.properties.tasks | Tasks | relation to tasks |

Verify title, project, issue, category, priority and due support writing and the issue URL supports lookup. Preserve owner and status defaults, Tasks and the related tasks area.

Map each specs.sections key to one unique heading in the live template. Verify that each content area can be filled without replacing embedded databases or unrelated content.

| Key | Suggested heading |
| --- | --- |
| problem | Problema que a spec resolve |
| solution | Solução proposta |
| stories | Histórias do usuário |
| decisions | Decisões de implementação |
| scope | Fora do escopo |
| notes | Observações |
| acceptance | Critério de aceite |
| tasks | Tarefas relacionadas |

For each mismatch report expected and observed values and offer compatible alternatives. Ask for missing or ambiguous mappings. Recheck corrections against live resources. Never save an invalid mapping.

## Shared user settings

At the start of every session read `~/.config/notion-skills/config.json` under the user's home directory. Use existing values as inputs to identification and validation. Request only missing information or requested changes. If unreadable or malformed, report the problem without overwriting the file.

Use UTF-8 JSON with three top-level objects. Store only these settings:

- `workspace.id` holds the connector's stable workspace ID.
- `projects.sourceId`, `specs.sourceId` and `specs.templateId` hold the resolved IDs.
- `projects.properties` and `specs.properties` map the keys above to property IDs.
- `specs.sections` maps keys to exact heading text.

Keep this file private, outside skill distributions and version control. Exclude credentials, personal data, content, raw links and snapshots of options or defaults.

Show the destination, selected resources and mappings. For validation only, report findings without writing. For setup, confirm the proposed settings, then save locally and read back to verify. Report the path and outcome. If persistence fails, identify what remains unsaved and preserve previous settings.

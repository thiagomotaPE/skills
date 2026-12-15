---
name: setup-notion
description: Configure or validate an existing Notion workspace, Projects and Specs databases and native spec template for shared use by Notion skills.
---

Speak Brazilian Portuguese throughout. Use read-only Notion operations. Leave authentication to the connector. Never ask for credentials, provision resources or modify Notion.

## Choose the operation

Support adding, updating or validating any subset of Workspace, Projetos and Specs. Default to all three for a full setup. Apply the checks below only to requested modules and their dependencies:

- Workspace needs only its verified identity.
- Projetos needs Workspace and the project source with its repository mapping.
- Specs needs Workspace, the Specs source and native template, and the verified Projetos source identity to check the relation.

If a prerequisite is absent, explain why and offer to configure it before resuming. Keep unrequested settings intact. When changing workspace or source, flag dependent modules for revalidation before use. Never infer their validity from a successful partial check.

## Identify the resources

List accessible workspaces or inspect the connected workspace identity. Ask the user to choose when ambiguous. Verify access and identity through the connector. Request missing links to Projetos, Specs and the native spec template.

Resolve each database link to its underlying data source, asking which one if necessary. Verify all resources belong to the chosen workspace and the native template belongs to the Specs source. If anything is inaccessible, mismatched or unverifiable, identify the affected resource and ask for a corrected link, access or a connector with the missing capability. Stop before saving until resolved.

## Validate the mapping

Read the relevant live schemas (IDs, names, types, options and relation targets) and, for Specs, inspect the native template including its headings and embedded content. Propose the following defaults. Show actual matches and let the user redirect any field or section before saving. Require distinct, unambiguous targets. Resolve existing property IDs first so renames survive.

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

On every invocation and after setup, reload global `~/.config/notion-skills/config.json` and the target repository's private `~/.config/notion-skills/repos/<host>/<owner>/<repo>.json`. Always use the supplied issue repository, even outside a checkout or inside another repository. Otherwise use the specified repository or current Git remote. Normalize GitHub SSH and HTTPS addresses to lowercase host, owner and repository, stripping a trailing slash and .git suffix. Use only safe path segments. Ask for the repository identity if ambiguous or required for local setup. Fall back to global settings alone only when no repository is known.

Treat missing files as empty. Stop on unreadable or malformed settings without overwriting them. Merge recursively by key, preferring repository values and inheriting every other global value. Use this effective configuration for validation and publication. For explicit global edits, validate global settings alone. Request only missing information or requested changes.

For changes, clarify global or repository scope before validation if unspecified. Patch only confirmed fields in that file. To restore inheritance, remove only the selected override key and validate the resulting effective settings before saving. To pin a value locally, explicitly store it even if it equals today's global value. Ask if intent is unclear. Never copy unrelated inherited values. Show which values are inherited and which are local. Recompute and report the effective result, including overrides that mask global edits.

Use UTF-8 JSON with up to three top-level objects. Store only these settings:

- `workspace.id` holds the connector's stable workspace ID.
- `projects.sourceId`, `specs.sourceId` and `specs.templateId` hold the resolved IDs.
- `projects.properties` and `specs.properties` map the keys above to property IDs.
- `specs.sections` maps keys to exact heading text.

Keep both files private, outside skill distributions and version control. Exclude credentials, personal data, content, raw links and snapshots of options or defaults.

Show the destination, selected resources and mappings. For validation only, report findings without writing. For setup, confirm the proposed settings, then save locally and read back to verify. Report the path and outcome. If persistence fails, identify what remains unsaved and preserve previous settings.

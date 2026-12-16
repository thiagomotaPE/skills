# Validate the mapping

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

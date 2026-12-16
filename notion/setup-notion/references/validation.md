# Validate the mapping

Inspect the relevant live source schema and connector capabilities for the operation. Require only two distinct Specs properties:

- `specs.properties.title` must be a writable title.
- `specs.properties.issue` must be a writable URL or text property that stores the full canonical issue URL without truncation and supports exact lookup. A body link or general search cannot substitute.

For an enabled project link, verify `specs.properties.project` is a writable relation targeting the exact Projetos source. For Projetos, map `projects.properties.repository` to a readable URL or text property containing the repository URL. Management fields, tasks, specific templates and section names are never prerequisites for configuring Specs.

## Verify each capability separately

1. Identify each property within its source by stable ID when available. Otherwise require a unique exact name and compatible type in the live schema. Use meaning and type to suggest mappings regardless of language. Ask about ambiguous alternatives.
2. Check which reference the connector actually accepts for queries. During Specs setup or validation, run a read-only equality lookup on the mapped property across the source using the canonical issue URL or a synthetic probe such as `https://github.com/example/demo/issues/17`. Use the exact current name when required, even if an ID identifies the field. A successful zero count demonstrates a working query. An error or incomplete read does not.
3. Separately check accepted write parameters, field limits and available permission information for the intended action. Use the connector's declared interface, never assume API parity or infer write access from a read. Never test a write during setup. Report unverified permissions separately from missing write support.

For missing capabilities or incompatible mappings, explain the expected and observed behavior, offer compatible alternatives or access fixes and recheck corrections. Never save an invalid mapping. Before confirmation show scope, connection, workspace, source paths and **all** mappings, even obvious ones, with actual names, types and verification limits. Allow corrections.

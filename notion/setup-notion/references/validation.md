# Validate the mapping

Inspect the relevant live source schema and connector capabilities for the operation. For full Specs setup or validation, require only two distinct properties. For a partial repair, check only the affected mapping and its dependencies.

- `specs.properties.title` must be a writable title.
- `specs.properties.issue` must be a writable URL or text property that stores the full canonical issue URL without truncation and supports exact lookup. A body link or general search cannot substitute.

For an enabled project link, verify `specs.properties.project` is a writable relation targeting the exact Projetos source. For Projetos, map `projects.properties.repository` to a readable URL or text property containing the repository URL. Management fields, tasks, specific templates and section names are never prerequisites for configuring Specs.

## Tasks

Under `tasks.properties`, require distinct writable `title` and `issue` as for Specs (use the sub-issue URL), plus a writable `spec` relation to the exact Specs source. Apply the capability checks below to Tasks independently. Never omit the required relation.

Verify each relation target in the active workspace against its saved binding and any effective destination. Without Specs settings, confirm the intended source directly from the relation with the user. Do not create or change Specs settings during Tasks setup. For publication require the matching Specs source and queryable `specs.properties.issue` to locate exactly one published spec by its parent issue URL. Offer partial setup for missing lookup settings and create-notion-spec for a confirmed missing page.

Offer optional mappings individually by meaning and live type. Check enabled fields for writability and supported values without applying Specs creation behaviors.

- `project` must relate to the same Projetos source as the spec's project relation. Verify against any configured Projetos source. For Tasks alone, confirm that target using the live Specs relation without requiring repository mapping. At publication require the corresponding readable `specs.properties.project` to inherit the published spec's project.
- `category` accepts an existing selection from readable current options. Verify that it can be left empty. For `status`, verify a status or selection with all three choices below.
- Map `number` to a number and `createdAt` and `updatedAt` independently to dates supporting GitHub timestamps. Exclude automatic Notion timestamps and internal IDs.

For a target mismatch show expected and actual source links. Offer a compatible relation, correction in Notion followed by revalidation or explicit setup of the intended destination. Never retarget a relation yourself.

### Initial task status

| GitHub | Notion |
| --- | --- |
| Open, including reopened | A fazer |
| Closed as completed | Finalizado |
| Closed as not planned | Cancelado |

## Optional management on creation

For new mappings of the four concepts below under `specs.properties`, record the confirmed meaning in the key (`status`, `category`, `priority` or `deadline`). Keep the verified property reference even when its live name differs. Preserve existing keys and their behavior bindings. Never overwrite an unrelated mapping.

On creation, use the meaning recorded in the effective key. For legacy mappings, also recognize equivalent keys in other languages or infer a clear meaning from the verified live name and type. If plausible meanings remain ambiguous, clarify only when the distinction affects a pending creation decision. Use the answer for this run without setup or changes to settings. Never reopen an explicit behavior choice.

For each confirmed management mapping, offer all four modes individually. Recommend the following defaults by mapped meaning. Respect explicit choices, including inherited ones. Offer the same modes for other fields such as Assignee or Sprint without imposing a default. Preserve other initial values unless configured.

| Meaning | Recommended mode | Basis at creation |
| --- | --- | --- |
| Status | `suggest` | Initial status identified in the spec template or data source |
| Category | `suggest` | Explain how the spec content supports the choice |
| Priority | `suggest` | Explain how the described impact of the delivery supports the choice |
| Deadline | `ask` | Ask directly for a date and allow leaving it empty |

Use [settings](settings.md) to bind each chosen behavior to its property. Show each mapping with its behavior and any fixed value in the setup summary.

- `preserve` leaves the initial value untouched.
- `ask` requests a choice at creation.
- `suggest` offers a reasoned value for explicit confirmation. Ask if evidence is insufficient.
- `fixed` proposes the configured value without a separate question.

At setup and before use, verify the binding and live type. For changes, validate writability, current options and every proposed value including fixed values against the actual field and connector constraints. Check calendar validity and clarify ambiguous dates without requiring a local format. Never invent options or substitute a removed value. Follow optional mapping recovery for incompatible settings.

## Verify each capability separately

1. Identify each property within its verified source by stable ID when available. Otherwise require a unique exact name and compatible type in the live schema. Accept a rename automatically only when identity is proven (e.g. the same ID) and type remains compatible. Use the live name without rewriting settings. If the saved ID cannot be verified or the saved name alone no longer matches, treat even a single plausible field or a reused name as a suggestion. Show the old and proposed references and ask before using a replacement. Use meaning and type to suggest mappings regardless of language. Ask about ambiguous alternatives.
2. Check which reference the connector actually accepts for queries. Only when validating the issue reference, run a read-only equality lookup on that property across the source using the canonical issue URL or a synthetic probe such as `https://github.com/example/demo/issues/17`. Use the exact current name when required, even if an ID identifies the field. A successful zero count demonstrates a working query. An error or incomplete read does not.
3. Separately check accepted write parameters, field limits and available permission information for the intended action. Use the connector's declared interface, never assume API parity or infer write access from a read. Never test a write during setup. Report unverified permissions separately from missing write support.

For missing capabilities or incompatible mappings, explain the expected and observed behavior, offer compatible alternatives or access fixes and recheck corrections. Never save an invalid mapping. Before confirmation show scope, connection, workspace, source paths and **all** mappings in scope, even obvious ones, with actual names, types and verification limits. Allow corrections.

## Recover a configured mapping

Pause the affected operation for a required dependency. Never skip the title or issue reference. For an incompatible optional field needed now, even if deleted, offer to remap it, disable it in the chosen scope, or omit it for this invocation only if the destination permits. Show the consequence of each choice. For one-time omission, skip the field and its behavior throughout this run, including rechecks. Leave stored and conversation settings intact. Reconsider it on the next invocation.

Route remapping and disabling through partial setup with separate [settings confirmation](settings.md). Show any dependent behavior affected. Disable the mapping explicitly to suppress inheritance. Validation alone never changes settings.

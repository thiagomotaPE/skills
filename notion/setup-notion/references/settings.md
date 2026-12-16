# Shared user settings

On every invocation and after setup, reload global `~/.config/notion-skills/config.json` and the target repository's private `~/.config/notion-skills/repos/<host>/<owner>/<repo>.json`. Always use the supplied issue repository, even outside a checkout or inside another repository. Otherwise use the specified repository or current Git remote. Normalize GitHub SSH and HTTPS addresses to lowercase host, owner and repository, stripping a trailing slash and .git suffix. Use only safe path segments. Ask for the repository identity if ambiguous or required for local setup. Fall back to global settings alone only when no repository is known.

Treat missing files as empty. Stop on unreadable or malformed settings without overwriting them. Merge recursively by key, preferring repository values and inheriting every other global value. Use this effective configuration for validation and publication. For explicit global edits, validate global settings alone. Request only missing information or requested changes.

For changes, clarify global or repository scope before validation if unspecified. Patch only confirmed fields in that file. To restore inheritance, remove only the selected override key and validate the resulting effective settings before saving. To pin a value locally, explicitly store it even if it equals today's global value. Ask if intent is unclear. Never copy unrelated inherited values. Show which values are inherited and which are local. Recompute and report the effective result, including overrides that mask global edits.

Use UTF-8 JSON with up to three top-level objects. Store only these settings:

- `workspace`, `projects.source` and `specs.source` hold verified references such as `{"id":"..."}` or a unique canonical resource URL or path when no usable ID exists.
- `projects.properties` and `specs.properties` map the keys in [validation](validation.md) to references such as `{"id":"..."}` or `{"name":"Ticket link","type":"url"}` within the source. Replace each reference as a unit.

Keep both files private, outside skill distributions and version control. Exclude credentials, personal data, content, unneeded links and snapshots of options or defaults.

Show the destination, selected resources and mappings. For validation only, report findings without writing. For setup, confirm the proposed settings, then save locally and read back to verify. Report the path and outcome. If persistence fails, identify what remains unsaved and preserve previous settings.

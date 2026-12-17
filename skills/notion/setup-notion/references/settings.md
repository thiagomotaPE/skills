# Shared user settings

## Resolve scope

On invocation and after setup reload the needed files under private `~/.config/notion-skills/`, outside the installation and version control. Only setup-notion writes them.

- `config.json` holds global settings including the sole active workspace.
- `repos/<host>/<owner>/<repo>.json` holds individual overrides. Always use the **issue repository**, even in another checkout. Otherwise use the specified repository or current Git remote. Normalize SSH and HTTPS addresses to lowercase host, owner and repository, stripping trailing slashes and a final `.git`. Require safe single path segments. Ask when ambiguous or needed for repository scope.

Clarify edit scope before validation. For global work validate global settings alone. For repository work and publication, overlay the target overrides on global settings, replacing each source, property or behavior as a unit. Show effective choices with their origins. Pin even an equal value when requested. Remove only the requested override to restore inheritance. Never copy unrelated inherited values. Validate the proposed result for the requested modules and dependencies before saving. For global changes inspect private overrides for affected keys and warn which repositories mask the change before confirmation. Flag any gaps in that check.

## Format

Use UTF-8 JSON with integer `version` 2 and only the confirmed entries needed. Example global file:

```json
{
  "version": 2,
  "workspace": {"id": "W"},
  "specs": {
    "source": {"id": "S", "workspace": {"id": "W"}},
    "properties": {
      "title": {"id": "T", "source": {"id": "S", "workspace": {"id": "W"}}},
      "issue": {"name": "Ticket link", "type": "url", "source": {"id": "S", "workspace": {"id": "W"}}}
    }
  }
}
```

Use the same module shape for `projects` and `tasks`. For task relations include a verified `target` source reference (same shape as `source`) inside the property binding. Keep Tasks independent of Specs settings. Existing installations need no Tasks entry. Use [verified references](resources.md), including a unique `url` or `path` when an ID is unavailable. Use [property keys](validation.md) and individually confirmed optional mappings. Store per-field behavior under `specs.behaviors` by mapping key with `mode`, a verified property reference and only a permitted fixed `value` when applicable. For optional fields, an explicit `{"disabled":true}` in place of a mapping suppresses inheritance until removed. Exclude credentials, personal data, content, schemas, option lists, templates, sections and language preferences. If a value cannot be stored safely, offer to ask at use time.

## Changes of context

Switch workspace only via global setup. Keep untouched entries bound to their original workspace, source and property, including in partially updated files. These nested references record identity only. Never activate another workspace through an override. On use, verify each required binding against its effective parent. If stale or uncertain, identify the affected key and offer partial setup to rebind or remove it. Never silently inherit around it or match by name across contexts. Unaffected modules and compatible repositories continue.

## Load and save

Treat only confirmed absence as empty. For any required unreadable, malformed or unsupported file, stop and identify the path for repair or restoration. Never overwrite, ignore or bypass it with another scope or temporary settings.

For recognized unversioned files from the previous release, resolve `workspace.id`, module `sourceId` and property IDs in their original context. Verify bindings before use, asking when uncertain. Explain that `specs.templateId` and `specs.sections` are obsolete and never apply them. Offer conversion through setup only. Show every conversion and removal for confirmation. Leave the original intact unless all retained entries can be safely represented and verified.

For validation only report findings without writing. Otherwise show scope, path, before/after changes, effective result and limits. Obtain separate confirmation per [interaction](interaction.md). Stage only approved changes privately alongside the file. Verify the staged JSON and check the original is unchanged before atomic replacement. Retain the previous state until rereading and comparing the saved result. On failure preserve or restore the original, including prior absence. Report the verified outcome and unsaved changes.

If safe persistence is unavailable, explain why and offer settings for this conversation only. Apply the same scope, validation, summary and separate confirmation before use. Retain confirmed changes in conversation, applying them within their scope after each reload, including on return to the caller. Never write them automatically or assume they survive a new session.

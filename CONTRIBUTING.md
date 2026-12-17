# Contributing

Use [GitHub Issues](https://github.com/thiagomotaPE/skills/issues/new/choose)
to report a bug or propose a skill. Search for related issues first. For a
new skill, explain when a user would choose it over an existing one. Fork the
repository and branch from `main`.

## Add a skill

1. Choose a category and create `skills/<category>/<name>/SKILL.md`. Use a
   unique lowercase name with hyphens. Match the directory name in the YAML
   front matter and describe when the agent should use the skill.

   ```markdown
   ---
   name: inspect-notion
   description: Use when asked to check a Notion destination without publishing.
   ---

   # Inspect a Notion destination

   ## Dependencies

   Requires setup-notion from the same release and read access through the
   Notion connector.
   ```

2. Write instructions and references in English. Specify inputs, steps,
   language behavior, results and approval boundaries. Under Dependencies,
   list required skills, relative paths to shared files, connectors and
   permissions. Explain how to restore missing dependencies before any write.
   Reuse the shared rules in `setup-notion` for Notion configuration.
3. Include the skill in the plugin and update affected installer manifests
   and selective installation examples. Check discovery in a clean profile.
4. Update the same category in `README.md` and `README.pt-BR.md`. Give the
   English and Brazilian Portuguese entries equivalent descriptions, sample
   requests, prerequisites and links to the skill.
5. Add a reproducible scenario under `tests/`. Use disposable profiles and
   simulated connectors. Demonstrate a successful request and a failure
   such as a missing dependency. Record expected and observed results,
   including side effects. Run `node --test` and the relevant manual scenarios.

## Commits and review

Use Conventional Commits for commits and the pull request title. The release
increment follows the impact of the change.

| Impact | Example |
| --- | --- |
| Patch | `fix(notion): restore a missing setup reference` |
| Minor | `feat(notion): add read-only destination inspection` |
| Major | `feat(notion)!: require a new configuration format` |

For a breaking change, explain the migration in a `BREAKING CHANGE:` footer.

Open a pull request against `main`, link the issue and provide the validation
results. Remove credentials, private URLs and personal data from examples
and logs. Address feedback and wait for checks to pass. **Thiago Mota, the
maintainer, must approve the contribution before merge**, even when all
automated checks pass.

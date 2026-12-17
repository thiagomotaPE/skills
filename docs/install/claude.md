# Claude Code

[Português do Brasil](claude.pt-BR.md) · [Claude Code marketplaces](https://code.claude.com/docs/en/discover-plugins)

Use one installation channel. Move any manual copies of these three skills out of ~/.claude/skills and project .claude/skills directories. Keep ~/.config/notion-skills intact, including repository overrides. No Notion credentials are required to install.

```sh
claude plugin marketplace add thiagomotaPE/skills
claude plugin install thiagomotape-skills@thiagomotape
claude plugin details thiagomotape-skills@thiagomotape
```

Start a new session. Check for one each of `/thiagomotape-skills:setup-notion`, `/thiagomotape-skills:create-notion-spec` and `/thiagomotape-skills:create-notion-task`. If a shared reference is missing, reinstall the whole plugin and restart before retrying.

## Update

Review [releases](https://github.com/thiagomotaPE/skills/releases), run both commands and restart Claude Code.

```sh
claude plugin marketplace update thiagomotape
claude plugin update thiagomotape-skills@thiagomotape
```

## Verification

Claude Code 2.1.341 validated both manifests, installed from an absolute local marketplace path in a disposable profile and listed all three skills once. Update reported 1.0.0 current. With TEST_CLAUDE=1, `node --test tests/claude.test.mjs` also verified discovery and rejection of a numeric plugin name.

Pending after publication on main: repeat the GitHub commands in a clean profile, then follow the [first install scenario](../../tests/9.md) with simulated connectors. Check both previews read setup-notion references, resume the same issue after partial setup and cancel with zero external writes. Compare global and repository configuration files byte for byte after upgrading to a newer release and restarting.

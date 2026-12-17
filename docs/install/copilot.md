# GitHub Copilot CLI and VS Code

[Português do Brasil](copilot.pt-BR.md) · [Copilot CLI](https://docs.github.com/copilot/concepts/agents/copilot-cli/about-cli-plugins) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-plugins)

Choose one route. VS Code can detect plugins installed by Copilot CLI. Move manual copies out of personal and workspace skill directories (including `.github/skills`, `.agents/skills` and `~/.copilot/skills`). Keep `~/.config/notion-skills/` and its repository overrides. Installation requires no Notion credentials.

## Copilot CLI

```sh
copilot plugin marketplace add thiagomotaPE/skills
copilot plugin install thiagomotape-skills@thiagomotape
copilot plugin list
```

For updates from main, review [releases](https://github.com/thiagomotaPE/skills/releases), then run

```sh
copilot plugin marketplace update thiagomotape
copilot plugin update thiagomotape-skills@thiagomotape
```

## VS Code

In the Command Palette, run **Chat: Install Plugin from Source**. Enter `thiagomotaPE/skills`, review the source and install `thiagomotape-skills`. If prompted to choose a marketplace, select `thiagomotape`. Check **Agent Customizations → Plugins**. For updates from main, review releases and run **Chat: Update Plugins** in an active Copilot chat after sending a message. Without sign-in, repeat **Chat: Install Plugin from Source** with the same source.

## Verification

Start a new session. Check for one each of `setup-notion`, `create-notion-spec` and `create-notion-task`. If references are missing, reinstall the entire plugin through the same channel before retrying.

Both routes use the [Claude format](https://code.visualstudio.com/docs/agents/reference/agent-plugin-reference) in `.claude-plugin/`. Copilot CLI 1.0.126 installed three skills and updated from an isolated Git fixture, preserving both configuration files. To repeat, set `TEST_COPILOT` to the native CLI executable path and run `node --test tests/copilot.test.mjs`. In VS Code 1.151.0, Git redirected the GitHub source to a local fixture. Installation and reinstallation without sign-in showed one plugin and three skills. Reinstallation upgraded 1.0.1 to 1.0.2 and preserved both settings files. **Chat: Update Plugins** was unavailable without an active chat.

Pending after publication on main, including editor installation and update, repeat each route in a separate clean profile without connector credentials. Follow the [first installation scenario](../../tests/9.md) with simulated connectors. Confirm each preview reads shared references, resumes the same issue after partial setup and cancels with zero external writes. Save the global and repository files, update to a newer release, restart and compare both byte for byte. Repeat discovery and both previews.

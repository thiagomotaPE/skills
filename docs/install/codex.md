# Codex CLI

[Português](codex.pt-BR.md) · [OpenAI plugin guide](https://developers.openai.com/codex/plugins/build)

## Install from GitHub

Use Git and a Codex CLI with `codex plugin` (tested with 0.178.0). To migrate, move manual copies of `setup-notion`, `create-notion-spec` and `create-notion-task` out of user and project skill directories first. Keep a backup outside discovery paths and leave `~/.config/notion-skills/` intact. Use one installation channel per agent.

```sh
codex plugin marketplace add thiagomotaPE/skills --ref main
codex plugin add thiagomotape-skills@thiagomotape
codex plugin list --marketplace thiagomotape
```

Look for Thiago Mota’s plugin marked installed and enabled. Start a fresh session and check `/skills` for one of each name above under `thiagomotape-skills`. Installation needs no Notion credentials. For previews, connect GitHub and Notion and approve only the required setup. Publication requires separate approval.

## Update or repair

Check [releases](https://github.com/thiagomotaPE/skills/releases), refresh main and reinstall the whole plugin to restore missing setup references.

```sh
codex plugin marketplace upgrade thiagomotape
codex plugin add thiagomotape-skills@thiagomotape
codex plugin list --marketplace thiagomotape
```

Restart, check the version and skills, then retry the same issue. Keep global settings and repository overrides in place.

## Verification

With Node 24 and `TEST_CODEX=1`, run `node --test tests/codex.test.mjs`. Passed locally on Windows with CLI 0.178.0. A disposable local marketplace installed and refreshed the plugin without credentials. Codex listed all three skills once, their shared publication rules were readable and both settings fixtures survived.

Pending after merge to main — repeat the commands above in a disposable profile against GitHub. Use [mock connectors](../../tests/29.md) and the [first installation scenario](../../tests/9.md). Request a spec preview, approve only setup and check that the same issue resumes. Seed its business spec in the mock, then request a task preview from a child issue. Check shared reference reads, cancel both previews and verify zero external writes. Update and repeat in a new session with the same settings.

# Gemini CLI

[Português do Brasil](gemini.pt-BR.md) · [Agent Skills](https://geminicli.com/docs/cli/skills/)

Install Git and Gemini CLI. Choose one channel for Gemini. Move manual copies of the three skills outside the user and workspace `.gemini/skills` and `.agents/skills` directories. Keep `~/.config/notion-skills/` and its repository overrides intact. Installation needs no Notion credentials.

```sh
gemini skills install https://github.com/thiagomotaPE/skills.git --path skills/notion
gemini skills list
```

Review the source and approve installation of all three skills. Check for one entry each for `setup-notion`, `create-notion-spec` and `create-notion-task`. Start a new session. Both publishers read shared files in `setup-notion/references/`.

## Update or repair

Review [releases](https://github.com/thiagomotaPE/skills/releases). Repeat the commands above to reinstall the category from the default branch (`main`). Confirm replacement, restart Gemini and retry the original request. Use the same procedure if a shared file is missing.

## Verification

Gemini CLI 0.74.0 installed and listed the trio without credentials in a disposable profile. Git redirected the documented URL to a local repository. Reinstallation restored a deleted validation reference and preserved global and repository settings byte for byte. To repeat, set `GEMINI_CLI` to the absolute path of `@google/gemini-cli/bundle/gemini.js` and run `node --test tests/gemini.test.mjs`.

Pending after publication on main: repeat from GitHub in a clean profile and follow the [first install scenario](../../tests/9.md) with simulated connectors. Verify that both previews read shared references, configure only the missing destinations and resume the same issue. Cancel each publication separately and check for zero external writes. Repeat after an update.

# Gemini CLI

[English](gemini.md) · [Agent Skills](https://geminicli.com/docs/cli/skills/)

Instale o Git e o Gemini CLI. Escolha um único canal para o Gemini. Mova as cópias manuais das três skills para fora das pastas `.gemini/skills` e `.agents/skills` do usuário e do projeto. Preserve `~/.config/notion-skills/` e seus ajustes por repositório. A instalação dispensa credenciais do Notion.

```sh
gemini skills install https://github.com/thiagomotaPE/skills.git --path skills/notion
gemini skills list
```

Confira a origem e aprove a instalação das três skills. Verifique se `setup-notion`, `create-notion-spec` e `create-notion-task` aparecem uma vez cada. Abra uma nova sessão. As duas skills de publicação leem arquivos compartilhados em `setup-notion/references/`.

## Atualização ou reparo

Confira as [releases](https://github.com/thiagomotaPE/skills/releases). Repita os comandos acima para reinstalar a categoria a partir da branch padrão (`main`). Confirme a substituição, reinicie o Gemini e repita o pedido original. Siga o mesmo procedimento se faltar um arquivo compartilhado.

## Verificação

O Gemini CLI 0.74.0 instalou e listou o trio sem credenciais em perfil descartável. O Git redirecionou a URL documentada para um repositório local. A reinstalação restaurou uma referência de validação removida e preservou a configuração global e os ajustes por repositório byte a byte. Para repetir, defina `GEMINI_CLI` com o caminho absoluto de `@google/gemini-cli/bundle/gemini.js` e execute `node --test tests/gemini.test.mjs`.

Após a publicação na main, falta repetir pelo GitHub em perfil limpo e seguir o [cenário de primeira instalação](../../tests/9.md) com conectores simulados. Verifique se ambas as prévias leem as referências compartilhadas, configuram apenas os destinos pendentes e retomam a mesma issue. Cancele cada publicação separadamente e confira que não houve tentativas de escrita externa. Repita após uma atualização.

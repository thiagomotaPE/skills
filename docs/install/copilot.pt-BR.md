# GitHub Copilot CLI e VS Code

[English](copilot.md) · [Copilot CLI](https://docs.github.com/copilot/concepts/agents/copilot-cli/about-cli-plugins) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-plugins)

Escolha um canal. O VS Code pode detectar os plugins instalados pelo Copilot CLI. Mova as cópias manuais para fora das pastas de skills pessoais e do projeto (incluindo `.github/skills`, `.agents/skills` e `~/.copilot/skills`). Preserve `~/.config/notion-skills/` e os ajustes por repositório. A instalação dispensa credenciais do Notion.

## Copilot CLI

```sh
copilot plugin marketplace add thiagomotaPE/skills
copilot plugin install thiagomotape-skills@thiagomotape
copilot plugin list
```

Para atualizar pela main, confira as [releases](https://github.com/thiagomotaPE/skills/releases) e execute os comandos abaixo.

```sh
copilot plugin marketplace update thiagomotape
copilot plugin update thiagomotape-skills@thiagomotape
```

## VS Code

Na paleta de comandos, execute **Chat: Install Plugin from Source**. Informe `thiagomotaPE/skills`, confira a origem e instale `thiagomotape-skills`. Se precisar escolher um marketplace, selecione `thiagomotape`. Confira em **Agent Customizations → Plugins**. Para atualizar pela main, confira as releases e execute **Chat: Update Plugins** em um chat ativo do Copilot após enviar uma mensagem. Sem login, repita **Chat: Install Plugin from Source** com a mesma origem.

## Verificação

Abra uma nova sessão. Confira se `setup-notion`, `create-notion-spec` e `create-notion-task` aparecem uma vez cada. Se faltarem referências, reinstale o plugin inteiro pelo mesmo canal antes de tentar de novo.

Os dois canais usam o [formato Claude](https://code.visualstudio.com/docs/agents/reference/agent-plugin-reference) em `.claude-plugin/`. O Copilot CLI 1.0.126 instalou três skills e atualizou o plugin por um repositório Git isolado, preservando os dois arquivos de configuração. Para repetir, defina `TEST_COPILOT` com o caminho do executável nativo e rode `node --test tests/copilot.test.mjs`. No VS Code 1.151.0, o Git redirecionou a origem do GitHub para um repositório local de teste. A instalação e a reinstalação sem login mostraram um plugin e três skills. A reinstalação atualizou a versão de 1.0.1 para 1.0.2 e preservou os dois arquivos de configuração. **Chat: Update Plugins** ficou indisponível sem um chat ativo.

Após a publicação na main, falta repetir cada canal em um perfil limpo separado e sem credenciais dos conectores, incluindo instalação e atualização pelo editor. Siga o [cenário de primeira instalação](../../tests/9.md) com conectores simulados. Confirme que cada prévia lê as referências compartilhadas e retoma a mesma issue após configuração parcial. Cancele e confirme zero gravações externas. Salve os arquivos global e do repositório, atualize para uma versão mais recente, reinicie e compare ambos byte a byte. Repita a descoberta e as duas prévias.

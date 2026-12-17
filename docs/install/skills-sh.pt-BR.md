# Instalação pelo skills.sh

[English](skills-sh.md) · [CLI e identificadores dos agentes](https://github.com/vercel-labs/skills)

Use Node.js com npx e Git no seu projeto. A instalação dispensa credenciais do
Notion. Escolha um canal por agente. Para migrar, mova as cópias manuais das
três skills para fora das pastas de skills do projeto e do usuário e desative
qualquer plugin duplicado. Preserve `~/.config/notion-skills/`, incluindo
`config.json` e `repos/`.

Troque `cursor` pelo identificador do seu agente. Liste as skills disponíveis
e instale o conjunto completo do Notion no projeto. Confirme a seleção se o
instalador pedir.

```sh
npx skills add thiagomotaPE/skills --list
npx skills add thiagomotaPE/skills -a cursor --skill setup-notion create-notion-spec create-notion-task
```

Para uma instalação menor, escolha **um** dos comandos abaixo. As duas skills de
publicação leem regras de `setup-notion/references/`. Inclua `setup-notion` mesmo
se já configurou o Notion. Também é possível instalar apenas a `setup-notion`.

```sh
# Specs
npx skills add thiagomotaPE/skills -a cursor --skill setup-notion create-notion-spec
# Tarefas
npx skills add thiagomotaPE/skills -a cursor --skill setup-notion create-notion-task
```

Reinicie o agente e confira se cada skill escolhida aparece uma vez. Para
atualizar a partir da main, consulte as [versões](https://github.com/thiagomotaPE/skills/releases)
e repita o comando de instalação no mesmo projeto. Se faltar uma referência
obrigatória, o agente deve identificá-la e parar antes de gravar. Reinstale
o conjunto completo em um único comando para obter a mesma versão de todos
os arquivos, recarregue as skills e retome a issue de origem.

## Verificação

O CLI skills 1.11.0 no Windows com Node 24 encontrou as três skills em uma
cópia local do repositório. As três seleções foram instaladas para o Cursor
em perfis limpos. A reinstalação restaurou o arquivo de validação ausente
e preservou a configuração global e os ajustes por repositório byte a byte.
Para repetir, defina `SKILLS_CLI` com o caminho absoluto de
`node_modules/skills/bin/cli.mjs` e execute `node --test tests/skills-sh.test.mjs`.

Pendente após a integração na main — execute os comandos do GitHub acima em um
projeto limpo e siga o [cenário de primeiro uso](../../tests/9.md) com conectores
simulados. Confira se as duas prévias leem as referências instaladas. Aprove só
a configuração necessária para cada issue, confira a retomada da mesma origem,
cancele ambas as prévias e verifique que não houve escritas externas. Repita
após retirar `setup-notion/references/validation.md` da instalação nesse perfil
descartável e restaurar o conjunto conforme descrito acima.

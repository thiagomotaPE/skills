# Claude Code

[English](claude.md) · [Marketplaces do Claude Code](https://code.claude.com/docs/en/discover-plugins)

Use um único canal de instalação. Mova as cópias manuais das três skills para fora de ~/.claude/skills e das pastas .claude/skills dos projetos. Preserve ~/.config/notion-skills, incluindo os ajustes por repositório. A instalação dispensa credenciais do Notion.

```sh
claude plugin marketplace add thiagomotaPE/skills
claude plugin install thiagomotape-skills@thiagomotape
claude plugin details thiagomotape-skills@thiagomotape
```

Abra uma nova sessão. Confira se aparecem uma vez cada `/thiagomotape-skills:setup-notion`, `/thiagomotape-skills:create-notion-spec` e `/thiagomotape-skills:create-notion-task`. Se faltar uma referência compartilhada, reinstale o plugin completo e reinicie antes de tentar novamente.

## Atualização

Consulte as [releases](https://github.com/thiagomotaPE/skills/releases), execute os dois comandos e reinicie o Claude Code.

```sh
claude plugin marketplace update thiagomotape
claude plugin update thiagomotape-skills@thiagomotape
```

## Verificação

O Claude Code 2.1.341 validou ambos os manifestos, instalou o plugin pelo caminho absoluto do marketplace local em um perfil descartável e listou cada uma das três skills uma vez. A atualização indicou que 1.0.0 já era a versão atual. Com TEST_CLAUDE=1, `node --test tests/claude.test.mjs` também verificou a descoberta e a rejeição de um nome numérico no manifesto.

Pendente após publicação na main: repita os comandos do GitHub em perfil limpo e siga o [cenário de primeira instalação](../../tests/9.md) com conectores simulados. Verifique a leitura das referências da setup-notion nas duas prévias, a retomada da mesma origem após configuração parcial e o cancelamento sem escritas externas. Compare os arquivos de configuração global e por repositório byte a byte após atualizar para uma versão mais recente e reiniciar.

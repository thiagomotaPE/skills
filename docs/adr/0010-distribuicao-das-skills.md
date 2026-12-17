# Distribuir as skills do Notion em conjunto

A coleção pode receber outras categorias, mas o plugin deve instalar juntas as três skills do Notion porque `create-notion-spec` e `create-notion-task` leem referências da `setup-notion` conforme a ADR-0009. Nos canais com seleção individual, as instruções devem explicar essa dependência e mostrar como instalar o conjunto completo.

## Escopo

Oferecer instalação pelo GitHub para Codex, Claude Code, GitHub Copilot, VS Code e Gemini CLI e pelo `skills.sh` para os demais agentes compatíveis. Manter o README principal em inglês e a versão em português em `README.pt-BR.md`, preservando o comportamento de idioma das skills.

## Identidade e evolução

Thiago Mota distribui a coleção de `thiagomotaPE/skills` como um único plugin, `thiagomotape-skills`, no marketplace `thiagomotape`. Quem atualizar o plugin também receberá as novas categorias. Quem preferir escolher skills poderá usar o `skills.sh`.

As atualizações partem da branch `main`, com versionamento semântico do plugin e validações automatizadas antes da integração.

## Primeiro uso

A instalação disponibiliza as skills sem exigir configuração do Notion. Quando faltar configuração, a skill oferece o ajuste necessário pela `setup-notion` e retoma o pedido após a configuração, mantendo a aprovação da publicação separada.

As duas versões do README apresentam a coleção, a instalação rápida por agente, o catálogo por categoria com descrições e exemplos, a configuração, a atualização e os links para a documentação detalhada.

## Estrutura e contribuições

Organizar as skills em `skills/<categoria>/<nome>/`, começando por `skills/notion/`. Atualizar as referências internas e adaptar os manifestos aos requisitos de cada instalador. Escrever instruções, descrições e referências em inglês, preservando os idiomas de interação e publicação.

Documentar em `CONTRIBUTING.md` como criar uma skill e propor mudanças. Fornecer modelos de issues e pull requests. O mantenedor aprova as contribuições.

## Validação e lançamento

Em cada pull request, usar GitHub Actions para validar estrutura e metadados das skills, manifestos, referências, dependências, descoberta pelos instaladores e consistência dos catálogos bilíngues. Testar a instalação em ambiente limpo nos canais que permitirem automação.

Começar pela versão `1.0.0`. Usar Conventional Commits para automatizar o versionamento, o changelog e as releases. Correções incrementam a versão de patch, funcionalidades compatíveis incrementam a versão menor e mudanças incompatíveis incrementam a versão maior.

Priorizar a instalação pública diretamente pelo GitHub. A submissão a catálogos oficiais de terceiros fica para uma etapa posterior.

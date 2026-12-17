# Skills de Thiago Mota para agentes

[English](README.md)

Transforme uma issue do GitHub em uma spec de negócio no Notion e suas sub-issues diretas em tarefas vinculadas. Revise as mudanças antes de cada publicação. O GitHub continua sendo a fonte oficial dos requisitos.

## Instalação

Escolha **um canal por agente**. A instalação dispensa credenciais do Notion. Para migrar, guarde as cópias manuais fora das pastas de skills do usuário e do projeto e desative plugins duplicados. Preserve `~/.config/notion-skills/`. Consulte os pré-requisitos, a verificação e a atualização no guia do seu agente.

| Agente e guia | Instalação rápida |
| --- | --- |
| [Codex CLI](docs/install/codex.pt-BR.md) | `codex plugin marketplace add thiagomotaPE/skills --ref main`<br>`codex plugin add thiagomotape-skills@thiagomotape` |
| [Claude Code](docs/install/claude.pt-BR.md) | `claude plugin marketplace add thiagomotaPE/skills`<br>`claude plugin install thiagomotape-skills@thiagomotape` |
| [GitHub Copilot CLI](docs/install/copilot.pt-BR.md) | `copilot plugin marketplace add thiagomotaPE/skills`<br>`copilot plugin install thiagomotape-skills@thiagomotape` |
| [VS Code](docs/install/copilot.pt-BR.md) | `Chat: Install Plugin from Source` → `thiagomotaPE/skills` → instale `thiagomotape-skills` |
| [Gemini CLI](docs/install/gemini.pt-BR.md) | `gemini skills install https://github.com/thiagomotaPE/skills.git --path skills/notion` |
| [skills.sh](docs/install/skills-sh.pt-BR.md) (outros agentes) | `npx skills add thiagomotaPE/skills -a cursor --skill setup-notion create-notion-spec create-notion-task` |

No skills.sh, troque `cursor` pelo identificador do agente. As duas skills de publicação leem [regras compartilhadas](skills/notion/setup-notion/references/) da `setup-notion`. Inclua essa dependência mesmo se escolher apenas uma delas. Reinicie o agente e confira se cada skill aparece uma única vez. Se faltar uma referência, interrompa antes de gravar, reinstale as três skills da mesma versão, recarregue e repita o pedido original.

**Instalação manual** — Baixe ou clone este repositório. Copie as pastas completas `setup-notion`, `create-notion-spec` e `create-notion-task` de [skills/notion/](skills/notion/) lado a lado para o diretório de skills do usuário reconhecido pelo agente. Inclua todos os `SKILL.md` e todo o conteúdo de `setup-notion/references/`. Recarregue e confira os três nomes. Para atualizar, substitua as três pastas juntas a partir da mesma revisão da `main`.

## Catálogo

### Notion

Substitua o repositório e os números de exemplo pelos seus.

| Skill | Finalidade | Exemplo de pedido |
| --- | --- | --- |
| [setup-notion](skills/notion/setup-notion/SKILL.md) | Escolher o workspace e mapear propriedades globalmente ou por repositório. | Use setup-notion para configurar apenas Tasks em loja/app. |
| [create-notion-spec](skills/notion/create-notion-spec/SKILL.md) | Conferir a prévia de criação ou atualização de uma spec de negócio. | Use create-notion-spec para mostrar a prévia de https://github.com/loja/app/issues/17 em inglês. |
| [create-notion-task](skills/notion/create-notion-task/SKILL.md) | Conferir uma tarefa ou o lote das sub-issues diretas da spec. | Em loja/app, use create-notion-task #17 para mostrar a prévia de todas as tarefas da spec. |

## Primeira prévia

Autentique os conectores do GitHub e do Notion pelo agente. Para tarefas, permita também ler as relações entre a issue e suas sub-issues diretas no GitHub.

Experimente o exemplo de spec. Se faltar configuração, aceite o setup apenas do workspace e de Specs. **Confirme só a configuração** para retomar a mesma issue. A publicação exige aprovação separada. Cancele na prévia para encerrar sem publicar. As tarefas mantêm título e conteúdo em português.

As perguntas seguem de Q1 em diante, inclusive ao passar pelo setup parcial. Responda em texto livre, por letra quando inequívoca ou por identificador, como `Q2 b`. Você pode responder em partes, pedir mais opções, buscar ou informar um valor para validação. Aceitar sugestões em grupo vale só para a rodada atual. Confirme, ajuste ou cancele a configuração e a publicação separadamente.

A prévia e a publicação da spec seguem o idioma da conversa. Peça “publique em francês” para revisar o texto em francês e continuar a conversa em português. A escolha vale só para essa operação.

## Requisitos dos conectores

- **Setup** requer leitura do workspace e dos recursos escolhidos no Notion. Para Specs, confira a fonte, o esquema, o título gravável e a propriedade gravável que aceita consulta pela URL completa da issue. Verifique a relação com Projetos apenas se usar o vínculo.
- **Prévia** requer leitura da issue no GitHub e consulta completa pela URL na fonte. Para criar, identifique o padrão atual. Para atualizar, leia a página publicada e seus blocos aninhados.
- **Criação** requer gravar a URL junto com a nova página. Com padrão em branco confirmado, insira a estrutura da issue. Com padrão estruturado, o conector deve ler e aplicar o modelo nativo.
- **Edição** exige alterações localizadas que preservem conteúdo incorporado. Releia a página para verificar o resultado. A atualização independe do modelo atual.
- **Compartilhamento da spec** requer consultar a visibilidade do repositório e todos os comentários da issue no GitHub. Para publicar o link de retorno, permita também comentar.

## Atualização

Consulte as [notas de versão](https://github.com/thiagomotaPE/skills/releases) e siga os passos de atualização do guia do seu agente para receber as mudanças da `main`. As atualizações do plugin incluem novas categorias. Reabra o agente e valide os mapeamentos salvos antes de repetir a prévia.

## Configuração

Peça “Configure apenas Tasks em loja/app” ou “Configure Specs e Tasks globalmente”. Em Tasks, mapeie título, URL consultável da sub-issue e relação com a fonte de Specs. Projeto, categoria, status, número e datas do GitHub são opcionais. A relação de projeto deve apontar para a mesma fonte usada pela spec. [Configurar apenas Tasks](tests/29.md) mantém Specs intacta.

Antes de publicar tarefas, configure a busca da spec pela URL da issue e, se necessário, o vínculo de projeto em Specs. Publique a spec de negócio com `create-notion-spec` se ainda não existir. Em loja/app, peça “Use create-notion-task #17” para as sub-issues diretas da spec ou informe o número de uma sub-issue para tratar só ela. Confira a prévia antes de aprovar. Specs continua disponível sem Tasks.

Peça “Use setup-notion para configurar o Notion no escopo global”. Por padrão, configure o workspace e Specs. Informe nomes ou links se quiser. Para bases homônimas, confira os caminhos e as propriedades. Se houver várias fontes, escolha a que receberá as specs. Uma visualização pode mostrar apenas parte da fonte.

Bastam um título gravável e uma propriedade de URL ou texto que permita gravar e consultar a URL completa da issue. Um link no corpo não basta. Confira todos os mapeamentos antes de confirmar. Projetos é opcional e requer uma relação com a fonte correta e um campo que identifique o repositório.

Na verificação de leitura, o conector identificou o workspace, a relação e o padrão estruturado da fonte. O esquema mostrou nomes e tipos sem IDs individuais. A contagem SQL pela URL completa da issue, usando o nome da propriedade, retornou zero correspondências. Não foram verificadas permissões de escrita, gravação por nome nem a representação de um padrão em branco. Veja também os [cenários simulados](tests/2.md).

A [configuração privada](skills/notion/setup-notion/references/settings.md) usa JSON versionado fora da instalação e do Git. A configuração global fica em `~/.config/notion-skills/config.json`. Peça “Use setup-notion para fixar apenas a propriedade Fonte para a URL da issue em loja/app”. Apenas esse ajuste fica em `~/.config/notion-skills/repos/github.com/loja/app.json`, mesmo trabalhando em outro repositório. Peça para removê-lo e voltar a herdar o valor global. Confira a origem das escolhas e os ajustes que ocultam alterações globais. Para conferir sem salvar, peça “Valide apenas Specs em loja/app”.

Troque o único workspace pelo setup global. Ajustes antigos ficam guardados até que você precise corrigir ou remover os incompatíveis. Para mudar o modelo, altere o padrão no Notion. Ao atualizar uma instalação antiga, revise a conversão proposta antes de confirmar. Se um arquivo estiver ilegível, restaure-o ou corrija-o antes de continuar. Sem armazenamento persistente, confirme a configuração temporária para a conversa atual e repita o setup em outra sessão. Veja os [cenários de configuração](tests/3.md).

## Publicação

Substitua os dados fictícios nos pedidos abaixo.

| Situação | Pedido ao agente |
| --- | --- |
| Qualquer repositório acessível | Use create-notion-spec https://github.com/loja/app/issues/17 |
| Dentro do repositório loja/app | Use create-notion-spec 17 |
| Após o to-spec de Matt Pocock publicar uma única issue de spec na mesma conversa | Use create-notion-spec |

Na criação, confira o padrão atual da fonte na prévia. Com página em branco confirmada, o texto segue a ordem e a hierarquia da issue. Com modelo estruturado, a skill mantém os cabeçalhos e a apresentação e substitui apenas exemplos e marcadores claros na nova página. Indique o que preservar em caso de dúvida e decida sobre trechos sem área correspondente. Se o padrão mudar após a aprovação, revise a nova prévia. A aplicação e a preservação visual foram tratadas em [cenários simulados](tests/19.md), sem escrita real.

Issues escritas à mão funcionam mesmo sem seções. Em caso de dúvida, forneça a URL da issue. A skill relê o título e o corpo completos no GitHub e usa apenas critérios de aceite explícitos. Comentários, sub-issues e rascunhos não acrescentam requisitos. Peça ajustes de redação na prévia. Para mudar uma regra ou decisão, peça ao responsável que atualize a issue e avise a skill para reler a fonte.

Se configurar Projetos, a skill compara o repositório da issue com os endereços em SSH ou HTTPS, ignorando a barra final e o sufixo `.git`. Confira a correspondência única ou escolha entre várias pelos links. Se nenhuma corresponder, pesquise ou informe um link da fonte correta. Só prossiga sem vínculo por escolha explícita quando permitido.

A gestão é opcional. No setup, escolha por propriedade se deseja preservar o valor inicial, responder na criação, revisar uma sugestão ou usar um valor fixo.

Para campos mapeados sem comportamento definido, a criação sugere o Status inicial, a Categoria pelo conteúdo e a Prioridade pelo impacto. Para Prazo, informe uma data ou escolha deixar em branco. Os demais campos sem comportamento mantêm o valor inicial. Esses padrões valem também para mapeamentos antigos, dispensam novo setup e não alteram suas configurações.

As perguntas pendentes desses quatro campos vêm juntas. Só aparecem opções atuais de cada propriedade. Sem evidência para uma sugestão, escolha diretamente. Aceitar as sugestões não responde à pergunta de Prazo. Confira os valores iniciais e as mudanças na prévia e aprove a publicação separadamente. Se uma opção fixa desaparecer, corrija a configuração, desative o campo ou omita-o nessa execução quando possível.

A skill procura a URL completa da issue até a última página de resultados da fonte escolhida, mesmo que o título ou o Projeto tenha mudado. Outras fontes são independentes. Uma consulta interrompida ou incompleta bloqueia a criação. Se houver correspondências, confira os links e escolha comparar, atualizar ou cancelar. Em caso de duplicatas, indique a página desejada.

Na atualização, vale a estrutura da página publicada, mesmo que o modelo atual esteja inacessível. Para cada conflito, inclusive dentro de blocos aninhados, escolha manter, substituir ou ajustar o trecho. A prévia destaca o que continuará diferente da issue.

Após aprovação, a skill altera apenas os trechos e propriedades autorizados e confere o resultado. Preserva dados de gestão, contribuições mantidas, comentários e suas âncoras, tarefas e visualizações vinculadas. Se faltar edição localizada segura, a atualização para antes de gravar. Sem mudanças relevantes, a página fica intacta.

Revise a origem, o projeto, as propriedades e o conteúdo na prévia. Peça ajustes, cancele ou aprove explicitamente para gravar. Você receberá o link da página verificada. Em repositório privado, a skill comenta o link uma única vez. **Em repositório público, compartilhar o link exige autorização separada.**

## Solução de problemas

- **Configuração ausente ou incompatível** — Aceite o setup oferecido para retomar a mesma issue. Confira acessos, links, tipos e destino da relação.
- **Padrão desconhecido ou indisponível** — Confira o padrão na fonte do Notion e se o conector consegue identificá-lo e aplicá-lo. A criação fica suspensa até a correção. Uma página temporariamente vazia pode estar carregando o modelo.
- **Publicação interrompida** — Se o modelo demorar, a skill pausa e informa o link conhecido. Peça para retomar e forneça os links da issue e da página se necessário. A skill confere a mesma página e completa apenas o que falta. Mudanças materiais, inclusive de idioma, ou falta da prévia aprovada exigem nova aprovação.
- **Comentário pendente** — Guarde o link verificado mesmo se o envio falhar. Peça “retome apenas o comentário”. Sem regravar o Notion, a skill confere o vínculo da página com a issue, a visibilidade e todos os comentários. Se a visibilidade for desconhecida ou a consulta estiver incompleta, o envio fica pendente. Um link para a mesma página em outro formato já conta como compartilhamento. As permissões permanecem intactas.
- **Resposta de criação perdida** — Uma busca vazia pode refletir atraso. Aguarde a identificação segura da página ou evidência independente de que a criação falhou antes de tentar novamente. Os [cenários de publicação](tests/7.md) usam simulações. A escrita da URL na criação, a aplicação assíncrona e a edição localizada ainda precisam de validação no conector em ambiente isolado com autorização específica.

Para experimentar sem usar dados reais, siga o [roteiro de verificação isolada](tests/9.md).

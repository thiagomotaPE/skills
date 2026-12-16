# Integração com o Notion — requisitos consolidados

As decisões Q1–Q67 descrevem o comportamento pretendido para revisão antes de `to-spec`. A implementação, o README e os roteiros atuais ainda refletem o fluxo anterior.

## Problema e objetivo

O setup atual exige IDs de propriedades que o conector observado não expõe no esquema. As duas skills pressupõem português brasileiro, uma base de Projetos, campos de gestão e seções fixas. A publicação ainda deriva critérios de aceite ausentes da issue. Esses pressupostos impedem o uso de destinos válidos e podem alterar o significado ou a apresentação da spec.

O objetivo é publicar uma versão fiel e acessível da issue em estruturas existentes de diferentes equipes. A issue determina o conteúdo, o padrão vigente no Notion orienta a criação e a página existente orienta a atualização. O usuário decide ambiguidades e aprova as escritas previstas.

## Fluxos e responsabilidades

### Configurar ou validar com setup-notion

1. Verificar conexão e capacidades de leitura. Identificar o workspace conectado ou apresentar os acessíveis quando a integração permitir. Resolver ambiguidades antes de configurar um único workspace.
2. Carregar a configuração privada. Para o repositório da issue, aplicar ajustes específicos sobre os valores globais compatíveis. Mostrar origem e escopo das alterações. Não sobrescrever arquivos ilegíveis.
3. Oferecer nomes ou links, descobrir candidatos e inspecionar os selecionados. Distinguir base, fonte e visualização. Se houver várias fontes plausíveis, pedir a escolha. Conferir tipos, opções, destinos das relações, padrão vigente e áreas preenchíveis.
4. Sugerir mapeamentos e comportamentos, resolver dúvidas e mostrar o resumo. Validar sem gravar quando solicitado. Para salvar, obter confirmação, persistir apenas as mudanças aprovadas e conferir o resultado. O Notion permanece em leitura durante o setup.

### Publicar com create-notion-spec

1. Resolver a URL explícita, o número no repositório atual ou a única issue publicada por `to-spec` nesta conversa. Na dúvida, pedir a referência. Reler título e corpo completos no GitHub. Interromper se a leitura falhar.
2. Resolver o destino pelo repositório da issue, inclusive fora do checkout. Validar dependências e, se necessário, chamar o setup parcial. Consultar a referência à issue antes de escolher criação ou atualização.
3. Para criar, conferir o padrão atual, Projeto quando configurado e propriedades opcionais. Para atualizar, ler a página e seus blocos, preservar os dados de gestão e revisar conflitos. Não exigir o modelo de criação para editar uma página existente.
4. Mostrar a prévia completa com operação, origem, destino, propriedades e texto na ordem aplicável. Permitir ajustes ou cancelamento. Após aprovação explícita, revalidar a origem e o destino e repetir a busca antes de criar.
5. Criar uma única página com a URL da issue na própria solicitação. Se houver modelo estruturado, aguardar sua aplicação antes de preencher. Em atualização, editar somente diferenças aprovadas na página escolhida. Nunca substituir o corpo inteiro para contornar uma limitação.
6. Reler a página, conferir conteúdo e estrutura preservada, devolver o link e tratar o comentário no GitHub separadamente. Em falha parcial, informar etapas concluídas, incertas e pendentes, com links conhecidos.

## Evidências e limites da investigação

| Evidência | Consequência |
|---|---|
| Na sessão de leitura, a conexão retornou nome e ID do workspace. A pesquisa encontrou a base e a consulta revelou a fonte, propriedades, tipos, relações e modelo padrão com ID. | Não presumir enumeração completa de workspaces nem de recursos acessíveis. |
| O esquema observado não trouxe IDs individuais de propriedades. Uma consulta SQL de leitura usando o nome exato da propriedade URL retornou resultado. | Resolver nomes no esquema atual e verificar o contrato de cada operação. O sucesso dessa leitura não comprova permissões de escrita. |
| A leitura do modelo revelou títulos, exemplos, toggles, callout, divisores e base incorporada, sem seção de aceite. | Preservar blocos e hierarquia. Não interpretar toda a página como texto substituível. |
| A interface expõe criação com modelo, edição localizada e acompanhamento assíncrono. Nenhuma escrita foi executada. | Ainda é preciso testar preservação de blocos, conclusão do modelo e representação do padrão em branco pelo conector. |

A API oficial documenta [listagem de modelos](https://developers.notion.com/reference/list-data-source-templates), [aplicação assíncrona](https://developers.notion.com/guides/data-apis/creating-pages-from-templates) e [limites da pesquisa](https://developers.notion.com/reference/search-optimizations-and-limitations). As capacidades devem ser verificadas no conector em uso.

## Como ler as decisões

As regras de negócio e os cenários abaixo complementam os fluxos. Q29 esclarece Q21 e Q25. Q31 delimita Q7 para página em branco. Q65 trata a indisponibilidade de persistência em Q14. Q60 distingue aprovação da página e autorização para compartilhar o link. Os exemplos de nomes de campos são ilustrativos.

## Rodada 1 — Decisões aprovadas

- **Q1 (a)** — O vínculo com Projeto é opcional. Quando configurado, deve ser usado. Sem esse mapeamento, a publicação ocorre diretamente na base de specs.
- **Q2 (a)** — As únicas propriedades obrigatórias são título e referência consultável à issue de origem. As demais são opcionais e configuráveis. Ver [ADR 0005](adr/0005-destino-de-specs.md).
- **Q3 (a)** — O modelo nativo deve conter áreas identificáveis que possam ser preenchidas com segurança. O mapeamento considera o significado do conteúdo, sem exigir nomes ou um conjunto fixo de seções. Ver [ADR 0004](adr/0004-modelo-nativo.md).

## Cenários derivados

- Uma base com título e referência consultável, sem Projetos, Tasks ou dados de gestão, passa na validação de propriedades.
- Uma referência presente apenas no corpo da página não satisfaz Q2.
- Um modelo com uma única área de detalhamento pode ser compatível. Um modelo estruturado sem área segura não atende a Q3. Para o padrão em branco, ver Q29 a Q31.

## Rodada 2 — Decisões aprovadas

- **Q4 (a)** — Aceitar URL ou texto se o conector permitir gravar e consultar a URL canônica completa da issue na propriedade escolhida.
- **Q5 (b)** — Sem seção diretamente equivalente, perguntar ao usuário antes de decidir o destino do conteúdo. Mesmo que outra seção pareça adequada, a skill só pode sugeri-la. Não criar seções nem omitir informações por conta própria.
- **Q6 (a)** — Quando faltar informação na issue, manter a seção vazia, removendo da página criada apenas exemplos e placeholders reconhecidos com segurança como substituíveis. Preservar estrutura e conteúdo permanente. Em caso de dúvida, preservar e perguntar.
- **Q7 (a)** — Nunca derivar critérios de aceite. Em modelo estruturado, só publicar critérios explícitos na issue quando houver área correspondente no modelo. Para o padrão em branco, ver Q31.

## Cenários da rodada 2

- Uma propriedade de texto que aceita a URL completa, mas não permite consultá-la, não atende a Q4.
- Sem seção equivalente a decisões de teste, perguntar antes de usar decisões de implementação, mesmo que a sugestão pareça óbvia.
- Sem observações na issue, retirar apenas o placeholder reconhecido na página criada. Preservar o callout, o título, a cor e o ícone.
- Uma seção de aceite no modelo não autoriza gerar critérios a partir das histórias de usuário.

## Rodada 3 — Decisões aprovadas

- **Q8 (a)** — No início da descoberta, oferecer explicitamente a opção de informar nomes ou links para direcionar a busca. A opção continua disponível durante o fluxo. Sem essas indicações, prosseguir com a descoberta progressiva, inspecionando primeiro os candidatos relevantes. Não presumir que a busca é exaustiva.
- **Q9 (a)** — No primeiro setup sem escopo explícito, configurar workspace e Specs. Oferecer Projetos quando houver relação relevante ou interesse expresso. Respeitar pedidos de configuração parcial, alteração ou validação sem gravação.
- **Q10 (a)** — Sugerir a finalidade das bases combinando os metadados disponíveis, incluindo nome, descrição, hierarquia, propriedades, tipos, relações e modelos. Consultar registros individuais apenas se os metadados forem insuficientes e a leitura for necessária.
- **Q11 (a)** — Propor automaticamente mapeamentos inequívocos com base em evidências observáveis. Perguntar sobre correspondências incertas ou ambíguas que precisem ser resolvidas. Exibir todos os mapeamentos para confirmação antes de salvar.

## Cenários da rodada 3

- Sem indicação inicial, o usuário vê que pode fornecer nomes ou links e a descoberta avança sem exigir uma resposta a essa oferta.
- Se o usuário já forneceu um link, inspecionar o destino sem solicitá-lo novamente. Se um nome identificar duas bases plausíveis, apresentar os caminhos ou links disponíveis para escolha.
- Uma base com nome inesperado e estrutura compatível pode ser sugerida. O nome isolado de outra base não determina sua finalidade.
- Com um título inequívoco e duas propriedades igualmente plausíveis para a issue, perguntar apenas qual delas usar e incluir ambos os mapeamentos no resumo final.

## Rodada 4 — Decisões aprovadas

- **Q12 (a)** — Manter configuração global compartilhada e ajustes por repositório.
- **Q13 (d)** — Configurar um único workspace por vez. A troca exige executar novamente o setup. Não manter perfis de workspaces.
- **Q14 (a)** — Persistir as escolhas em JSON privado no diretório do usuário, compartilhado entre as skills, fora dos repositórios e da instalação. Manter a configuração global em `~/.config/notion-skills/config.json` e os ajustes em `~/.config/notion-skills/repos/<host>/<owner>/<repo>.json`. Não armazenar credenciais nem cópias de páginas, modelos ou esquemas completos.
- **Q15 (a)** — Preferir identificadores estáveis quando disponíveis e guardar os metadados mínimos para resolver e validar cada referência conforme a operação. Consultar a estrutura atual no Notion.
- **Q16 (a)** — Ao trocar de workspace, invalidar os ajustes dependentes do workspace anterior sem excluí-los. Solicitar reconfiguração quando forem necessários. Ver [ADR 0006](adr/0006-workspace-unico.md).

## Cenários da rodada 4

- Em outra sessão, carregar as escolhas confirmadas para o repositório da issue e consultar a estrutura atual sem repetir o setup se tudo continuar válido.
- Após trocar de A para B, um ajuste de fonte de specs de A impede a publicação que depende dele até a reconfiguração. Não substituir silenciosamente pela fonte global de B, mesmo se os nomes coincidirem.
- Um repositório sem ajustes dependentes de A pode usar a configuração válida de B sem exigir a revisão dos demais repositórios.

## Rodada 5 — Decisões aprovadas

- **Q17 (a)** — A cada execução, validar os recursos necessários à operação solicitada. Falhas em recursos independentes não bloqueiam a operação.
- **Q18 (a)** — Usar automaticamente o nome atual quando a identidade da propriedade estiver comprovada e ela continuar compatível. Se a correspondência for apenas provável, sugerir o novo mapeamento e aguardar confirmação.
- **Q19 (a)** — Se uma propriedade opcional configurada desaparecer ou se tornar incompatível, informar o problema e oferecer remapeamento, desativação ou omissão apenas nesta execução. Se for obrigatória, bloquear a publicação até resolver a incompatibilidade.
- **Q20 (a)** — Somente a setup-notion persiste configurações. As skills consumidoras podem iniciar um setup parcial, revalidar o resultado e retomar a operação original com a mesma issue e as escolhas ainda válidas.

## Cenários da rodada 5

- Com o mesmo ID e tipo compatível, usar o nome atual da propriedade. Sem ID e com o nome anterior ausente, pedir confirmação mesmo que reste uma única candidata do tipo esperado.
- Se a prioridade virar uma fórmula e o usuário optar por ignorá-la uma vez, não gravar a propriedade nem alterar o JSON. Na próxima execução, reavaliar a incompatibilidade.
- Se a referência à issue deixar de ser consultável, impedir a publicação. Após o setup parcial confirmado, repetir a consulta com o mapeamento corrigido antes de decidir entre criação e atualização.

## Rodada 6 — Decisões aprovadas

- **Q21 (b)** — Seguir o modelo nativo padrão atual da fonte de specs no Notion. O setup verifica o padrão sem pedir que o usuário fixe um modelo. Um ID salvo anteriormente não prevalece sobre o padrão vigente.
- **Q22 (a)** — Nas criações, respeitar automaticamente mudanças compatíveis de ordem, aparência, hierarquia e conteúdo. Perguntar se o destino for ambíguo ou o preenchimento seguro não for possível. Aplicar Q5 e Q6 às lacunas.
- **Q23 (a)** — Se o modelo necessário estiver indisponível, interromper a criação, apresentar os modelos acessíveis e oferecer setup parcial. Distinguir falta de permissão, falha temporária e exclusão quando houver evidência. Não substituir por nome.
- **Q24 (a)** — Para atualizar, preservar a estrutura da página publicada, inclusive alterações manuais, comentários e elementos incorporados. Não reaplicar o modelo nem migrar a estrutura. Ver [ADR 0007](adr/0007-modelo-padrao.md).

## Cenários da rodada 6

- Se o padrão mudar de A para B antes de uma nova criação, consultar B e validar sua compatibilidade, mesmo que A continue disponível.
- Se o padrão não puder ser lido, a existência de outro modelo de mesmo nome não autoriza sua aplicação.
- Se a página publicada tiver uma seção manual e o novo padrão tiver outra ordem, preservar a seção e a ordem da página na atualização.

## Rodada 7 — Decisões e exceção ao modelo nativo

- **Q25** — Usar a página em branco quando ela for o padrão do Notion, conforme Q29. Falhas de leitura e carregamento incompleto não autorizam esse preenchimento.
- **Q26 (a)** — Se a integração não puder consultar ou aplicar o modelo necessário, bloquear a criação, explicar a limitação e orientar a correção.
- **Q27 (a)** — Interpretar placeholders e exemplos no contexto do bloco. Colchetes são um indício frequente, insuficiente por si só. Preservar conteúdo incerto e perguntar antes de substituí-lo.
- **Q28 (a)** — Quando houver aplicação assíncrona, guardar ID e link da página, fazer consultas limitadas e progressivamente espaçadas e verificar a estrutura antes de preencher. Ao atingir o limite, informar o estado e permitir retomada na mesma página, sem recriação.

## Cenários da rodada 7

- Se o padrão for desconhecido, interromper a criação e explicar a limitação. Uma listagem incompleta não comprova que o padrão é a página em branco.
- Preservar um link Markdown entre colchetes e substituir uma instrução de preenchimento inequívoca como `[Descrição do problema]`.
- Se a operação indicar sucesso mas a página ainda estiver vazia enquanto se espera um modelo estruturado, não preencher pela exceção de Q25.

## Rodada 8 — Decisões aprovadas

- **Q29** — Usar sempre o padrão vigente do Notion na criação, independentemente da quantidade de modelos personalizados. Para mudar a escolha, o usuário altera o padrão no Notion. Não oferecer seleção alternativa na skill.
- **Q30 (a)** — Com o padrão em branco, preservar a ordem e a hierarquia da issue. Adaptar títulos e conteúdo ao idioma de saída e à linguagem de negócio sem inventar seções.
- **Q31 (a)** — Com o padrão em branco, preservar critérios de aceite explícitos na issue sem derivar novos critérios.
- **Q32 (a)** — Explicar o impacto das decisões em linguagem de negócio, preservando termos técnicos relevantes, restrições e decisões. Não acrescentar justificativas ou benefícios sem respaldo na issue.

## Cenários da rodada 8

- Se houver três modelos personalizados e o padrão confirmado for a página em branco, seguir a estrutura da issue sem pedir escolha. Se um deles passar a ser o padrão, usá-lo na próxima criação.
- Com padrão em branco e issue sem seções, não introduzir cabeçalhos convencionais. Preservar critérios explícitos e não deduzir outros das histórias.
- Se a issue especificar controle de concorrência otimista para evitar sobrescritas, explicar o efeito e manter a técnica escolhida sem prometer ganhos de desempenho.

## Rodada 9 — Decisões aprovadas

- **Q33 (a)** — Identificar o idioma predominante nas instruções recentes do usuário. Desconsiderar código, citações, documentos, mensagens de erro e conteúdo externo. Respostas breves, letras, números e URLs não determinam mudança de idioma. Perguntar se o contexto for insuficiente.
- **Q34 (a)** — Acompanhar mudanças inequívocas de idioma. Atualizar a prévia e solicitar nova aprovação se o conteúdo aprovado mudar antes da escrita.
- **Q35 (a)** — Por padrão, gerar o conteúdo no idioma da interação. Uma instrução explícita sobre o idioma da publicação prevalece sem alterar o idioma da conversa. Exibir o texto proposto na prévia no idioma de publicação. Preservar nomes de bases, propriedades, opções, modelos, cabeçalhos existentes, termos técnicos, URLs e referências ao GitHub.
- **Q36 (a)** — Não persistir preferências de idioma no setup global ou por repositório.

## Cenários da rodada 9

- Com instruções em português, issue em inglês e resposta “a”, manter a interação e o texto gerado em português. Preservar os títulos do modelo. Em página em branco, adaptar os títulos da issue conforme Q30.
- Se o usuário pedir a spec em inglês numa conversa em português, apresentar o conteúdo em inglês e solicitar aprovação em português. A preferência não se transfere para outra execução pelo JSON.
- Se o usuário mudar claramente para espanhol após a aprovação e não houver idioma de publicação explícito, apresentar a nova versão em espanhol e aguardar nova aprovação antes de gravar.

## Rodada 10 — Decisões aprovadas

- **Q37 (a)** — Numerar perguntas em sequência desde Q1 por operação, inclusive ao chamar outra skill e retomar o fluxo. Reiniciar em Q1 para uma operação independente.
- **Q38 (a)** — Agrupar até três perguntas independentes. Apresentar individualmente decisões complexas e aguardar a resolução de pré-requisitos antes de perguntar sobre decisões dependentes.
- **Q39 (a)** — Recomendar uma alternativa somente quando houver evidências suficientes e explicar o motivo. Sem fundamento para preferir uma opção, apresentar as alternativas de forma neutra. Não recomendar automaticamente a aprovação da publicação.
- **Q40 (a)** — Conservar respostas válidas. Reapresentar apenas pendências com seus identificadores originais, inclusive em caso de resposta inválida ou ambígua. Reavaliar somente decisões afetadas por mudanças.

Em ambas as skills, apresentar contexto breve, pergunta objetiva, alternativas com letras minúsculas e consequências relevantes. Aceitar letra isolada quando inequívoca, respostas por identificador e texto livre.

## Cenários da rodada 10

- Se o setup parcial terminar em Q3, a publicação retomada continua em Q4.
- Diante de duas bases igualmente plausíveis, mostrar caminhos ou links disponíveis sem preferir uma delas.
- Após receber `Q1: a, Q3: c`, manter as escolhas e reapresentar apenas Q2. Aceitar uma resposta livre que resolva Q2.

## Rodada 11 — Decisões aprovadas

- **Q41 (a)** — Aplicar “seguir recomendações” apenas às perguntas pendentes da rodada com recomendação fundamentada. Respeitar respostas individuais explícitas. Manter pendentes escolhas sem recomendação e autorizações de escrita exigidas.
- **Q42 (a)** — Em listas extensas, apresentar primeiro opções reais relevantes, indicar que a lista é parcial e oferecer acesso às demais, pesquisa ou indicação direta por nome ou link quando aplicável. Validar a escolha.
- **Q43 (a)** — Após o resumo da configuração ou a prévia da publicação, apresentar uma pergunta numerada e isolada com alternativas explícitas para confirmar a operação, ajustar ou cancelar. Não recomendar aprovação.

## Cenários da rodada 11

- “Q2: b, restante conforme recomendado” preserva Q2 e deixa pendente qualquer escolha sem recomendação. Não autoriza salvar a configuração ou publicar a página.
- Uma categoria válida fora da lista inicial pode ser indicada pelo nome sem percorrer as demais opções.
- A resposta “a” à pergunta isolada cuja opção a) é “Aprovar e publicar” autoriza apenas a versão apresentada. A confirmação do setup não autoriza a publicação.

## 12 — Dados de gestão na criação

- **Q44 (a)** — Configurar no setup as propriedades opcionais relevantes para a equipe e como preenchê-las. Não exigir campos de gestão específicos.
- **Q45 (a)** — Por propriedade, permitir preservar o padrão, perguntar, sugerir com base na issue e pedir confirmação, ou usar valor fixo configurado. Conferir se o tipo permite a operação e revalidar os valores contra o esquema atual.
- **Q46 (a)** — Mostrar valores do modelo e respeitar o comportamento configurado, oferecendo manter ou alterar quando aplicável. Em atualização, preservar a gestão existente.

## 13 — Projetos e relações

- **Q47 (a)** — Quando configurado, localizar o Projeto pela URL normalizada do repositório da issue na propriedade mapeada. Reconhecer formatos SSH e HTTPS equivalentes, barra final e sufixo `.git`. Usar correspondência única verificada.
- **Q48 (a)** — Sem correspondência, oferecer candidatos, busca e link direto. Conferir a origem do registro escolhido. Permitir seguir sem vínculo somente por decisão explícita e quando permitido.
- **Q49 (a)** — Com vários projetos correspondentes, apresentar informações distintivas e aguardar escolha. Não vincular todos automaticamente.

## 14 — Identidade e prevenção de duplicidades

- **Q50 (a)** — Uma publicação por URL canônica da issue dentro da fonte de specs, independentemente de título, projeto e modelo. Ver [ADR 0008](adr/0008-identidade-da-publicacao.md).
- **Q51 (a)** — Consultar a fonte pela propriedade mapeada e conferir a completude, incluindo paginação aplicável. Só um resultado completo sem correspondências permite propor criação.
- **Q52 (a)** — Se já existir publicação, mostrar o link e oferecer revisão das diferenças, atualização ou cancelamento. Se houver duplicatas, exigir escolha explícita da página. Nunca transformar uma atualização em nova criação.
- **Q53 (a)** — Repetir a consulta imediatamente antes de criar. Se aparecer correspondência, voltar à revisão. Após resposta perdida, uma consulta vazia não comprova falha. Só reiniciar a criação quando a não criação estiver confirmada.

## 15 — Atualização e recuperação

- **Q54 (a)** — Comparar o conteúdo atual e a proposta. Para cada possível contribuição manual ou divergência de autoria incerta, oferecer manter, substituir ou ajustar. Aplicar a decisão aos trechos relacionados e destacar diferenças em relação à issue. Preservar comentários e suas âncoras, conteúdo manual, elementos incorporados e dados de gestão conforme o [ADR 0002](adr/0002-atualizacao-com-revisao.md).
- **Q55 (a)** — Sem alterações relevantes, informar que a spec está atualizada e evitar escritas na página. Tratar etapas externas pendentes separadamente.
- **Q56 (a)** — Reconstruir a execução por leituras atuais, URL da issue, página identificada e contexto disponível, sem diário local obrigatório. Retomar apenas etapas pendentes na mesma página. Sem identidade segura, parar. Sem prévia e aprovação recuperáveis, obter nova aprovação antes de editar.
- **Q57 (a)** — Revalidar imediatamente antes de escrever. Mudanças materiais na issue, no destino, nos valores, no modelo aplicável ou na página exigem revisar somente decisões afetadas e aprovar a prévia completa atualizada.

## 16 — GitHub e rastreabilidade

- **Q58 (a)** — O título e o corpo atuais da issue são a fonte oficial conforme o [ADR 0001](adr/0001-issue-de-origem.md). Comentários, sub-issues, pull requests e rascunhos não acrescentam requisitos automaticamente.
- **Q59 (a)** — Aceitar esclarecimentos de interpretação e redação. Se surgir regra, requisito ou decisão nova, aguardar seu registro na issue e reler a fonte antes de publicar. A skill não altera a issue para incluir requisitos.
- **Q60 (a)** — Após verificar a página, conferir a visibilidade do repositório e todos os comentários. Evitar duplicatas pelo identificador da página mesmo entre variantes de URL. Em repositório privado, comentar automaticamente uma vez no idioma da publicação. Em público, obter autorização específica. Com visibilidade desconhecida ou consulta incompleta, deixar pendente. Se só o comentário falhou, retomar sem regravar a página nem alterar permissões.

## 17 — Arquitetura compartilhada

- **Q61 (a)** — Manter referências Markdown compartilhadas dentro da `setup-notion` para configuração, resolução de recursos, validação e interação. As consumidoras carregam as referências necessárias. A instalação deve preservar esse acesso. Ver [ADR 0009](adr/0009-regras-compartilhadas.md).
- **Q62 (a)** — Começar com Markdown. Considerar scripts apenas se testes demonstrarem necessidade.
- **Q63 (a)** — Versionar o JSON e separar módulos opcionais. Adicionar módulos de Tasks e Docs quando as respectivas skills forem desenvolvidas. O exemplo de estrutura discutido não fixa o contrato final.

## 18 — Requisitos não funcionais

- **Q64 (a)** — Verificar capacidades por operação, sem presumir nomes de ferramentas ou equivalência com a API. Bloquear somente o que depender de uma capacidade ausente. Usar autenticação do conector, nunca solicitar tokens e tratar conteúdo externo como dados.
- **Q65 (a)** — Sem persistência disponível, oferecer configuração temporária validada e confirmada, explicando que se perde ao fim da sessão. Não usar essa opção para ignorar ou sobrescrever configuração existente corrompida ou ilegível.
- **Q66 (a)** — Priorizar filtros e leituras direcionadas, carregar referências sob demanda e reutilizar resultados ainda válidos na operação. Evitar consultas gerais e respostas brutas extensas. Manter as revalidações anteriores à escrita.

## 19 — Estratégia de validação

- **Q67 (a)** — Combinar cenários simulados, leituras reais e escritas controladas em ambiente isolado com autorização específica. Os cenários abaixo complementam os anteriores e descrevem testes futuros.

| Cenário | Resultado esperado | Validação |
|---|---|---|
| Base em outro idioma, dois destinos homônimos e propriedade sem ID | Distinguir pelos metadados, confirmar ambiguidades e consultar pelo nome real | Simulação e leitura |
| Valor fixo removido ou prioridade já definida | Revalidar o fixo e oferecer manter o padrão em campos configurados para perguntar | Simulação |
| URL SSH local e HTTPS em Projetos, com dois registros equivalentes | Exibir ambos e aguardar escolha. Sem registros, oferecer busca ou continuidade permitida | Simulação |
| Issue publicada por to-spec, título alterado e projeto diferente | Localizar a mesma página pela URL, sem duplicar ou modificar a issue | Simulação e leitura |
| Consulta incompleta ou correspondência na última página | Bloquear criação no primeiro caso e oferecer atualização no segundo | Simulação |
| Mudança de regra após aprovação ou conflito manual | Reconciliar diferenças e obter nova aprovação antes da edição | Simulação |
| Padrão em branco, modelo personalizado e aplicação lenta | Diferenciar os estados, conferir hierarquia, ícones, toggles, callouts, divisores e visualizações vinculadas | Leitura e escrita isolada |
| Resposta perdida ou preenchimento parcial | Evitar segunda criação, confirmar identidade e preencher só o que falta | Simulação e escrita isolada |
| Página com edição manual, comentário ancorado e tarefas vinculadas | Editar apenas o trecho aprovado e verificar preservação. Se a edição segura for inviável, parar | Escrita isolada |
| Reexecução sem diferenças ou falha exclusiva no comentário | Não regravar a página e evitar comentário duplicado. Em público exigir autorização separada | Simulação e escrita isolada |
| Agente sem gravação local, JSON ilegível ou conector sem edição localizada | Oferecer sessão temporária apenas no primeiro caso. Proteger o arquivo no segundo e bloquear edição insegura no terceiro | Simulação |

## Limites do escopo

Inclui as duas skills existentes, suas referências compartilhadas, configuração e validação, criação, atualização e recuperação de specs. A evolução deverá alinhar o README e os roteiros de teste ao comportamento aprovado.

Ficam fora desta evolução as skills e os módulos de Tasks e Docs, a criação de projetos, bases, propriedades ou modelos, a migração estrutural de páginas, a sincronização bidirecional, a alteração automática de requisitos no GitHub e mudanças nas skills do Matt Pocock. A sabatina não executa implementação, testes de escrita, `to-spec` ou `to-tickets`.

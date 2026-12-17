# Publicação de specs e tarefas no Notion

Uma equipe registra requisitos no GitHub e publica uma versão em linguagem de negócio no Notion. As duas versões descrevem a mesma entrega para públicos diferentes.

## Language

### Especificação

**Spec**  
Especificação de uma entrega que reúne o problema, a solução, as histórias de usuário, as decisões e os limites de escopo.  
_Avoid_ — tarefa, ticket de implementação.

**Issue de origem**  
Issue do GitHub cujo título e corpo contêm a versão oficial da spec.  
_Avoid_ — rascunho da conversa.

**Spec de negócio**  
Versão da spec que explica os requisitos e o impacto das decisões em linguagem acessível a clientes e às equipes de produto e desenvolvimento. Preserva os cenários, as exceções e os limites da entrega.
_Avoid_ — resumo executivo, cópia da issue.

**Critério de aceite**  
Condição observável que permite verificar se a entrega atende a um requisito da spec.  
_Avoid_ — procedimento de teste.

### Tarefas

**Sub-issue de origem**

Issue vinculada diretamente à issue de origem da spec pela hierarquia de sub-issues do GitHub.
_Avoid_ — item de checklist, issue mencionada.

**Tarefa**

Registro no Notion de uma sub-issue de origem, vinculado à spec de negócio já publicada e ao seu projeto. Explica a entrega em linguagem acessível e preserva os detalhes técnicos necessários à implementação.
_Avoid_ — spec, sub-issue de origem.

**Bloqueio**

Dependência ou impedimento explícito que restringe a execução de uma tarefa.
_Avoid_ — tarefa que depende desta.

**Modelo de tarefa**

Modelo nativo da base de tarefas que define a apresentação, as áreas de conteúdo e os valores iniciais de uma tarefa.

### Publicação

**Destino de publicação**

Fonte de dados de uma base do Notion em que a equipe mantém specs de negócio ou tarefas. Uma base pode reunir mais de uma fonte.
_Avoid_ — workspace, visualização.

**Mapeamento**

Correspondência entre um conceito da publicação e uma propriedade ou área de conteúdo do destino, independentemente do nome usado pela equipe.
_Avoid_ — tradução literal.

**Projeto**  
Registro no Notion que reúne as specs de uma iniciativa e indica o repositório associado.  
_Avoid_ — repositório.

**Modelo de spec**  
Modelo nativo da base de specs que define a apresentação, as áreas de conteúdo e os valores iniciais de uma spec de negócio.
_Avoid_ — modelo da issue.

**Prévia**  
Proposta de criação ou atualização que apresenta a issue de origem, as propriedades, o conteúdo e, quando aplicável, o projeto para aprovação.
_Avoid_ — página publicada.

**Prévia em lote**

Proposta de publicação das tarefas de uma spec que distingue criações, atualizações, tarefas sem alterações e conflitos sujeitos a revisão individual.

**Dados de gestão**  
Informações que a equipe mantém no Notion para organizar a entrega, como prioridade, prazo, responsável e status.

**Conflito de atualização**  
Divergência em que aplicar a nova versão da spec ou da tarefa pode substituir uma contribuição manual ou cuja origem é incerta.

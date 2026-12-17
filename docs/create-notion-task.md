# Publicação de tarefas no Notion

## Decisões da primeira rodada

- Uma issue de spec seleciona todas as suas sub-issues diretas. Uma sub-issue seleciona apenas a si mesma. Usar a hierarquia nativa do GitHub, sem percorrer níveis adicionais.
- Exigir a spec de negócio publicada. Se estiver ausente, interromper e indicar `create-notion-spec`.
- Centralizar a configuração do destino, modelo nativo e mapeamento em `setup-notion`. Reutilizar o workspace e o projeto da spec.
- Aplicar o modelo nativo na criação. Explicar a entrega em linguagem de negócio, preservando detalhes técnicos necessários.
- Identificar a tarefa pela URL canônica da sub-issue na fonte de destino. Preencher número e datas de criação e atualização do GitHub. Dispensar o ID interno.
- Classificar a categoria na criação e preservar ajustes manuais. Respeitar status, responsável e observações do modelo e da equipe.
- Apresentar uma prévia consolidada antes de escrever. Distinguir criações, atualizações, tarefas inalteradas e conflitos. Revisar conflitos individualmente e permitir aprovação em lote.

## Decisões da segunda rodada

- Incluir sub-issues encerradas. Somente na criação, iniciar abertas em A fazer, concluídas em Finalizado e encerradas como não planejadas em Cancelado. Em atualizações, preservar o status local e sinalizar divergências na prévia.
- Usar o prefixo “Task —” com título objetivo em português.
- Derivar critérios verificáveis dos requisitos quando faltarem critérios explícitos. Identificar os derivados na prévia e preservar marcações dos critérios que continuarem válidos.
- Reunir dependências nativas que bloqueiam a sub-issue e bloqueios explícitos no corpo. Usar apenas a seção Bloqueios, com links para tarefas publicadas ou, na ausência delas, para o GitHub. Sem bloqueios identificados, escrever “Nenhum bloqueio identificado.”
- Preservar conteúdo adicional e revisar alterações manuais individualmente. Sinalizar vínculos removidos na origem e manter as páginas e relações existentes.
- Interromper o lote por falhas globais de configuração, acesso ou identificação da spec. Isolar falhas individuais, publicar os itens válidos aprovados e relatar os resultados por tarefa. Permitir retomada sem duplicar páginas.

## Decisões da terceira rodada

- Exigir título, URL consultável da sub-issue e relação com a spec. Herdar o projeto quando configurado. Categoria, status, número e datas são opcionais. Preservar responsável e observações, deixar a fórmula de conclusão a cargo do Notion e dispensar o ID interno.
- Seguir o [ADR 0007](adr/0007-modelo-padrao.md). Na criação, aplicar o padrão atual da fonte. Gerar a estrutura a partir da sub-issue apenas se o padrão confirmado for uma página em branco. Preservar a estrutura existente na atualização.
- Permitir configurar Specs, Tasks ou ambas sem invalidar configurações anteriores. Publicar tarefas exige localizar a spec publicada.
- Consultar as opções atuais de categoria. Quando nenhuma servir na criação, deixar o campo vazio e sinalizar na prévia. Nunca criar opções automaticamente.
- Centralizar em `setup-notion` as regras comuns de configuração, identidade, modelos, aprovação e atualização. Manter as regras específicas de tarefas em `create-notion-task`.
- Manter a estrutura atual do workspace. Tratar mudanças em propriedades e indicadores separadamente.

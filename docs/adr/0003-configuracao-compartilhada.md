# Compartilhar a configuração do Notion com ajustes por repositório

Vários projetos podem usar o mesmo workspace, enquanto outros exigem bases e modelos próprios. A skill `setup-notion` mantém uma configuração global do usuário compartilhada entre skills, com precedência dos ajustes locais do repositório. Essa escolha exige resolver a precedência a cada uso, mas permite configurar e validar workspace, projetos e specs separadamente sem repetir o setup completo.

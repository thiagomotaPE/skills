# Concentrar as regras compartilhadas na setup-notion

A `setup-notion` mantém as referências Markdown de configuração, resolução de recursos, validação e interação e é a única skill que persiste configurações. As consumidoras precisam ter acesso a essas referências, o que cria uma dependência de instalação, mas evita duplicar regras e exigir um runtime adicional. Scripts poderão ser avaliados se os testes demonstrarem a necessidade.

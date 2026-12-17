# Codex CLI

[English](codex.md) · [Guia de plugins da OpenAI](https://developers.openai.com/codex/plugins/build)

## Instalar pelo GitHub

Use Git e uma versão do Codex CLI com `codex plugin` (testado na 0.178.0). Para migrar, mova as cópias manuais de `setup-notion`, `create-notion-spec` e `create-notion-task` das pastas de skills do usuário e do projeto para uma pasta de backup fora da busca do agente. Preserve `~/.config/notion-skills/`. Use um único canal por agente.

```sh
codex plugin marketplace add thiagomotaPE/skills --ref main
codex plugin add thiagomotape-skills@thiagomotape
codex plugin list --marketplace thiagomotape
```

Confira se o plugin de Thiago Mota aparece instalado e ativo. Em uma nova sessão, procure em `/skills` uma ocorrência de cada nome acima em `thiagomotape-skills`. A instalação dispensa credenciais do Notion. Para prévias, conecte GitHub e Notion e aprove apenas a configuração necessária. A publicação exige aprovação separada.

## Atualizar ou reparar

Consulte as [releases](https://github.com/thiagomotaPE/skills/releases), atualize a partir de main e reinstale o plugin completo para restaurar referências ausentes do setup.

```sh
codex plugin marketplace upgrade thiagomotape
codex plugin add thiagomotape-skills@thiagomotape
codex plugin list --marketplace thiagomotape
```

Reinicie, confira a versão e as skills e repita o pedido com a mesma issue. Preserve a configuração global e os ajustes por repositório.

## Verificação

Com Node 24 e `TEST_CODEX=1`, execute `node --test tests/codex.test.mjs`. O teste passou no Windows com a CLI 0.178.0. Um marketplace local descartável instalou e atualizou o plugin sem credenciais. O Codex listou cada skill uma vez, as regras compartilhadas de publicação estavam legíveis e os dois arquivos de configuração de teste permaneceram intactos.

Pendente após integração em main — repita os comandos acima em perfil descartável pelo GitHub. Use [conectores simulados](../../tests/29.md) e o [cenário de primeira instalação](../../tests/9.md). Peça uma prévia de spec, aprove só a configuração e confira a retomada da mesma issue. Inclua a spec de negócio no simulador e peça uma prévia de tarefa de uma sub-issue. Confira as leituras das referências compartilhadas, cancele ambas as prévias e confirme zero escritas externas. Atualize e repita em nova sessão com os mesmos ajustes.

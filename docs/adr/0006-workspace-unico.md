# Usar um único workspace por vez

Os ajustes por repositório do [ADR 0003](0003-configuracao-compartilhada.md) podem selecionar recursos dentro do workspace global, mas não outro workspace. Para evitar misturar destinos sem exigir a gestão de perfis, a troca pelo setup invalida os ajustes dependentes do workspace anterior sem apagá-los. Cada repositório afetado exige reconfiguração apenas quando precisar desses ajustes.

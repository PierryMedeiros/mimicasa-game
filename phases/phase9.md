# Fase 9: Rodízio entre os times

## Objetivo

Trocar a regra da vez: os times se alternam sempre, acertando ou não, e vence quem chegar primeiro ao Fim. Pedido do usuário depois do primeiro teste, porque um time podia emendar acertos sem o outro jogar.

## Ler antes

- `docs/regras.md`, inteiro
- `docs/ux-ui.md`, telas 3, 4, 5, 8, 9, 10 e 12
- `docs/decisoes.md`, "rodízio entre os times"

## Tarefas

1. **Regras escritas** em `docs/regras.md`, antes do código.
2. **Motor:** vez em rodízio, começo em rodada comum e vitória ao chegar ao Fim.
3. **Telas e textos** que falam da vez, da rodada final e da vitória.
4. **Partida salva** com a regra antiga descartada sem quebrar.
5. **Duração esperada** simulada de novo com o motor.
6. **Documentos** e "Como jogar" de acordo com a regra nova.

## Fora do escopo

Mudar dados, categorias, número de casas, casas especiais, desempate ou tempo.

## Critérios de pronto

- [ ] Depois de toda rodada, a vez vai para o próximo time da ordem, com acerto, erro, desistência ou "Todos jogam".
- [ ] Em qualquer momento da partida, nenhum time teve mais de uma vez a mais que outro.
- [ ] O mímico roda dentro do time, sem repetir ninguém antes de todos fazerem.
- [ ] A primeira rodada é comum, só do time que tirou o maior dado.
- [ ] Em "Todos jogam", quem acerta primeiro anda, e o rodízio segue igual.
- [ ] Chegar ao Fim vence na hora, depois do passeio do peão, inclusive na rodada de outro time.
- [ ] Desfazer funciona em todos os resultados, inclusive na vitória, e devolve a vez certa.
- [ ] Nenhum texto do jogo ou dos documentos fala da regra antiga.
- [ ] Uma partida salva com a regra antiga não trava nem engana: o jogo começa do zero.

## Teste manual

1. Jogue uma partida rápida com dois times de duas pessoas e confira a ordem dos mímicos.
2. Acerte várias vezes seguidas e veja a vez passar mesmo assim.
3. Vença chegando ao Fim e desfaça.

## Registro

Preencher ao concluir: data, o que mudou em relação ao plano, pendências.

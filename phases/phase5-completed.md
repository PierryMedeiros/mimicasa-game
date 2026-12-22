# Fase 5: Tabuleiro, dados e animação dos peões

## Objetivo

Ver o tabuleiro na tela, os dados rolando e os peões andando de casa em casa.

## Ler antes

- `docs/ux-ui.md`, telas 3, 4 e 9
- `docs/design-artistico.md`, seções Tabuleiro, Peões e Cenário
- `docs/animacoes-e-sons.md`, seções de animação
- `docs/referencias/01-tabuleiro-completa.png`, `02-tabuleiro-media.png` e `03-tabuleiro-rapida.png`

## Tarefas

1. **Trilha:** faixa contínua com casas encostadas, nos três tamanhos, e a função que calcula o centro e a direção de cada casa.
2. **Casas e ícones** dos quatro tipos.
3. **Peões no tabuleiro**, com vários na mesma casa.
4. **Painel da vez** sob o holofote.
5. **Dado de letras** e **dado de números**.
6. **Quem começa**, com desempate.
7. **Pulo do peão**, seguindo a receita de `docs/animacoes-e-sons.md`.
8. **Abertura das cortinas** e **troca da vez**.
9. **Escolha da categoria** nas casas especiais.
10. **Rodada provisória:** depois da categoria, botões simples "Acertou", "Não acertou" e, em "Todos jogam", um por time. Eles permitem jogar até a vitória. As fases 6 e 7 os substituem.

## Fora do escopo

Carta secreta, ampulheta, telas finais de resultado, vitória e sons.

## Critérios de pronto

- [x] À primeira vista, o tabuleiro parece um caminho, com começo, direção e fim claros.
- [x] Os três tabuleiros batem com as imagens de referência, sem casa sobreposta ou cortada.
- [x] O peão passa por todas as casas do caminho, inclusive nas curvas, e termina na posição do motor.
- [x] Quatro peões na mesma casa continuam reconhecíveis.
- [x] O peão para no Fim quando o dado passa.
- [x] Espaço apertado várias vezes durante a animação não pula etapa nem duplica jogada.
- [x] Recarregar durante o movimento deixa o peão na casa certa.
- [x] Com movimento reduzido no sistema, o peão desliza sem pular.
- [x] A animação fica fluida em tela cheia no notebook.

## Teste manual

1. Jogue uma partida rápida até o fim com os botões provisórios.
2. Observe uma curva e um avanço de 6 casas. O pulo deve ser fluido, com peso.
3. Abra as partidas média e completa e compare com as imagens.

## Registro

Concluída em 22/12/2026, com o ok do usuário.

**O que mudou em relação ao plano**

- A pedido do usuário, o dado de números rola junto com o de letras, no começo da rodada. Mudou a regra, o motor e o formato da partida salva, que está na versão 2.
- Depois do teste do usuário, a rodada especial ganhou a pergunta "Quem acertou primeiro?" e o texto "e Pierry fazem a mímica, cada um para o seu time".
- Os peões passam na frente da sanefa, que cobria a cabeça deles na linha de cima.
- "Depois: ..." some na escolha da categoria, e nome que não cabe em 28 px quebra em duas linhas.

**Para as próximas fases**

- Fase 6: `RodadaProvisoria.tsx` e `resultadoProvisorio.ts` saem na parte da rodada normal. O "Início" discreto, em `TelaDaPartida.tsx`, dá lugar ao menu. A tela da mímica precisa mostrar quantas casas a rodada vale.
- Fase 6: `TextoAjustado` serve para a palavra na carta. `useBloqueio` precisa receber cada etapa nova.
- Fase 7: `VitoriaProvisoria.tsx` e o resto da rodada provisória saem. No empate, o motor mantém o dado da rodada.
- Fase 8: o som do passo pode sair de `pulo.ts`, que sabe o instante em que o peão toca cada casa.
- Depois de um deploy, a Cloudflare pode entregar a versão antiga ou um 404 por alguns segundos. Espere a troca antes de conferir.

**Pendências**

- Conferir em Firefox e Safari. Só o Chromium foi testado.

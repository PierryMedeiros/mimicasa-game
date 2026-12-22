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

- [ ] À primeira vista, o tabuleiro parece um caminho, com começo, direção e fim claros.
- [ ] Os três tabuleiros batem com as imagens de referência, sem casa sobreposta ou cortada.
- [ ] O peão passa por todas as casas do caminho, inclusive nas curvas, e termina na posição do motor.
- [ ] Quatro peões na mesma casa continuam reconhecíveis.
- [ ] O peão para no Fim quando o dado passa.
- [ ] Espaço apertado várias vezes durante a animação não pula etapa nem duplica jogada.
- [ ] Recarregar durante o movimento deixa o peão na casa certa.
- [ ] Com movimento reduzido no sistema, o peão desliza sem pular.
- [ ] A animação fica fluida em tela cheia no notebook.

## Teste manual

1. Jogue uma partida rápida até o fim com os botões provisórios.
2. Observe uma curva e um avanço de 6 casas. O pulo deve ser fluido, com peso.
3. Abra as partidas média e completa e compare com as imagens.

## Registro

Preencher ao concluir: data, o que mudou em relação ao plano, pendências.

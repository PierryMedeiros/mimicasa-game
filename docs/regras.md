# Regras do jogo

Este documento manda na lógica da partida. O motor em `src/regras/` implementa exatamente o que está aqui.

## 1. Times e jogadores

- De 2 a 4 times: Laranja, Azul, Verde e Rosa. O nome do time pode ser trocado, a cor não.
- Cada time tem no mínimo 2 e no máximo 8 jogadores. Os times podem ter tamanhos diferentes.
- O mímico roda dentro do time, na ordem do cadastro. O próximo assume sempre que o time termina uma rodada em que fez mímica, tenha acertado ou não. Vale para toda mímica, inclusive as de "Todos jogam" na vez de outro time.

## 2. Tabuleiro

Uma trilha única. A casa 0 é o Início e a última é o Fim. O tamanho conta só as casas entre as duas.

| Tamanho | Casas | Fim | Todos jogam | Escolha a categoria |
|---|---|---|---|---|
| Completa | 52 | 53 | 3, 10, 15, 21, 27, 33, 39, 42, 47, 51 | 6, 12, 18, 24, 30, 36, 41, 45, 49 |
| Média | 36 | 37 | 3, 9, 15, 21, 27, 31, 35 | 6, 12, 18, 24, 29, 33 |
| Rápida | 24 | 25 | 3, 9, 15, 20, 23 | 6, 12, 18, 22 |

Tipos de casa:

| Casa | Quem joga | Como a categoria é definida |
|---|---|---|
| Comum | Só o time da vez | Dado de letras |
| Todos jogam | Todos os times | Dado de letras |
| Escolha a categoria | Todos os times | O time da vez escolhe |
| Início | Só o time da vez, como em casa comum | Dado de letras |
| Fim | Ninguém: quem chega vence | |

**O tipo da rodada depende sempre da casa onde está o peão do time da vez.** Um time que continua numa casa especial faz outra rodada especial na próxima vez dele.

Vários peões podem ocupar a mesma casa.

## 3. Categorias

O dado de letras tem uma face para cada categoria, todas com a mesma chance.

O baralho é de **palavras, não de frases**. Os critérios estão em `docs/palavras.md`.

| Letra | Categoria | O que cabe |
|---|---|---|
| P | Pessoa, lugar ou animal | Inclui partes do corpo e profissões |
| O | Objeto | Coisas que se pode tocar |
| A | Ação | Um verbo |
| D | Difícil | Ideias abstratas, sentimentos e conceitos |
| L | Lazer | Filmes, séries, músicas, esportes, jogos, artistas |
| M | Mix | Qualquer assunto |

## 4. Começo da partida

1. Todos os peões ficam no Início.
2. Cada time rola o dado de números. O maior resultado começa. Empate no maior: só os empatados rolam de novo.
3. A ordem dos turnos é a do cadastro, a partir do time que começou, em círculo.
4. A primeira rodada é comum, só do time que tirou o maior dado.

## 5. Rodada normal

1. O jogo mostra o time da vez e o mímico.
2. O dado de letras sorteia a categoria e o jogo sorteia a palavra. **O dado de números rola junto** e mostra quantas casas a rodada vale.
3. O mímico vê a palavra em segredo. Não há tempo limite para isso.
4. Alguém aperta "Começar" e a ampulheta vira.
5. O time do mímico tenta adivinhar. Os outros times só assistem.

Resultado:

| O que aconteceu | Efeito |
|---|---|
| "Acertou!" antes do tempo | O tempo para. O peão anda o que o dado de números já mostrou, e a vez passa |
| O tempo acabou | Toca o alarme e o jogo pergunta "Seu time acertou?". Sim vale como acerto, e não, como erro |
| "Desistir" | Vale como erro, antes ou depois de "Começar". O peão fica e a vez passa |

**A vez passa sempre para o próximo time na ordem dos turnos, com acerto ou erro.** Assim, todos os times têm o mesmo número de vezes, com no máximo uma de diferença. **O número do dado só vale para quem acertar.** Se ninguém acertar, ele se perde, e a próxima rodada tem outro. Quem recebe a vez joga da casa em que está.

## 6. Rodada "Todos jogam"

1. O jogo anuncia "Todos jogam!" e mostra um mímico por time.
2. Todos os mímicos recebem a mesma palavra.
3. Alguém aperta "Começar". Os mímicos atuam ao mesmo tempo e cada time tenta adivinhar olhando o seu.
4. Quando alguém acerta, ou o tempo acaba, o jogo pergunta "Quem acertou primeiro?".

| Resposta | Efeito |
|---|---|
| Um time | Esse time anda o que o dado da rodada mostrou, mesmo que a vez fosse de outro |
| Empate | O jogo pede para marcar os times empatados. Nova palavra, **da mesma categoria**, só entre eles, com os mesmos mímicos e valendo as mesmas casas |
| Ninguém | Ninguém anda |

Em todos os casos, terminada a rodada, a vez passa para o próximo time depois do time da vez. Acertar não dá a vez, e errar não tira.

"Todos desistem" vale como "Ninguém". Os mímicos só rodam quando a rodada termina de vez, depois do desempate. Roda o de todos os times, uma vez só, inclusive o de quem saiu no empate, porque ele atuou na primeira palavra.

## 7. Vitória

- **Vence o primeiro time que chegar ao Fim, na hora.** A partida acaba quando o peão termina o passeio.
- Não é preciso número exato. O que sobrar do dado é ignorado.
- Vale também na vez de outro time: quem acerta primeiro em "Todos jogam" e chega ao Fim vence.
- Os outros times não completam a volta.

### Exemplo

Time Laranja com Mirella e Pierry, Time Azul com Beto e Marise. O Laranja tirou o maior dado.

| Rodada | Casa de quem joga | Quem faz a mímica | Resultado | Efeito |
|---|---|---|---|---|
| 1 | Início | Mirella | Acertou | O Laranja anda. A vez passa |
| 2 | Início | Beto | Errou | O Azul fica. A vez passa |
| 3 | Comum | Pierry | Acertou | O Laranja anda. A vez passa |
| 4 | Todos jogam, do Azul | Marise e Mirella | O Laranja acerta primeiro | O Laranja anda. A vez passa |
| 5 | Comum | Pierry | Acertou | O Laranja chega ao Fim e vence |

## 8. Desfazer

- Corrige um clique errado no resultado da última rodada.
- Fica disponível desde o resultado até a próxima categoria ser definida.
- Devolve também a vez, os mímicos e o peão para como estavam.
- Volta para a pergunta do resultado, com a mesma palavra, para marcar de novo. Na rodada normal é "Seu time acertou?", na especial é "Quem acertou primeiro?".
- Se o último resultado foi "Desistir", volta para a carta, com a mesma palavra e o tempo cheio. Por isso, a palavra não aparece sozinha: quem escolhe "Ver a palavra" não pode mais desfazer.
- "Empate" também pode ser desfeito, até alguém apertar "Começar" no desempate. Volta para "Quem acertou primeiro?", com a palavra de antes.
- Só um nível. A vitória também pode ser desfeita, enquanto a tela de vitória estiver aberta.

## 9. O que vale na mímica

O jogo mostra estas regras em "Como jogar". Quem cobra é a sala.

- Não pode falar, fazer sons, mexer os lábios formando palavras, soletrar ou desenhar letras no ar.
- Não pode apontar para um objeto da sala que seja a própria resposta.
- Em títulos e nomes compostos, pode mostrar com os dedos o número de palavras. Também pode usar sinais combinados, como "parecido" e "contrário".
- Antes de começar, a sala combina se a resposta precisa ser exata ou se vale sinônimo.

## 10. Estados da partida

| Fase | O que está na tela | Sai para |
|---|---|---|
| `ordem` | Cada time rola o dado | `categoria` |
| `categoria` | Tabuleiro, time da vez e botão de sortear ou escolher | `carta` |
| `carta` | QR code ou "olhos fechados" | `mimica`, ou `categoria` se desistir |
| `mimica` | Ampulheta correndo | `movimento`, `confirmacao` ou `categoria` se desistir |
| `confirmacao` | "Seu time acertou?" ou "Quem acertou primeiro?" | `movimento`, `carta` (empate) ou `categoria` |
| `movimento` | Peão anda | `categoria`, ou `fim` se chegou ao Fim |
| `fim` | Vitória | nova partida |

Detalhes que costumam gerar erro:

- Na rodada especial, "Acertou!" para o tempo e vai para `confirmacao`. Na normal, vai direto para `movimento`.
- A vez passa já no resultado. Durante o `movimento`, quem anda pode não ser o time da vez.
- A vitória só vale no fim do `movimento`. Desfazer durante o passeio de chegada também volta para a pergunta.
- Na casa "Escolha a categoria", o dado de números rola logo depois da escolha.
- Uma partida retomada no meio da mímica volta para `carta`, com a mesma palavra e o tempo cheio.
- O histórico de palavras não volta atrás ao desfazer.

## 11. Duração esperada

Mediana de 3.000 partidas simuladas por combinação, com 90 segundos de ampulheta, 40 segundos de conversa por rodada e chance de acerto entre 50% e 65%.

| Tamanho | 2 times | 3 times | 4 times |
|---|---|---|---|
| Completa | 60 a 80 min | 75 a 95 min | 95 a 115 min |
| Média | 40 a 55 min | 50 a 65 min | 65 a 80 min |
| Rápida | 30 a 40 min | 35 a 45 min | 45 a 50 min |

# Plano da fase 9: Rodízio entre os times

## Resumo

No fim, os times se alternam sempre: jogou, passou, acertando ou não. A partida começa com uma rodada comum do time que tirou o maior dado, e vence quem chegar primeiro ao Fim. Muda o motor, alguns textos e telas, e os documentos. Carta, ampulheta, dados, desempate e sons continuam como estão.

## A regra nova, com um exemplo

Time Laranja com Mirella e Pierry, Time Azul com Beto e Marise. O Laranja tirou o maior dado.

| Rodada | Casa de quem joga | Quem faz a mímica | Resultado | O que acontece |
|---|---|---|---|---|
| 1 | Início, vale como comum | Mirella | Acertou | O Laranja anda. A vez passa |
| 2 | Início, vale como comum | Beto | Errou | O Azul fica. A vez passa |
| 3 | Comum | Pierry | Acertou | O Laranja anda. A vez passa |
| 4 | "Todos jogam", do Azul | Marise e Mirella | O Laranja acerta primeiro | O Laranja anda. A vez passa mesmo assim |
| 5 | Comum | Pierry | Acertou | O Laranja chega ao Fim e vence |

Na rodada 4, os dois times usaram um mímico. Por isso, na 5, quem joga pelo Laranja é Pierry, e não Mirella: o rodízio dentro do time conta toda mímica feita.

## Decisões

**Do usuário**

- **A vez passa sempre**, com acerto, erro, desistência ou "Todos jogam".
- **Em "Todos jogam", quem acerta primeiro anda**, e o rodízio segue a ordem.
- **A primeira rodada é comum**, do time com o maior dado.
- **Chegou ao Fim, venceu na hora.**

**Consequências, resolvidas aqui**

- **Um time pode vencer na rodada de outro.** Se ele acerta primeiro em "Todos jogam" e o dado o leva ao Fim, a partida acaba. É o que "quem chegar" quer dizer.
- **Continua não precisando do número exato** para chegar ao Fim.
- **A vitória aparece depois do passeio.** Antes, o peão já estava no Fim. Agora, a sala vê o peão chegar, e só então vem a festa.
- **"Vale a vitória!" sai do jogo.** Ninguém mais joga parado no Fim. Avisar quando o dado já alcança o Fim seria bom, mas é ideia nova: vai para "Ideias para depois".
- **"e ganha a vez" também sai.** Ninguém ganha a vez.
- **O anúncio passa a dizer "Quem acertar primeiro anda."**, e continua dizendo de quem é a vez.
- **"Depois: Beto, do Time Azul" vira uma certeza.** Hoje é "se a vez passar".
- **O Início fica sem anúncio**, porque não é mais casa especial. Vários peões juntos nele não mudam nada.
- **A partida salva com a regra antiga é descartada**, e a versão passa para 3. Nela, pode haver um peão esperando no Fim, situação que não existe mais. Times, palavras usadas e configurações continuam guardados.
- **A vez muda no resultado, e não no fim do passeio.** Assim, acerto e erro seguem o mesmo caminho no motor. Durante o passeio, a tela mostra quem está andando.
- **O teste na TV espera esta fase.** O que já foi preparado nele continua valendo.

**Biblioteca:** nenhuma nova, e nenhuma função nova das que já existem.

## Tarefas

### [x] 1. Regras escritas

- Arquivos: `docs/regras.md`
- O que fazer: reescrever as seções 2, 4, 5, 6, 7, 8 e 10 com a regra nova e o exemplo deste plano. A seção 11 fica para a tarefa 5.
- Como verificar: reler contra as quatro decisões do usuário. Os testes da tarefa 2 saem deste texto.
- Commit: `docs: escreve a regra do rodízio entre os times`

### [x] 2. Motor

- Arquivos: `src/regras/reduzir.ts`, `src/regras/seletores.ts` e os testes de `src/regras/`
- O que fazer: começar pelos testes. A vez passa em todo resultado. Início vira rodada comum. O passeio que termina no Fim leva à vitória. Sai `valeVitoria`.
- Como verificar: cada regra com teste de nome próprio, e o exemplo da tabela como teste inteiro. A simulação de 1.000 partidas ganha três provas: a diferença de vezes entre os times nunca passa de uma, ninguém repete a mímica antes de o time todo fazer, e o vencedor é sempre quem acabou de chegar ao Fim. Os testes da regra antiga são trocados porque a regra mudou, e a lista deles fica anotada neste plano.
- Commit: `feat(regras)!: alterna os times a cada rodada`

### [x] 3. Partida salva

- Arquivos: `src/estado/partida.ts`, `src/estado/validarPartida.ts` e os testes
- O que fazer: versão 3. Peão no Fim só é válido no passeio de chegada e na vitória.
- Como verificar: partida da versão 2 é ignorada, e o Início mostra "Jogar". Recarregar em cada fase continua funcionando, inclusive no passeio que vence.
- Commit: `feat(estado): descarta partidas com a regra antiga`

### [x] 4. Telas e textos

- Arquivos: em `src/telas/partida/`, `textos.ts`, `cena.ts`, `Anuncio.tsx`, `QuemJoga.tsx`, `PeaoAndando.tsx` e `rodada/QuemAcertou.tsx`, com os testes; `src/telas/como-jogar/ComoJogar.tsx`
- O que fazer: tirar "leva a vez", "ganha a vez" e "Vale a vitória!". A luz do painel acompanha quem anda e depois acende no próximo time. "Como jogar" explica o rodízio e a chegada: "Acertando ou não, a vez passa" e "Quem chegar primeiro ao Fim vence".
- Como verificar: capturas das telas mudadas com 2, 3 e 4 times. Busca por textos da regra antiga em `src/` volta vazia. O passeio que vence termina na festa, com o som da vitória uma vez só.
- Commit: `feat(telas): mostra o rodízio e a chegada ao Fim`

### [x] 5. Duração esperada

- Arquivos: `src/regras/duracao.ts` com o teste, e `docs/regras.md`, seção 11
- O que fazer: simular de novo com o motor de verdade, nas mesmas condições da tabela atual, e trocar os números.
- Como verificar: 3.000 partidas por combinação. No ensaio, as medianas foram 66, 83 e 101 minutos na completa, 45, 57 e 69 na média, e 30, 38 e 46 na rápida, para 2, 3 e 4 times. Quase tudo cabe na tabela atual.
- Commit: `feat(regras): atualiza a duração esperada`

### [x] 6. Documentos

- Arquivos: `docs/ux-ui.md`, `docs/arquitetura.md`, `docs/animacoes-e-sons.md`, `docs/visao.md` e `docs/teste-na-tv.md`
- O que fazer: corrigir todo trecho que fala da vez, da rodada final ou da vitória. Tirar "Limite de acertos seguidos" do que está fora do escopo, porque não faz mais sentido. O roteiro da TV ganha a conferência da ordem dos mímicos.
- Como verificar: busca pelos termos da regra antiga em `docs/`, `README.md` e `CLAUDE.md`. Só sobram em `decisoes.md`, que é histórico.
- Commit: `docs: atualiza os documentos para o rodízio`

### [x] 7. Conferência no navegador

- Arquivos: só correções do que aparecer
- O que fazer: partidas inteiras a partir da tela inicial, com 2, 3 e 4 times, anotando de quem foi cada vez e quem fez cada mímica. Inclui vitória na própria vez e na de outro time, desfazer cada resultado e a vitória, recarregar em cada fase e abrir com uma partida antiga salva. Repetir os roteiros das fases 6, 7 e 8, ajustados onde esperavam a regra antiga.
- Como verificar: roteiros sem falha e sem erro no console, em Chromium e Firefox, em 1920×1080, 1366×768 e 1280×800.
- Commit: `fix(...): ...`, se houver correção

### [x] 8. Publicação

- O que fazer: lint, tipos, testes, build, push e `npx wrangler deploy`. Conferir no ar e pedir o teste do usuário.
- Como verificar: uma partida rápida inteira no endereço publicado, com a ordem das vezes conferida.

## Critérios de pronto

| Critério | Como será comprovado |
|---|---|
| Depois de toda rodada, a vez vai para o próximo time da ordem | Testes da tarefa 2, um por resultado, e roteiro da tarefa 7 |
| Nenhum time teve mais de uma vez a mais que outro | Simulação da tarefa 2, conferida a cada rodada |
| O mímico roda sem repetir ninguém antes de todos fazerem | Simulação da tarefa 2, com times de 2 a 8 pessoas |
| A primeira rodada é comum, do maior dado | Teste da tarefa 2 e roteiro |
| Em "Todos jogam", quem acerta primeiro anda, e o rodízio segue | Teste da tarefa 2, com o exemplo da tabela |
| Chegar ao Fim vence na hora, inclusive na rodada de outro | Testes da tarefa 2 e roteiro da tarefa 7 |
| Desfazer funciona em tudo e devolve a vez certa | Testes da tarefa 2 e roteiro |
| Nenhum texto fala da regra antiga | Buscas das tarefas 4 e 6 |
| Partida salva antiga não trava nem engana | Teste da tarefa 3 e roteiro |

## Só o usuário pode fazer

- Jogar uma partida rápida e dizer se o ritmo ficou bom e justo. Eu provo que a regra é cumprida, mas se é divertido é com você.

## Riscos

- **O jogo perder emoção sem a sequência de acertos.** As casas especiais continuam deixando um time andar na rodada do outro. Se ficar morno, dá para aumentar o número delas depois.
- **O final ficar sem suspense, porque basta chegar.** O número do dado aparece antes da mímica, então a sala já sabe quando um acerto vence. Se fizer falta, o aviso "Vale a vitória!" volta com esse sentido.
- **Sobrar um texto ou teste da regra antiga.** Por isso as buscas são tarefa, e não lembrança.
- **A partida que você tem salva agora ser perdida.** É inevitável, e só ela: os nomes dos times ficam.

## Resultado da execução

- **Justiça:** antes da mudança, a simulação acusou `laranja: 3, azul: 1` já na primeira partida. Depois, 1.000 partidas inteiras, com desfazer no meio, nunca passaram de uma vez de diferença, e ninguém repetiu a mímica antes de o time todo fazer.
- **Testes trocados porque a regra mudou:** quem acerta joga de novo; vencer "Todos jogam" dá a vez; primeira rodada especial; Fim como casa de rodada; time que espera no Fim, tenta de novo e vence na própria vez; time no Fim que vence a rodada de outro. O desempate e o desfazer só mudaram na vez esperada.
- **Duração:** mudou até 5 minutos em relação à tabela antiga.
- **Navegador:** partidas inteiras com 2 e 3 times no Chromium e 4 no Firefox, com a ordem das vezes conferida a cada rodada. Vitória na vez de outro time, desfazer e recarregar no passeio final, e partida antiga salva.
- Três roteiros falharam quando rodei uns 40 navegadores ao mesmo tempo, e passaram ao repetir com menos.

## Ajustes depois do teste do usuário

- Os números de "Quem começa?" não se explicavam. A pedido do usuário, a disputa ganhou tela cheia, com dado arremessado, e as cortinas fecham e abrem no tabuleiro.

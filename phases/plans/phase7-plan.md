# Plano da fase 7: "Todos jogam" e vitória

## Resumo

No fim, uma partida vai do começo à vitória sem nada provisório. As casas especiais ganham o anúncio em tela cheia, a carta para vários mímicos, "Quem acertou primeiro?" e o desempate. Quem acerta no Fim, na própria vez, vê o peão gigante, o confete e "Jogar de novo".

Este plano parte do código que a fase 6 vai deixar: as telas em `src/telas/partida/rodada/`, o relógio, o menu e "Desfazer".

## Decisões

**Anúncio**

- **Aparece antes da categoria, em toda casa especial**, inclusive na de escolha, no Início e no Fim. É a ordem de `docs/regras.md` e `docs/ux-ui.md`.
- **É da tela, não do motor.** Ele vale para a situação exata em que apareceu, então não repete depois de fechar o menu. Recarregar mostra de novo.
- **Diz de quem é a vez.** "Quem acertar primeiro leva a vez" não basta quando um time que estava no Fim vence a rodada de outro: nesse caso não há passeio do peão, e a troca passaria batida.
- **O menu pausa os 3 segundos.**
- **Com três ou quatro times, o "x" entre os peões some.** Os mímicos ficam em colunas iguais, e os nomes diminuem até caber.
- **O fundo claro do facho é `--papel` transparente sobre `--todos`**, porque a paleta não tem o tom da imagem.

**Rodada**

- **As telas da carta e da mímica são as mesmas da fase 6**, com uma lista de mímicos no lugar de um só. "Desistir" vira "Todos desistem", com a mesma tecla D.
- **Cada time tem sempre o mesmo número**, o da ordem do cadastro, também no desempate. Se só Laranja e Verde empatam, as teclas são 1 e 3. Mudar o número no meio da partida causaria clique errado.
- **Se o tempo acaba, o título é "Tempo! Quem acertou primeiro?"** Se alguém apertou "Acertou!", é só "Quem acertou primeiro?".

**Empate**

- **Com só dois times na disputa, "Empate" vai direto para o desempate.** Marcar não teria escolha: seriam sempre os dois.
- **Com três ou quatro, os mesmos cartões viram marcação.** As teclas 1 a 4 marcam e desmarcam. "Desempatar" (Espaço) só aceita com dois ou mais, e "Voltar" desiste do empate. Aqui pode haver botão principal, porque é uma confirmação.
- **O anúncio curto reaproveita o do "Todos jogam"**, com o título "Desempate!" e só os mímicos que continuam.
- **"Desfazer" fica na carta do desempate**, até alguém apertar "Começar", como nas regras.

**Final**

- **"Vale a vitória!" aparece no anúncio e no painel**, quando o time da vez está no Fim. Se for desempate dessa rodada, aparece também nele.
- **Quando um time vence a rodada de outro, o painel diz "Acertou e ganha a vez!"** durante o passeio.
- **Espaço na vitória é "Jogar de novo".** Leva à nova partida, que já vem com os times salvos. Tamanho e pacote são escolhidos de novo, como sempre.
- **O confete tem posições fixas, calculadas a partir do índice**, como em `telas.html`. Só anima `transform` e `opacity`. Com movimento reduzido, ele some e o peão fica parado.
- **O menu não aparece na vitória**, porque "Início" já está na tela.

**Motor e bibliotecas**

- **Nenhuma regra nova.** Empate, desempate, vitória e desfazer já existem no motor, com testes. Entra só um seletor, `valeVitoria`.
- **Nenhuma biblioteca nova.** O Motion repete o pulo e a queda com `repeat: Infinity`, conferido na documentação.

## Tarefas

### [x] 1. Quem disputa e o que está em jogo

- Arquivos: alterar `src/regras/seletores.ts`, `src/telas/partida/textos.ts` e os testes
- O que fazer: `valeVitoria`, o número fixo de cada time e as frases para dois, três e quatro mímicos: anúncio, carta, "olhos fechados", mímica, desempate e troca da vez.
- Como verificar: testes primeiro. `valeVitoria` só com o time da vez no Fim, nos três tamanhos. Frases com 2, 3 e 4 nomes e com time sem "Time" no nome.
- Commit: `feat(partida): diz quando a rodada vale a vitória`

### [x] 2. Anúncio "Todos jogam!"

- Arquivos: criar `src/telas/partida/Anuncio.tsx` com o CSS; alterar `src/telas/partida/TelaDaPartida.tsx`
- O que fazer: fundo `--todos` que entra de baixo e mímicos que saltam um por vez, em 0,8 s. Fica 3 s ou até Espaço. Entra depois das cortinas, da troca da vez e do passeio do peão. Variante "Vale a vitória!".
- Como verificar: capturas com 2, 3 e 4 times, a de 2 ao lado da imagem 06. Nomes de 14 letras. Espaço repetido fecha só o anúncio e não sorteia a categoria. Contraste dos textos em 4,5 ou mais.
- Commit: `feat(telas): anuncia a rodada em que todos jogam`

### [x] 3. Carta e mímica com vários mímicos

- Arquivos: alterar as telas de `src/telas/partida/rodada/`
- O que fazer: "Ana e Pedro, leiam o QR code". Em "olhos fechados", só os mímicos ficam de olhos abertos. Mímica com todos os times adivinhando e cada mímico ao lado da cor do seu time. "Todos desistem".
- Como verificar: capturas com 2, 3 e 4 times, nos dois modos, com nomes longos. "Acertou!" vai para a pergunta, e "Todos desistem" passa a vez.
- Commit: `feat(telas): joga a rodada com um mímico por time`

### [x] 4. "Quem acertou primeiro?"

- Arquivos: criar `src/telas/partida/rodada/QuemAcertou.tsx` com o CSS
- O que fazer: um cartão por time, na cor dele, com peão, nome e tecla. "Empate" (E) e "Ninguém" (N). Sem botão principal.
- Como verificar: capturas com 2, 3 e 4 cartões, a de 2 ao lado da imagem 08. Teclas 1 a 4, E e N. Espaço não faz nada.
- Commit: `feat(telas): pergunta quem acertou primeiro`

### [x] 5. Empate e desempate

- Arquivos: criar `src/telas/partida/rodada/marcacao.ts` com teste; alterar `QuemAcertou.tsx` e `Anuncio.tsx`
- O que fazer: marcar os empatados, sortear outra palavra da mesma categoria e anunciar "Desempate!". "Desfazer" na carta do desempate.
- Como verificar: empate de dois entre três leva só os dois. Empate de novo no desempate. Um time só não passa. Desfazer volta para a pergunta com todos os times. A palavra nova não aparece na TV.
- Commit: `feat(telas): desempata entre os times que acertaram juntos`

### [x] 6. Troca da vez e rodada final

- Arquivos: alterar `src/telas/partida/PeaoAndando.tsx`, `src/telas/partida/QuemJoga.tsx` e o painel
- O que fazer: "Acertou e ganha a vez!" quando a vez era de outro. Aviso "Vale a vitória!" no painel.
- Como verificar: um time comum vence a rodada de outro. Um time no Fim vence a rodada de outro e, sem passeio, aparece no anúncio com a vez. Um time no Fim perde e tenta de novo na próxima vez.
- Commit: `feat(telas): destaca quem ganhou a vez e a rodada final`

### [x] 7. Vitória

- Arquivos: criar `src/telas/partida/Vitoria.tsx`, `src/telas/partida/confete.ts` com teste e o CSS; alterar `src/telas/Jogo.tsx`
- O que fazer: peão gigante que pula, confete, nome do time e dos jogadores. "Jogar de novo", "Início" e "Desfazer" menor.
- Como verificar: captura ao lado da imagem 09. Oito jogadores de 14 letras e time de 16 letras cabem. Quadros por segundo com o confete caindo. Desfazer volta para a pergunta, e marcar outro time segue o jogo.
- Commit: `feat(telas): comemora a vitória`

### [x] 8. Limpeza dos provisórios

- Arquivos: remover `RodadaProvisoria.tsx`, `VitoriaProvisoria.tsx`, `resultadoProvisorio.ts` e o teste; limpar `Painel.module.css`
- O que fazer: tirar o que sobrou das telas provisórias, inclusive estilos sem uso.
- Como verificar: nenhuma ocorrência de "provisor" em `src/`. Lint, tipos, testes e build passam.
- Commit: `refactor(telas): remove a rodada provisória`

### [x] 9. Conferência no navegador

- Arquivos: só correções do que aparecer
- O que fazer: roteiro com o Chromium do Playwright, fora do projeto. Partidas rápidas inteiras com 2, 3 e 4 times, com empate, "Ninguém" e vitória de rodada por outro time. Recarregar em cada etapa, abrir o menu em cada etapa, Espaço repetido, movimento reduzido, textos com 28 px ou mais e margem de 48 px. Repetir a busca da palavra na TV, agora também no desempate.
- Como verificar: roteiro sem falhas e sem erro no console, em 1920×1080, 1366×768 e 1280×800.
- Commit: `fix(partida): ...`, se houver correção

### [x] 10. Publicação

- Arquivos: `docs/ux-ui.md` e `docs/decisoes.md`, com o que foi decidido aqui
- O que fazer: lint, tipos, testes, build, push e `npx wrangler deploy`. Repetir o essencial no endereço publicado e pedir o teste único das fases 6 e 7. Com o ok, encerrar as duas, cada uma com o seu registro.
- Como verificar: no site no ar, uma partida rápida até a vitória.
- Commit: `docs: registra as decisões da fase 7`

## Critérios de pronto

| Critério | Como será comprovado |
|---|---|
| Uma partida rápida vai do início à vitória sem nenhum elemento provisório | Partidas inteiras da tarefa 9 e busca da tarefa 8 |
| O anúncio fica equilibrado com 2, 3 e 4 times | Capturas da tarefa 2, e o olhar do usuário |
| Empate entre dois de três times leva só os dois para o desempate | Teste do motor, que já existe, e roteiro da tarefa 5 |
| Time que vence a rodada de outro aparece claramente com a vez | Roteiro e capturas da tarefa 6, com e sem passeio do peão |
| Time no Fim que perde a rodada tenta de novo na próxima vez | Teste do motor e roteiro da tarefa 6 |
| Desfazer a vitória volta para a pergunta | Roteiro da tarefa 7 |
| "Jogar de novo" abre a nova partida com os mesmos times | Roteiro da tarefa 7, comparando os nomes |

## Só o usuário pode fazer

Um teste só, para as fases 6 e 7, no endereço publicado:

- Ler o QR code da TV com o celular, a uns 3 metros, em uma rodada normal e em uma "Todos jogam", com dois celulares.
- Jogar uma partida rápida até a vitória e dizer se o anúncio, os 10 segundos finais e a vitória empolgam.

Empate, "Ninguém", desfazer e as outras combinações eu confiro no navegador.

## Riscos

- **O anúncio cansar, porque aparece em toda casa especial.** Espaço pula na hora. Se incomodar no teste, encurtar é trocar um número.
- **Quatro mímicos com nomes longos ficarem apertados na carta.** Os nomes vão para uma lista com a cor de cada time, e o título vira "Mímicos, leiam o QR code".
- **O confete pesar no notebook.** São umas 70 peças, animadas só com `transform`. Se os quadros caírem, diminuo a quantidade.
- **A fase 6 mudar algo que este plano supõe.** Releio este plano antes de começar a fase 7 e anoto os ajustes nele.

## Ajustes durante a execução

- As tarefas 2 a 7 foram para dois commits, porque a mesma tela decide entre elas.
- O anúncio abre por cima da tela seguinte, como o menu, e segura as teclas dela.
- Com três ou quatro mímicos, o título da carta é "Mímicos, leiam o QR code", e os nomes ficam embaixo, com a cor de cada time.
- Defeito da fase 6, achado aqui e corrigido no ar: a troca de telas desligava a abertura das cortinas, e uma partida nova parava em "Quem começa?". Os roteiros da fase 6 começavam no meio da rodada. Agora há um que parte da tela inicial.
- Se a página não carregar, como nos segundos depois de um deploy, aparece "A página não abriu. Recarregue."

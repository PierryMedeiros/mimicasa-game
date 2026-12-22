# Plano da fase 2: Motor de regras, com testes

## Resumo

No fim, uma partida inteira roda só com código: criar os times, definir quem começa, jogar rodadas normais e "Todos jogam", desempatar, andar, desfazer e vencer. Cada regra de `docs/regras.md` tem teste com nome próprio, e 1.000 partidas simuladas provam que nada trava. Nada muda na tela.

## Decisões

**Regras que o documento deixava em aberto**

- **"Empate" também pode ser desfeito, até alguém apertar "Começar" no desempate.** O documento diz que o desfazer vale até a próxima categoria ser definida, mas o desempate não define categoria. Sem isso, um clique errado em "Empate" não teria volta. Depois do "Começar" a nova palavra já está em jogo, e o desfazer some.
- **Quem sai no desempate também roda o mímico.** Esse mímico atuou na primeira palavra, e a seção 1 manda rodar sempre que o time faz mímica. Na prática, toda rodada "Todos jogam" roda o mímico de todos os times, uma vez só, no fim.
- **"Desistir" antes de "Começar" também roda o mímico.** A seção 5 diz que vale como erro nos dois casos.
- **"Depois: Pedro, do Time Azul" considera a rodada atual.** Em "Todos jogam", o mímico do próximo time já está atuando agora. O seletor mostra o jogador seguinte dele, que é quem vai mesmo jogar se a vez passar.
- **Nomes repetidos no mesmo time são aceitos.** Pode haver duas Anas, e nenhuma regra proíbe.

As duas primeiras entram em `docs/regras.md`, que manda na lógica.

**Tipos, ajustados em relação a `docs/arquitetura.md`**

- `Rodada.categoria` e `Rodada.palavra` deixam de aceitar `null`: a rodada só nasce quando as duas são definidas. Antes disso, `partida.rodada` é `null`, e os seletores dizem quem vai jogar.
- "Seu time acertou?" usa as ações que já existem: "Sim" é `CONFIRMAR_TIME` com o time da vez, e "Não" é `CONFIRMAR_NINGUEM`.
- Em "Todos jogam", o dado que vem em `ACERTOU` é ignorado. Vale o de `CONFIRMAR_TIME`, porque ali ainda não se sabe quem acertou.
- Durante a fase `ordem`, `timeDaVez` é o primeiro time do cadastro, só para o campo nunca ficar vazio.
- `criarPartida` devolve `{ ok: true, partida }` ou `{ ok: false, erros }`. Os erros são dados, com o time, o tipo e quantos jogadores faltam. O texto em português fica para a tela, na fase 4.

**Comportamento**

- **Ação com valor impossível também não muda nada:** dado fora de 1 a 6 ou quebrado, palavra vazia, time que não está na rodada, empate com menos de dois times ou com time repetido.
- **Ação ignorada devolve o mesmo objeto**, não uma cópia. A tela percebe que nada mudou, e o teste confere com `toBe`.
- **`retomar(partida)` entra nesta fase.** A seção 10 das regras manda uma partida interrompida na mímica voltar para a carta. É lógica pura. A fase 4 a usa ao ler o armazenamento.
- **A pureza vira teste permanente.** Ele lê os arquivos de `src/regras/` e falha se aparecer importação de fora da pasta, `Math.random`, `Date`, `performance`, `window`, `document` ou armazenamento.
- **Nenhuma biblioteca nova.** Só o Vitest 5.1.2, já instalado. `test.each` com `$propriedade` no título e a leitura de arquivos com `import.meta.glob` foram ensaiadas fora do projeto.

## Tarefas

Nas tarefas 2 a 10, o teste vem primeiro e precisa falhar antes de a regra ser escrita.

### [x] 1. Tipos

- Arquivos: criar `src/regras/tipos.ts`; alterar `docs/arquitetura.md`
- O que fazer: os tipos de `docs/arquitetura.md` com os ajustes acima, mais `TipoDeCasa` (`comum`, `todos`, `escolha`, `inicio`, `fim`). Atualizar o documento para o código e o texto ficarem iguais.
- Como verificar: `pnpm typecheck` e `pnpm lint`.
- Commit: `feat(regras): define os tipos da partida`

### [x] 2. Tabuleiros

- Arquivos: criar `src/regras/tabuleiros.ts` e `src/regras/tabuleiros.test.ts`
- O que fazer: os três tamanhos com as casas da seção 2 das regras, `casaFinal(tamanho)` e `tipoDaCasa(tamanho, casa)`.
- Como verificar: testes para os três tamanhos com a lista exata de casas especiais, Fim em 53, 37 e 25, e nenhuma casa nas duas listas.
- Commit: `feat(regras): adiciona os três tabuleiros`

### [x] 3. Criar partida

- Arquivos: criar `src/regras/criarPartida.ts` e `src/regras/criarPartida.test.ts`
- O que fazer: validar de 2 a 4 times, cor sem repetir, de 2 a 8 jogadores por time, nome de time e de jogador preenchidos. Tirar espaços das pontas dos nomes. Todos os erros saem de uma vez, cada um com o seu time. Partida válida começa na fase `ordem`, com todos na casa 0.
- Como verificar: um teste por erro, um com erros em dois times ao mesmo tempo e um com times de tamanhos diferentes.
- Commit: `feat(regras): cria a partida com validação dos times`

### [x] 4. Do começo até a mímica

- Arquivos: criar `src/regras/reduzir.ts`, `src/regras/seletores.ts`, `src/regras/apoioDeTeste.ts` e `src/regras/reduzir.comeco.test.ts`
- O que fazer:
  - Seletores de que o motor precisa: `tipoDaRodada` e `mimicosDaRodada`.
  - Ações `DEFINIR_ORDEM`, `DEFINIR_CATEGORIA`, `COMECAR` e `TEMPO_ESGOTADO`.
  - `apoioDeTeste.ts`: montar uma partida em qualquer situação e congelar o estado por inteiro, para o teste falhar se `reduzir` alterar a partida recebida.
- Como verificar: Início é rodada "Todos jogam", casa comum chama só o time da vez, casa especial chama um mímico por time, e o tempo esgotado leva à pergunta.
- Commit: `feat(regras): leva a partida do começo até a mímica`

### [x] 5. Rodada normal e movimento

- Arquivos: alterar `reduzir.ts`; criar `src/regras/reduzir.normal.test.ts`
- O que fazer: "Acertou!", "Sim", "Não" e "Desistir", com troca de mímico, passagem de vez em círculo e `MOVIMENTO_CONCLUIDO`. Dado maior que o necessário para no Fim.
- Como verificar: quem acerta anda e continua com a vez, já com outro mímico; quem erra ou desiste fica parado e passa a vez; o rodízio funciona com times de 2 e de 5 jogadores.
- Commit: `feat(regras): resolve a rodada normal e o movimento`

### [x] 6. Todos jogam

- Arquivos: alterar `reduzir.ts`; criar `src/regras/reduzir.todos.test.ts`
- O que fazer: "Acertou!" para o tempo e abre a pergunta; o vencedor anda e fica com a vez; "Ninguém" e "Todos desistem" passam a vez para depois do time da vez; o mímico de todos roda.
- Como verificar: os casos da fase, incluindo o time que erra em casa especial e faz outra rodada especial na próxima vez.
- Commit: `feat(regras): resolve a rodada todos jogam`

### [x] 7. Desempate

- Arquivos: alterar `reduzir.ts` e `docs/regras.md`; criar `src/regras/reduzir.empate.test.ts`
- O que fazer: `CONFIRMAR_EMPATE` volta para a carta com palavra nova, mesma categoria, mesmos mímicos e só os empatados. Aceita empate em cima de empate. Registrar na seção 6 das regras que quem sai no desempate também roda o mímico.
- Como verificar: três times com dois empatados; quem saiu não pode ser marcado como vencedor; "Ninguém" após o empate passa a vez para depois do time da vez; os mímicos rodam uma vez só.
- Commit: `feat(regras): resolve o desempate`

### [ ] 8. Fim e vitória

- Arquivos: alterar `reduzir.ts`; criar `src/regras/reduzir.vitoria.test.ts`
- O que fazer: a seção 7 das regras. Chegar ao Fim não vence. Time no Fim que está com a vez e acerta primeiro vence. Time no Fim que acerta na rodada de outro não anda nem vence, e vai direto para a fase `categoria` com a vez.
- Como verificar: os quatro casos da seção 7, mais a vitória depois de um desempate.
- Commit: `feat(regras): decide a chegada ao fim e a vitória`

### [ ] 9. Desfazer

- Arquivos: alterar `reduzir.ts` e `docs/regras.md`; criar `src/regras/reduzir.desfazer.test.ts`
- O que fazer: guardar em `anterior` a situação para onde voltar, sempre com o `anterior` dela vazio. Limpar ao definir a categoria e, no desempate, ao apertar "Começar". Registrar o desfazer do empate na seção 8 das regras.
- Como verificar: um teste para cada resultado, "Acertou!", "Sim", "Não", "Desistir" na carta, "Desistir" na mímica, time, "Empate", "Ninguém" e vitória. Cada um confere fase, palavra, posições, vez e mímicos. Desfazer duas vezes não faz nada na segunda.
- Commit: `feat(regras): desfaz o último resultado`

### [ ] 10. Seletores e retomada

- Arquivos: alterar `src/regras/seletores.ts`; criar `src/regras/seletores.test.ts`, `src/regras/retomar.ts` e `src/regras/retomar.test.ts`
- O que fazer: `proximoAJogar` e `casasDoCaminho`, que lista as casas por onde o peão passa, da seguinte até a de chegada. Completar os testes dos seletores da tarefa 4. `retomar` devolve a partida para a carta se ela parou na mímica e não mexe nas outras fases.
- Como verificar: próximo time em círculo; mímico certo em rodada normal e em "Todos jogam"; caminho que para no Fim.
- Commit: `feat(regras): adiciona os seletores e a retomada da partida`

### [ ] 11. Ação fora de hora e pureza

- Arquivos: criar `src/regras/reduzir.foraDeHora.test.ts` e `src/regras/pureza.test.ts`
- O que fazer: uma tabela com todas as 7 fases e todas as 11 ações. Cada par que não está previsto nas regras precisa devolver o mesmo objeto. O teste de pureza descrito nas decisões.
- Como verificar: os testes passam. Quebrar a pureza de propósito, ver o teste falhar e desfazer.
- Commit: `test(regras): garante pureza e ação fora de hora sem efeito`

### [ ] 12. Simulação de 1.000 partidas

- Arquivos: criar `src/regras/simulacao.test.ts`
- O que fazer:
  - Gerador de números com semente fixa, dentro do teste. As 1.000 partidas se dividem entre os 3 tamanhos e de 2 a 4 times, com times de tamanhos diferentes.
  - Sortear acertos, erros, desistências, empates, desfazer e ações fora de hora.
  - A cada passo: peão entre o Início e o Fim, time da vez existente, mímico dentro do time e só um nível de `anterior`. A cada 10 passos e no fim: a partida em JSON e de volta continua igual.
  - Limite de passos por partida. Se estourar, a mensagem diz a semente, para repetir o caso.
- Como verificar: todas terminam com vencedor na casa do Fim. No ensaio, 400 mil passos parecidos levaram 0,2 segundo, então a meta é ficar abaixo de 5 segundos.
- Commit: `test(regras): simula mil partidas inteiras`

### [ ] 13. Publicação

- Arquivos: nenhum
- O que fazer: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, push e `npx wrangler deploy`.
- Como verificar: a página publicada continua abrindo igual à da fase 1. O motor ainda não é usado por nenhuma tela, então o site não muda.

## Critérios de pronto

| Critério | Como será comprovado |
|---|---|
| Todos os casos acima têm teste com nome claro, e todos passam | Lista do `pnpm test` ao lado dos 11 casos da fase, um por um |
| `src/regras/` não importa React, DOM, `Math.random`, `Date` nem nada de outras pastas | Teste de pureza, na tarefa 11 |
| A simulação de 1.000 partidas termina em poucos segundos | Tempo mostrado pelo Vitest, na tarefa 12 |
| Uma partida convertida em JSON e de volta continua igual | Conferido durante a simulação, em todas as fases |

## Só o usuário pode fazer

- Ler a lista de testes, que eu mostro no fim, e dizer se alguma regra está errada ou faltando.

Não há nada para testar em celular ou TV nesta fase.

## Riscos

- **O teste repetir o mesmo engano do código.** Os testes saem de `docs/regras.md`, com o número da seção, e são escritos antes da regra. A simulação confere por outro caminho.
- **Os tipos precisarem mudar quando as telas chegarem.** É barato nesta altura: ainda não há partida salva de ninguém, e o TypeScript aponta cada lugar a ajustar.
- **Animação atrasada depois de um desfazer.** Um `MOVIMENTO_CONCLUIDO` antigo pode chegar quando já existe outro movimento. O motor não tem como saber, então a fase 5 precisa cancelar a animação ao desfazer.

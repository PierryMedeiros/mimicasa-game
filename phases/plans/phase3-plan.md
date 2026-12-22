# Plano da fase 3: Banco de palavras e sorteio sem repetição

## Resumo

No fim, o jogo sabe sortear uma palavra de qualquer categoria, com ou sem o pacote apimentado, sem repetir entre partidas. O histórico sobrevive a recarregar a página e nunca derruba o jogo, mesmo quebrado ou bloqueado pelo navegador. Nada muda na tela.

## Decisões

- **As fases 3 e 4 saem em sequência, com um só "pode executar".** Pedido do usuário. A fase 3 não tem nada que dependa dele, então é encerrada e publicada sem parar, e a fase 4 começa logo depois.
- **Três peças separadas em `src/palavras/`:** as listas, o sorteio puro e o baralho, que junta sorteio, histórico e armazenamento. O sorteio puro recebe o histórico e devolve um novo, igual ao estilo do motor.
- **O histórico vive na memória e é copiado para o `localStorage`.** Se o navegador bloquear o armazenamento, as palavras continuam sem repetir até a página ser recarregada.
- **O histórico guarda as palavras, e não a posição delas na lista.** Se uma palavra for trocada depois, o resto do histórico continua certo. Palavra que não existe mais na lista é ignorada na leitura.
- **A ordem do histórico importa.** A última palavra de cada lista é a última que saiu, e é ela que não pode abrir a volta seguinte.
- **Dado parcialmente quebrado perde só a parte ruim.** Se a lista de Ação vier estragada, as outras cinco categorias continuam valendo. Versão diferente descarta tudo, como manda `docs/arquitetura.md`.
- **"1 em cada 4" é uma chance de 25% em cada sorteio**, e não uma apimentada fixa a cada quatro. Assim ninguém prevê quando ela vem.
- **Zerar pelo botão esquece também a última palavra.** A regra de não repetir a última vale quando a lista acaba sozinha.
- **Leitura e gravação ficam em `src/armazenamento.ts`**, fora de `palavras/`, porque a fase 4 usa o mesmo código para configurações, partida e times. Entra na lista de pastas de `docs/arquitetura.md`.
- **O gerador com semente dos testes sai de `simulacao.test.ts` para `src/regras/apoioDeTeste.ts`**, para os testes de palavras usarem o mesmo.
- **O teste de conteúdo não reprova ponto final.** "E.T." e "Monstros S.A." terminam em ponto porque o nome é assim.
- **Nenhuma biblioteca nova.** Ensaiado em uma cópia fora do projeto, com as versões instaladas: importar o JSON de `conteudo/` com tipos, build, e testes com `localStorage` ausente, proibido e quebrado.

Conferido antes de planejar: os seis arquivos já cumprem todos os critérios de conteúdo, e os 238 testes atuais passam.

## Tarefas

Nas tarefas 2 a 5, o teste vem primeiro e precisa falhar antes de o código ser escrito.

### [x] 1. Planos

- Arquivos: `phases/plans/phase3-plan.md` e `phases/plans/phase4-plan.md`
- O que fazer: guardar os dois planos aprovados.
- Como verificar: `git status` limpo depois do commit.
- Commit: `docs: planeja as fases 3 e 4`

### [x] 2. Listas e teste de conteúdo

- Arquivos: criar `src/palavras/listas.ts` e `src/palavras/listas.test.ts`
- O que fazer: importar os seis arquivos de `conteudo/palavras/`, sem movê-los, em um registro por categoria com nome, livres e apimentadas.
- Como verificar: testes para 400 livres e 25 apimentadas por categoria, letra do arquivo igual à do registro, nenhuma repetida entre as 2.550 sem diferenciar maiúsculas, de 1 a 35 letras, sem espaço nas pontas nem dobrado, primeira letra maiúscula e, em Ação e Difícil, uma palavra só. A falha diz qual é a palavra.
- Commit: `feat(palavras): carrega as listas com teste de conteúdo`

### [x] 3. Sorteio

- Arquivos: criar `src/palavras/sortear.ts` e `src/palavras/sortear.test.ts`; alterar `src/regras/apoioDeTeste.ts` e `src/regras/simulacao.test.ts`
- O que fazer: `sortear`, com categoria, pacote, histórico e gerador de números por parâmetro, seguindo as cinco regras de `docs/palavras.md`. Devolve a palavra e o histórico novo, sem alterar o que recebeu.
- Como verificar:
  - 400 sorteios sem o pacote dão 400 palavras diferentes, e o 401 funciona sem repetir a última, em várias sementes.
  - 5.000 sorteios sem o pacote não trazem nenhuma apimentada.
  - 5.000 sorteios com o pacote e semente fixa dão entre 22% e 28% de apimentadas. No ensaio, 200 sementes ficaram entre 23,3% e 26,6%.
  - Acabar as apimentadas zera só elas, e acabar uma categoria não mexe nas outras.
  - Os extremos do gerador, 0 e quase 1, devolvem palavra válida.
  - A simulação da fase 2 continua passando com o gerador no lugar novo.
- Commit: `feat(palavras): sorteia sem repetir`

### [ ] 4. Armazenamento local

- Arquivos: criar `src/armazenamento.ts` e `src/armazenamento.test.ts`; alterar `docs/arquitetura.md`
- O que fazer: `ler(chave, versao)` e `guardar(chave, versao, dados)`, com `try/catch` em volta de tudo, inclusive do acesso a `localStorage`, que já pode falhar sozinho.
- Como verificar: ida e volta; chave ausente; JSON quebrado; JSON válido em outro formato; outra versão; armazenamento ausente, proibido e cheio. Nenhum caso lança erro.
- Commit: `feat(estado): lê e guarda no navegador sem quebrar`

### [ ] 5. Baralho com histórico

- Arquivos: criar `src/palavras/baralho.ts` e `src/palavras/baralho.test.ts`
- O que fazer: `criarBaralho(aleatorio)` lê `mimicasa:usadas` e devolve `sortear(categoria, apimentado)` e `zerar()`. Cada sorteio já grava o histórico.
- Como verificar:
  - Um baralho novo sobre o mesmo armazenamento, que é o mesmo que recarregar a página, não repete o que já saiu.
  - 400 palavras diferentes mesmo criando um baralho novo a cada 50.
  - Histórico vazio, quebrado, de outra versão, com lista nula, número no lugar de texto ou palavra desconhecida não derruba nada.
  - Com o armazenamento bloqueado, 400 sorteios seguidos ainda dão 400 palavras.
  - `zerar` esvazia a memória e o armazenamento.
- Commit: `feat(palavras): lembra as palavras usadas entre partidas`

### [ ] 6. Publicação e encerramento

- Arquivos: `phases/phase3.md`, `CLAUDE.md`, `docs/decisoes.md`
- O que fazer: lint, tipos, testes e build. Push e `npx wrangler deploy`. Depois, a lista "Ao terminar uma fase" do `CLAUDE.md`.
- Como verificar: a página publicada continua abrindo igual. O baralho ainda não é usado por nenhuma tela.
- Commit: `docs: marca a fase 3 como concluída`

## Critérios de pronto

| Critério | Como será comprovado |
|---|---|
| Sortear 400 vezes a mesma categoria, sem o pacote, devolve 400 palavras diferentes | Teste da tarefa 3, nas seis categorias |
| O sorteio 401 funciona e não repete a última | Teste da tarefa 3, em várias sementes |
| Sem o pacote, nenhuma apimentada sai em 5.000 sorteios | Teste da tarefa 3 |
| Com o pacote, a proporção de apimentadas fica perto de 25% | Teste semeado da tarefa 3, entre 22% e 28% |
| `localStorage` vazio, quebrado ou bloqueado não derruba o jogo | Testes das tarefas 4 e 5 |

## Só o usuário pode fazer

Nada é obrigatório. Se quiser, leia `conteudo/palavras/` e diga quais palavras não combinam com a família. Eu troco, mantendo a quantidade.

## Riscos

- **Duas abas abertas ao mesmo tempo.** Cada uma tem a sua memória, e a última a sortear grava por cima. O pior efeito é repetir uma palavra. Não vale complicar o código por isso.
- **As palavras ficam no arquivo público do site.** Já era assim por decisão: não há segredo no código, só na tela da TV durante a rodada.
- **O peso das listas chegar ao celular.** São cerca de 40 KB. A fase 6 carrega a carta separada do jogo, então o celular não baixa as listas.

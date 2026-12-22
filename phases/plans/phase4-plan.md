# Plano da fase 4: Início, nova partida e configurações

## Resumo

No fim, dá para abrir o jogo, cadastrar de 2 a 4 times, escolher tamanho e pacote, ajustar as configurações, ler como se joga e começar. A partida criada fica salva e pode ser continuada depois de recarregar. O tabuleiro ainda não existe: uma tela provisória mostra o resumo da partida.

Começa logo depois da fase 3, com o mesmo "pode executar".

## Decisões

**Nova partida**

- **Campo de jogador vazio é ignorado ao começar.** Como Enter cria o próximo campo, é comum sobrar um vazio no fim, e travar por isso irritaria. O que conta são os nomes preenchidos: com menos de 2, aparece "Falta 1 jogador" ou "Faltam 2 jogadores". Nome de time vazio trava, com "Dê um nome ao time".
- **Backspace em um campo de jogador vazio remove o campo** e volta para o anterior. É o jeito de tirar alguém, porque a imagem não traz botão para isso.
- **Os nomes são salvos enquanto se digita**, e não só ao começar. Recarregar ou abrir as configurações no meio do cadastro não perde nada.
- **Até 3 jogadores, uma coluna, como na imagem. A partir de 4, duas colunas.** É o que faz caber 4 times de 8 em 1080 px, com textos de 28 px ou mais. Ensaiado no navegador.
- **Nome de jogador com até 14 letras e de time com até 16.** No caso mais apertado, um nome longo termina em reticências no cadastro.
- **Time novo pega a primeira cor livre**, com o nome padrão da cor, e entra no fim da ordem.
- **"Abrir as cortinas" mostra a tecla Espaço**, que não está na imagem. `docs/ux-ui.md` diz que cada botão mostra a sua tecla e que as imagens trazem só o essencial.
- **Começar uma partida nova substitui a salva, sem confirmação.** Quem tem partida salva vê "Continuar partida" como botão principal da tela inicial, então chegar até aqui é uma escolha.

**Teclado**

- **Espaço faz sempre a ação principal**, mesmo com o foco em outro botão. Quem navega com Tab aperta Enter para usar o botão em foco. Sem isso, clicar em "Com" e apertar Espaço repetiria o "Com" em vez de começar.
- **Tamanho, pacote e modo da palavra são botões de opção nativos**, com setas do teclado e leitura de tela já resolvidas.
- **O bloqueio de 400 ms vale para cliques, Enter e atalhos**, e não para digitar nomes.
- **F liga e desliga a tela cheia em qualquer tela.** O botão visível chega com o menu da partida, na fase 6.
- **Confirmações aparecem no lugar do próprio botão**, sem `<dialog>`: ele sai da escala do palco e fecha com Esc, tecla que o jogo não usa.

**Estado**

- **Três stores do Zustand:** configurações, partida e cadastro dos times. Cada uma grava pelo `src/armazenamento.ts` da fase 3. O `persist` do Zustand não entra: teríamos dois jeitos de validar e versionar.
- **A partida salva é conferida campo por campo ao ser lida.** Qualquer coisa fora do lugar descarta a partida e o jogo abre normalmente. Partida válida passa por `retomar`. Partida na fase `fim` não aparece em "Continuar partida".
- **A tela atual é estado do React, sem biblioteca de rotas.** Recarregar volta para o Início. O endereço com `#` fica livre para a carta do celular.

**Visual**

- **Início com cortinas fechadas:** o palco todo em `--cortina-escura`, com o facho do holofote revelando dobras em `--cortina`. Só cores que já existem. As duas metades já nascem separadas, para a fase 5 abri-las.
- **"Como jogar" tem seis passos em duas linhas**, com desenhos que vêm de `telas.html`: peão, dado, ampulheta e casas. Embaixo, uma faixa com o que vale e o que não vale.
- **Nenhuma biblioteca nova.** `create`, `subscribe` e `getState` do Zustand 5 foram conferidos na documentação.

## Tarefas

A lógica que não depende de tela começa pelo teste, nas tarefas 1 a 5.

### [x] 1. Configurações salvas e baralho único

- Arquivos: criar `src/estado/configuracoes.ts`, seu teste e `src/estado/baralho.ts`
- O que fazer: tempo de 30 a 180, de 15 em 15, padrão 90; modo "QR code" ou "olhos fechados"; volume de 0 a 100, padrão 80. Guardar em `mimicasa:config`. Valor inválido volta ao padrão, sem perder os outros. O baralho da fase 3 é criado uma vez só, com `Math.random`.
- Como verificar: testes de padrão, limites, valor quebrado e ida e volta.
- Commit: `feat(estado): guarda as configurações`

### [x] 2. Partida salva

- Arquivos: criar `src/estado/validarPartida.ts`, `src/estado/partida.ts` e os testes
- O que fazer: `iniciar`, `agir`, que passa a ação para `reduzir`, e `encerrar`. Gravar em `mimicasa:partida` a cada mudança. Validar ao ler.
- Como verificar: partidas em todas as fases, geradas com o motor, são aceitas. Estragar um campo de cada vez leva à partida nula, nunca a erro. Partida na mímica volta na carta.
- Commit: `feat(estado): guarda e retoma a partida`

### [x] 3. Cadastro dos times

- Arquivos: criar `src/estado/cadastro.ts` e teste
- O que fazer: adicionar e remover time, renomear, adicionar e remover jogador, com os limites do motor. Guardar em `mimicasa:times`. Tamanho e pacote ficam fora: começam sempre em "Completa" e "Sem".
- Como verificar: testes de limites, cor livre depois de remover, campo vazio ignorado e leitura de dado quebrado.
- Commit: `feat(estado): guarda o cadastro dos times`

### [x] 4. Duração e mensagens

- Arquivos: criar `src/regras/duracao.ts`, `src/telas/nova-partida/mensagens.ts` e os testes
- O que fazer: a tabela da seção 11 das regras, por tamanho e número de times. Texto em português para cada tipo de `ErroDePartida`.
- Como verificar: as nove combinações da tabela, singular e plural, e um texto para cada erro.
- Commit: `feat(telas): traduz a duração e os erros do cadastro`

### [x] 5. Atalhos e bloqueio de 400 ms

- Arquivos: criar `src/atalhos/regras.ts`, `src/atalhos/useAtalhos.ts`, `src/atalhos/Bloqueio.tsx` e o teste das regras
- O que fazer: um único ouvinte de teclado. Ignora tecla repetida, combinação com Ctrl, Alt ou Meta e digitação em campo de texto. Bloqueia cliques e atalhos por 400 ms a cada troca de tela. F alterna a tela cheia.
- Como verificar: testes das regras com tempo falso. No navegador, Espaço com o foco em outro botão aciona só o principal.
- Commit: `feat(atalhos): centraliza o teclado com bloqueio na troca de tela`

### [x] 6. Peças comuns e peões

- Arquivos: criar `src/componentes/` `botao/`, `etiqueta/`, `cartao/`, `campo/`, `opcoes/`, `confirmacao/` e `peao/`
- O que fazer: botão principal, secundário e com tecla; etiqueta; cartão; campo de texto; grupo de opções; confirmação no lugar. Peão em SVG, com os quatro chapéus copiados de `telas.html` e `useId` no recorte.
- Como verificar: página de ensaio temporária, fora do commit, com todas as peças. Comparar os quatro peões com as referências.
- Commit: `feat(componentes): cria as peças comuns e os peões`

### [x] 7. Tela inicial e navegação

- Arquivos: criar `src/telas/Jogo.tsx`, `src/telas/inicio/` e `src/componentes/palco/CortinasFechadas.tsx`; alterar `src/main.tsx`; remover `src/telas/provisoria/`
- O que fazer: logo sob o holofote com as cortinas fechadas. "Jogar", "Continuar partida", "Como jogar" e "Configurações". Com partida salva, "Continuar partida" é o principal. Sem ela, é "Jogar".
- Como verificar: captura em 1920×1080 com e sem partida salva. Só um botão amarelo em cada caso.
- Commit: `feat(telas): cria a tela inicial`

### [x] 8. Nova partida

- Arquivos: criar `src/telas/nova-partida/`
- O que fazer: a tela 2 de `docs/ux-ui.md`, com as decisões acima. Enter vai para o próximo campo e cria um se for o último. O erro aparece no rodapé do cartão do time e some quando é corrigido. "Voltar" leva ao Início.
- Como verificar: captura ao lado de `07-nova-partida.png` com os mesmos nomes. Capturas com 2, 3 e 4 times e com 4 times de 8.
- Commit: `feat(telas): cria a nova partida`

### [x] 9. Resumo provisório

- Arquivos: criar `src/telas/resumo-provisorio/`
- O que fazer: times, jogadores, tamanho e pacote da partida em andamento, com "Início". É a tela que a fase 5 substitui.
- Como verificar: começar, recarregar e usar "Continuar partida" mostra a mesma partida.
- Commit: `feat(telas): mostra o resumo da partida criada`

### [x] 10. Configurações

- Arquivos: criar `src/telas/configuracoes/`
- O que fazer: tempo com botões de menos e mais, modo da palavra, volume e "Zerar palavras usadas" com confirmação. A tela recebe para onde voltar, porque a fase 6 a abre pelo menu.
- Como verificar: mudar tudo, recarregar e conferir. Zerar limpa `mimicasa:usadas`, e "Não" não limpa.
- Commit: `feat(telas): cria as configurações`

### [x] 11. Como jogar

- Arquivos: criar `src/telas/como-jogar/` e `src/componentes/ampulheta/Ampulheta.tsx`
- O que fazer: os seis passos com desenho e a faixa do que vale, a partir das seções 5, 6, 7 e 9 das regras. A ampulheta recebe a fração de areia, para a fase 6 reaproveitar.
- Como verificar: captura em 1920×1080, tudo em uma tela só, sem texto cortado.
- Commit: `feat(telas): explica como jogar`

### [x] 12. Conferência no navegador

- Arquivos: só correções do que aparecer
- O que fazer: um roteiro com o Chromium do Playwright, fora do projeto, percorre os critérios e o teste manual da fase. Mede a fonte de todo texto visível em todas as telas, o corte de textos e a margem de 48 px. Repete o fluxo inteiro só com o teclado.
- Como verificar: roteiro sem falhas e sem erro no console, em 1920×1080, 1366×768 e 1280×800.
- Commit: `fix(telas): ...`, se houver correção

### [x] 13. Publicação

- Arquivos: `docs/ux-ui.md` e `docs/arquitetura.md`, com o que foi decidido aqui
- O que fazer: lint, tipos, testes, build, push e `npx wrangler deploy`. Repetir o essencial do roteiro no endereço publicado. O encerramento da fase espera o ok do usuário.
- Como verificar: a página no ar abre a tela inicial, começa uma partida e a continua depois de recarregar.
- Commit: `docs: registra as decisões da fase 4`

## Critérios de pronto

| Critério | Como será comprovado |
|---|---|
| Dá para montar uma partida de 3 contra 2 e uma com 4 times | Roteiro da tarefa 12, com captura do resumo |
| Time com menos de 2 jogadores ou nome vazio não começa, e a tela diz o que falta | Testes das tarefas 3 e 4, e o roteiro |
| Recarregar mantém configurações, últimos nomes e a partida em andamento | Testes das tarefas 1 a 3, e o roteiro com recarga de verdade |
| Tudo funciona só com o teclado | Roteiro sem usar o mouse, do Início ao resumo, passando por configurações e "Como jogar" |
| Nova partida bate com a imagem em 1920×1080 | Captura ao lado da referência, com os mesmos nomes |
| Nenhum texto com menos de 28 px | Medição automática em todas as telas |

## Só o usuário pode fazer

- Abrir o endereço publicado e dizer se gosta da tela inicial e de "Como jogar", que não têm imagem de referência.
- Dizer se os textos falam do jeito da família.

O teste manual da fase eu faço no navegador. Celular não entra nesta fase, e a leitura na TV fica para a fase 9.

## Riscos

- **A tela inicial não ter imagem para comparar.** Eu mostro a captura no fim. Se não agradar, o ajuste fica em um componente só.
- **Nomes longos com 4 times cheios.** Terminam em reticências no cadastro. A fase 5 precisa diminuir a fonte do nome do mímico no painel quando ele for longo.
- **A tela cheia ser recusada pelo navegador.** O jogo segue igual, sem erro.
- **O formato da partida mudar nas próximas fases.** A versão guardada junto descarta a partida antiga sem quebrar a tela.

## Ajustes durante a execução

- "Voltar", na nova partida, é um texto sublinhado, e não um botão contornado: com a tecla em "Abrir as cortinas", os dois não cabiam ao lado do título.
- Time sem nome mostra "Falta o nome", mais curto que o texto planejado, para caber ao lado de "Remover".
- Enter no último campo vazio vai para o próximo time e, no último time, para "Abrir as cortinas".
- O bloqueio de 400 ms ficou em `src/atalhos/Atalhos.tsx`, junto com o ouvinte de teclado, e não em um arquivo próprio.
- As peças foram conferidas dentro das telas, sem página de ensaio.
- O roteiro no navegador achou um defeito, já corrigido: o Enter que levava a "Abrir as cortinas" também apertava o botão.

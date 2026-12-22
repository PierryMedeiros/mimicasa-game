# Plano da fase 5: Tabuleiro, dados e animação dos peões

## Resumo

No fim, "Abrir as cortinas" leva ao tabuleiro de verdade: os times rolam o dado para ver quem começa, a categoria é sorteada ou escolhida, e o peão anda pulando de casa em casa. Botões provisórios de acerto e erro permitem jogar uma partida inteira, até a vitória. A mímica em si chega na fase 6.

## Decisões

**Trilha e peões**

- **A posição das casas é calculada em código puro, sem perguntar ao navegador.** `telas.html` usa `getPointAtLength`, que só existe com a página aberta. Com retas e semicírculos, a conta é simples e pode ser testada. No ensaio, a diferença para o navegador ficou abaixo de 0,2 px nos três tamanhos.
- **O tabuleiro é um SVG parado, e cada peão é um elemento separado por cima.** Só o peão é redesenhado enquanto anda. No ensaio, com a trilha completa, a animação ficou em 60 quadros por segundo.
- **O pulo é uma função pura do tempo:** recebe o instante e devolve posição, altura e achatamento. Assim, dá para testar que passa por todas as casas. A fase 8 usa a mesma função para o som do passo.
- **O motor já sabe a casa de chegada, e a tela anima até lá.** Durante o movimento, o peão aparece em `movimento.de`. No fim, a tela manda `MOVIMENTO_CONCLUIDO`.
- **Recarregar no meio do movimento repete o dado e o passeio** ao continuar a partida. O peão termina na casa certa, porque o motor já a guardou.
- **Animação interrompida nunca encerra o movimento.** O Motion não chama `onComplete` depois de `stop()`, como confirmado no ensaio. É o cuidado que a fase 2 pediu para o "Desfazer".
- **Com movimento reduzido, o peão desliza em linha reta até a casa**, como diz `docs/ux-ui.md`. Dados mostram o resultado sem girar, e as cortinas não se movem.

**Começo da partida**

- **Os dados de "Quem começa?" rolam sozinhos, um time por vez.** Espaço mostra o resultado na hora, porque com 4 times e empate a espera passa de 3 segundos. Depois, "Time Azul começa!" fica na tela com o botão "Vamos jogar".
- **Recarregar antes de "Vamos jogar" rola os dados de novo.** Nada foi jogado ainda.
- **As cortinas abrem ao começar e também ao continuar uma partida.** Nos dois casos, a pessoa vem de uma tela com o palco fechado ou ainda vazio.

**Rodada**

- **Espaço não faz nada enquanto o dado rola ou o peão anda.** O critério da fase pede que nenhuma etapa seja pulada, e nenhuma dessas animações, sozinha, passa de 3 segundos.
- **A categoria e a palavra são definidas quando o dado para.** Recarregar no meio do giro volta para "Sortear categoria", sem gastar palavra.
- **Cada botão só vale para a situação em que foi desenhado.** Se a partida já mudou, o toque é ignorado. Isso se soma ao bloqueio de 400 ms, que passa a valer também entre as etapas da partida.
- **A palavra não aparece em lugar nenhum nesta fase.** Ela é sorteada de verdade, com histórico e pacote apimentado, mas a TV não pode mostrá-la, e a carta secreta é da fase 6. As partidas de teste gastam palavras, que voltam com "Zerar palavras usadas".
- **Os botões provisórios resolvem a rodada de uma vez:** "Acertou" e "Não acertou" na casa comum. Em "Todos jogam", um por time e "Ninguém". Empate fica para a fase 7.
- **Quem vence vê "Time Azul venceu!" no painel, com "Início".** É provisório, até a tela da fase 7.
- **Um "Início" discreto no canto permite sair da partida**, que continua salva. A fase 6 o troca pelo menu.

**Painel**

- **"ou aperte Espaço" fica embaixo do botão**, como na imagem, porque a tecla não cabe dentro dele nos 480 px do painel.
- **Em casa especial, o painel avisa "Todos jogam" e lista os mímicos.** O anúncio em tela cheia é da fase 7.
- **Na escolha da categoria, os seis botões ocupam o lugar do peão grande**, um por linha, porque "Pessoa, lugar ou animal" não cabe em duas colunas.
- **O nome do mímico diminui até caber**, sem passar do menor texto permitido. O mesmo ajuste serve à carta da fase 6.
- **Nome de time ganha "Time" quando não tem.** "Os Bons" vira "Time Os Bons começa!" e "Depois: Pedro, do Time Os Bons". Assim, a frase fica certa com qualquer nome.

**Bibliotecas**

- **Motion 15.0.3, já instalado, e nada novo.** `animate`, `useMotionValue`, `AnimatePresence`, `useIsPresent` e `useReducedMotion` foram conferidos na documentação e no ensaio.

## Tarefas

A lógica que não depende de tela começa pelo teste, nas tarefas 1 a 3.

### [x] 1. Geometria da trilha e lugares na casa

- Arquivos: criar `src/componentes/tabuleiro/geometria.ts`, `src/componentes/tabuleiro/lugares.ts` e os testes
- O que fazer: caminho em SVG, comprimento, centro e direção de cada casa nos três tamanhos, com as medidas de `docs/design-artistico.md`. Lugar e escala de cada peão quando 1, 2, 3 ou 4 dividem a casa.
- Como verificar: casas à mesma distância ao longo do caminho; Início e Fim onde as imagens mostram; tudo dentro da área do tabuleiro; linhas que vão e voltam; peões da mesma casa sem posição repetida.
- Commit: `feat(tabuleiro): calcula o centro e a direção das casas`

### [x] 2. Pulo do peão

- Arquivos: criar `src/componentes/tabuleiro/pulo.ts` e teste
- O que fazer: a receita de `docs/animacoes-e-sons.md`: 0,34 s por casa, altura em seno, estica no ar e achata 8% ao tocar o chão, por 80 ms. A variante de movimento reduzido vai em linha reta.
- Como verificar: em cada múltiplo de 0,34 s, o peão está no centro da casa certa, inclusive nas curvas; a altura nunca é negativa; o último instante é a casa de chegada, com escala normal.
- Commit: `feat(tabuleiro): calcula o pulo do peão`

### [x] 3. Dados e ordem dos times

- Arquivos: criar `src/estado/dados.ts`, `src/estado/ordem.ts` e os testes; alterar `src/estado/partida.ts`
- O que fazer: sortear número e letra com gerador por parâmetro. `sortearOrdem` devolve todas as rolagens, rodada por rodada, e o time que começa, com novo dado só para os empatados. Em `partida.ts`, uma forma de agir só se a partida ainda for a mesma que a tela mostrou.
- Como verificar: faces de 1 a 6 e as seis letras com chance parecida; empate duplo e triplo; quem não empatou não rola de novo; o vencedor é sempre o maior da última rolagem; ação sobre partida antiga é ignorada.
- Commit: `feat(estado): sorteia os dados e quem começa`

### [x] 4. Desenho do tabuleiro

- Arquivos: criar `src/componentes/tabuleiro/Tabuleiro.tsx` e `src/componentes/tabuleiro/IconeTodos.tsx`; alterar `src/telas/como-jogar/desenhos.tsx`
- O que fazer: faixa contínua com base escura e borda `--luz`, casas com `stroke-dasharray`, setas, ícones sempre em pé e as duas pontas. "Como jogar" passa a usar o mesmo ícone.
- Como verificar: captura dos três tamanhos ao lado das imagens 01, 02 e 03.
- Commit: `feat(tabuleiro): desenha a trilha nos três tamanhos`

### [x] 5. Peões no tabuleiro

- Arquivos: criar `src/componentes/tabuleiro/Peoes.tsx`
- O que fazer: peões nas suas casas, arrumados em grupo, os de baixo na frente dos de cima. Quem anda fica na frente de todos e segue o pulo da tarefa 2. Quem fica se rearruma. Na chegada, a casa acende uma vez, em 0,3 s.
- Como verificar: capturas com 1, 2, 3 e 4 peões na mesma casa, no meio, na curva, no Início e no Fim. Capturas seguidas de um avanço de 6 casas passando por uma curva.
- Commit: `feat(tabuleiro): anda com o peão de casa em casa`

### [x] 6. Dados animados

- Arquivos: criar `src/componentes/dado/Dado.tsx`; alterar `src/telas/como-jogar/desenhos.tsx`
- O que fazer: dado de letras e de números, girando com troca de faces e parando com um quique em 1 segundo. Avisa quando para. Tamanho por parâmetro.
- Como verificar: para sempre na face pedida, avisa uma vez só, inclusive no modo estrito do React, e não avisa se sair da tela antes.
- Commit: `feat(tabuleiro): rola os dados de letras e de números`

### [x] 7. Tela da partida e painel da vez

- Arquivos: criar `src/telas/partida/` com a tela, o painel e `textos.ts` com teste, e `src/componentes/texto-ajustado/`; alterar `src/telas/Jogo.tsx`, `src/componentes/botao/Botao.tsx` e `src/atalhos/`; remover `src/telas/resumo-provisorio/`
- O que fazer: tabuleiro à esquerda e, sob o holofote, time, mímico, peão grande, botão e "Depois: ...". Bloqueio de 400 ms a cada etapa. "Início" discreto no canto.
- Como verificar: capturas ao lado das imagens 01, 02 e 03 com as mesmas posições. Nome de 14 letras cabe. Testes dos textos com "Time Azul" e "Os Bons".
- Commit: `feat(telas): mostra o tabuleiro e o painel da vez`

### [x] 8. Sorteio e escolha da categoria

- Arquivos: criar os componentes em `src/telas/partida/`
- O que fazer: "Sortear categoria" rola o dado de letras, e a categoria aparece por extenso. Em "Escolha a categoria", seis botões com letra e nome, com as teclas P, O, A, D, L e M. A palavra vem do baralho.
- Como verificar: no navegador, casa comum, "Todos jogam", "Escolha a categoria", Início e Fim. A palavra não está em nenhum texto da página, no título nem no console.
- Commit: `feat(telas): sorteia e escolhe a categoria`

### [x] 9. Rodada provisória e movimento

- Arquivos: criar `src/telas/partida/RodadaProvisoria.tsx`, `src/telas/partida/VitoriaProvisoria.tsx` e a sequência de ações, com teste
- O que fazer: os botões provisórios, o dado de números grande no painel, o passeio do peão e a volta para a próxima vez. No fim, o aviso de vitória.
- Como verificar: teste da sequência de ações a partir de `carta`, `mimica` e `confirmacao`. No navegador, uma partida rápida inteira até a vitória.
- Commit: `feat(telas): joga a rodada com botões provisórios`

### [x] 10. Quem começa

- Arquivos: criar `src/telas/partida/QuemComeca.tsx`
- O que fazer: uma linha por time, com peão, nome e dado. Os empatados rolam de novo, e os outros ficam apagados. O vencedor ganha destaque e o botão "Vamos jogar".
- Como verificar: capturas com 2 e 4 times, com empate forçado. Espaço durante os dados mostra o resultado e não começa a partida.
- Commit: `feat(telas): decide quem começa nos dados`

### [x] 11. Cortinas e troca da vez

- Arquivos: alterar `src/componentes/palco/CortinasFechadas.tsx` e `src/componentes/palco/Holofote.tsx`; criar `src/componentes/palco/AberturaDasCortinas.tsx`
- O que fazer: as duas metades correm para os lados em 1,2 s, e os dados de "Quem começa?" só rolam depois. Na troca de mímico, o holofote apaga, o painel troca e o holofote acende, em 0,7 s.
- Como verificar: capturas em sequência. O painel que está saindo não aceita toque.
- Commit: `feat(telas): abre as cortinas e troca a vez com o holofote`

### [x] 12. Conferência no navegador

- Arquivos: só correções do que aparecer
- O que fazer: um roteiro com o Chromium do Playwright, fora do projeto, percorre os critérios e o teste manual. Inclui Espaço repetido em todas as etapas, recarga em cada fase, movimento reduzido, medida dos quadros por segundo e, de novo, textos com 28 px ou mais e margem de 48 px. As partes rodam em paralelo.
- Como verificar: roteiro sem falhas e sem erro no console, em 1920×1080, 1366×768 e 1280×800.
- Commit: `fix(tabuleiro): ...`, se houver correção

### [x] 13. Publicação

- Arquivos: `docs/ux-ui.md`, `docs/arquitetura.md` e `docs/decisoes.md`, com o que foi decidido aqui
- O que fazer: lint, tipos, testes, build, push e `npx wrangler deploy`. Repetir o essencial do roteiro no endereço publicado. O encerramento da fase espera o ok do usuário.
- Como verificar: no site no ar, começar uma partida, sortear, acertar e ver o peão andar.
- Commit: `docs: registra as decisões da fase 5`

## Critérios de pronto

| Critério | Como será comprovado |
|---|---|
| À primeira vista, o tabuleiro parece um caminho, com começo, direção e fim claros | Capturas da tarefa 4 ao lado das referências, e o olhar do usuário |
| Os três tabuleiros batem com as imagens, sem casa sobreposta ou cortada | Capturas das tarefas 4 e 7, e os testes da tarefa 1 |
| O peão passa por todas as casas, inclusive nas curvas, e termina na posição do motor | Testes da tarefa 2, e posição medida no navegador depois de cada movimento |
| Quatro peões na mesma casa continuam reconhecíveis | Capturas da tarefa 5, no meio, na curva e nas pontas |
| O peão para no Fim quando o dado passa | Roteiro da tarefa 12, com um 6 perto do Fim |
| Espaço apertado várias vezes não pula etapa nem duplica jogada | Roteiro da tarefa 12, comparando as ações com e sem repetição |
| Recarregar durante o movimento deixa o peão na casa certa | Roteiro da tarefa 12, recarregando no meio do passeio |
| Com movimento reduzido, o peão desliza sem pular | Teste da tarefa 2 e roteiro com a preferência ligada |
| A animação fica fluida em tela cheia no notebook | Quadros por segundo medidos no roteiro, e a confirmação do usuário no aparelho dele |

## Só o usuário pode fazer

- Jogar uma partida rápida no notebook, em tela cheia, e dizer se o pulo do peão parece fluido e com peso. Eu meço os quadros, mas a sensação e o aparelho são seus.
- Dizer se o tabuleiro parece um caminho para quem olha pela primeira vez.

O resto do teste manual eu faço no navegador. A leitura na TV fica para a fase 9.

## Riscos

- **A animação engasgar no notebook, mesmo fluida no teste.** Os peões já ficam separados do tabuleiro. Se ainda pesar, o tabuleiro parado vira uma imagem gerada uma vez só, ao abrir a partida.
- **Uma animação que não termina travar a partida.** Se a aba ficar escondida, o navegador pausa os quadros, e tudo continua quando ela volta. Se algo falhar, recarregar e continuar repete o movimento.
- **Peões altos cobrirem casas da linha de cima.** Já acontece nas imagens aprovadas e é aceito. Se atrapalhar na prática, diminuo a escala deles.
- **Os botões provisórios confundirem.** Eles ficam em arquivos com "Provisoria" no nome, para as fases 6 e 7 removerem sem sobra.

## Ajustes durante a execução

- Os peões passam na frente da sanefa. Na linha de cima da partida completa, ela cobria a cabeça deles.
- "Depois: ..." some na escolha da categoria, para os seis botões caberem com nomes longos.
- Nome que não cabe em 28 px quebra em duas linhas, em vez de encolher mais.
- As tarefas 7 a 11 foram para o mesmo commit das telas, porque uma depende da outra. As cortinas têm commit próprio.
- Depois do teste do usuário, a rodada especial ganhou a pergunta "Quem acertou primeiro?" sobre os botões, e o texto passou a dizer que cada mímico faz para o seu time. Antes, "faz a mímica com pierry" parecia dizer que os dois eram do mesmo time.
- A pedido do usuário, o dado de números rola junto com o de letras, e não depois do acerto. Mudou a regra, o motor e o formato da partida salva, que passou para a versão 2.

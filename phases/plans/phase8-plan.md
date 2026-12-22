# Plano da fase 8: Sons e acabamento visual

## Resumo

No fim, cada momento do jogo tem o seu som: dados, passo do peão, ampulheta, 10 segundos finais, alarme, acerto, erro, "Todos jogam", vitória e botões. As animações e as telas são revistas uma a uma, e entram os detalhes que faltam: ícone da aba, transição entre as telas e cursor que some durante a mímica.

## Decisões

**Sons**

- **O script grava os dez WAV sempre iguais.** O ruído vem de um gerador com semente fixa. Rodar de novo não muda os arquivos sem motivo.
- **O pico é medido por teste, e não de ouvido:** ataque de pelo menos 3 ms, fim em silêncio, nada acima de -3 dBFS. É o que garante que não estala.
- **O alarme é o mais alto pela energia, não só pelo pico.** Todos têm pico parecido, e o que faz um som vencer a conversa é a média. Os outros ficam mais baixos nas receitas.
- **A suspensão automática do Howler fica desligada.** Depois de 30 segundos sem som, ele desliga o áudio, e o primeiro som seguinte pode atrasar. No jogo, isso acontece em toda mímica: são 80 segundos de silêncio até o primeiro tique.
- **O volume das configurações vale por `Howler.volume`**, na hora, para tudo.
- **Som que falha é ignorado**, na carga e ao tocar. Nenhuma etapa do jogo espera um som terminar.
- **Os sons não entram na página do celular.** Quem os importa são só as telas da TV.

**Quando cada som toca**

- **O clique dos botões sai de um lugar só, em `Atalhos.tsx`**, para mouse e teclado. Tecla sem ação e toque bloqueado não fazem som.
- **O passo sai da mesma conta que desenha o pulo**, no quadro em que o peão toca o chão, com o tom subindo a cada casa. Com movimento reduzido, toca só o da chegada.
- **O tique segue o cronômetro**, um por segundo, de 0:10 a 0:01. Com o menu aberto, não toca.
- **"Todos jogam", "Vale a vitória!" e "Desempate!" usam o mesmo som.**
- **O erro toca em "Não", "Ninguém" e nas desistências.** "Desfazer" só tem o clique.
- **Abrir o menu corta o som que estiver tocando**, menos o clique.
- **Recarregar não repete som de resultado.** Ele sai da ação de quem apertou, e não da tela que apareceu.

**Acabamento**

- **O ícone da aba é o rosto do peão laranja, em SVG**, com as cores do jogo.
- **O cursor some depois de 3 segundos parado só na tela da mímica**, e volta ao mexer o mouse.
- **As telas de fora da partida trocam com um esmaecer de 0,2 s**, sem atrasar os botões.

**Biblioteca**

- **Howler 2.2.4, já instalado, e nada novo.** Conferi na documentação e no código `volume`, `rate`, `autoSuspend`, `onloaderror` e `onplayerror`.

## Tarefas

### [x] 1. Script dos sons

- Arquivos: criar `scripts/gerar-sons.mjs`, `public/sons/*.wav` e `src/sons/arquivos.test.ts`
- O que fazer: as dez receitas de `docs/animacoes-e-sons.md`, em WAV mono, 44,1 kHz, 16 bits.
- Como verificar: o teste lê cada arquivo e confere formato, duração, ataque, fim, pico e o alarme como o de maior energia. Rodar duas vezes dá os mesmos bytes.
- Commit: `feat(sons): gera os dez sons do jogo`

### [x] 2. Controle de som

- Arquivos: criar `src/sons/sons.ts` e o teste; alterar `src/telas/Jogo.tsx`
- O que fazer: lista dos sons, `tocar(nome)`, corte de tudo, volume ligado às configurações e falha silenciosa. Carregar ao abrir o jogo.
- Como verificar: teste com um tocador falso para volume 0, mudança na hora e falha ao tocar. No navegador, com os arquivos bloqueados, uma partida continua. A página do celular não baixa o Howler.
- Commit: `feat(sons): toca os sons com o volume das configurações`

### [x] 3. Sons da rodada

- Arquivos: alterar `Mimica.tsx`, `Cronometro.tsx`, `FimDoTempo.tsx`, `QuemAcertou.tsx`, `SeuTimeAcertou.tsx` e `Carta.tsx`, em `src/telas/partida/rodada/`, e `src/telas/partida/Menu.tsx`
- O que fazer: ampulheta, tique, alarme, acerto e erro. Corte ao abrir o menu.
- Como verificar: um roteiro grava o nome e o instante de cada som e compara com o esperado em acerto, tempo esgotado, desistência e pausa. São dez tiques, nem mais nem menos.
- Commit: `feat(sons): liga os sons da rodada`

### [x] 4. Sons do tabuleiro, do anúncio e da vitória

- Arquivos: alterar `src/componentes/tabuleiro/pulo.ts` com teste, `PeaoNoTabuleiro.tsx`, `Dado.tsx`, `Anuncio.tsx`, `Vitoria.tsx` e `src/atalhos/Atalhos.tsx`
- O que fazer: passo a cada casa, um som para os dois dados juntos, "Todos jogam", fanfarra e clique.
- Como verificar: o teste do pulo diz em que quadro o peão toca cada casa. No roteiro, um avanço de 6 casas dá seis passos, a menos de um quadro do toque no chão. Dois dados fazem um som só.
- Commit: `feat(sons): liga os sons do tabuleiro, do anúncio e da vitória`

### [x] 5. Revisão das animações

- Arquivos: só o que divergir da tabela de `docs/animacoes-e-sons.md`
- O que fazer: medir a duração de cada linha da tabela e comparar. Repetir com movimento reduzido.
- Como verificar: tabela com o esperado, o medido e o que mudou, anotada neste plano.
- Commit: `fix(telas): ...`, um por correção

### [x] 6. Revisão das telas

- Arquivos: só o que divergir das imagens de `docs/referencias/`
- O que fazer: comparar as dez imagens com o jogo, lado a lado. O que já foi mudado por decisão registrada não conta como diferença.
- Como verificar: capturas em pares e a auditoria de textos e margens das fases 6 e 7.
- Commit: `fix(telas): ...`, um por correção

### [x] 7. Detalhes

- Arquivos: alterar `index.html` e `src/telas/Jogo.tsx`; criar `public/icone.svg` e `src/telas/partida/rodada/useCursorEscondido.ts`
- O que fazer: ícone da aba, transição entre as telas de fora da partida e cursor escondido na mímica.
- Como verificar: o ícone aparece legível em 16 e 32 px. O cursor some em 3 s e volta ao mexer. Espaço logo depois da troca de tela continua bloqueado por 400 ms.
- Commit: `feat(telas): põe o ícone da aba e esconde o cursor na mímica`

### [x] 8. Conferência no navegador

- Arquivos: só correções do que aparecer
- O que fazer: partida inteira a partir da tela inicial, com o registro dos sons, em Chromium e Firefox. Volume mudado no meio. Arquivos de som bloqueados. Os roteiros das fases 6 e 7 de novo.
- Como verificar: roteiro sem falhas e sem erro no console, em 1920×1080, 1366×768 e 1280×800.
- Commit: `fix(sons): ...`, se houver correção

### [x] 9. Publicação

- Arquivos: `docs/animacoes-e-sons.md`, `docs/arquitetura.md` e `docs/decisoes.md`, com o que foi decidido aqui
- O que fazer: lint, tipos, testes, build, push e `npx wrangler deploy`. Conferir no endereço publicado e pedir o teste de ouvido.
- Como verificar: no site no ar, os dez arquivos carregam e uma rodada toca os sons certos.
- Commit: `docs: registra as decisões da fase 8`

## Critérios de pronto

| Critério | Como será comprovado |
|---|---|
| Os dez sons existem, tocam no momento certo e nenhum estala | Teste da tarefa 1, roteiros das tarefas 3 e 4, e o ouvido do usuário |
| O alarme é ouvido com a sala falando alto, no volume padrão | Energia medida na tarefa 1, e o usuário na sala |
| O som do passo acompanha o pulo, sem atraso perceptível | Instantes medidos na tarefa 4, e o ouvido do usuário |
| Volume 0 silencia tudo, e a mudança vale na hora | Teste da tarefa 2 e roteiro da tarefa 8 |
| Sem os arquivos de som, o jogo continua funcionando | Partida com os arquivos bloqueados, tarefa 8 |
| Todas as animações da tabela existem e respeitam o movimento reduzido | Tabela medida da tarefa 5 |

## Só o usuário pode fazer

- Jogar algumas rodadas com som e dizer quais sons agradam e quais mudar. Eu meço formato, volume e instante, mas não ouço.
- Dizer se o alarme vence a conversa da sala, no volume padrão.

O atraso do som pela TV, por HDMI, é da fase 9.

## Riscos

- **Som sintetizado soar pobre ou irritante.** É o mais provável. Cada receita é um bloco separado do script, e trocar uma não mexe nas outras. Um arquivo de fora com o mesmo nome também serve, se a licença permitir.
- **O passo atrasar em relação ao pulo.** Com o áudio sempre ligado, o atraso costuma ser pequeno. Se for perceptível, o som é marcado alguns milissegundos antes do toque.
- **O navegador bloquear o som ao continuar uma partida recarregada.** Todo caminho até a partida passa por um clique ou tecla, que libera o áudio.
- **Dois sons ao mesmo tempo embolarem**, como clique e acerto. O clique é bem mais baixo. Se atrapalhar, ele não toca nos botões que já têm som próprio.

## Animações medidas

Do primeiro quadro que muda ao último, no Chromium. O navegador perde um ou dois quadros nas pontas.

| Animação | Tabela | Medido | Movimento reduzido |
|---|---|---|---|
| Cortinas | 1,2 s | 1,12 s | não existe |
| Troca da vez | 0,7 s | 0,72 s | igual, porque só muda a luz |
| Dados | 1,0 s | 1,00 s | sem girar |
| Peão andando | 0,34 s por casa | 0,33 a 0,35 s | desliza |
| Anúncio | 0,8 s | 0,71 s. Antes, passava de 1 s com quatro mímicos | sem saltos |
| Ampulheta | 0,6 s | 0,56 s | já virada |
| Tempo esgotado | 0,5 s | 0,40 s | sem tremor |
| Clarão do acerto | 0,6 s | 0,60 s | igual, porque não se move |
| Vitória | contínua | contínua | peão parado, sem confete |

## Ajustes durante a execução

- O teste dos arquivos ficou ao lado do script, em `scripts/gerar-sons.test.mjs`, porque usa Node.
- O som dos dados sai das telas, e não de `Dado.tsx`, para dois dados fazerem um som só.
- Nenhuma tela divergiu das imagens fora do que já estava decidido.
- Pela primeira vez, uma partida inteira foi jogada também no Firefox. Era pendência da fase 7.

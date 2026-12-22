# Plano da fase 10: Teste na TV e ajustes

## Resumo

No fim, o jogo está provado na sala de verdade: TV, som, celulares e família. Esta fase é diferente das outras, porque a prova é do usuário. Ela tem três partes: eu preparo o jogo e o roteiro, a família joga, e eu corrijo o que aparecer.

## Decisões

**Ordem do trabalho**

- **O roteiro tem duas etapas, em dias que podem ser diferentes.** A primeira é um ensaio de uns 15 minutos, com uma pessoa, só para TV, som e celulares. A segunda é a partida com a família. Um QR code que não lê ou um som atrasado não podem ser descobertos com a sala cheia.
- **As pendências das fases 6 e 8 entram no ensaio:** aparelhos que leem o QR code, cronômetro contra um relógio de verdade, alarme com a sala falando e atraso do som.
- **As anotações podem vir de qualquer jeito**, até em uma mensagem solta. O roteiro é para a sala não esquecer nada, não para virar formulário.

**O que entra antes do teste**

- **A tela não apaga durante a partida.** A fase pede isso só se ela apagar, mas adianto: é pequeno, e o notebook pode apagar no meio de uma mímica, sem ninguém mexer nele. Usa o bloqueio de tela do navegador, conferido na documentação. Ele só existe em `https`, cai quando a aba é escondida e precisa ser pedido de novo na volta. Onde não existir, nada muda.

**O que só entra se for preciso**

- **Ajuste de margem nas configurações**, se a TV cortar a imagem. Antes, o roteiro ensina a desligar o corte na própria TV, que resolve a maioria dos casos e não encolhe o jogo. O palco inteiro já é escalado em um lugar só, então o ajuste seria pequeno.
- **Adiantar os sons**, se o HDMI atrasar. O passo do peão é o único em que isso se nota.

**Correções**

- **Defeito é corrigido, e ideia vai para "Ideias para depois"**, em `docs/visao.md`. Na dúvida entre os dois, pergunto.
- **Mudança de regra ou de visual pedida pela família** é decisão do usuário, e entra em `docs/decisoes.md`.

## Tarefas

### Parte 1: preparar

### [x] 1. Tela sempre acesa

- Arquivos: criar `src/telas/partida/telaAcesa.ts` com teste e `useTelaAcesa.ts`; alterar `src/telas/partida/TelaDaPartida.tsx`
- O que fazer: pedir o bloqueio ao abrir a partida, pedir de novo quando a aba volta e soltar ao sair. Recusa do navegador é ignorada.
- Como verificar: teste com um navegador falso para pedir, perder, pedir de novo, soltar e recusar. No site publicado, conferir que o bloqueio está ativo durante a partida e solto no Início.
- Commit: `feat(telas): mantém a tela acesa durante a partida`

### [x] 2. Partida longa

- Arquivos: só correções do que aparecer
- O que fazer: uma partida completa, de 52 casas e 4 times, jogada pelo roteiro no navegador. Medir memória, quadros por segundo e elementos na página no começo e no fim.
- Como verificar: a memória não cresce rodada após rodada, e os quadros do fim são como os do começo. O tempo de mímica é curto no roteiro, e isso fica dito.
- Commit: `fix(...): ...`, se houver correção

### [x] 3. Limpeza

- Arquivos: `src/estilos/tokens.css` e o que mais sobrar
- O que fazer: tirar código, estilos e dependências sem uso. O levantamento achou um tamanho de fonte sem uso e alguns tipos exportados à toa. Todas as dependências estão em uso.
- Como verificar: o levantamento repetido volta vazio. Lint, tipos, testes e build passam.
- Commit: `refactor: remove o que ficou sem uso`

### [x] 4. Roteiro de teste

- Arquivos: criar `docs/teste-na-tv.md`; alterar a tabela de documentos do `CLAUDE.md`
- O que fazer: ensaio e partida, passo a passo, com o que deve acontecer em cada item e um lugar para anotar. Inclui como ligar a tela cheia, como espelhar no Windows, como desligar o corte de imagem nas TVs e o que fazer se o som sair pelo notebook.
- Como verificar: cada critério e pendência tem um item no roteiro. Seguir o roteiro no navegador, do começo ao fim, para ver se os nomes dos botões batem.
- Commit: `docs: escreve o roteiro de teste na TV`

### [x] 5. Publicação para o ensaio

- O que fazer: lint, tipos, testes, build, push e `npx wrangler deploy`. Conferir no ar e entregar o roteiro ao usuário.
- Como verificar: uma partida rápida no endereço publicado, com a tela acesa.

### Parte 2: testar, com o usuário

### [ ] 6. Ensaio e partida em família

- O que fazer: o usuário segue o roteiro e conta o que viu. Eu separo em defeito, ajuste e ideia, e mostro a lista antes de mexer.
- Como verificar: todo item do roteiro tem resposta, mesmo que seja "não testado".

### Parte 3: corrigir e fechar

### [ ] 7. Correções

- Arquivos: conforme a lista
- O que fazer: um defeito por commit, com um teste ou roteiro que falhava antes. Se a TV cortar a imagem, o ajuste de margem entra aqui.
- Como verificar: roteiros das fases 6, 7 e 8 de novo, e o usuário confirma na TV o que só aparece nela.
- Commit: `fix(...): ...`, um por correção

### [ ] 8. Documentos e publicação final

- Arquivos: todos os de `docs/`, `README.md` e `CLAUDE.md`
- O que fazer: reler cada documento contra o jogo e corrigir o que mudou. Lint, tipos, testes, build, push, deploy e conferência no ar.
- Como verificar: nenhum documento descreve algo que o jogo não faz. O site no ar passa nos roteiros.
- Commit: `docs: descreve o jogo como ele ficou`

## Critérios de pronto

| Critério | Como será comprovado |
|---|---|
| Uma partida completa jogada na TV, do início à vitória | Relato do usuário, tarefa 6 |
| Quem nunca viu o jogo entende de quem é a vez e o que fazer, sem explicação | O usuário observa alguém novo e anota onde a pessoa parou, tarefa 6 |
| Todo defeito encontrado foi corrigido ou registrado | A lista da tarefa 6, item por item, na tarefa 7 |
| Lint, tipos, testes e build passam | Tarefa 8 |
| Os documentos descrevem o jogo como ele ficou | Releitura da tarefa 8 |

## Só o usuário pode fazer

Quase toda a prova desta fase:

- **Ensaio, uns 15 minutos:** imagem e cortes na TV, som pelo HDMI, QR code a 3 metros com luz acesa e apagada, e a carta em cada celular da família.
- **Partida em família:** jogar até a vitória e anotar o que travou, confundiu ou cansou.
- **Decidir** o que fazer com cada pedido que não for defeito.

## Riscos

- **A partida em família demorar para acontecer.** A fase fica aberta, sem prejuízo: o jogo já está no ar. Dá para corrigir o ensaio antes e publicar.
- **A TV cortar a imagem e não ter como desligar.** Entra o ajuste de margem, com o jogo um pouco menor.
- **O som atrasar pelo HDMI.** Muitas TVs têm um modo de jogo que reduz o atraso. Plano B: adiantar o passo do peão.
- **A partida completa passar de 2 horas** e cansar. O roteiro sugere começar pela rápida. A duração da tabela foi simulada, e essa partida vai mostrar se está certa.
- **Um celular antigo não abrir a carta.** "Olhos fechados" resolve na hora, e o modelo fica anotado para correção.

## Resultado da parte 1

- **Partida completa simulada:** 4 times, 65 rodadas, até a vitória, em 8 minutos de roteiro. A memória foi de 5,2 MB no começo a 6,6 MB no fim, e ficou entre 6,8 e 7,3 no meio. Sempre 62 quadros por segundo, sem erro no console. As mímicas duraram cerca de 1 segundo: aquecimento e horas de uso só aparecem na partida de verdade.
- **Tela acesa:** a trava liga ao entrar na partida e solta ao encerrar, conferida no endereço publicado.
- **Limpeza:** saíram um tamanho de fonte e 13 exportações sem uso. As cores dos times aparecem no levantamento, mas são usadas por nome montado no código.
- **README:** ainda dizia que o jogo estava em construção. Foi corrigido já aqui.
- O roteiro está em `docs/teste-na-tv.md`. As partes 2 e 3 esperam o ensaio do usuário.

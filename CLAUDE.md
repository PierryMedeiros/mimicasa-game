# Mimicasa

Jogo de mímica com tabuleiro para jogar em família: o notebook roda o jogo no navegador, a TV mostra a imagem por HDMI e cada mímico vê a palavra secreta no próprio celular, por QR code. Site estático, sem servidor, sem conta e sem banco de dados.

Idioma do projeto: português do Brasil, em textos, nomes de arquivos, código e commits. Termos técnicos consagrados (hook, reducer, store) ficam em inglês.

## Status das fases

Fase atual: **9**

| Fase | Entrega | Status |
|---|---|---|
| 1 | Base do projeto | concluída em 2026-12-22 |
| 2 | Motor de regras, com testes | concluída em 2026-12-22 |
| 3 | Banco de palavras e sorteio sem repetição | concluída em 2026-12-22 |
| 4 | Início, nova partida e configurações | concluída em 2026-12-22 |
| 5 | Tabuleiro, dados e animação dos peões | concluída em 2026-12-22 |
| 6 | Rodada de mímica: QR code, ampulheta e botões | concluída em 2026-12-22 |
| 7 | "Todos jogam" e vitória | concluída em 2026-12-22 |
| 8 | Sons e acabamento visual | concluída em 2026-12-22 |
| 9 | Rodízio entre os times | pendente |
| 10 | Teste na TV e ajustes | pendente |

## Quem faz o quê

Regra permanente: **tudo o que o Claude conseguir fazer, ele faz.** Isso inclui rodar comandos, abrir a página no navegador, fazer commit, push e deploy.

Só peça ao usuário o que depende dele:

- autorizar um login no navegador;
- testar em celular ou TV de verdade;
- decidir.

Nunca mande o usuário rodar um comando que o Claude pode rodar.

## Fluxo de trabalho

1. `/plan-phase` lê a próxima fase, tira dúvidas e escreve o plano em `phases/plans/phaseN-plan.md`. Não escreve código.
2. O usuário lê o resumo do plano e pede ajustes, se quiser. "Pode executar" vale como `/execute-phase`.
3. `/execute-phase` executa o plano, verifica cada critério, publica e pede só os testes que dependem do usuário.
4. Com o ok do usuário, o Claude encerra a fase, publica e já planeja a próxima. Mostra um resumo curto do plano e espera o "pode executar".

Uma fase por vez, na ordem. O planejamento da próxima é automático, mas a execução nunca começa sem o "pode executar".

### Ao terminar uma fase

Só depois de todos os critérios de pronto cumpridos e do ok do usuário no teste manual:

1. Preencha a seção "Registro" no fim do arquivo da fase.
2. Renomeie: `git mv phases/phaseN.md phases/phaseN-completed.md`.
3. Neste arquivo, troque o status para `concluída em AAAA-MM-DD` e atualize a "Fase atual".
4. Registre em `docs/decisoes.md` qualquer decisão nova.
5. Rode `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`. Os quatro precisam passar.
6. Faça o commit e o push seguindo a skill `commit-e-push`.
7. Publique com `npx wrangler deploy` e confira a página no ar.
8. Planeje a próxima fase com a skill `plan-phase` e espere o "pode executar".

Um arquivo `phaseN.md` sem `-completed` é uma fase que ainda não terminou, mesmo que já tenha código.

## Documentos

Leia só o que a tarefa pede. Cada arquivo de fase diz quais ler.

| Arquivo | Quando ler |
|---|---|
| `docs/visao.md` | Para entender o jogo, o público e o que está fora do escopo |
| `docs/regras.md` | Antes de mexer em qualquer lógica de partida |
| `docs/arquitetura.md` | Antes de criar arquivos, tipos, estado ou configuração |
| `docs/design-artistico.md` | Antes de desenhar ou estilizar qualquer coisa |
| `docs/ux-ui.md` | Antes de criar ou mudar uma tela |
| `docs/animacoes-e-sons.md` | Antes de animar algo ou mexer em som |
| `docs/palavras.md` | Antes de mexer nas palavras ou no sorteio |
| `docs/decisoes.md` | Para saber por que algo é como é |
| `docs/teste-na-tv.md` | Para testar na sala, com TV, som e celulares |
| `docs/referencias/` | Imagens de cada tela e `telas.html`, com o desenho em SVG |

Em caso de conflito: `regras.md` vence nas regras do jogo e `design-artistico.md` vence na aparência. Se dois documentos se contradisserem, pare e pergunte.

## Comandos

Disponíveis a partir da fase 1.

| Comando | O que faz |
|---|---|
| `pnpm dev` | Roda o jogo no notebook. O acesso do celular pelo Wi-Fi é opcional: o QR code é testado no endereço publicado |
| `pnpm test` | Testes do motor de regras e do sorteio |
| `pnpm typecheck` | Checagem de tipos |
| `pnpm lint` | Lint |
| `pnpm build` | Gera o site estático em `dist/` |
| `npx wrangler deploy` | Publica o `dist/`. Rode sempre depois do `pnpm build` |

## Regras que não podem ser quebradas

1. **A palavra secreta nunca aparece na TV no modo QR code.** Nem em tela, título da aba, console, texto alternativo ou link visível. A única exceção é depois do resultado da rodada.
2. **`src/regras/` é puro.** Sem React, DOM, relógio, sorteio interno ou armazenamento. O acaso entra pelas ações.
3. **Sem servidor.** Tudo precisa funcionar como arquivo estático.
4. **Legível do sofá.** Nenhum texto com menos de 28 px na tela de 1920×1080.
5. **Nada copiado de outros jogos.** Nome, arte, textos e palavras são originais.
6. **Palavras, nunca frases.** Os critérios estão em `docs/palavras.md`.
7. **Escopo fechado.** Ideia nova vai para "Ideias para depois" em `docs/visao.md`, não para o código.
8. **Não apague nem sobrescreva** `CLAUDE.md`, `.claude/`, `docs/`, `phases/` ou `conteudo/` ao criar o projeto.

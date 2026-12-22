# Plano da fase 6: Rodada de mímica

## Resumo

No fim, a rodada normal é jogada de verdade: o mímico lê o QR code, vê a palavra no próprio celular, a ampulheta vira e o time adivinha. "Acertou!", "Desistir" e "Seu time acertou?" substituem os botões provisórios, "Desfazer" corrige um clique errado e o menu pausa o tempo. As rodadas "Todos jogam" continuam com os botões provisórios até a fase 7.

## Decisões

**Execução junto com a fase 7**

- **Um só "pode executar" vale para as fases 6 e 7**, como nas fases 3 e 4. A fase 6 é publicada ao terminar, e a 7 começa em seguida, sem esperar. O teste do usuário acontece uma vez, no fim. As duas só são encerradas com o ok dele.

**Palavra secreta**

- **A palavra de quem desistiu não aparece sozinha.** Pelas regras, desfazer "Desistir" volta para a carta com a mesma palavra. Se a TV já tivesse mostrado "A palavra era...", a rodada estaria estragada. Depois de "Desistir", o tabuleiro mostra "Desfazer" e "Ver a palavra". Quem escolhe ver perde o "Desfazer". Depois de "Acertou!", "Sim" e "Não", a palavra aparece direto, porque desfazer só volta para a pergunta.
- **QR code no nível de correção L, com margem de 4 módulos.** No ensaio com as 2.550 palavras, 2.511 deram 33×33 módulos e 39 deram 37×37. No nível M, mais da metade passaria de 33. Menos módulos significa quadrados maiores, que é o que importa a 3 metros. O `boostLevel` da biblioteca sobe a correção quando não custa tamanho.
- **O QR code não leva `title` nem texto com o link.** O nome acessível é só "QR code da carta".
- **O nome da categoria sai de um arquivo pequeno, separado das listas.** Hoje, `nomeDaCategoria` carrega as seis listas de palavras, e elas iriam junto para o celular.
- **A carta do celular escuta a troca do endereço.** Se o celular reaproveitar a aba ao ler outro código, a carta nova aparece, de novo escondida.
- **No celular, o tamanho da letra sai da maior palavra do texto**, e títulos quebram entre palavras. A palavra única mais longa é "Responsabilidade", com 16 letras.
- **`localhost`, `127.0.0.1` e `[::1]` usam o IP da rede.** Sem IP, a tela da carta avisa e oferece "olhos fechados".

**Relógio**

- **A conta do tempo é código puro, com o instante recebido por parâmetro.** O hook só liga essa conta à tela.
- **O desenho segue os quadros do navegador, mas o fim do tempo também tem um `setTimeout`.** Com a aba escondida, os quadros param, e só o `setTimeout` dispara. Quem chegar primeiro encerra, uma vez só.
- **O tempo só conta depois que a ampulheta vira**, 0,6 s. Com movimento reduzido, ela já aparece virada.
- **O cronômetro arredonda para cima.** Começa em 1:30 e só mostra 0:00 no fim.
- **"Acertou!" muda a partida na hora, e o clarão vem depois.** A tela da mímica sai em 0,6 s com o cronômetro congelado, já sem aceitar toques. Recarregar nesse instante não perde o acerto.

**Telas**

- **Carta, mímica e pergunta ocupam a tela inteira**, como nas imagens. O tabuleiro volta no movimento e na próxima vez, sem reabrir as cortinas.
- **Os dados param e o resultado fica 1,2 s no painel**, com a categoria por extenso e "vale 4 casas". Sem essa pausa, a carta entraria antes de a sala ler. Com o giro, são 2,2 s.
- **Carta e mímica também mostram "vale 4 casas"**, ao lado da categoria.
- **Tempo e modo da palavra são lidos quando a rodada começa** e não mudam até ela acabar, como pede `docs/ux-ui.md`. A troca pelo link discreto vale só para a rodada.
- **"Desfazer" (Z) aparece já durante o passeio do peão.** As regras dizem que ele vale desde o resultado. O passeio é cancelado.

**Menu**

- **O menu abre por cima da partida, que continua montada.** Trocar de tela perderia o tempo restante, os dados girando e a etapa de "olhos fechados".
- **O teclado passa a ter camadas.** Só a de cima recebe teclas, e fechar o menu devolve as teclas da partida. Hoje, um segundo "Espaço" apagaria o primeiro.
- **Backspace abre e fecha o menu.** Espaço é "Continuar".
- **"Encerrar partida" apaga a partida salva**, com confirmação. O texto avisa que, para continuar outro dia, basta fechar a página. O "Início" discreto da fase 5 sai.

**Bibliotecas**

- **Nada novo.** `qrcode.react` 4.2.0 e Motion 15.0.3 já estão instalados. Conferi na documentação `level`, `boostLevel` e `marginSize`, e também `AnimatePresence`, `useIsPresent` e `useReducedMotion`.
- **O motor de regras não muda.** Todas as ações desta fase já existem e têm teste. O formato da partida salva continua na versão 2.

## Tarefas

A lógica sem tela começa pelo teste, nas tarefas 1 a 4.

### [x] 1. Código e endereço da carta

- Arquivos: criar `src/carta/codigo.ts`, `src/carta/endereco.ts`, `src/palavras/categorias.ts` e os testes; alterar `src/estado/dados.ts`
- O que fazer: codificar e decodificar categoria e palavra em JSON e base64url com UTF-8, sem recursos que exigem `https`. Código inválido devolve nulo. Endereço com os três casos de `docs/arquitetura.md`. Nomes das categorias em um arquivo leve.
- Como verificar: ida e volta com todas as palavras das listas, incluindo acentos, vírgulas, apóstrofo e "Escolinha do Professor Raimundo", mais um caso com aspas. Código cortado, vazio, com categoria inexistente ou sem palavra devolve nulo. Endereço publicado, `localhost` com e sem IP. Os nomes do arquivo leve são iguais aos dos JSON.
- Commit: `feat(carta): codifica a palavra e monta o endereço do QR code`

### [x] 2. Relógio

- Arquivos: criar `src/telas/partida/relogio.ts`, `src/telas/partida/useRelogio.ts` e o teste
- O que fazer: começar, pausar, continuar e calcular o restante a partir do instante final. Texto do cronômetro. O hook desenha a cada quadro, para quando a tela está saindo e avisa o fim uma vez só.
- Como verificar: testes com relógio falso para pausa dupla, várias pausas, restante nunca negativo, 90 s como "1:30" e 9,2 s como "0:10". O hook passa pelo modo estrito do React sem reiniciar o tempo.
- Commit: `feat(partida): conta o tempo da mímica`

### [x] 3. Camadas do teclado

- Arquivos: criar `src/atalhos/central.ts` com teste e `src/atalhos/CamadaDeAtalhos.tsx`; alterar `src/atalhos/Atalhos.tsx`
- O que fazer: tirar a central de dentro do componente e dar a ela uma pilha de camadas. F continua valendo em todas.
- Como verificar: teste em que a camada de cima esconde as teclas de baixo e, ao sair, devolve todas. Os testes atuais continuam passando.
- Commit: `feat(atalhos): separa as teclas do menu e da partida`

### [x] 4. Textos da rodada

- Arquivos: alterar `src/telas/partida/textos.ts` e o teste; criar `src/telas/partida/ultimoResultado.ts` com teste
- O que fazer: frases da carta, de "olhos fechados" e da mímica. A partir de `anterior`, dizer se dá para desfazer, qual era a palavra e se ela pode aparecer sem estragar o "Desfazer".
- Como verificar: testes com "Time Azul" e "Os Bons". Depois de acerto, "Não" e desistência, na carta e na mímica.
- Commit: `feat(partida): escreve as frases da rodada`

### [x] 5. Página do celular

- Arquivos: criar `src/carta/Carta.tsx`, `src/carta/Carta.module.css` e `src/carta/tamanho.ts` com teste; alterar `src/main.tsx`
- O que fazer: `main.tsx` escolhe entre jogo e carta com `import()`. A carta abre escondida, com "Mostrar palavra" e "Esconder palavra", categoria e lembrete das regras. Link inválido mostra a mensagem de `docs/ux-ui.md`.
- Como verificar: captura em 390×844 ao lado da imagem 10. Todas as palavras em 320 px de largura, sem corte. Celular deitado rola sem esconder o botão. A página não baixa o código do jogo nem as listas.
- Commit: `feat(carta): mostra a palavra no celular`

### [x] 6. Tela da carta

- Arquivos: criar `src/telas/partida/rodada/` com `Rodada.tsx`, `CartaComQr.tsx` e `OlhosFechados.tsx`; alterar `src/telas/partida/TelaDaPartida.tsx` e `src/telas/partida/DefinirCategoria.tsx`
- O que fazer: separar o tabuleiro das telas cheias. QR code grande com time, mímico, categoria, casas, "Começar" e "Desistir". Em "olhos fechados", pedir, mostrar por 5 s com contagem e esconder, com "Ver de novo". Link de troca de modo. Aviso quando não há IP. Pausa com o resultado dos dados.
- Como verificar: captura ao lado da imagem 04. O QR code da captura, lido por um decodificador fora do projeto, abre a carta certa. Em "olhos fechados", a palavra só está na página durante os 5 s.
- Commit: `feat(telas): entrega a palavra por QR code ou de olhos fechados`

### [x] 7. Ampulheta e mímica

- Arquivos: criar `src/telas/partida/rodada/Mimica.tsx` e `Cronometro.tsx`; alterar `src/componentes/ampulheta/Ampulheta.tsx` e `src/componentes/botao/`
- O que fazer: ampulheta que vira, areia pela fração do tempo e fio só com o tempo correndo. Dígitos de largura fixa. Nos 10 s finais, cor `--todos` e pulso por segundo. "Acertou!" em `--certo`, com o clarão, e "Desistir".
- Como verificar: captura ao lado da imagem 05. Cronômetro de 90 s comparado com o relógio do roteiro. "Como jogar" continua com o mesmo desenho. A contagem não é lida em voz alta.
- Commit: `feat(telas): vira a ampulheta e mostra o cronômetro`

### [x] 8. "Tempo! Seu time acertou?"

- Arquivos: criar `src/telas/partida/rodada/SeuTimeAcertou.tsx`; alterar `src/telas/partida/RodadaProvisoria.tsx`, `src/telas/partida/resultadoProvisorio.ts` e o teste
- O que fazer: o título cai e a tela treme de leve, sem isso no movimento reduzido. "Sim" (S) e "Não" (N) do mesmo tamanho, sem botão principal. Tirar a rodada normal dos arquivos provisórios.
- Como verificar: Espaço não faz nada na pergunta. S anda, N passa a vez. Não sobra botão provisório em casa comum.
- Commit: `feat(telas): pergunta se o time acertou no fim do tempo`

### [x] 9. "A palavra era..." e "Desfazer"

- Arquivos: criar `src/telas/partida/UltimoResultado.tsx`; alterar o painel da partida
- O que fazer: a faixa no painel, durante o movimento e até a próxima categoria. Depois de "Desistir", "Ver a palavra".
- Como verificar: desfazer depois de "Acertou!", "Sim", "Não" e "Desistir", na carta e na mímica. Desfazer no meio do passeio. A palavra de 31 letras cabe com os seis botões da escolha na tela.
- Commit: `feat(telas): mostra a palavra e desfaz o último resultado`

### [x] 10. Menu da partida

- Arquivos: criar `src/telas/partida/Menu.tsx`; alterar `src/telas/partida/TelaDaPartida.tsx`
- O que fazer: botão "Menu" no canto, com "Continuar", "Configurações", "Como jogar", "Tela cheia" e "Encerrar partida". Com o menu aberto, a partida embaixo fica `inert` e o tempo, parado, inclusive nos 5 s de "olhos fechados".
- Como verificar: abrir em cada etapa e voltar para a mesma. O restante não muda com o menu aberto. S, N, D e Z não agem por baixo dele.
- Commit: `feat(telas): abre o menu da partida e pausa o tempo`

### [x] 11. Conferência no navegador

- Arquivos: só correções do que aparecer
- O que fazer: roteiro com o Chromium do Playwright, fora do projeto, para os critérios e o teste manual. Inclui procurar a palavra no texto, nos atributos, no título e no console em toda etapa antes do resultado; recarregar em cada fase; Espaço repetido; movimento reduzido; textos com 28 px ou mais e margem de 48 px. Tentar também Firefox e WebKit, que ficaram pendentes na fase 5.
- Como verificar: roteiro sem falhas e sem erro no console, em 1920×1080, 1366×768 e 1280×800.
- Commit: `fix(partida): ...`, se houver correção

### [x] 12. Publicação

- Arquivos: `docs/regras.md`, `docs/ux-ui.md`, `docs/arquitetura.md` e `docs/decisoes.md`, com o que foi decidido aqui
- O que fazer: lint, tipos, testes, build, push e `npx wrangler deploy`. Repetir o essencial no endereço publicado e avisar que o QR code já pode ser testado. Seguir para a fase 7 sem esperar.
- Como verificar: no site no ar, o QR code decodificado abre a carta certa em uma janela de celular.
- Commit: `docs: registra as decisões da fase 6`

## Critérios de pronto

| Critério | Como será comprovado |
|---|---|
| No modo QR code, a palavra não aparece na TV, no título da aba nem no console antes do resultado | Busca automática em toda etapa, tarefa 11 |
| O celular lê o QR code da TV a uns 3 metros e mostra a palavra com acentos certos | Acentos: teste da tarefa 1. Leitura: decodificador na captura reduzida, e o usuário com o celular na TV |
| A carta abre no iPhone e no Android, no navegador padrão | O usuário, no aparelho que tiver. WebKit, se abrir aqui. O resto fica no registro |
| O cronômetro erra menos de 0,2 segundo em 90 | Rodada inteira de 90 s, medida pelo relógio do roteiro, com e sem pausa |
| "Acertou!" no último instante não dispara também o fim do tempo | Roteiro que aperta nos últimos milissegundos, várias vezes, e confere um só resultado |
| Pausar pelo menu e voltar mantém o tempo restante | Teste da tarefa 2 e roteiro |
| Recarregar no meio da mímica volta para a carta, com a mesma palavra | Roteiro, comparando o código do QR antes e depois |
| "Desfazer" funciona depois de "Acertou!", "Não" e "Desistir" | Roteiro da tarefa 9 |
| Sem IP de rede, o jogo avisa e oferece "olhos fechados" | `pnpm preview` em `localhost`, onde o IP é sempre nulo |

## Só o usuário pode fazer

- Ler o QR code da TV com o celular, a uns 3 metros, e dizer qual aparelho usou. Um iPhone e um Android, se houver os dois.
- Dizer se a ampulheta e os 10 segundos finais passam a tensão certa.

Os dois itens entram no teste único, depois da fase 7. Quem quiser pode ler o QR code antes, assim que a fase 6 for publicada.

## Riscos

- **O celular não ler a 3 metros.** O QR code pode crescer até uns 760 px, e o endereço pode encolher. Se ainda falhar, dá para chegar mais perto ou usar "olhos fechados".
- **Faltar lugar no painel para "A palavra era..." na casa de escolha.** Os seis botões já ocupam quase tudo. Plano B: a faixa fica no lugar do aviso "Escolha a categoria", que o anúncio da fase 7 já dá.
- **A tela que está saindo aceitar toque ou continuar contando.** O relógio para com `useIsPresent`, e toda ação passa por `agirSobre`, que ignora partida antiga.
- **WebKit não abrir no WSL por falta de bibliotecas do sistema.** Fica registrado, e o iPhone do usuário vira a prova.

## Ajustes durante a execução

- As tarefas 6 a 10 foram para o mesmo commit das telas, porque a troca de telas, o menu e "Desfazer" dependem uns dos outros.
- A pausa antes de o peão andar passou de 0,7 s para 1,3 s, para o clarão do acerto sair antes.
- Quem continua a partida no meio de uma rodada entra direto na carta, sem as cortinas.
- Chromium e Firefox passaram. O WebKit não abre no WSL sem instalar bibliotecas com `sudo`.
- O relógio do WSL corre uns 10% mais devagar que a hora real. O cronômetro erra cerca de 0,01 s em 90 contra ele, mas a comparação com um relógio de verdade fica para o teste do usuário.

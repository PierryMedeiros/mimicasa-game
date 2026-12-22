# Decisões

Registro do que foi decidido e por quê. Acrescente no fim, com data. Não apague: se uma decisão mudar, escreva a nova e cite a antiga.

## 22/12/2026: planejamento

**Decidido pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Nome | Mimicasa | Mímica, casa do tabuleiro e casa da família. "Mimicando" foi descartado porque já existe como jogo de mímica. Falta consultar o registro de marcas antes de publicar |
| Edição de referência | Casas comuns e dado de letras | Visual mais limpo na TV e mais um dado para animar |
| Estilo visual | Palco | Combina com mímica, e o holofote mostra quem joga |
| Palavra secreta | QR code por padrão, "olhos fechados" nas configurações | Com a TV espelhando o notebook, nada na tela é segredo |
| Tempo | 90 segundos, configurável | |
| Preparação | Sem tempo para pensar. A ampulheta vira no botão "Começar" | |
| Times | Podem ter tamanhos diferentes | Ninguém fica de fora com número ímpar |
| Controles | Mouse e teclado do notebook | Mais simples que controlar pelo celular |
| Tamanho | Completa, média ou rápida, escolhido em cada partida | |
| Palavras | Livres para todos e pacote apimentado opcional, escolhido em cada partida | O grupo é quase todo adulto |
| "Todos jogam" | Um mímico por time, ao mesmo tempo | |
| Extras | Nenhum na primeira versão | Primeiro testar o básico com a família |
| Música de fundo | Não | Atrapalha os palpites |

**Decidido no planejamento, dentro do que o usuário pediu**

| Tema | Decisão | Motivo |
|---|---|---|
| Desistir | Vale como erro e passa a vez | Trocar de palavra viraria um jeito de fugir das difíceis |
| "Acertou!" | Botão durante a mímica, e a pergunta "Seu time acertou?" só quando o tempo acaba | Não obriga a esperar a ampulheta |
| Desfazer | Um nível, para o último resultado | Clique errado é comum com a sala animada |
| Empate no "Todos jogam" | Mesma categoria e mesmos mímicos, só entre os empatados | Desempate rápido |
| Vitória | Só na própria vez, acertando primeiro no Fim | É a regra dos jogos clássicos do gênero |
| Peões | Cada time tem um chapéu próprio | Quem não distingue as cores também se acha |
| Pacote apimentado | 1 em cada 4 sorteios | Com chance igual, ele quase não apareceria |
| Sons | Sintetizados por script | Sem licença de terceiros |
| Escala | Palco fixo de 1920×1080 | O que se vê no notebook é o que se vê na TV |

## 22/12/2026: revisão antes de começar

**Decidido pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Palavras | Só palavras, nunca frases, em todo o baralho | O jogo é de palavras. A primeira lista tinha ditados, expressões e cenas |
| Pacote apimentado | Tom leve: paquera, romance e festa | A primeira lista estava pornográfica demais |
| Tabuleiro | Faixa contínua com casas encostadas, no lugar de círculos soltos | Os círculos pareciam embaralhados e não formavam um caminho |

## Depois

As próximas decisões entram aqui, por fase.

### 22/12/2026: publicação já na fase 1

**Decidido pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Publicação | O jogo vai ao ar no fim da fase 1, na Cloudflare Pages, plano gratuito, com deploy automático a cada push na `main` | Testar o QR code no celular sem depender da rede do WSL |
| Acesso pelo Wi-Fi no WSL | Passa a ser opcional | O teste no celular usa o endereço publicado |

Mudam duas definições do planejamento: a de que nenhuma fase publicaria o site e a de que a fase 1 precisaria resolver o acesso ao WSL pelo Wi-Fi. A divulgação continua fora do escopo.

A documentação da Cloudflare, consultada nesta data, recomenda o Workers para projetos novos, mas não diz que o Pages foi descontinuado. O `dist/` é estático e pode mudar de hospedagem depois.

### 22/12/2026: Workers no lugar do Pages

**Decidido pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Hospedagem | Cloudflare Workers só com arquivos estáticos, com deploy pelo Workers Builds a cada push na `main`. Substitui a Cloudflare Pages, da decisão "publicação já na fase 1" | É o caminho que a Cloudflare recomenda para projetos novos |
| Ferramenta de deploy | Wrangler, como dependência de desenvolvimento. Não migrar para a CLI `cf`, mesmo que o Wrangler sugira | |

O resto da decisão anterior continua valendo: publicar na fase 1, plano gratuito e Wi-Fi no WSL opcional. Não há código de Worker, então o jogo continua sem servidor.

### 22/12/2026: publicação pelo terminal e novo fluxo entre fases

**Decidido pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Quem faz o quê | O Claude faz tudo o que conseguir. Ao usuário cabe só autorizar login no navegador, testar em celular ou TV de verdade e decidir | O usuário não deve rodar comandos que o Claude pode rodar |
| Publicação | `npx wrangler deploy` pelo terminal, feito pelo Claude. Substitui o Workers Builds, da decisão "Workers no lugar do Pages" | Não depende de configuração no painel |
| Encerramento de fase | Inclui lint, tipos, testes, build, push e deploy | O que está no ar acompanha a fase concluída |
| Fluxo entre fases | Com o ok do usuário, a fase é encerrada e publicada, e a próxima já é planejada. A execução espera o "pode executar" | Menos idas e vindas |

Consequência: o push na `main` não publica mais. O site também é publicado antes do teste do usuário, para ele testar no endereço real.

### 22/12/2026: subdomínio da Cloudflare

**Decidido pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Subdomínio da conta | Fica `mimicasa`, e o jogo abre em `mimicasa.mimicasa.workers.dev` | O Wrangler registrou o nome no primeiro deploy, e o usuário aprovou o resultado. Trocar depois quebra os links já usados |

### 22/12/2026: regras que estavam em aberto

**Propostas no plano da fase 2 e aprovadas pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Desfazer o empate | "Empate" pode ser desfeito até alguém apertar "Começar" no desempate | Sem isso, um clique errado não teria volta |
| Mímico de quem sai no empate | Também roda | Ele já atuou na primeira palavra |
| Desistir antes de "Começar" | Também roda o mímico | Vale como erro |
| "Depois: Pedro, do Time Azul" | Mostra quem vai jogar se a vez passar. Em "Todos jogam", pula o mímico que já está atuando | É quem vai mesmo jogar |

### 22/12/2026: sorteio e histórico das palavras

**Propostas no plano da fase 3 e aprovadas pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Peso do pacote apimentado | 25% de chance em cada sorteio, e não uma apimentada fixa a cada quatro | Ninguém prevê quando ela vem |
| Histórico | Guarda as palavras, e não a posição delas na lista | Trocar uma palavra não estraga o resto do histórico |
| Navegador que bloqueia o armazenamento | O histórico vale só até recarregar a página | O jogo não pode parar por isso |
| Fases 3 e 4 | Executadas em sequência, com um só "pode executar" | Pedido do usuário. A fase 3 não tinha teste que dependesse dele |

### 22/12/2026: início, nova partida e teclado

**Propostas no plano da fase 4 e aprovadas pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Campo de jogador vazio | Ignorado ao começar | Enter cria o próximo campo, e é comum sobrar um no fim |
| Remover jogador | Backspace no campo vazio | A imagem de referência não tem botão para isso |
| Nomes | Salvos enquanto se digita, com até 14 letras por jogador e 16 por time | Recarregar não perde o cadastro, e 4 times de 8 cabem na tela |
| Espaço | Sempre a ação principal, mesmo com o foco em outro botão | Clicar em uma opção e apertar Espaço precisa começar a partida |
| Partida nova | Substitui a salva sem perguntar | Com partida salva, o botão principal do Início é "Continuar partida" |
| Confirmações | Aparecem no lugar do botão, sem `<dialog>` | O `<dialog>` sai da escala do palco e fecha com Esc |
| Navegação | Estado do React, sem biblioteca de rotas | O endereço com `#` fica livre para a carta do celular |

### 22/12/2026: tabuleiro, dados e peões

**Propostas no plano da fase 5 e aprovadas pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Quem começa | Os dados rolam sozinhos, e "Vamos jogar" começa a partida | Ninguém perde o resultado |
| Espaço nas animações | Não faz nada com o dado girando ou o peão andando | Um toque repetido não pode pular etapa |
| Recarregar no movimento | Repete o dado e o passeio | O motor já sabe a casa de chegada |
| Cortinas | Abrem ao começar e ao continuar uma partida | Nos dois casos, o palco estava fechado |
| Nome do time nas frases | Ganha "Time" quando não tem | A frase fica certa com qualquer nome |
| Peões e sanefa | Os peões passam na frente da sanefa | Na linha de cima da partida completa, ela cobria a cabeça deles |

### 22/12/2026: dado de números junto com a categoria

**Decidido pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Dado de números | Rola junto com o de letras, no começo da rodada. Antes, rolava depois do acerto | Gera expectativa: a sala já sabe quanto a rodada vale |

Consequências: no empate, o desempate vale as mesmas casas. Na casa de escolha, o dado rola depois da escolha. Desfazer um resultado não muda o número. As partidas salvas com o formato anterior são descartadas.

### 22/12/2026: rodada de mímica

**Propostas no plano da fase 6 e aprovadas pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Fases 6 e 7 | Executadas em sequência, com um só "pode executar" e um só teste no fim | Pedido do usuário |
| Palavra depois de "Desistir" | Não aparece sozinha. Quem escolhe "Ver a palavra" perde o "Desfazer" | Desfazer volta para a mesma carta, e a palavra revelada estragaria a rodada |
| QR code | Nível de correção L | Menos módulos, quadrados maiores, leitura de mais longe |
| "Acertou!" | A partida muda na hora, e o clarão passa por cima | Recarregar nesse instante não perde o acerto |
| Configurações no meio da rodada | Tempo e modo são os de quando ela começou | O que muda vale a partir da próxima |
| Encerrar partida | Apaga a partida salva, com confirmação. Fechar a página a mantém | O "Início" discreto saiu, e o menu precisa dizer como continuar depois |

### 22/12/2026: "Todos jogam" e vitória

**Propostas no plano da fase 7 e aprovadas pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Anúncio | Aparece em toda casa especial, antes da categoria, e diz de quem é a vez | Quem estava no Fim ganha a vez sem o peão andar, e a troca passaria batida |
| Empate entre dois | Vai direto para o desempate, sem marcar | Só poderiam ser os dois |
| Número do time | O da ordem do cadastro, também no desempate | Mudar a tecla no meio da partida causaria clique errado |
| Rodada final | "Vale a vitória!" no anúncio e no painel | A sala precisa saber o que está em jogo |
| Jogar de novo | Leva à nova partida com os mesmos times. Tamanho e pacote são escolhidos de novo | Como em toda partida |

### 22/12/2026: sons e acabamento

**Propostas no plano da fase 8 e aprovadas pelo usuário**

| Tema | Decisão | Motivo |
|---|---|---|
| Áudio sempre ligado | A suspensão automática do Howler fica desligada | Ela atrasaria o primeiro tique de cada mímica |
| Alarme | O mais forte pela média, com folga de mais de 3 dB | É a média, e não o pico, que vence a conversa da sala |
| Som de erro | "Não", "Ninguém" e desistências. "Desfazer" só tem o clique | Desfazer não é um resultado |
| Menu | Abrir corta o som que estiver tocando | O jogo está parado |
| Cursor | Some depois de 3 segundos parado, só na mímica | A seta distrai na TV |

### 22/12/2026: rodízio entre os times

**Decidido pelo usuário, depois do primeiro teste**

| Tema | Decisão | Motivo |
|---|---|---|
| Vez | Passa sempre para o próximo time, com acerto ou erro. Substitui "o mesmo time joga de novo" | Um time podia emendar acertos sem o outro jogar |
| "Todos jogam" | Quem acerta primeiro anda, e o rodízio segue. Antes, ganhava a vez | Todos têm o mesmo número de vezes |
| Primeira rodada | Comum, só do time que tirou o maior dado. Antes, era "Todos jogam" | Mais fácil de explicar |
| Vitória | Quem chegar primeiro ao Fim, na hora. Substitui "só na própria vez, acertando primeiro no Fim" | Mais simples |
| Fases | O rodízio virou a fase 9, e o teste na TV, a 10 | O teste com a família precisa ser com a regra nova |

Em 20.000 partidas simuladas por combinação, com a regra antiga, algum time terminava sem nenhuma rodada só sua em até 30% das vezes, na rápida com 4 times. Com a nova, quem começa vence de 51% a 52% das vezes com 2 times, e de 26% a 27% com 4. A alternativa de completar a volta zeraria essa vantagem, mas foi recusada por ser mais longa e pedir desempate.

Consequências: ninguém mais joga parado no Fim, e "Vale a vitória!" saiu do jogo. As partidas salvas com a regra antiga são descartadas. A duração esperada mudou até 5 minutos.

### 22/12/2026: "Quem começa?" em tela cheia

**Decidido pelo usuário, no teste da fase 9**

| Tema | Decisão | Motivo |
|---|---|---|
| "Quem começa?" | Tela própria, com dado arremessado, antes do tabuleiro. Substitui a lista no painel | Os números no painel não se explicavam, e a abertura fica mais teatral |
| Cortinas | Fecham em "Vamos jogar" e abrem de novo no tabuleiro | Separa a disputa da partida |

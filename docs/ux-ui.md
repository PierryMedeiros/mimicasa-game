# UX e UI

## Princípios

1. **Um foco por tela.** De quem é a vez, quem faz a mímica e qual o próximo botão ficam maiores que todo o resto.
2. **Um botão principal por tela.** Ele é o maior, e a tecla Espaço faz o mesmo que ele.
3. **Visto do sofá.** Nada menor que 28 px em 1920×1080. Margem de 48 px nas bordas para textos e botões, porque algumas TVs cortam a imagem.
4. **O jogo anuncia, ninguém procura.** Mudança de vez, "Todos jogam" e fim do tempo têm animação e som próprios.
5. **Erro se desfaz.** "Desfazer" fica visível depois de cada resultado.
6. **Cor nunca sozinha.** Todo time aparece com nome e chapéu, além da cor.

## Controles

Quem está perto do notebook aperta os botões, com mouse ou teclado.

| Tecla | Ação |
|---|---|
| Espaço | Botão principal da tela |
| S / N | Sim ou Não em "Seu time acertou?" |
| 1 a 4 | Time que acertou primeiro, na ordem do cadastro |
| E / N | Empate ou Ninguém em "Quem acertou primeiro?" |
| P, O, A, D, L, M | Categoria, quando o time escolhe |
| D | Desistir |
| Z | Desfazer |
| F | Tela cheia |
| Backspace | Abre e fecha o menu da partida |
| V | Ver a palavra de novo, em "olhos fechados". Voltar, na marcação do empate |

- Cada botão mostra a sua tecla.
- Espaço faz a ação principal mesmo com o foco em outro botão. Quem navega com Tab usa Enter para apertar o botão em foco.
- Ignore teclas e cliques por 400 ms depois de cada troca de tela, para um toque duplo não pular uma etapa.
- Em perguntas de resultado não há botão principal, e Espaço não faz nada.
- Teclas não funcionam enquanto alguém digita um nome.
- Não use Esc no jogo: em tela cheia, o navegador usa essa tecla para sair dela.
- Foco de teclado sempre visível, com contorno `--creme`.

## Telas

As imagens citadas ficam em `docs/referencias/` e mostram o essencial de cada tela. "Menu" e "Desfazer" não aparecem nelas, mas fazem parte.

### 1. Início
Logo Mimicasa sob o holofote, com as cortinas fechadas. Botões: "Jogar", "Continuar partida" (só se houver uma salva), "Como jogar" e "Configurações". Com partida salva, "Continuar partida" é o botão principal. Sem ela, é "Jogar".

### 2. Nova partida
Imagem: `07-nova-partida.png`.
- Um cartão por time, com peão, nome e jogadores. Começa com Laranja e Azul, preenchidos com os nomes da última partida.
- Os nomes são salvos enquanto se digita.
- Enter em um nome vai para o próximo campo ou cria um. No último campo vazio, vai para o próximo time e, depois do último time, para "Abrir as cortinas".
- Backspace em um campo vazio remove o campo. Campo vazio que sobrar é ignorado ao começar.
- Até 14 letras por jogador e 16 por time. A partir de 4 jogadores, os nomes ficam em duas colunas. Nome que não cabe termina em reticências.
- "Adicionar time" até quatro. "Remover" só com mais de dois.
- Tamanho da partida e pacote apimentado são escolhidos aqui, toda vez. Começa marcado em "Completa" e "Sem".
- O tempo ao lado de cada tamanho segue o número de times, com a tabela da seção 11 de `regras.md`.
- "Abrir as cortinas" começa. Com time incompleto, o botão continua ativo e mostra o que falta ao lado do time, por exemplo: "Falta 1 jogador". Começar substitui a partida salva, sem perguntar.

### 3. Quem começa
As cortinas abrem em uma tela cheia, só com os times, antes de o tabuleiro aparecer.

- Um peão por time, lado a lado, sob o holofote. Embaixo do título: "O maior dado joga primeiro."
- Os dados são jogados sozinhos, um time depois do outro. Cada um sobe da plateia em arco, girando, e cai em cima do peão.
- **Empate no maior:** o título vira "Empate!", quem saiu fica apagado, e só os empatados jogam de novo.
- **Resultado:** "Time Azul começa!" e "Tirou o maior dado: 4." ou "Venceu o desempate com 3.". O peão de quem venceu pula sem parar. Botão "Vamos jogar".
- Espaço durante os dados mostra o resultado na hora.
- "Vamos jogar" fecha as cortinas, e elas abrem de novo no tabuleiro.
- Quem continua uma partida já começada vai direto para o tabuleiro, com as cortinas abrindo.

### 4. Tabuleiro
Imagens: `01`, `02` e `03`.
- À esquerda, a trilha com os peões. À direita, sob o holofote: time, nome do mímico, peão grande e botão.
- Casa comum: "Sortear categoria". Os dois dados rolam juntos, lado a lado. A categoria aparece por extenso, com "vale 4 casas".
- Escolha a categoria: seis botões com letra e nome. Depois da escolha, rola só o dado de números.
- Em casa especial, um aviso diz "Todos jogam" ou "Escolha a categoria", e o painel explica quem faz para quem: "Marise" e, embaixo, "e Pierry fazem a mímica, cada um para o seu time". Os botões de resultado ficam sob a pergunta "Quem acertou primeiro?".
- Embaixo: "Depois: Pedro, do Time Azul", que é sempre quem joga em seguida. Some na escolha da categoria, para caber a lista.
- Nome longo diminui até 28 px e, se ainda não couber, quebra em duas linhas. Time sem "Time" no nome ganha a palavra nas frases: "Depois: Pedro, do Time Os Bons".
- Logo depois de um resultado, já durante o passeio do peão: "Desfazer" e "A palavra era Guarda-chuva". Depois de "Desistir", "Ver a palavra" fica no lugar dela.
- Quando os dados param, o resultado fica 1,2 segundo no painel antes da carta.

### 5. Todos jogam
Imagem: `06-todos-jogam.png`. Tela cheia em `--todos`, com os mímicos lado a lado. Funciona com dois, três ou quatro. Fica 3 segundos ou até Espaço. Depois segue para a categoria e a carta. Diz também de quem é a vez. No empate, "Desempate!", só com quem continua.

### 6. Carta secreta
Imagem: `04-carta-qr.png`.
- **QR code:** código grande, nome do mímico, categoria, "Começar" e "Desistir". Em "Todos jogam", o título lista os mímicos: "Ana e Pedro, leiam o QR code". O segundo botão vira "Todos desistem".
- **Olhos fechados:** primeiro "Time Laranja, fechem os olhos!" com o botão "Mostrar palavra". A palavra fica 5 segundos na tela com contagem e some. Depois, "Ver de novo", "Começar" e "Desistir". Em "Todos jogam", quem não é mímico fecha os olhos.
- Link discreto para trocar de modo nesta rodada, para o caso de o celular não abrir a carta.

### 7. Mímica
Imagem: `05-mimica.png`. Ampulheta, cronômetro, time que adivinha, mímico e categoria. Botões "Acertou!" e "Desistir". Nos 10 segundos finais, o cronômetro muda para `--todos` e pulsa a cada segundo.

### 8. Resultado
- **Rodada normal, tempo esgotado:** "Tempo! Seu time acertou?", com "Sim" e "Não" do mesmo tamanho.
- **Todos jogam:** imagem `08-quem-acertou.png`. Um cartão por time, "Empate" e "Ninguém". Empate abre a marcação dos times empatados, com no mínimo dois. Se só dois disputam, vai direto para o desempate. Cada time mantém o mesmo número a partida inteira. Se o tempo acabou, "Tempo!" aparece em cima.

### 9. Movimento
Volta ao tabuleiro. O painel mostra "Acertou!", o dado da rodada e "Anda 4 casas". Depois de um instante, o peão anda casa por casa e a casa de chegada pisca uma vez. Depois, a luz apaga e acende no próximo time ou, se o peão chegou ao Fim, entra a vitória. Em "Todos jogam", quem anda pode não ser o time da vez. Só "Desfazer", e Espaço não faz nada. Recarregar no meio repete o passeio.

### 10. Vitória
Imagem: `09-vitoria.png`. Peão gigante, confete, nome do time e dos jogadores. Botões "Jogar de novo", que leva à nova partida com os mesmos times, e "Início". "Desfazer" aparece menor.

### 11. Configurações
- Tempo da ampulheta: de 30 a 180 segundos, de 15 em 15. Padrão de 90.
- Palavra secreta: "QR code" (padrão) ou "Olhos fechados".
- Volume: de 0 a 100. Padrão de 80.
- "Zerar palavras usadas", com confirmação.

Abre pela tela inicial e pelo menu da partida. O que mudar no meio da partida vale a partir da próxima rodada, menos o volume, que vale na hora.

### 12. Como jogar
Até seis passos curtos, com desenho, em uma tela só. Inclui o que vale e o que não vale na mímica.

### 13. Carta no celular
Imagem: `10-carta-celular.png`.
- Abre com a palavra escondida e o botão "Mostrar palavra", para ninguém ler por cima do ombro.
- Mostra categoria, palavra e um lembrete das regras da mímica.
- Palavra longa diminui a fonte até caber, sem cortar. A maior da lista tem 31 letras.
- Link inválido: "Esta carta não abriu. Leia o QR code da TV de novo."

### Menu da partida
Um botão pequeno "Menu", no canto superior direito das telas da partida, abre: "Continuar", "Configurações", "Como jogar", "Tela cheia" e "Encerrar partida", com confirmação. O menu pausa o cronômetro.

## Textos

- Curtos, diretos e simpáticos, falando com a sala: "Time Laranja, adivinhe!".
- Verbos nos botões: "Começar", "Sortear categoria", "Jogar de novo".
- Evite palavras com gênero ao falar com o mímico. Use "quando quiser" em vez de "quando estiver pronta".
- Sem travessão e sem emoji.
- Mensagem de erro diz o que fazer.

## Acessibilidade

- Contraste mínimo de 4,5 em todo texto.
- Com `prefers-reduced-motion`, o peão desliza direto até a casa e somem confete, tremores e cortinas em movimento.
- Botões são `<button>` de verdade. O cronômetro não fica sendo lido em voz alta a cada segundo.

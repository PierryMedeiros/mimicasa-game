# Animações e sons

## Princípios de movimento

- Teatral, com peso: as coisas pulam, caem e assentam. Nada só aparece.
- A animação explica o que mudou. Se não explica nada, sai.
- Só `transform` e `opacity`, para rodar a 60 quadros por segundo no notebook.
- Nenhuma animação prende a pessoa por mais de 3 segundos sem poder pular com Espaço.
- Com `prefers-reduced-motion`, siga a seção de acessibilidade de `ux-ui.md`.

## Animações

| Momento | O que acontece | Duração |
|---|---|---|
| Abrir as cortinas | As duas metades correm para os lados e revelam "Quem começa?" ou o tabuleiro | 1,2 s |
| Fechar as cortinas | As metades voltam e cobrem "Quem começa?" | 0,9 s |
| Dado de "Quem começa?" | É jogado da plateia, em arco, e cai em cima do peão | 0,8 s, e 0,2 s de quique |
| Troca da vez | O holofote apaga, o painel troca e o holofote acende no novo mímico | 0,7 s |
| Dado de letras | Gira trocando de face e para com um quique | 1,0 s |
| Dado de números | Igual, ao lado do de letras e ao mesmo tempo | 1,0 s |
| Peão andando | Um pulo por casa, em arco | 0,34 s por casa |
| Chegada do peão | A casa acende e o peão assenta | 0,3 s |
| Anúncio "Todos jogam" | O fundo vermelho entra de baixo e os mímicos saltam para a cena, um por vez | 0,8 s |
| Ampulheta virando | Gira 180 graus e a areia começa a cair | 0,6 s, antes de o tempo contar |
| Últimos 10 segundos | O cronômetro pulsa a cada segundo | até o fim |
| Tempo esgotado | A tela treme de leve e o título cai | 0,5 s |
| Acerto | O cronômetro congela, com um clarão em `--certo` | 0,6 s |
| Vitória | Confete cai e o peão pula sem parar | contínua |

### O pulo do peão

É a animação mais importante do jogo. Para cada casa do caminho:

1. O peão vai do centro de uma casa ao da próxima em linha reta, com altura `sen(π × progresso) × 0,3 × largura da faixa`.
2. No ar, estica 10% na altura e estreita 6%. Ao tocar o chão, achata 8% e volta em 80 ms.
3. O som do passo toca no instante em que toca o chão, com o tom subindo um pouco a cada casa.
4. Ele sempre passa por todas as casas, na ordem, inclusive nas curvas.
5. Enquanto anda, fica acima dos outros peões.

### A areia

- Fração em cima: `restante / total`. Fração embaixo: o complemento.
- O nível de cima desce em linha reta e o monte de baixo cresce em curva.
- O fio de areia só aparece com o tempo correndo.

## Sons

Sem música de fundo, para não atrapalhar os palpites. Os arquivos ficam em `public/sons/`, tocados com Howler.

| Arquivo | Quando toca | Como deve soar | Duração |
|---|---|---|---|
| `dado.wav` | Dados rolando | 6 a 8 cliques secos, cada vez mais espaçados | 0,9 s |
| `passo.wav` | Peão toca cada casa | "Toc" de madeira, curto | 0,12 s |
| `ampulheta.wav` | Ampulheta vira | Sopro de areia, grave para agudo | 0,5 s |
| `tique.wav` | Cada um dos 10 segundos finais | Tique de relógio | 0,06 s |
| `alarme.wav` | Tempo esgotado | Buzina de auditório, dois toques, bem audível | 1,2 s |
| `acerto.wav` | Acerto | Três notas subindo, alegres | 0,7 s |
| `erro.wav` | Não acertou ou desistiu | Duas notas descendo, bem-humoradas | 0,6 s |
| `todos.wav` | Anúncio "Todos jogam" | Rufar curto e batida de prato | 1,5 s |
| `vitoria.wav` | Vitória | Fanfarra de cinco notas | 2,5 s |
| `clique.wav` | Botões | Clique discreto | 0,04 s |

### Como criar

Um script em `scripts/gerar-sons.mjs`, sem dependências, sintetiza os sons e grava WAV mono, 44,1 kHz, 16 bits. Assim não há licença de terceiros.

Receitas de partida:

- **passo:** onda triangular de 420 para 210 Hz em 90 ms, com queda rápida.
- **dado:** sequência de ruídos filtrados de 15 ms.
- **ampulheta:** ruído com filtro passa-banda subindo de 800 para 3.000 Hz.
- **tique:** seno de 1.800 Hz com queda em 40 ms.
- **alarme:** duas ondas quadradas, 220 e 277 Hz, em dois pulsos de 450 ms.
- **acerto:** dó, mi e sol (523, 659 e 784 Hz), triangular, com 120 ms cada e a última mais longa.
- **erro:** 392 e 294 Hz, triangular, com leve descida no fim.
- **todos:** ruído em pulsos de 40 ms por 0,9 s e um prato, ruído agudo com queda longa.
- **vitória:** 523, 523, 659, 784 e 1.047 Hz, com a última sustentada.

Todos com ataque de pelo menos 3 ms, para não estalar, e pico em torno de -3 dBFS. O alarme é o mais alto. O arquivo pode ser trocado por outro de mesmo nome sem mexer no código.

### Comportamento

- O navegador só libera som depois do primeiro clique. O botão "Jogar" resolve isso.
- O volume geral vem das configurações e vale na hora.
- Se um som falhar, o jogo segue sem travar. Som que ainda não carregou é pulado, para não sair fora de hora.
- O `autoSuspend` do Howler fica desligado: ele adormeceria o áudio depois de 30 segundos de silêncio, e o primeiro tique atrasaria.
- Os sons de resultado saem da ação de quem apertou. Recarregar a página não os repete.
- Em "Todos jogam", `acerto.wav` toca no botão "Acertou!". Na pergunta, só se o tempo acabou antes.
- Abrir o menu corta o que estiver tocando, menos o clique.
- Para mudar um som: edite a receita e rode `node scripts/gerar-sons.mjs`. O teste ao lado confere duração, volume e estalos.

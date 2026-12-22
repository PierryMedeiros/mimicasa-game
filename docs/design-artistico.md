# Design artístico: Palco

## Conceito

A sala vira um teatro. O tabuleiro é uma passarela iluminada que serpenteia pelo palco, as cortinas abrem quando a partida começa e um holofote sempre aponta para quem vai se apresentar. Quem está sob a luz é quem joga.

Sensação: noite de estreia, alegre e um pouco exagerada. Nunca infantil, nunca sombria.

Referência visual completa em `docs/referencias/`. O arquivo `telas.html` tem o desenho em SVG de todas as peças. Reaproveite as formas dele em vez de redesenhar.

## Cores

```css
:root {
  --palco-900: #1B0D2B;       /* fundo mais escuro e cor de tinta: contornos e textos sobre cor clara */
  --palco-800: #2B1640;       /* fundo das telas */
  --palco-700: #3A2057;       /* facho do holofote, cartões */
  --palco-600: #472769;       /* chão do palco, etiquetas */
  --palco-500: #5E3888;       /* contorno de botão secundário */
  --cortina: #B9252F;
  --cortina-escura: #8E1823;
  --luz: #FFC23D;             /* ação principal, borda da trilha, Início e Fim */
  --creme: #FFF3D6;           /* texto principal */
  --casa: #F6E7C8;            /* casa comum */
  --casa-seta: #D9BE8C;       /* seta de direção dentro da casa comum */
  --papel: #FFF8EC;           /* rosto dos peões, fundo do QR code */
  --texto-suave: #D9BFF0;     /* texto de apoio */
  --todos: #FF5C4D;           /* "Todos jogam" e tempo acabando */
  --escolha: #35C4B5;         /* "Escolha a categoria" */
  --certo: #5FD38A;           /* acerto */
  --time-laranja: #FF8A1F;
  --time-azul: #3B8CFF;
  --time-verde: #8BD62F;
  --time-rosa: #FF7CBF;
}
```

Uso:

- `--luz` marca a próxima ação. Um botão amarelo por tela, no máximo.
- `--todos` domina a tela inteira no anúncio do "Todos jogam". É o único momento em que o fundo deixa de ser roxo, para a sala perceber na hora.
- Texto sobre cor clara ou cor de time é sempre `--palco-900`. Texto sobre roxo é `--creme` ou `--texto-suave`.
- Contrastes medidos: creme sobre o fundo 14,7; texto suave sobre `--palco-600` 7,2; tinta sobre a luz 11,4; tinta sobre o azul 5,6, o menor de todos.
- Sem outras cores. Se faltar uma, pergunte.

## Tipografia

| Uso | Fonte | Tamanho em 1920×1080 |
|---|---|---|
| Cronômetro | Bowlby One | 280 px |
| Anúncios e vitória | Bowlby One | 120 a 170 px |
| Nome do mímico | Bowlby One | 92 a 104 px |
| Títulos | Bowlby One | 80 px |
| Botões | Bowlby One | 36 a 56 px |
| Texto | Lexend, peso 400 | 32 a 42 px |
| Destaque e nome do time | Lexend, peso 600 | 34 a 36 px |
| Menor texto permitido | Lexend | 28 px |

- Bowlby One só para poucas palavras. Frase corrida é sempre Lexend.
- Bowlby One não tem números de largura fixa. No cronômetro, dê largura fixa a cada dígito, para ele não tremer.
- Primeira letra maiúscula e o resto minúsculo. Nada todo em maiúsculas.

## Peões

Cada peão é um mímico: rosto pintado, camiseta listrada na cor do time e um chapéu próprio. O chapéu existe para quem não distingue as cores reconhecer o time.

| Time | Chapéu |
|---|---|
| Laranja | Chapéu-coco |
| Azul | Boina |
| Verde | Cartola |
| Rosa | Laço |

- Contorno grosso em `--palco-900`, sem degradê.
- O mesmo desenho aparece grande sob o holofote, nos cartões dos times, no "Quem acertou primeiro?" e na vitória.
- Na mesma casa, os peões diminuem e se arrumam: dois lado a lado, três em triângulo, quatro em duas filas. As posições e escalas estão em `LUGAR` e `tabuleiro`, em `telas.html`.

## Tabuleiro

**Precisa parecer um caminho à primeira vista.** É uma faixa contínua, como uma estrada, que começa embaixo, à esquerda, e sobe em curvas. Nunca círculos soltos: de longe, eles viram uma grade e ninguém entende por onde o peão anda.

O que garante essa leitura:

1. **Casas encostadas.** Cada casa é um trecho da faixa, separada da vizinha só por um risco fino. Nas curvas, ela vira uma fatia.
2. **Linhas afastadas.** Entre uma linha e outra sobra quase uma faixa inteira de fundo, ou mais. A distância entre linhas é sempre bem maior que a distância entre casas.
3. **Borda única.** Um contorno `--luz` acompanha a faixa inteira, com uma base escura por baixo, para ela saltar do fundo.
4. **Setas de direção.** Cada casa comum tem uma seta discreta em `--casa-seta`, apontando para onde se anda.
5. **Pontas claras.** Início e Fim são círculos maiores que a faixa, em `--luz`, com o nome dentro.

| Tamanho | Linhas | Distância entre linhas | y da 1ª linha | x esquerdo | x direito | Largura da faixa |
|---|---|---|---|---|---|---|
| Completa | 5 | 198 | 950 | 190 | 1180 | 104 |
| Média | 4 | 256 | 940 | 232 | 1140 | 128 |
| Rápida | 3 | 350 | 915 | 296 | 1076 | 156 |

- As curvas são semicírculos com raio de metade da distância entre linhas.
- O caminho é dividido em trechos iguais, um por casa, contando Início e Fim. O código está em `telas.html`, nas funções `caminho`, `trilha` e `tabuleiro`.
- Cada casa é desenhada com o próprio caminho e `stroke-dasharray`, o que resolve retas e curvas do mesmo jeito.
- "Todos jogam" pinta a casa inteira de `--todos`, com o ícone de três pessoas. "Escolha a categoria" pinta de `--escolha`, com um "?". Os ícones ficam sempre em pé, mesmo nas curvas.
- Não use hexágonos, tabuleiro azul nem a disposição de casas de outros jogos.

## Cenário

- **Cortina:** sanefa no topo, em todas as telas do jogo e na carta do celular. Dois tons alternados e um filete amarelo.
- **Holofote:** facho triangular do teto ao chão, com uma elipse no piso. No tabuleiro, ilumina o painel da direita. Nas outras telas, o centro.
- **Ampulheta:** vidro com contorno creme, areia e tampas amarelas.
- **Dados:** quadrados arredondados em `--papel`, com contorno `--palco-900`. Letras e números em Bowlby One.

## Estilo de desenho

- Formas simples e chapadas, com contorno grosso nas peças e sem contorno no cenário.
- Sem degradê, brilho, desfoque, textura ou 3D.
- Tudo em SVG no próprio código. Sem imagens prontas, emojis ou bibliotecas de ícones.
- Movimento e exagero valem mais que detalhe.

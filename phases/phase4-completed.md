# Fase 4: Início, nova partida e configurações

## Objetivo

Abrir o jogo, cadastrar os times, escolher como vai ser a partida e começar.

## Ler antes

- `docs/ux-ui.md`, telas 1, 2, 11 e 12, Controles e Textos
- `docs/design-artistico.md`
- `docs/referencias/07-nova-partida.png`

## Tarefas

1. **Peças comuns:** botão com tecla, etiqueta, cartão e campo de texto.
2. **Peões** em SVG, com os quatro chapéus, a partir de `telas.html`.
3. **Stores** da partida e das configurações, ligadas ao motor e ao `localStorage`.
4. **Tela inicial**, com "Continuar partida" só quando houver uma.
5. **Nova partida:** times, jogadores, tamanho, pacote apimentado, validação e tempo estimado.
6. **Configurações** e **Como jogar**.
7. **Atalhos de teclado** em um lugar só, com o bloqueio de 400 ms.
8. Ao começar, mostre uma tela provisória com o resumo da partida criada. A fase 5 a substitui.

## Fora do escopo

Tabuleiro, dados, rodada e sons. O controle de volume existe e salva, mas ainda não toca nada.

## Critérios de pronto

- [x] Dá para montar uma partida de 3 contra 2 e uma com 4 times.
- [x] Time com menos de 2 jogadores ou nome vazio não começa, e a tela diz o que falta.
- [x] Recarregar a página mantém configurações, últimos nomes e a partida em andamento.
- [x] Tudo funciona só com o teclado.
- [x] Nova partida bate com a imagem de referência em 1920×1080.
- [x] Nenhum texto com menos de 28 px.

## Teste manual

1. Crie Time Laranja com três nomes e Time Azul com dois, partida rápida, sem apimentado.
2. Apague um nome do Azul e tente começar. Deve aparecer o que falta.
3. Mude o tempo para 60 segundos, recarregue e confira se ficou.
4. Comece, recarregue e use "Continuar partida".

## Registro

Concluída em 22/12/2026, com o ok do usuário.

**O que mudou em relação ao plano**

- "Voltar", na nova partida, é um texto sublinhado, porque dois botões grandes não cabiam ao lado do título.
- Time sem nome mostra "Falta o nome".
- Enter no último campo vazio vai para o próximo time e, depois do último, para "Abrir as cortinas".

**Para as próximas fases**

- Fase 5: `src/telas/resumo-provisorio/` sai, e o tabuleiro entra no lugar, em `Jogo.tsx`. As cortinas do Início já têm duas metades separadas, em `CortinasFechadas.tsx`.
- Fase 5: um nome tem até 14 letras. A fonte do nome do mímico precisa diminuir quando ele for longo.
- Fase 5: o bloqueio de 400 ms depende da propriedade `tela` de `Atalhos`. Dentro da partida, ela precisa mudar a cada troca de etapa.
- Fase 6: `Configuracoes` e `ComoJogar` recebem `aoVoltar`, para abrirem também pelo menu da partida. `Ampulheta` recebe a fração de areia.

**Pendências**

- Conferir em Firefox e Safari. Só o Chromium foi testado.

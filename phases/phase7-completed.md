# Fase 7: "Todos jogam" e vitória

## Objetivo

Fechar o jogo: a rodada especial com cara de evento e o final da partida.

## Ler antes

- `docs/regras.md`, seções 6, 7 e 8
- `docs/ux-ui.md`, telas 5, 6, 8 e 10
- `docs/animacoes-e-sons.md`, anúncio "Todos jogam" e vitória
- `docs/referencias/06-todos-jogam.png`, `08-quem-acertou.png` e `09-vitoria.png`

## Tarefas

1. **Anúncio "Todos jogam!"** para 2, 3 e 4 mímicos.
2. **Carta** com vários mímicos, nos dois modos.
3. **Mímica** com todos os times adivinhando e "Todos desistem".
4. **"Quem acertou primeiro?"**, com times, "Empate" e "Ninguém".
5. **Desempate**, com a marcação dos times e um anúncio curto de quem continua.
6. **Rodada final:** quando o time da vez está no Fim, a tela avisa "Vale a vitória!".
7. **Vitória**, com confete, "Jogar de novo", "Início" e "Desfazer".
8. Remova todos os botões provisórios que restarem.

## Fora do escopo

Sons e ajustes finos de acabamento.

## Critérios de pronto

- [x] Uma partida rápida vai do início à vitória sem nenhum elemento provisório.
- [x] O anúncio fica equilibrado com 2, 3 e 4 times.
- [x] Empate entre dois de três times leva só os dois para o desempate.
- [x] Time que vence a rodada de outro aparece claramente com a vez.
- [x] Time no Fim que perde a rodada tenta de novo na próxima vez.
- [x] Desfazer a vitória volta para a pergunta.
- [x] "Jogar de novo" abre a nova partida com os mesmos times.

## Teste manual

1. Jogue uma partida rápida com 3 times até a vitória.
2. Force um empate, um "Ninguém" e uma vitória de rodada por um time que não era o da vez.
3. Na tela de vitória, desfaça e marque outro time.

## Registro

Concluída em 22/12/2026, com o ok do usuário.

**O que mudou em relação ao plano**

- O anúncio abre por cima da tela seguinte, como o menu, e segura as teclas dela.
- Com três ou quatro mímicos, o título da carta é "Mímicos, leiam o QR code", e os nomes ficam embaixo, com a cor de cada time.
- Se a página não carregar, aparece "A página não abriu. Recarregue."

**Para as próximas fases**

- Fase 8: `Anuncio.tsx` e `Vitoria.tsx` são os lugares dos sons `todos.wav` e `vitoria.wav`.

**Pendências**

- As partidas inteiras foram jogadas só no Chromium. No Firefox, passaram os critérios de cada tela.

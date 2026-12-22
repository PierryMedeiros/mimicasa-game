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

- [ ] Uma partida rápida vai do início à vitória sem nenhum elemento provisório.
- [ ] O anúncio fica equilibrado com 2, 3 e 4 times.
- [ ] Empate entre dois de três times leva só os dois para o desempate.
- [ ] Time que vence a rodada de outro aparece claramente com a vez.
- [ ] Time no Fim que perde a rodada tenta de novo na próxima vez.
- [ ] Desfazer a vitória volta para a pergunta.
- [ ] "Jogar de novo" abre a nova partida com os mesmos times.

## Teste manual

1. Jogue uma partida rápida com 3 times até a vitória.
2. Force um empate, um "Ninguém" e uma vitória de rodada por um time que não era o da vez.
3. Na tela de vitória, desfaça e marque outro time.

## Registro

Preencher ao concluir: data, o que mudou em relação ao plano, pendências.

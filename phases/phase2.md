# Fase 2: Motor de regras, com testes

## Objetivo

Uma partida inteira jogável só com código, sem tela, com todas as regras testadas.

## Ler antes

- `docs/regras.md`, inteiro
- `docs/arquitetura.md`, seções Motor de regras e Testes

## Tarefas

1. **Tipos** em `src/regras/tipos.ts`.
2. **Tabuleiros** em `src/regras/tabuleiros.ts`: os três tamanhos e uma função que diz o tipo de cada casa.
3. **Criar partida**, com validação de times e jogadores. Os erros dizem qual time e o que falta.
4. **`reduzir`**, uma regra por vez, com o teste antes: ordem, categoria, rodada normal, "Todos jogam", empate, movimento, Fim, vitória e desfazer.
5. **Seletores** que as telas vão usar: mímicos da rodada, próximo a jogar, tipo da rodada, casas do caminho.
6. **Simulação de partida inteira** em teste: 1.000 partidas com sorteios semeados, em todos os tamanhos e de 2 a 4 times. Nenhuma pode travar ou deixar um peão fora do tabuleiro.

## Casos que precisam de teste

- Início e Fim são rodadas "Todos jogam".
- Time que erra em casa especial faz outra rodada especial na próxima vez.
- Em "Todos jogam", quem vence fica com a vez, mesmo sem ser o dono da casa.
- "Ninguém" passa a vez para depois do time da vez, também após um empate.
- Desempate mantém categoria e mímicos, e tira quem não empatou.
- Mímico roda com times de tamanhos diferentes, inclusive depois de desempate.
- Dado maior que o necessário para no Fim.
- Time no Fim que vence rodada de outro time não anda nem vence, e ganha a vez.
- Time no Fim, na própria vez, vence ao acertar primeiro.
- Desfazer volta para a pergunta certa em cada tipo de resultado, inclusive "Desistir" e vitória.
- Ação fora de hora não muda nada.

## Fora do escopo

Tela, sorteio de palavras, armazenamento e relógio.

## Critérios de pronto

- [ ] Todos os casos acima têm teste com nome claro, e todos passam.
- [ ] `src/regras/` não importa React, DOM, `Math.random`, `Date` nem nada de outras pastas.
- [ ] A simulação de 1.000 partidas termina em poucos segundos.
- [ ] Uma partida convertida em JSON e de volta continua igual.

## Teste manual

Não há tela. O Claude roda `pnpm test` e mostra a lista de testes com os nomes das regras. O usuário só confere se alguma regra está errada ou faltando.

## Registro

Preencher ao concluir: data, o que mudou em relação ao plano, pendências.

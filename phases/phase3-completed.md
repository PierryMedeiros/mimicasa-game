# Fase 3: Banco de palavras e sorteio sem repetição

## Objetivo

Sortear palavras das 2.550 que já existem, sem repetir entre partidas.

## Ler antes

- `docs/palavras.md`
- `docs/arquitetura.md`, seção Armazenamento local

## Tarefas

1. **Carregar** os seis arquivos de `conteudo/palavras/` com tipos. Eles continuam onde estão.
2. **Teste de conteúdo:** 400 livres e 25 apimentadas por categoria, nenhuma repetida (sem diferenciar maiúsculas), até 35 letras, sem espaço sobrando. Em Ação e Difícil, uma palavra só.
3. **Sorteio** com gerador de números recebido por parâmetro, seguindo as cinco regras de `docs/palavras.md`.
4. **Histórico** em `mimicasa:usadas`, com leitura à prova de dado quebrado e função de zerar.

## Fora do escopo

Tela, edição de palavras pelo usuário e palavras novas.

## Critérios de pronto

- [x] Sortear 400 vezes a mesma categoria, sem o pacote, devolve 400 palavras diferentes.
- [x] O sorteio 401 funciona e não repete a última.
- [x] Sem o pacote, nenhuma apimentada sai em 5.000 sorteios.
- [x] Com o pacote, a proporção de apimentadas fica perto de 25% em um teste semeado.
- [x] `localStorage` vazio, quebrado ou bloqueado não derruba o jogo.

## Teste manual

O Claude roda `pnpm test`. Se o usuário quiser revisar as palavras, elas estão em `conteudo/palavras/`: basta dizer quais não combinam com a família, e o Claude troca, mantendo a quantidade.

## Registro

Concluída em 22/12/2026. A fase não tinha nada que dependesse do usuário, e ele pediu a fase 4 em sequência.

**O que mudou em relação ao plano:** nada no resultado. Os testes ganharam `src/armazenamentoFalso.ts`, que imita o `localStorage` funcionando e bloqueado.

**Para as próximas fases**

- Fase 4: crie um baralho só, com `criarBaralho(Math.random)`. O botão "Zerar palavras usadas" chama `zerar()`.
- Fase 5: no empate, sorteie a palavra nova com a mesma categoria. O nome por extenso de cada categoria está em `LISTAS`.

**Pendências:** nenhuma.

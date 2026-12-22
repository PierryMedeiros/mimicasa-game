import { expect, test } from 'vitest'
import { duracaoEsperada } from './duracao.ts'

// Tabela de docs/regras.md, seção 11.
test.each([
  ['completa', 2, 60, 80],
  ['completa', 3, 75, 95],
  ['completa', 4, 95, 115],
  ['media', 2, 40, 55],
  ['media', 3, 50, 65],
  ['media', 4, 65, 80],
  ['rapida', 2, 30, 40],
  ['rapida', 3, 35, 45],
  ['rapida', 4, 45, 50],
] as const)('%s com %i times leva de %i a %i minutos', (tamanho, times, de, ate) => {
  expect(duracaoEsperada(tamanho, times)).toEqual({ de, ate })
})

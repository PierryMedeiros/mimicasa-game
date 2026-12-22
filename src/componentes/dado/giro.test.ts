import { expect, test } from 'vitest'
import { quadroDoGiro, TROCAS_DE_FACE } from './giro.ts'

test('começa e termina em pé, no tamanho normal', () => {
  for (const progresso of [0, 1]) {
    const { graus, escala } = quadroDoGiro(progresso)
    expect(Math.abs(graus % 360)).toBeCloseTo(0)
    expect(escala).toBeCloseTo(1)
  }
})

test('troca de face cada vez mais devagar e já mostra a final antes do quique', () => {
  expect(quadroDoGiro(0).troca).toBe(0)
  const metade = quadroDoGiro(0.4).troca
  expect(metade).toBeGreaterThan(TROCAS_DE_FACE / 2)
  expect(quadroDoGiro(0.8).troca).toBe(TROCAS_DE_FACE)
  expect(quadroDoGiro(1).troca).toBe(TROCAS_DE_FACE)
})

test('quica ao parar', () => {
  expect(quadroDoGiro(0.9).escala).toBeGreaterThan(1.1)
})

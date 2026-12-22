import { expect, test } from 'vitest'
import { continuar, parado, pausar, restanteEm, textoDoCronometro } from './relogio.ts'

test('parado, o tempo não passa', () => {
  expect(restanteEm(parado(90_000), 0)).toBe(90_000)
  expect(restanteEm(parado(90_000), 5_000_000)).toBe(90_000)
})

test('correndo, desconta o tempo que passou, sem somar intervalos', () => {
  const relogio = continuar(parado(90_000), 1_000)
  expect(restanteEm(relogio, 1_000)).toBe(90_000)
  expect(restanteEm(relogio, 31_500)).toBe(59_500)
})

test('nunca fica negativo, mesmo se a aba demorar a voltar', () => {
  expect(restanteEm(continuar(parado(90_000), 0), 500_000)).toBe(0)
})

test('várias pausas não gastam nem devolvem tempo', () => {
  let relogio = continuar(parado(90_000), 0)
  relogio = pausar(relogio, 10_000)
  expect(restanteEm(relogio, 60_000)).toBe(80_000)
  relogio = continuar(relogio, 60_000)
  relogio = pausar(relogio, 65_000)
  relogio = continuar(relogio, 100_000)
  expect(restanteEm(relogio, 101_000)).toBe(74_000)
})

test('pausar ou continuar duas vezes não muda nada', () => {
  const correndo = continuar(parado(90_000), 0)
  expect(continuar(correndo, 5_000)).toBe(correndo)
  const pausado = pausar(correndo, 10_000)
  expect(pausar(pausado, 20_000)).toBe(pausado)
})

test.each([
  [180_000, '3:00'],
  [90_000, '1:30'],
  [89_999, '1:30'],
  [64_000, '1:04'],
  [60_000, '1:00'],
  [59_999, '1:00'],
  [9_200, '0:10'],
  [1, '0:01'],
  [0, '0:00'],
])('com %i ms, o cronômetro mostra %s', (ms, texto) => {
  expect(textoDoCronometro(ms)).toBe(texto)
})

import { expect, test } from 'vitest'
import { CONFETE } from './confete.ts'

test('o confete se espalha pela largura do palco e usa todas as cores', () => {
  expect(CONFETE).toHaveLength(70)
  for (let faixa = 0; faixa < 8; faixa++) {
    const daFaixa = CONFETE.filter(({ x }) => Math.floor(x / 240) === faixa)
    expect(daFaixa.length).toBeGreaterThanOrEqual(5)
  }
  expect(new Set(CONFETE.map(({ cor }) => cor)).size).toBe(5)
})

test('nenhum pedaço começa junto com outro do mesmo lugar, e todos já estão caindo', () => {
  expect(new Set(CONFETE.map(({ x }) => x)).size).toBe(70)
  for (const { atraso, duracao } of CONFETE) {
    expect(atraso).toBeLessThanOrEqual(0)
    expect(-atraso).toBeLessThan(duracao)
  }
})

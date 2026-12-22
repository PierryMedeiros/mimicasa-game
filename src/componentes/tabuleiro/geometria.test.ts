import { describe, expect, test } from 'vitest'
import { casaFinal } from '../../regras/tabuleiros.ts'
import type { Tamanho } from '../../regras/tipos.ts'
import { centroDaCasa, comprimentoDaTrilha, comprimentoDeUmaCasa, MEDIDAS } from './geometria.ts'

const TAMANHOS: Tamanho[] = ['completa', 'media', 'rapida']

function centros(tamanho: Tamanho) {
  return Array.from({ length: casaFinal(tamanho) + 1 }, (_, casa) => centroDaCasa(tamanho, casa))
}

describe.each(TAMANHOS)('trilha %s', (tamanho) => {
  const { faixa, passo, yDaBase, linhas } = MEDIDAS[tamanho]
  const casas = centros(tamanho)

  test('tem uma casa por trecho, contando Início e Fim', () => {
    expect(comprimentoDeUmaCasa(tamanho) * casas.length).toBeCloseTo(comprimentoDaTrilha(tamanho))
  })

  test('casas vizinhas ficam encostadas, inclusive nas curvas', () => {
    const trecho = comprimentoDeUmaCasa(tamanho)
    for (let i = 2; i < casas.length - 1; i++) {
      const distancia = Math.hypot(casas[i].x - casas[i - 1].x, casas[i].y - casas[i - 1].y)
      // Na curva, a linha reta entre os centros é um pouco menor que o arco.
      expect(distancia).toBeLessThanOrEqual(trecho + 0.001)
      expect(distancia).toBeGreaterThan(trecho * 0.85)
    }
  })

  test('casas que não são vizinhas nunca se sobrepõem', () => {
    for (let i = 0; i < casas.length; i++) {
      for (let j = i + 2; j < casas.length; j++) {
        const distancia = Math.hypot(casas[i].x - casas[j].x, casas[i].y - casas[j].y)
        expect(distancia).toBeGreaterThan(faixa)
      }
    }
  })

  test('a faixa cabe entre a sanefa e a borda, sem invadir o painel', () => {
    for (const { x, y } of casas) {
      expect(x - faixa / 2).toBeGreaterThan(20)
      expect(x + faixa / 2).toBeLessThan(1345)
      expect(y - faixa / 2).toBeGreaterThan(78)
      expect(y + faixa / 2).toBeLessThan(1032)
    }
  })

  test('começa embaixo, andando para a direita, e termina na linha de cima', () => {
    expect(casas[0]).toMatchObject({ y: yDaBase, angulo: 0 })
    expect(casas[1].x).toBeGreaterThan(casas[0].x)
    expect(casas.at(-1)?.y).toBe(yDaBase - passo * (linhas - 1))
  })

  test('a direção de cada casa aponta para a seguinte', () => {
    for (let i = 1; i < casas.length - 2; i++) {
      const [aqui, depois] = [casas[i], casas[i + 1]]
      const radianos = (aqui.angulo * Math.PI) / 180
      const avanco =
        Math.cos(radianos) * (depois.x - aqui.x) + Math.sin(radianos) * (depois.y - aqui.y)
      expect(avanco).toBeGreaterThan(comprimentoDeUmaCasa(tamanho) * 0.7)
    }
  })
})

// Medido em docs/referencias, nas imagens 01, 02 e 03.
test.each([
  ['completa', 0, 218, 950],
  ['completa', 17, 474, 752],
  ['completa', 53, 1151, 158],
  ['media', 0, 264, 940],
  ['media', 13, 731, 684],
  ['media', 37, 264, 172],
  ['rapida', 0, 329, 915],
  ['rapida', 7, 1240, 802],
  ['rapida', 25, 1043, 215],
] as const)('na %s, a casa %i fica onde a referência mostra', (tamanho, casa, x, y) => {
  const centro = centroDaCasa(tamanho, casa)
  expect(Math.abs(centro.x - x)).toBeLessThan(6)
  expect(Math.abs(centro.y - y)).toBeLessThan(6)
})

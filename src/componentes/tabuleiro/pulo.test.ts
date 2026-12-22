import { describe, expect, test } from 'vitest'
import {
  casasPisadas,
  duracaoDoPasseio,
  MS_POR_CASA,
  quadroDoDeslize,
  quadroDoPulo,
} from './pulo.ts'

const PONTOS = [
  { x: 0, y: 0, escala: 1 },
  { x: 100, y: 0, escala: 1.2 },
  { x: 150, y: -80, escala: 1.2 },
  { x: 100, y: -160, escala: 0.8 },
]
const ALTURA = 30
const FIM = duracaoDoPasseio(PONTOS)

describe('pulo', () => {
  test('toca o centro de cada casa do caminho, na ordem', () => {
    PONTOS.forEach(({ x, y }, casa) => {
      const quadro = quadroDoPulo(PONTOS, ALTURA, casa * MS_POR_CASA)
      expect(quadro.x).toBeCloseTo(x)
      expect(quadro.y).toBeCloseTo(y)
      expect(quadro.altura).toBeCloseTo(0)
    })
  })

  test('no meio de cada pulo, está no alto e esticado', () => {
    for (const casa of [0, 1, 2]) {
      const quadro = quadroDoPulo(PONTOS, ALTURA, (casa + 0.5) * MS_POR_CASA)
      expect(quadro.altura).toBeCloseTo(ALTURA)
      expect(quadro.escalaY).toBeGreaterThan(quadro.escalaX)
    }
  })

  test('ao tocar o chão, achata e volta em 80 ms', () => {
    const base = PONTOS[1].escala
    const achatado = quadroDoPulo(PONTOS, ALTURA, MS_POR_CASA + 40)
    expect(achatado.escalaY / achatado.escalaX).toBeLessThan(0.95)
    expect(quadroDoPulo(PONTOS, ALTURA, MS_POR_CASA + 80).escalaY).toBeCloseTo(base)
  })

  test('nunca entra no chão nem dá saltos entre um quadro e outro', () => {
    let antes = quadroDoPulo(PONTOS, ALTURA, 0)
    for (let ms = 1; ms <= FIM; ms++) {
      const agora = quadroDoPulo(PONTOS, ALTURA, ms)
      expect(agora.altura).toBeGreaterThanOrEqual(0)
      expect(Math.hypot(agora.x - antes.x, agora.y - antes.y)).toBeLessThan(1)
      expect(Math.abs(agora.escalaY - antes.escalaY)).toBeLessThan(0.02)
      antes = agora
    }
  })

  test('pisa em cada casa no instante em que toca o chão, e não na de saída', () => {
    expect(casasPisadas(PONTOS, 0)).toBe(0)
    for (const casa of [1, 2, 3]) {
      expect(casasPisadas(PONTOS, casa * MS_POR_CASA - 1)).toBe(casa - 1)
      expect(casasPisadas(PONTOS, casa * MS_POR_CASA)).toBe(casa)
    }
    expect(casasPisadas(PONTOS, FIM + 500)).toBe(3)
  })

  test.each([0, 1, 500])('%i ms depois do fim, está parado no último lugar', (sobra) => {
    const quadro = quadroDoPulo(PONTOS, ALTURA, FIM + sobra)
    expect(quadro.x).toBeCloseTo(100)
    expect(quadro.y).toBeCloseTo(-160)
    expect(quadro.altura).toBeCloseTo(0)
    expect(quadro.escalaX).toBeCloseTo(0.8)
    expect(quadro.escalaY).toBeCloseTo(0.8)
  })
})

test('com movimento reduzido, desliza em linha reta, sem pular nem achatar', () => {
  const [de, para] = [PONTOS[0], PONTOS[3]]
  expect(quadroDoDeslize(PONTOS, 0)).toMatchObject({ x: de.x, y: de.y, altura: 0 })
  expect(quadroDoDeslize(PONTOS, 0.5)).toMatchObject({ x: 50, y: -80, altura: 0 })
  expect(quadroDoDeslize(PONTOS, 1)).toEqual({
    x: para.x,
    y: para.y,
    altura: 0,
    escalaX: para.escala,
    escalaY: para.escala,
  })
})

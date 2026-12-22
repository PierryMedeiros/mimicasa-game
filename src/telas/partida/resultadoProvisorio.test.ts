import { describe, expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from '../../regras/apoioDeTeste.ts'
import { acoesDeAcerto, acoesDeErro } from './resultadoProvisorio.ts'

const NORMAL = partidaCom({ laranja: 1, azul: 4 })
const ESPECIAL = partidaCom({ laranja: 0, azul: 4 })

describe.each([
  ['carta', (partida: typeof NORMAL) => jogar(partida, CATEGORIA)],
  ['mimica', (partida: typeof NORMAL) => jogar(partida, CATEGORIA, { tipo: 'COMECAR' })],
  ['confirmacao', ateAPergunta],
])('a partir da fase %s', (fase, preparar) => {
  test('acerto na casa comum anda com o time da vez', () => {
    const partida = preparar(NORMAL)
    expect(partida.fase).toBe(fase)
    const depois = jogar(partida, ...acoesDeAcerto(partida, 'laranja', 3))
    expect(depois.movimento).toEqual({ time: 'laranja', dado: 3, de: 1, para: 4 })
  })

  test('acerto em "Todos jogam" anda com quem acertou', () => {
    const partida = preparar(ESPECIAL)
    const depois = jogar(partida, ...acoesDeAcerto(partida, 'azul', 3))
    expect(depois.movimento).toEqual({ time: 'azul', dado: 3, de: 4, para: 7 })
  })

  test('erro passa a vez', () => {
    for (const inicio of [NORMAL, ESPECIAL]) {
      const partida = preparar(inicio)
      const depois = jogar(partida, ...acoesDeErro(partida))
      expect(depois).toMatchObject({ fase: 'categoria', timeDaVez: 'azul', movimento: null })
    }
  })
})

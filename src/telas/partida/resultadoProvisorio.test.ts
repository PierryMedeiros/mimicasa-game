import { describe, expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from '../../regras/apoioDeTeste.ts'
import { acoesDeAcerto, acoesDeErro } from './resultadoProvisorio.ts'

const ESPECIAL = partidaCom({ laranja: 0, azul: 4 })

describe.each([
  ['carta', (partida: typeof ESPECIAL) => jogar(partida, CATEGORIA)],
  ['mimica', (partida: typeof ESPECIAL) => jogar(partida, CATEGORIA, { tipo: 'COMECAR' })],
  ['confirmacao', ateAPergunta],
])('a partir da fase %s', (fase, preparar) => {
  test('acerto em "Todos jogam" anda com quem acertou', () => {
    const partida = preparar(ESPECIAL)
    expect(partida.fase).toBe(fase)
    const depois = jogar(partida, ...acoesDeAcerto(partida, 'azul'))
    expect(depois.movimento).toEqual({ time: 'azul', dado: 2, de: 4, para: 6 })
  })

  test('erro passa a vez', () => {
    const partida = preparar(ESPECIAL)
    const depois = jogar(partida, ...acoesDeErro(partida))
    expect(depois).toMatchObject({ fase: 'categoria', timeDaVez: 'azul', movimento: null })
  })
})

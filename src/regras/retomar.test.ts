import { describe, expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from './apoioDeTeste.ts'
import { retomar } from './retomar.ts'

describe('retomar uma partida interrompida (regras, seção 10)', () => {
  const inicio = partidaCom({ laranja: 1, azul: 1 })
  const naCarta = jogar(inicio, CATEGORIA)

  test('no meio da mímica, volta para a carta com a mesma palavra', () => {
    expect(retomar(jogar(naCarta, { tipo: 'COMECAR' }))).toEqual(naCarta)
  })

  test.each([
    { fase: 'categoria', partida: inicio },
    { fase: 'carta', partida: naCarta },
    { fase: 'confirmacao', partida: ateAPergunta(inicio) },
  ])('na fase $fase, continua de onde parou', ({ partida }) => {
    expect(retomar(partida)).toBe(partida)
  })
})

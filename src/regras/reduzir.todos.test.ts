import { describe, expect, test } from 'vitest'
import {
  ateAPergunta,
  CATEGORIA,
  jogar,
  mimicosSeguintes,
  partidaCom,
  posicoes,
} from './apoioDeTeste.ts'
import type { Acao, TimeId } from './tipos.ts'

const COMECAR: Acao = { tipo: 'COMECAR' }
const ANDOU: Acao = { tipo: 'MOVIMENTO_CONCLUIDO' }
const NINGUEM: Acao = { tipo: 'CONFIRMAR_NINGUEM' }
const DESISTIR: Acao = { tipo: 'DESISTIR' }
const venceu = (time: TimeId, dado: number): Acao => ({ tipo: 'CONFIRMAR_TIME', time, dado })

/** A vez é do Laranja, que está numa casa "Todos jogam". */
const inicio = partidaCom({ laranja: 3, azul: 4, verde: 7 })
const naCarta = jogar(inicio, CATEGORIA)
const naMimica = jogar(naCarta, COMECAR)
const naPergunta = ateAPergunta(inicio)
const TODOS_RODARAM = { laranja: 'Marcos', azul: 'Bia', verde: 'Rui' }

describe('resultado de "Todos jogam" (regras, seção 6)', () => {
  test('"Acertou!" para o tempo e pergunta quem foi, sem usar o dado', () => {
    expect(jogar(naMimica, { tipo: 'ACERTOU', dado: 5 })).toEqual(naPergunta)
  })

  test('o time da vez vence, anda e continua com a vez', () => {
    const partida = jogar(naPergunta, venceu('laranja', 2))
    expect(partida).toMatchObject({
      fase: 'movimento',
      timeDaVez: 'laranja',
      movimento: { time: 'laranja', dado: 2, de: 3, para: 5 },
    })
  })

  test('quem vence fica com a vez, mesmo sem ser o dono da casa', () => {
    const partida = jogar(naPergunta, venceu('verde', 3), ANDOU)
    expect(partida).toMatchObject({ fase: 'categoria', timeDaVez: 'verde' })
    expect(posicoes(partida)).toEqual({ laranja: 3, azul: 4, verde: 10 })
  })

  test('"Ninguém": ninguém anda e a vez vai para depois do time da vez', () => {
    const partida = jogar(naPergunta, NINGUEM)
    expect(partida).toMatchObject({ fase: 'categoria', timeDaVez: 'azul', movimento: null })
    expect(posicoes(partida)).toEqual(posicoes(inicio))
  })

  test.each([
    { quando: 'antes de começar', antes: naCarta },
    { quando: 'durante a mímica', antes: naMimica },
  ])('"Todos desistem" $quando vale como "Ninguém"', ({ antes }) => {
    const partida = jogar(antes, DESISTIR)
    const ninguem = jogar(naPergunta, NINGUEM)
    expect({ ...partida, anterior: null }).toEqual({ ...ninguem, anterior: null })
  })
})

describe('mímicos em "Todos jogam" (regras, seções 1 e 6)', () => {
  test.each([
    { nome: 'um time vence', acao: venceu('azul', 1) },
    { nome: 'ninguém acerta', acao: NINGUEM },
  ])('quando $nome, o mímico de todos os times roda', ({ acao }) => {
    expect(mimicosSeguintes(jogar(naPergunta, acao))).toEqual(TODOS_RODARAM)
  })

  test('na rodada normal seguinte, só roda o do time da vez', () => {
    const partida = jogar(naPergunta, NINGUEM, CATEGORIA, DESISTIR)
    expect(mimicosSeguintes(partida)).toEqual({ ...TODOS_RODARAM, azul: 'Pedro' })
  })
})

describe('casa especial continua especial (regras, seção 2)', () => {
  test('time que erra em casa especial faz outra rodada especial na próxima vez', () => {
    let partida = jogar(naPergunta, NINGUEM)
    partida = jogar(partida, CATEGORIA, DESISTIR) // Azul, em casa comum
    partida = jogar(partida, CATEGORIA, DESISTIR) // Verde, em casa comum
    expect(partida.timeDaVez).toBe('laranja')
    expect(jogar(partida, CATEGORIA).rodada!.tipo).toBe('todos')
  })
})

import { describe, expect, test } from 'vitest'
import {
  ateAPergunta,
  CATEGORIA,
  jogar,
  mimicosSeguintes,
  partidaCom,
  posicoes,
} from './apoioDeTeste.ts'
import type { Acao } from './tipos.ts'

const COMECAR: Acao = { tipo: 'COMECAR' }
const ANDOU: Acao = { tipo: 'MOVIMENTO_CONCLUIDO' }
const NAO: Acao = { tipo: 'CONFIRMAR_NINGUEM' }
const DESISTIR: Acao = { tipo: 'DESISTIR' }
const acertou = (dado: number): Acao => ({ tipo: 'ACERTOU', dado })
const sim = (dado: number): Acao => ({ tipo: 'CONFIRMAR_TIME', time: 'laranja', dado })

const inicio = partidaCom({ laranja: 1, azul: 4, verde: 7 })
const naCarta = jogar(inicio, CATEGORIA)
const naMimica = jogar(naCarta, COMECAR)
const naPergunta = ateAPergunta(inicio)

describe('acerto na rodada normal (regras, seção 5)', () => {
  test('"Acertou!" vai direto para o movimento, sem pergunta', () => {
    const partida = jogar(naMimica, acertou(4))
    expect(partida).toMatchObject({
      fase: 'movimento',
      rodada: null,
      movimento: { time: 'laranja', dado: 4, de: 1, para: 5 },
    })
    expect(posicoes(partida)).toEqual({ laranja: 5, azul: 4, verde: 7 })
  })

  test('quem acerta joga de novo, já com outro mímico', () => {
    const partida = jogar(naMimica, acertou(1), ANDOU)
    expect(partida).toMatchObject({ fase: 'categoria', timeDaVez: 'laranja', movimento: null })
    expect(mimicosSeguintes(partida)).toEqual({ laranja: 'Marcos', azul: 'Pedro', verde: 'Caio' })
  })

  test('"Sim" depois do tempo vale como acerto', () => {
    const partida = jogar(naPergunta, sim(4))
    const direto = jogar(naMimica, acertou(4))
    expect({ ...partida, anterior: null }).toEqual({ ...direto, anterior: null })
  })

  test('"Sim" só vale para o time da vez', () => {
    expect(jogar(naPergunta, { tipo: 'CONFIRMAR_TIME', time: 'azul', dado: 2 })).toBe(naPergunta)
  })

  test('não existe empate na rodada normal', () => {
    const empate: Acao = {
      tipo: 'CONFIRMAR_EMPATE',
      times: ['laranja', 'azul'],
      palavra: 'Pular',
    }
    expect(jogar(naPergunta, empate)).toBe(naPergunta)
  })

  test.each([0, 7, -1, 2.5, Number.NaN, Number.POSITIVE_INFINITY])(
    'dado %s não existe e não muda nada',
    (dado) => {
      expect(jogar(naMimica, acertou(dado))).toBe(naMimica)
      expect(jogar(naPergunta, sim(dado))).toBe(naPergunta)
    },
  )
})

describe('erro na rodada normal (regras, seção 5)', () => {
  test.each([
    { nome: '"Não" depois do tempo', antes: naPergunta, acao: NAO },
    { nome: '"Desistir" antes de começar', antes: naCarta, acao: DESISTIR },
    { nome: '"Desistir" durante a mímica', antes: naMimica, acao: DESISTIR },
  ])('$nome: o peão fica, a vez passa e o mímico roda', ({ antes, acao }) => {
    const partida = jogar(antes, acao)
    expect(partida).toMatchObject({
      fase: 'categoria',
      timeDaVez: 'azul',
      rodada: null,
      movimento: null,
    })
    expect(posicoes(partida)).toEqual(posicoes(inicio))
    expect(mimicosSeguintes(partida)).toEqual({ laranja: 'Marcos', azul: 'Pedro', verde: 'Caio' })
  })

  test('depois do último time do cadastro, a vez volta para o primeiro', () => {
    const partida = partidaCom({ laranja: 1, azul: 1, verde: 1 }, { timeDaVez: 'verde' })
    expect(jogar(partida, CATEGORIA, DESISTIR).timeDaVez).toBe('laranja')
  })
})

describe('rodízio de mímicos (regras, seção 1)', () => {
  test('cada time segue a sua ordem, mesmo com tamanhos diferentes', () => {
    let partida = partidaCom({ azul: 1, verde: 1 })
    const quem: string[] = []
    for (let rodada = 0; rodada < 12; rodada++) {
      partida = jogar(partida, CATEGORIA)
      quem.push(partida.rodada!.participantes[0].mimico)
      partida = jogar(partida, DESISTIR)
    }
    expect(quem.filter((_, i) => i % 2 === 0)).toEqual([
      'Pedro',
      'Bia',
      'Pedro',
      'Bia',
      'Pedro',
      'Bia',
    ])
    expect(quem.filter((_, i) => i % 2 === 1)).toEqual([
      'Caio',
      'Rui',
      'Nina',
      'Davi',
      'Iris',
      'Caio',
    ])
  })
})

describe('chegada ao Fim (regras, seção 7)', () => {
  test('dado maior que o necessário para no Fim', () => {
    const partida = jogar(partidaCom({ laranja: 24, azul: 1 }), CATEGORIA, COMECAR, acertou(6))
    expect(partida.movimento).toEqual({ time: 'laranja', dado: 6, de: 24, para: 25 })
    expect(posicoes(partida)).toEqual({ laranja: 25, azul: 1 })
  })
})

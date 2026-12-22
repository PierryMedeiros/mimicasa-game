import { describe, expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from './apoioDeTeste.ts'
import {
  casasDoCaminho,
  mimicosDaRodada,
  numeroDoTime,
  proximoAJogar,
  tipoDaRodada,
} from './seletores.ts'
import type { Acao } from './tipos.ts'

const DESISTIR: Acao = { tipo: 'DESISTIR' }

describe('tipo e mímicos da rodada, antes de a categoria sair', () => {
  test('em casa comum, a rodada é normal e mostra só o mímico da vez', () => {
    const partida = partidaCom({ laranja: 1, azul: 3 })
    expect(tipoDaRodada(partida)).toBe('normal')
    expect(mimicosDaRodada(partida)).toEqual([{ time: 'laranja', mimico: 'Ana' }])
  })

  test('no Início, a rodada é comum', () => {
    expect(tipoDaRodada(partidaCom({ laranja: 0, azul: 0 }))).toBe('normal')
  })

  test('em casa especial, mostra um mímico por time', () => {
    const partida = partidaCom({ laranja: 6, azul: 1 })
    expect(tipoDaRodada(partida)).toBe('todos')
    expect(mimicosDaRodada(partida)).toEqual([
      { time: 'laranja', mimico: 'Ana' },
      { time: 'azul', mimico: 'Pedro' },
    ])
  })
})

describe('próximo a jogar', () => {
  test('na rodada normal, é o próximo mímico do próximo time', () => {
    expect(proximoAJogar(partidaCom({ laranja: 1, azul: 1 }))).toEqual({
      time: 'azul',
      mimico: 'Pedro',
    })
  })

  test('em "Todos jogam", pula quem já está atuando nesta rodada', () => {
    expect(proximoAJogar(partidaCom({ laranja: 3, azul: 1 }))).toEqual({
      time: 'azul',
      mimico: 'Bia',
    })
  })

  test('depois do último time, volta para o primeiro', () => {
    const partida = partidaCom({ laranja: 1, azul: 1 }, { timeDaVez: 'azul' })
    expect(proximoAJogar(partida)).toEqual({ time: 'laranja', mimico: 'Ana' })
  })

  test.each([1, 3])('é mesmo quem joga em seguida, com o time na casa %i', (casa) => {
    const partida = partidaCom({ laranja: casa, azul: 1, verde: 1 })
    const esperado = proximoAJogar(partida)
    expect(proximoAJogar(jogar(partida, CATEGORIA))).toEqual(esperado)
    expect(mimicosDaRodada(jogar(partida, CATEGORIA, DESISTIR))).toEqual([esperado])
  })
})

describe('casas do caminho', () => {
  test('vai da casa seguinte até a de chegada', () => {
    expect(casasDoCaminho({ time: 'azul', dado: 4, de: 7, para: 11 })).toEqual([8, 9, 10, 11])
  })

  test('para no Fim quando o dado passa', () => {
    expect(casasDoCaminho({ time: 'azul', dado: 6, de: 23, para: 25 })).toEqual([24, 25])
  })
})

test('o número do time não muda quando outro sai no empate', () => {
  const pergunta = ateAPergunta(partidaCom({ laranja: 3, azul: 0, verde: 0 }))
  const desempate = jogar(pergunta, {
    tipo: 'CONFIRMAR_EMPATE',
    times: ['laranja', 'verde'],
    palavra: 'Pular',
  })
  expect(numeroDoTime(desempate, 'laranja')).toBe(1)
  expect(numeroDoTime(desempate, 'verde')).toBe(3)
})

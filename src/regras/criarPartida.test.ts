import { describe, expect, test } from 'vitest'
import { criarPartida, type NovaPartida, type NovoTime } from './criarPartida.ts'

const laranja: NovoTime = {
  id: 'laranja',
  nome: 'Time Laranja',
  jogadores: ['Ana', 'Marcos', 'Lu'],
}
const azul: NovoTime = { id: 'azul', nome: 'Time Azul', jogadores: ['Pedro', 'Bia'] }
const verde: NovoTime = { id: 'verde', nome: 'Time Verde', jogadores: ['Caio', 'Rui'] }
const rosa: NovoTime = { id: 'rosa', nome: 'Time Rosa', jogadores: ['Eva', 'Gil'] }

function nova(times: NovoTime[]): NovaPartida {
  return { tamanho: 'rapida', apimentado: false, times }
}

function errosDe(times: NovoTime[]) {
  const resultado = criarPartida(nova(times))
  return resultado.ok ? [] : resultado.erros
}

describe('criar partida', () => {
  test('todos começam no Início, na fase de definir a ordem', () => {
    const resultado = criarPartida({ tamanho: 'media', apimentado: true, times: [laranja, azul] })
    expect(resultado).toEqual({
      ok: true,
      partida: {
        tamanho: 'media',
        apimentado: true,
        times: [
          { ...laranja, proximoMimico: 0, posicao: 0 },
          { ...azul, proximoMimico: 0, posicao: 0 },
        ],
        timeDaVez: 'laranja',
        fase: 'ordem',
        rodada: null,
        movimento: null,
        vencedor: null,
        anterior: null,
      },
    })
  })

  test('aceita times de tamanhos diferentes', () => {
    expect(errosDe([laranja, azul])).toEqual([])
  })

  test('aceita quatro times e mantém a ordem do cadastro', () => {
    const resultado = criarPartida(nova([rosa, azul, laranja, verde]))
    expect(resultado.ok && resultado.partida.times.map((time) => time.id)).toEqual([
      'rosa',
      'azul',
      'laranja',
      'verde',
    ])
  })

  test('aceita dois jogadores com o mesmo nome no time', () => {
    expect(errosDe([{ ...laranja, jogadores: ['Ana', 'Ana'] }, azul])).toEqual([])
  })

  test('tira espaços das pontas dos nomes', () => {
    const resultado = criarPartida(
      nova([{ ...laranja, nome: ' Os Craques ', jogadores: [' Ana', 'Tia Lu '] }, azul]),
    )
    expect(resultado.ok && resultado.partida.times[0]).toMatchObject({
      nome: 'Os Craques',
      jogadores: ['Ana', 'Tia Lu'],
    })
  })
})

describe('erros ao criar partida', () => {
  test('menos de 2 times', () => {
    expect(errosDe([laranja])).toEqual([{ tipo: 'poucos-times' }])
  })

  test('mais de 4 times', () => {
    expect(errosDe([laranja, azul, verde, rosa, laranja])).toEqual([
      { tipo: 'times-demais' },
      { tipo: 'cor-repetida', time: 'laranja' },
    ])
  })

  test('duas vezes a mesma cor', () => {
    expect(errosDe([laranja, laranja])).toEqual([{ tipo: 'cor-repetida', time: 'laranja' }])
  })

  test('time sem nome', () => {
    expect(errosDe([laranja, { ...azul, nome: '  ' }])).toEqual([
      { tipo: 'time-sem-nome', time: 'azul' },
    ])
  })

  test('time com 1 jogador: falta 1', () => {
    expect(errosDe([laranja, { ...azul, jogadores: ['Pedro'] }])).toEqual([
      { tipo: 'faltam-jogadores', time: 'azul', faltam: 1 },
    ])
  })

  test('time vazio: faltam 2', () => {
    expect(errosDe([laranja, { ...azul, jogadores: [] }])).toEqual([
      { tipo: 'faltam-jogadores', time: 'azul', faltam: 2 },
    ])
  })

  test('8 jogadores pode, 9 não', () => {
    const jogadores = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
    expect(errosDe([laranja, { ...azul, jogadores }])).toEqual([])
    expect(errosDe([laranja, { ...azul, jogadores: [...jogadores, 'I'] }])).toEqual([
      { tipo: 'jogadores-demais', time: 'azul', sobram: 1 },
    ])
  })

  test('jogador sem nome diz qual é', () => {
    expect(errosDe([laranja, { ...azul, jogadores: ['Pedro', ' ', 'Bia'] }])).toEqual([
      { tipo: 'jogador-sem-nome', time: 'azul', jogador: 1 },
    ])
  })

  test('mostra de uma vez os erros de todos os times', () => {
    expect(
      errosDe([
        { ...laranja, nome: '', jogadores: ['Ana'] },
        { ...azul, jogadores: ['Pedro', ''] },
      ]),
    ).toEqual([
      { tipo: 'time-sem-nome', time: 'laranja' },
      { tipo: 'faltam-jogadores', time: 'laranja', faltam: 1 },
      { tipo: 'jogador-sem-nome', time: 'azul', jogador: 1 },
    ])
  })
})

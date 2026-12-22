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
const TEMPO: Acao = { tipo: 'TEMPO_ESGOTADO' }
const ANDOU: Acao = { tipo: 'MOVIMENTO_CONCLUIDO' }
const NINGUEM: Acao = { tipo: 'CONFIRMAR_NINGUEM' }
const venceu = (time: TimeId, dado = 2): Acao => ({ tipo: 'CONFIRMAR_TIME', time, dado })

const FIM = 25

describe('chegar ao Fim (regras, seção 7)', () => {
  test('chegar ao Fim não vence: a próxima rodada é "Todos jogam", com a vez', () => {
    const partida = jogar(
      partidaCom({ laranja: 24, azul: 1 }),
      CATEGORIA,
      COMECAR,
      { tipo: 'ACERTOU', dado: 1 },
      ANDOU,
    )
    expect(partida).toMatchObject({ fase: 'categoria', timeDaVez: 'laranja', vencedor: null })
    expect(jogar(partida, CATEGORIA).rodada!.tipo).toBe('todos')
  })
})

describe('vitória (regras, seção 7)', () => {
  const naPergunta = ateAPergunta(partidaCom({ laranja: FIM, azul: 4, verde: FIM }))

  test('time no Fim, na própria vez, vence ao acertar primeiro', () => {
    const partida = jogar(naPergunta, venceu('laranja'))
    expect(partida).toMatchObject({ fase: 'fim', vencedor: 'laranja', movimento: null })
    expect(posicoes(partida)).toEqual({ laranja: FIM, azul: 4, verde: FIM })
  })

  test('também vence se acertar primeiro no desempate', () => {
    const empate: Acao = {
      tipo: 'CONFIRMAR_EMPATE',
      times: ['laranja', 'azul'],
      palavra: 'Pular',
    }
    const partida = jogar(naPergunta, empate, COMECAR, TEMPO, venceu('laranja'))
    expect(partida).toMatchObject({ fase: 'fim', vencedor: 'laranja' })
  })

  test('se outro time acerta primeiro, ele anda e leva a vez', () => {
    const partida = jogar(naPergunta, venceu('azul', 3))
    expect(partida).toMatchObject({ fase: 'movimento', timeDaVez: 'azul', vencedor: null })
    expect(posicoes(partida)).toEqual({ laranja: FIM, azul: 7, verde: FIM })
  })

  test('se ninguém acerta, o time no Fim tenta de novo na próxima vez', () => {
    let partida = jogar(naPergunta, NINGUEM)
    expect(partida).toMatchObject({ timeDaVez: 'azul', vencedor: null })
    partida = jogar(partida, CATEGORIA, { tipo: 'DESISTIR' }) // Azul
    partida = jogar(ateAPergunta(partida), NINGUEM) // Verde, também no Fim
    expect(partida.timeDaVez).toBe('laranja')
    expect(jogar(ateAPergunta(partida), venceu('laranja')).vencedor).toBe('laranja')
  })
})

describe('time no Fim vence a rodada de outro time (regras, seção 7)', () => {
  const partida = jogar(ateAPergunta(partidaCom({ laranja: 3, azul: FIM })), venceu('azul', 4))

  test('não vence nem anda: vai direto para a categoria, com a vez', () => {
    expect(partida).toMatchObject({
      fase: 'categoria',
      timeDaVez: 'azul',
      vencedor: null,
      movimento: null,
      rodada: null,
    })
    expect(posicoes(partida)).toEqual({ laranja: 3, azul: FIM })
  })

  test('os mímicos rodam como em qualquer rodada', () => {
    expect(mimicosSeguintes(partida)).toEqual({ laranja: 'Marcos', azul: 'Bia' })
  })

  test('na rodada seguinte, já pode vencer', () => {
    expect(jogar(ateAPergunta(partida), venceu('azul')).vencedor).toBe('azul')
  })
})

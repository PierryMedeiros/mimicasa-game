import { describe, expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom, posicoes, valendo } from './apoioDeTeste.ts'
import type { Acao, TimeId } from './tipos.ts'

const COMECAR: Acao = { tipo: 'COMECAR' }
const TEMPO: Acao = { tipo: 'TEMPO_ESGOTADO' }
const ANDOU: Acao = { tipo: 'MOVIMENTO_CONCLUIDO' }
const venceu = (time: TimeId): Acao => ({ tipo: 'CONFIRMAR_TIME', time })

const FIM = 25

describe('vitória (regras, seção 7)', () => {
  const chegando = jogar(
    valendo(jogar(partidaCom({ laranja: 21, azul: 24 }), CATEGORIA, COMECAR), 6),
    { tipo: 'ACERTOU' },
  )

  test('o peão anda até o Fim antes de a partida acabar', () => {
    expect(chegando).toMatchObject({
      fase: 'movimento',
      vencedor: null,
      movimento: { time: 'laranja', dado: 6, de: 21, para: FIM },
    })
  })

  test('quem chega ao Fim vence na hora, sem os outros completarem a volta', () => {
    const partida = jogar(chegando, ANDOU)
    expect(partida).toMatchObject({ fase: 'fim', vencedor: 'laranja', movimento: null })
    expect(posicoes(partida)).toEqual({ laranja: FIM, azul: 24 })
  })

  test('parar na última casa ainda não é vencer', () => {
    const antes = valendo(ateAPergunta(partidaCom({ laranja: 21, azul: 1 })), 3)
    expect(jogar(antes, venceu('laranja'), ANDOU)).toMatchObject({
      fase: 'categoria',
      vencedor: null,
      timeDaVez: 'azul',
    })
  })

  const deTodos = ateAPergunta(partidaCom({ laranja: 3, azul: 24, verde: 24 }))

  test('vale também na vez de outro time, em "Todos jogam"', () => {
    const partida = jogar(deTodos, venceu('azul'), ANDOU)
    expect(partida).toMatchObject({ fase: 'fim', vencedor: 'azul' })
    expect(posicoes(partida)).toEqual({ laranja: 3, azul: FIM, verde: 24 })
  })

  test('vale também no desempate', () => {
    const empate: Acao = { tipo: 'CONFIRMAR_EMPATE', times: ['azul', 'verde'], palavra: 'Pular' }
    const partida = jogar(deTodos, empate, COMECAR, TEMPO, venceu('verde'), ANDOU)
    expect(partida).toMatchObject({ fase: 'fim', vencedor: 'verde' })
  })
})

test('a partida de exemplo das regras termina como está escrito (regras, seção 7)', () => {
  const acertou = (time: TimeId): Acao[] => [venceu(time), ANDOU]
  let partida = partidaCom({ laranja: 0, azul: 0 }, { fase: 'ordem' })
  partida = {
    ...partida,
    times: [
      { ...partida.times[0], jogadores: ['Mirella', 'Pierry'] },
      { ...partida.times[1], jogadores: ['Beto', 'Marise'] },
    ],
  }
  partida = jogar(partida, { tipo: 'DEFINIR_ORDEM', primeiro: 'laranja' })

  /** Quem faz a mímica, com o time da vez na frente. */
  const rodada = (dado: number, ...acoes: Acao[]) => {
    const vez = partida.timeDaVez
    const pergunta = valendo(ateAPergunta(partida), dado)
    const { tipo, participantes } = pergunta.rodada!
    const mimicos = participantes
      .toSorted((a, b) => Number(b.time === vez) - Number(a.time === vez))
      .map(({ mimico }) => mimico)
    partida = jogar(pergunta, ...acoes)
    return [vez, tipo, mimicos.join(' e ')]
  }

  expect(rodada(4, ...acertou('laranja'))).toEqual(['laranja', 'normal', 'Mirella'])
  expect(rodada(5, { tipo: 'CONFIRMAR_NINGUEM' })).toEqual(['azul', 'normal', 'Beto'])
  expect(rodada(6, ...acertou('laranja'))).toEqual(['laranja', 'normal', 'Pierry'])
  // Para a rodada 4, o Azul precisa estar em "Todos jogam", e o Laranja, perto do Fim.
  partida = {
    ...partida,
    times: [
      { ...partida.times[0], posicao: 17 },
      { ...partida.times[1], posicao: 3 },
    ],
  }
  expect(rodada(4, ...acertou('laranja'))).toEqual(['azul', 'todos', 'Marise e Mirella'])
  expect(partida).toMatchObject({ fase: 'categoria', timeDaVez: 'laranja' })
  expect(rodada(6, ...acertou('laranja'))).toEqual(['laranja', 'normal', 'Pierry'])
  expect(partida).toMatchObject({ fase: 'fim', vencedor: 'laranja' })
})

import { describe, expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from './apoioDeTeste.ts'
import type { Acao, Fase, Partida } from './tipos.ts'

const COMECAR: Acao = { tipo: 'COMECAR' }
const DESISTIR: Acao = { tipo: 'DESISTIR' }

/** Todas são válidas na sua fase. Só o momento decide se valem. */
const ACOES: Record<Acao['tipo'], Acao> = {
  DEFINIR_ORDEM: { tipo: 'DEFINIR_ORDEM', primeiro: 'azul' },
  DEFINIR_CATEGORIA: { tipo: 'DEFINIR_CATEGORIA', categoria: 'O', palavra: 'Cadeira', dado: 3 },
  COMECAR,
  ACERTOU: { tipo: 'ACERTOU' },
  TEMPO_ESGOTADO: { tipo: 'TEMPO_ESGOTADO' },
  CONFIRMAR_TIME: { tipo: 'CONFIRMAR_TIME', time: 'laranja' },
  CONFIRMAR_EMPATE: { tipo: 'CONFIRMAR_EMPATE', times: ['laranja', 'azul'], palavra: 'Pular' },
  CONFIRMAR_NINGUEM: { tipo: 'CONFIRMAR_NINGUEM' },
  DESISTIR,
  MOVIMENTO_CONCLUIDO: { tipo: 'MOVIMENTO_CONCLUIDO' },
  DESFAZER: { tipo: 'DESFAZER' },
}

const especial = partidaCom({ laranja: 3, azul: 4 })
const pertoDoFim = partidaCom({ laranja: 24, azul: 4 })
const naCarta = jogar(especial, CATEGORIA)

const SITUACOES: Record<Fase, { partida: Partida; valem: Acao['tipo'][] }> = {
  ordem: {
    partida: partidaCom({ laranja: 0, azul: 0 }, { fase: 'ordem' }),
    valem: ['DEFINIR_ORDEM'],
  },
  categoria: {
    partida: jogar(naCarta, DESISTIR),
    valem: ['DEFINIR_CATEGORIA', 'DESFAZER'],
  },
  carta: { partida: naCarta, valem: ['COMECAR', 'DESISTIR'] },
  mimica: {
    partida: jogar(naCarta, COMECAR),
    valem: ['ACERTOU', 'TEMPO_ESGOTADO', 'DESISTIR'],
  },
  confirmacao: {
    partida: ateAPergunta(especial),
    valem: ['CONFIRMAR_TIME', 'CONFIRMAR_EMPATE', 'CONFIRMAR_NINGUEM'],
  },
  movimento: {
    partida: jogar(ateAPergunta(especial), ACOES.CONFIRMAR_TIME),
    valem: ['MOVIMENTO_CONCLUIDO', 'DESFAZER'],
  },
  fim: {
    partida: jogar(ateAPergunta(pertoDoFim), ACOES.CONFIRMAR_TIME, ACOES.MOVIMENTO_CONCLUIDO),
    valem: ['DESFAZER'],
  },
}

describe.each(Object.entries(SITUACOES))('na fase %s', (fase, { partida, valem }) => {
  test('a situação de teste está mesmo nesta fase', () => {
    expect(partida.fase).toBe(fase)
  })

  test.each(Object.values(ACOES))('$tipo só muda a partida se for a hora dela', (acao) => {
    const depois = jogar(partida, acao)
    if (valem.includes(acao.tipo)) expect(depois).not.toEqual(partida)
    else expect(depois).toBe(partida)
  })
})

describe('clique duplo', () => {
  test('o segundo "Acertou!" não anda de novo', () => {
    const normal = jogar(partidaCom({ laranja: 1, azul: 1 }), CATEGORIA, COMECAR, ACOES.ACERTOU)
    expect(jogar(normal, ACOES.ACERTOU)).toBe(normal)
  })

  test('"Acertou!" no último instante não abre também o fim do tempo', () => {
    const normal = jogar(partidaCom({ laranja: 1, azul: 1 }), CATEGORIA, COMECAR, ACOES.ACERTOU)
    expect(jogar(normal, ACOES.TEMPO_ESGOTADO)).toBe(normal)
  })
})

import { describe, expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from './apoioDeTeste.ts'
import type { Acao, TimeId } from './tipos.ts'

const COMECAR: Acao = { tipo: 'COMECAR' }
const TEMPO: Acao = { tipo: 'TEMPO_ESGOTADO' }
const ANDOU: Acao = { tipo: 'MOVIMENTO_CONCLUIDO' }
const NINGUEM: Acao = { tipo: 'CONFIRMAR_NINGUEM' }
const DESISTIR: Acao = { tipo: 'DESISTIR' }
const DESFAZER: Acao = { tipo: 'DESFAZER' }
const ACERTOU: Acao = { tipo: 'ACERTOU', dado: 2 }
const EMPATE: Acao = { tipo: 'CONFIRMAR_EMPATE', times: ['laranja', 'azul'], palavra: 'Pular' }
const venceu = (time: TimeId): Acao => ({ tipo: 'CONFIRMAR_TIME', time, dado: 2 })

const normal = partidaCom({ laranja: 1, azul: 4, verde: 7 })
const cartaNormal = jogar(normal, CATEGORIA)
const perguntaNormal = ateAPergunta(normal)

const todos = partidaCom({ laranja: 3, azul: 25, verde: 7 })
const cartaTodos = jogar(todos, CATEGORIA)
const perguntaTodos = ateAPergunta(todos)

const noFim = partidaCom({ laranja: 25, azul: 4 })
const perguntaDoFim = ateAPergunta(noFim)

const cartaDoDesempate = jogar(perguntaTodos, EMPATE)
const perguntaDoDesempate = jogar(cartaDoDesempate, COMECAR, TEMPO)

/** `volta` é a partida inteira: fase, palavra, posições, vez e mímicos. */
const RESULTADOS = [
  {
    nome: '"Acertou!" volta para "Seu time acertou?"',
    antes: jogar(cartaNormal, COMECAR),
    acao: ACERTOU,
    volta: perguntaNormal,
  },
  {
    nome: '"Sim" volta para "Seu time acertou?"',
    antes: perguntaNormal,
    acao: venceu('laranja'),
    volta: perguntaNormal,
  },
  {
    nome: '"Não" volta para "Seu time acertou?"',
    antes: perguntaNormal,
    acao: NINGUEM,
    volta: perguntaNormal,
  },
  {
    nome: '"Desistir" antes de começar volta para a carta',
    antes: cartaNormal,
    acao: DESISTIR,
    volta: cartaNormal,
  },
  {
    nome: '"Desistir" durante a mímica volta para a carta',
    antes: jogar(cartaNormal, COMECAR),
    acao: DESISTIR,
    volta: cartaNormal,
  },
  {
    nome: 'um time em "Todos jogam" volta para "Quem acertou primeiro?"',
    antes: perguntaTodos,
    acao: venceu('verde'),
    volta: perguntaTodos,
  },
  {
    nome: 'time no Fim que ganhou a vez volta para "Quem acertou primeiro?"',
    antes: perguntaTodos,
    acao: venceu('azul'),
    volta: perguntaTodos,
  },
  {
    nome: '"Ninguém" volta para "Quem acertou primeiro?"',
    antes: perguntaTodos,
    acao: NINGUEM,
    volta: perguntaTodos,
  },
  {
    nome: '"Todos desistem" volta para a carta',
    antes: cartaTodos,
    acao: DESISTIR,
    volta: cartaTodos,
  },
  {
    nome: '"Empate" volta para "Quem acertou primeiro?", com a palavra de antes',
    antes: perguntaTodos,
    acao: EMPATE,
    volta: perguntaTodos,
  },
  {
    nome: 'o resultado do desempate volta para a pergunta do desempate',
    antes: perguntaDoDesempate,
    acao: venceu('laranja'),
    volta: perguntaDoDesempate,
  },
  {
    nome: 'a vitória volta para "Quem acertou primeiro?"',
    antes: perguntaDoFim,
    acao: venceu('laranja'),
    volta: perguntaDoFim,
  },
]

describe('desfazer (regras, seção 8)', () => {
  test.each(RESULTADOS)('$nome', ({ antes, acao, volta }) => {
    expect(jogar(antes, acao, DESFAZER)).toEqual({ ...volta, anterior: null })
  })

  test.each(RESULTADOS)('só um nível: $nome', ({ antes, acao }) => {
    const desfeita = jogar(antes, acao, DESFAZER)
    expect(jogar(desfeita, DESFAZER)).toBe(desfeita)
  })

  test('continua disponível depois que o peão termina de andar', () => {
    const partida = jogar(perguntaNormal, venceu('laranja'), ANDOU, DESFAZER)
    expect(partida).toEqual(perguntaNormal)
  })

  test('dá para marcar outro resultado depois de desfazer', () => {
    const partida = jogar(perguntaTodos, venceu('verde'), DESFAZER, venceu('laranja'))
    const direto = jogar(perguntaTodos, venceu('laranja'))
    expect(partida).toEqual(direto)
  })

  test('acaba quando a próxima categoria é definida', () => {
    const partida = jogar(perguntaNormal, NINGUEM, CATEGORIA)
    expect(jogar(partida, DESFAZER)).toBe(partida)
  })

  test('no empate, acaba quando alguém aperta "Começar"', () => {
    const partida = jogar(cartaDoDesempate, COMECAR)
    expect(jogar(partida, DESFAZER)).toBe(partida)
  })

  test('sem resultado para desfazer, nada muda', () => {
    expect(jogar(normal, DESFAZER)).toBe(normal)
  })
})

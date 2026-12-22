import { describe, expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from './apoioDeTeste.ts'
import type { Acao, TimeId } from './tipos.ts'

const COMECAR: Acao = { tipo: 'COMECAR' }
const TEMPO: Acao = { tipo: 'TEMPO_ESGOTADO' }
const ANDOU: Acao = { tipo: 'MOVIMENTO_CONCLUIDO' }
const NINGUEM: Acao = { tipo: 'CONFIRMAR_NINGUEM' }
const DESISTIR: Acao = { tipo: 'DESISTIR' }
const DESFAZER: Acao = { tipo: 'DESFAZER' }
const ACERTOU: Acao = { tipo: 'ACERTOU' }
const EMPATE: Acao = { tipo: 'CONFIRMAR_EMPATE', times: ['laranja', 'azul'], palavra: 'Pular' }
const venceu = (time: TimeId): Acao => ({ tipo: 'CONFIRMAR_TIME', time })

const normal = partidaCom({ laranja: 1, azul: 4, verde: 7 })
const cartaNormal = jogar(normal, CATEGORIA)
const perguntaNormal = ateAPergunta(normal)

const todos = partidaCom({ laranja: 3, azul: 24, verde: 7 })
const cartaTodos = jogar(todos, CATEGORIA)
const perguntaTodos = ateAPergunta(todos)

const perguntaDoFim = ateAPergunta(partidaCom({ laranja: 24, azul: 4 }))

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
    nome: 'quem vai chegar ao Fim na vez de outro volta para "Quem acertou primeiro?"',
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
    nome: 'o passeio da vitória volta para "Seu time acertou?"',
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

  test.each([
    { casa: 'comum', antes: perguntaDoFim, quem: 'laranja' as const },
    { casa: 'especial, na vez de outro', antes: perguntaTodos, quem: 'azul' as const },
  ])('a vitória em casa $casa volta para a pergunta, com a vez de antes', ({ antes, quem }) => {
    const vitoria = jogar(antes, venceu(quem), ANDOU)
    expect(vitoria).toMatchObject({ fase: 'fim', vencedor: quem })
    expect(jogar(vitoria, DESFAZER)).toEqual(antes)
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

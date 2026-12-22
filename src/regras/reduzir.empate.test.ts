import { describe, expect, test } from 'vitest'
import {
  ateAPergunta,
  jogar,
  mimicosSeguintes,
  partidaCom,
  posicoes,
  valendo,
} from './apoioDeTeste.ts'
import type { Acao, TimeId } from './tipos.ts'

const COMECAR: Acao = { tipo: 'COMECAR' }
const TEMPO: Acao = { tipo: 'TEMPO_ESGOTADO' }
const NINGUEM: Acao = { tipo: 'CONFIRMAR_NINGUEM' }
const empate = (times: TimeId[], palavra = 'Pular'): Acao => ({
  tipo: 'CONFIRMAR_EMPATE',
  times,
  palavra,
})
const venceu = (time: TimeId): Acao => ({ tipo: 'CONFIRMAR_TIME', time })

/** A vez é do Laranja, e o empate é entre os outros dois. */
const inicio = partidaCom({ laranja: 3, azul: 4, verde: 7 })
const naPergunta = ateAPergunta(inicio)
const noDesempate = jogar(naPergunta, empate(['azul', 'verde']))
const naPerguntaDoDesempate = jogar(noDesempate, COMECAR, TEMPO)
const TODOS_RODARAM = { laranja: 'Marcos', azul: 'Bia', verde: 'Rui' }

describe('desempate (regras, seção 6)', () => {
  test('palavra nova, mesma categoria, mesmo dado, mesmos mímicos e só os empatados', () => {
    expect(noDesempate).toMatchObject({ fase: 'carta', timeDaVez: 'laranja' })
    expect(noDesempate.rodada).toEqual({
      tipo: 'todos',
      categoria: 'A',
      palavra: 'Pular',
      dado: 2,
      participantes: [
        { time: 'azul', mimico: 'Pedro' },
        { time: 'verde', mimico: 'Caio' },
      ],
      desempate: true,
    })
  })

  test('empate não anda nem troca de mímico', () => {
    expect(posicoes(noDesempate)).toEqual(posicoes(inicio))
    expect(mimicosSeguintes(noDesempate)).toEqual(mimicosSeguintes(inicio))
  })

  test('quem saiu no empate não pode mais vencer a rodada', () => {
    expect(jogar(naPerguntaDoDesempate, venceu('laranja'))).toBe(naPerguntaDoDesempate)
  })

  test('quem vence o desempate anda, e a vez segue a ordem de antes', () => {
    const partida = jogar(valendo(naPerguntaDoDesempate, 3), venceu('verde'))
    expect(partida).toMatchObject({ fase: 'movimento', timeDaVez: 'azul' })
    expect(posicoes(partida)).toEqual({ laranja: 3, azul: 4, verde: 10 })
  })

  test('"Ninguém" após o empate passa a vez para depois do time da vez', () => {
    const partida = jogar(naPerguntaDoDesempate, NINGUEM)
    expect(partida).toMatchObject({ fase: 'categoria', timeDaVez: 'azul' })
  })

  test('pode empatar de novo, com ainda menos times', () => {
    const quatro = partidaCom({ laranja: 3, azul: 0, verde: 0, rosa: 0 })
    const partida = jogar(
      ateAPergunta(quatro),
      empate(['laranja', 'azul', 'rosa']),
      COMECAR,
      TEMPO,
      empate(['laranja', 'rosa'], 'Nadar'),
    )
    expect(partida.rodada).toMatchObject({
      palavra: 'Nadar',
      categoria: 'A',
      participantes: [
        { time: 'laranja', mimico: 'Ana' },
        { time: 'rosa', mimico: 'Eva' },
      ],
    })
  })
})

describe('mímicos depois do desempate (regras, seções 1 e 6)', () => {
  test.each([
    { nome: 'um time vence', acoes: [venceu('azul')] },
    { nome: 'ninguém acerta', acoes: [NINGUEM] },
    { nome: 'há um segundo empate', acoes: [empate(['azul', 'verde']), COMECAR, TEMPO, NINGUEM] },
  ])('quando $nome, cada time roda uma vez só, até quem saiu no empate', ({ acoes }) => {
    expect(mimicosSeguintes(jogar(naPerguntaDoDesempate, ...acoes))).toEqual(TODOS_RODARAM)
  })
})

describe('empate impossível não muda nada', () => {
  test.each([
    { nome: 'com um time só', acao: empate(['azul']) },
    { nome: 'com time repetido', acao: empate(['azul', 'azul']) },
    { nome: 'com time de fora da partida', acao: empate(['azul', 'rosa']) },
    { nome: 'sem palavra nova', acao: empate(['azul', 'verde'], ' ') },
  ])('$nome', ({ acao }) => {
    expect(jogar(naPergunta, acao)).toBe(naPergunta)
  })

  test('com time que já saiu em um empate anterior', () => {
    expect(jogar(naPerguntaDoDesempate, empate(['laranja', 'azul']))).toBe(naPerguntaDoDesempate)
  })
})

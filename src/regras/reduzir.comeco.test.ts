import { describe, expect, test } from 'vitest'
import { CATEGORIA, jogar, partidaCom } from './apoioDeTeste.ts'
import type { Acao } from './tipos.ts'

const naOrdem = partidaCom({ laranja: 0, azul: 0, verde: 0 }, { fase: 'ordem' })

describe('ordem dos turnos (regras, seção 4)', () => {
  test('o time com o maior dado começa', () => {
    const partida = jogar(naOrdem, { tipo: 'DEFINIR_ORDEM', primeiro: 'azul' })
    expect(partida).toMatchObject({ timeDaVez: 'azul', fase: 'categoria' })
  })

  test('time que não está na partida não pode começar', () => {
    expect(jogar(naOrdem, { tipo: 'DEFINIR_ORDEM', primeiro: 'rosa' })).toBe(naOrdem)
  })

  test('a primeira rodada é "Todos jogam", porque o Início é casa especial', () => {
    const partida = jogar(naOrdem, { tipo: 'DEFINIR_ORDEM', primeiro: 'azul' }, CATEGORIA)
    expect(partida.rodada).toEqual({
      tipo: 'todos',
      categoria: 'A',
      palavra: 'Correr',
      dado: 2,
      participantes: [
        { time: 'laranja', mimico: 'Ana' },
        { time: 'azul', mimico: 'Pedro' },
        { time: 'verde', mimico: 'Caio' },
      ],
      desempate: false,
    })
  })
})

describe('categoria e carta (regras, seções 2 e 5)', () => {
  test('em casa comum, só o time da vez joga', () => {
    const partida = jogar(partidaCom({ laranja: 1, azul: 3 }), CATEGORIA)
    expect(partida.fase).toBe('carta')
    expect(partida.rodada).toMatchObject({
      tipo: 'normal',
      participantes: [{ time: 'laranja', mimico: 'Ana' }],
    })
  })

  test.each([
    { casa: 0, nome: 'Início' },
    { casa: 3, nome: 'Todos jogam' },
    { casa: 6, nome: 'Escolha a categoria' },
    { casa: 25, nome: 'Fim' },
  ])('na casa $nome, joga um mímico de cada time', ({ casa }) => {
    const partida = jogar(partidaCom({ laranja: casa, azul: 1 }), CATEGORIA)
    expect(partida.rodada).toMatchObject({
      tipo: 'todos',
      participantes: [
        { time: 'laranja', mimico: 'Ana' },
        { time: 'azul', mimico: 'Pedro' },
      ],
    })
  })

  test('palavra vazia não abre a carta', () => {
    const partida = partidaCom({ laranja: 1, azul: 1 })
    const acao: Acao = { tipo: 'DEFINIR_CATEGORIA', categoria: 'A', palavra: ' ', dado: 2 }
    expect(jogar(partida, acao)).toBe(partida)
  })
})

describe('ampulheta (regras, seção 5)', () => {
  const naCarta = jogar(partidaCom({ laranja: 1, azul: 1 }), CATEGORIA)

  test('"Começar" vira a ampulheta', () => {
    expect(jogar(naCarta, { tipo: 'COMECAR' }).fase).toBe('mimica')
  })

  test('quando o tempo acaba, o jogo pergunta em vez de passar a vez', () => {
    const partida = jogar(naCarta, { tipo: 'COMECAR' }, { tipo: 'TEMPO_ESGOTADO' })
    expect(partida).toEqual({ ...naCarta, fase: 'confirmacao' })
  })
})

describe('dado de números (regras, seção 5)', () => {
  const definir = (dado: number): Acao => ({
    tipo: 'DEFINIR_CATEGORIA',
    categoria: 'A',
    palavra: 'Correr',
    dado,
  })

  test('rola junto com a categoria e fica guardado na rodada', () => {
    expect(jogar(partidaCom({ laranja: 1, azul: 4 }), definir(5)).rodada?.dado).toBe(5)
  })

  test.each([0, 7, -1, 2.5, Number.NaN, Number.POSITIVE_INFINITY])(
    'dado %s não existe e não muda nada',
    (dado) => {
      const partida = partidaCom({ laranja: 1, azul: 4 })
      expect(jogar(partida, definir(dado))).toBe(partida)
    },
  )
})

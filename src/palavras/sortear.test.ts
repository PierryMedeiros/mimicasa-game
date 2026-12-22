import { describe, expect, test } from 'vitest'
import { congelar, criarGerador } from '../regras/apoioDeTeste.ts'
import type { Categoria } from '../regras/tipos.ts'
import { LISTAS } from './listas.ts'
import { NENHUMA_USADA, sortear, type Usadas } from './sortear.ts'

const CATEGORIAS = Object.keys(LISTAS) as Categoria[]
const SEMENTES = [1, 2, 3, 4, 5]

interface Pedido {
  categoria: Categoria
  apimentado: boolean
  vezes: number
  aleatorio: () => number
  usadas?: Usadas
}

/** Sorteia várias vezes. O histórico é congelado: se o sorteio o alterar, o teste quebra. */
function sortearVarias({ vezes, usadas = NENHUMA_USADA, ...pedido }: Pedido) {
  const palavras: string[] = []
  let atual = congelar(usadas)
  for (let i = 0; i < vezes; i++) {
    const sorteio = sortear({ ...pedido, usadas: atual })
    palavras.push(sorteio.palavra)
    atual = congelar(sorteio.usadas)
  }
  return { palavras, usadas: atual }
}

describe('sem o pacote apimentado', () => {
  test.each(CATEGORIAS)('400 sorteios em %s dão 400 palavras diferentes', (categoria) => {
    const { palavras } = sortearVarias({
      categoria,
      apimentado: false,
      vezes: 400,
      aleatorio: criarGerador(7),
    })
    expect(new Set(palavras)).toEqual(new Set(LISTAS[categoria].livres))
  })

  test.each(SEMENTES)('o sorteio 401 funciona e não repete a última, semente %i', (semente) => {
    const { palavras, usadas } = sortearVarias({
      categoria: 'A',
      apimentado: false,
      vezes: 401,
      aleatorio: criarGerador(semente),
    })
    expect(LISTAS.A.livres).toContain(palavras[400])
    expect(palavras[400]).not.toBe(palavras[399])
    expect(usadas.A.livres).toEqual([palavras[400]])
  })

  test('na volta seguinte, qualquer palavra pode abrir, menos a última que saiu', () => {
    const { palavras, usadas } = sortearVarias({
      categoria: 'A',
      apimentado: false,
      vezes: 400,
      aleatorio: criarGerador(1),
    })
    const candidatas = Array.from(
      { length: 399 },
      (_, i) =>
        sortear({ categoria: 'A', apimentado: false, usadas, aleatorio: () => (i + 0.5) / 399 })
          .palavra,
    )
    expect(new Set(candidatas).size).toBe(399)
    expect(candidatas).not.toContain(palavras[399])
  })

  test('nenhuma apimentada sai em 5.000 sorteios', () => {
    const { palavras, usadas } = sortearVarias({
      categoria: 'L',
      apimentado: false,
      vezes: 5000,
      aleatorio: criarGerador(1),
    })
    const apimentadas = new Set(LISTAS.L.apimentadas)
    expect(palavras.filter((palavra) => apimentadas.has(palavra))).toEqual([])
    expect(usadas.L.apimentadas).toEqual([])
  })
})

describe('com o pacote apimentado', () => {
  test('cerca de 1 em cada 4 sorteios é apimentado', () => {
    const { palavras } = sortearVarias({
      categoria: 'M',
      apimentado: true,
      vezes: 5000,
      aleatorio: criarGerador(1),
    })
    const apimentadas = new Set(LISTAS.M.apimentadas)
    const proporcao = palavras.filter((palavra) => apimentadas.has(palavra)).length / 5000
    expect(proporcao).toBeGreaterThan(0.22)
    expect(proporcao).toBeLessThan(0.28)
  })

  test('acabar as apimentadas zera só elas e não repete a última', () => {
    const livres = LISTAS.O.livres.slice(0, 10)
    const cheias = [...LISTAS.O.apimentadas]
    const usadas = { ...NENHUMA_USADA, O: { livres, apimentadas: cheias } }
    const sorteio = sortear({ categoria: 'O', apimentado: true, usadas, aleatorio: () => 0 })

    expect(sorteio.palavra).not.toBe(cheias.at(-1))
    expect(sorteio.usadas.O).toEqual({ livres, apimentadas: [sorteio.palavra] })
  })
})

test('acabar uma categoria não mexe nas outras', () => {
  const usadas = {
    ...NENHUMA_USADA,
    A: { livres: [...LISTAS.A.livres], apimentadas: [] },
    P: { livres: LISTAS.P.livres.slice(0, 3), apimentadas: [] },
  }
  const sorteio = sortear({ categoria: 'A', apimentado: false, usadas, aleatorio: () => 0.5 })
  expect(sorteio.usadas).toEqual({ ...usadas, A: { livres: [sorteio.palavra], apimentadas: [] } })
})

test.each([0, 0.25, 1 - Number.EPSILON / 2])(
  'o gerador no extremo %d ainda dá uma palavra da categoria',
  (valor) => {
    for (const apimentado of [false, true]) {
      const { palavra } = sortear({
        categoria: 'D',
        apimentado,
        usadas: NENHUMA_USADA,
        aleatorio: () => valor,
      })
      expect([...LISTAS.D.livres, ...LISTAS.D.apimentadas]).toContain(palavra)
    }
  },
)

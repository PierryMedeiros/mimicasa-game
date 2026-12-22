import { describe, expect, test } from 'vitest'
import type { Categoria } from '../regras/tipos.ts'
import { NOMES_DAS_CATEGORIAS } from './categorias.ts'
import { LISTAS } from './listas.ts'

const CATEGORIAS = Object.keys(LISTAS) as Categoria[]
const TODAS = CATEGORIAS.flatMap((categoria) => [
  ...LISTAS[categoria].livres,
  ...LISTAS[categoria].apimentadas,
])

const ARQUIVOS = Object.values(
  import.meta.glob<{ categoria: Categoria; nome: string; palavras: string[] }>(
    '../../conteudo/palavras/*.json',
    { eager: true, import: 'default' },
  ),
)

test('há uma lista para cada categoria do dado', () => {
  expect(CATEGORIAS.toSorted()).toEqual(['A', 'D', 'L', 'M', 'O', 'P'])
  expect(ARQUIVOS).toHaveLength(6)
})

test('cada lista vem do arquivo da sua categoria', () => {
  for (const { categoria, nome, palavras } of ARQUIVOS) {
    expect(NOMES_DAS_CATEGORIAS[categoria]).toBe(nome)
    expect(LISTAS[categoria].livres).toEqual(palavras)
  }
})

test.each(CATEGORIAS)('%s tem 400 livres e 25 apimentadas', (categoria) => {
  expect(LISTAS[categoria].livres).toHaveLength(400)
  expect(LISTAS[categoria].apimentadas).toHaveLength(25)
})

test('nenhuma palavra se repete, nem entre categorias, sem diferenciar maiúsculas', () => {
  const minusculas = TODAS.map((palavra) => palavra.toLocaleLowerCase('pt-BR'))
  expect(minusculas.filter((palavra, i) => minusculas.indexOf(palavra) !== i)).toEqual([])
})

describe('forma das palavras', () => {
  test('de 1 a 35 letras', () => {
    expect(TODAS.filter((palavra) => palavra.length < 1 || palavra.length > 35)).toEqual([])
  })

  test('sem espaço sobrando nas pontas nem no meio', () => {
    expect(TODAS.filter((palavra) => palavra !== palavra.trim().replace(/\s+/g, ' '))).toEqual([])
  })

  test('primeira letra maiúscula', () => {
    expect(TODAS.filter((palavra) => palavra[0] !== palavra[0].toLocaleUpperCase('pt-BR'))).toEqual(
      [],
    )
  })

  test.each(['A', 'D'] as const)('em %s, uma palavra só', (categoria) => {
    const { livres, apimentadas } = LISTAS[categoria]
    expect([...livres, ...apimentadas].filter((palavra) => /\s/.test(palavra))).toEqual([])
  })
})

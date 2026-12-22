import type { Categoria } from '../regras/tipos.ts'
import { LISTAS, type NomeDaLista } from './listas.ts'

/** Na ordem em que saíram: a última de cada lista não pode abrir a volta seguinte. */
export type Usadas = Readonly<Record<Categoria, Readonly<Record<NomeDaLista, readonly string[]>>>>

const NADA = { livres: [], apimentadas: [] }

export const NENHUMA_USADA: Usadas = { P: NADA, O: NADA, A: NADA, D: NADA, L: NADA, M: NADA }

/** Sem esse peso, as 25 apimentadas sumiriam no meio das 400 livres. */
const CHANCE_DE_APIMENTADA = 0.25

interface Pedido {
  categoria: Categoria
  apimentado: boolean
  usadas: Usadas
  /** Número de 0, incluído, a 1, excluído, como `Math.random`. */
  aleatorio: () => number
}

/** Regras em docs/palavras.md, seção Sorteio. */
export function sortear({ categoria, apimentado, usadas, aleatorio }: Pedido): {
  palavra: string
  usadas: Usadas
} {
  const lista: NomeDaLista =
    apimentado && aleatorio() < CHANCE_DE_APIMENTADA ? 'apimentadas' : 'livres'
  const todas = LISTAS[categoria][lista]
  const jaSairam = usadas[categoria][lista]

  const usadasDaLista = new Set(jaSairam)
  const naoSairam = todas.filter((palavra) => !usadasDaLista.has(palavra))
  const acabou = naoSairam.length === 0
  const candidatas = acabou ? todas.filter((palavra) => palavra !== jaSairam.at(-1)) : naoSairam
  const palavra = candidatas[Math.floor(aleatorio() * candidatas.length)]

  return {
    palavra,
    usadas: {
      ...usadas,
      [categoria]: {
        ...usadas[categoria],
        [lista]: acabou ? [palavra] : [...jaSairam, palavra],
      },
    },
  }
}

import { NOMES_DAS_CATEGORIAS } from '../palavras/categorias.ts'
import type { Categoria } from '../regras/tipos.ts'

/** Na ordem das faces do dado, que é também a dos botões de escolha. */
export const LETRAS: readonly Categoria[] = ['P', 'O', 'A', 'D', 'L', 'M']

/** `aleatorio` devolve de 0, incluído, a 1, excluído, como `Math.random`. */
export function rolarNumero(aleatorio: () => number): number {
  return 1 + Math.floor(aleatorio() * 6)
}

export function rolarLetra(aleatorio: () => number): Categoria {
  return LETRAS[Math.floor(aleatorio() * LETRAS.length)]
}

/** Por extenso, como aparece na tela. */
export function nomeDaCategoria(categoria: Categoria): string {
  return NOMES_DAS_CATEGORIAS[categoria]
}

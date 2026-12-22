import type { Categoria } from '../regras/tipos.ts'

/** Separado das listas, para o celular não precisar baixar todas as palavras do jogo. */
export const NOMES_DAS_CATEGORIAS: Readonly<Record<Categoria, string>> = {
  P: 'Pessoa, lugar ou animal',
  O: 'Objeto',
  A: 'Ação',
  D: 'Difícil',
  L: 'Lazer',
  M: 'Mix',
}

import acao from '../../conteudo/palavras/acao.json'
import dificil from '../../conteudo/palavras/dificil.json'
import lazer from '../../conteudo/palavras/lazer.json'
import mix from '../../conteudo/palavras/mix.json'
import objeto from '../../conteudo/palavras/objeto.json'
import pessoaLugarAnimal from '../../conteudo/palavras/pessoa-lugar-animal.json'
import type { Categoria } from '../regras/tipos.ts'

export type NomeDaLista = 'livres' | 'apimentadas'

export interface ListasDaCategoria extends Readonly<Record<NomeDaLista, readonly string[]>> {
  /** Nome por extenso, como aparece na tela. */
  readonly nome: string
}

interface Arquivo {
  nome: string
  palavras: string[]
  apimentadas: string[]
}

function listasDe({ nome, palavras, apimentadas }: Arquivo): ListasDaCategoria {
  return { nome, livres: palavras, apimentadas }
}

export const LISTAS: Readonly<Record<Categoria, ListasDaCategoria>> = {
  P: listasDe(pessoaLugarAnimal),
  O: listasDe(objeto),
  A: listasDe(acao),
  D: listasDe(dificil),
  L: listasDe(lazer),
  M: listasDe(mix),
}

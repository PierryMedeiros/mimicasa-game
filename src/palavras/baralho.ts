import { guardar, ler } from '../armazenamento.ts'
import type { Categoria } from '../regras/tipos.ts'
import { LISTAS, type NomeDaLista } from './listas.ts'
import { NENHUMA_USADA, sortear, type Usadas } from './sortear.ts'

const CHAVE = 'mimicasa:usadas'
const VERSAO = 1

export interface Baralho {
  /** A palavra já sai marcada como usada, mesmo que o time desista. */
  sortear(categoria: Categoria, apimentado: boolean): string
  /** Faz todas as palavras voltarem a valer. */
  zerar(): void
}

/** O histórico vive na memória e é copiado para o navegador, que pode estar bloqueado. */
export function criarBaralho(aleatorio: () => number): Baralho {
  let usadas = lerUsadas()

  function lembrar(novas: Usadas) {
    usadas = novas
    guardar(CHAVE, VERSAO, usadas)
  }

  return {
    sortear(categoria, apimentado) {
      const sorteio = sortear({ categoria, apimentado, usadas, aleatorio })
      lembrar(sorteio.usadas)
      return sorteio.palavra
    },
    zerar: () => lembrar(NENHUMA_USADA),
  }
}

function lerUsadas(): Usadas {
  const dados = ler(CHAVE, VERSAO)
  const daCategoria = (categoria: Categoria) => ({
    livres: conhecidas(dados, categoria, 'livres'),
    apimentadas: conhecidas(dados, categoria, 'apimentadas'),
  })
  return {
    P: daCategoria('P'),
    O: daCategoria('O'),
    A: daCategoria('A'),
    D: daCategoria('D'),
    L: daCategoria('L'),
    M: daCategoria('M'),
  }
}

/** Fica só com o que ainda está na lista: dado estragado ou palavra trocada é ignorado. */
function conhecidas(dados: unknown, categoria: Categoria, lista: NomeDaLista): string[] {
  const guardadas = campo(campo(dados, categoria), lista)
  if (!Array.isArray(guardadas)) return []
  const daLista = new Set<unknown>(LISTAS[categoria][lista])
  return guardadas.filter((palavra) => daLista.has(palavra))
}

function campo(valor: unknown, nome: string): unknown {
  return typeof valor === 'object' && valor !== null
    ? (valor as Record<string, unknown>)[nome]
    : undefined
}

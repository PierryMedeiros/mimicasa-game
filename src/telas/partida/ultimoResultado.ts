import type { Partida } from '../../regras/tipos.ts'

export interface UltimoResultado {
  palavra: string
  /** O time desistiu, e desfazer devolve a mesma carta: quem já leu a palavra não pode voltar. */
  voltaParaACarta: boolean
}

/** O que "Desfazer" ainda pode corrigir, ou nulo se não há nada. */
export function ultimoResultado({ anterior }: Partida): UltimoResultado | null {
  if (!anterior?.rodada) return null
  return { palavra: anterior.rodada.palavra, voltaParaACarta: anterior.fase === 'carta' }
}

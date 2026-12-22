import { useState } from 'react'
import { useConfiguracoes, type ModoDaPalavra } from '../../estado/configuracoes.ts'
import type { Rodada } from '../../regras/tipos.ts'

export interface AjustesDaRodada {
  /** Em segundos. */
  tempo: number
  modo: ModoDaPalavra
}

/**
 * Tempo e modo de quando a rodada começou: mudar as configurações no meio dela só vale para a
 * próxima. O desempate continua a mesma rodada.
 */
export function useAjustesDaRodada(rodada: Rodada | null) {
  const { tempo, modoDaPalavra } = useConfiguracoes()
  const [guardados, setGuardados] = useState({ rodada, tempo, modo: modoDaPalavra })

  if (rodada && rodada !== guardados.rodada) {
    setGuardados(
      rodada.desempate && guardados.rodada
        ? { ...guardados, rodada }
        : { rodada, tempo, modo: modoDaPalavra },
    )
  }

  const ajustes: AjustesDaRodada = { tempo: guardados.tempo, modo: guardados.modo }
  return { ajustes, trocarModo: (modo: ModoDaPalavra) => setGuardados({ ...guardados, modo }) }
}

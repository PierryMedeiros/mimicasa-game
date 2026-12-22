import { buscarTime, tipoDaRodada } from '../../regras/seletores.ts'
import type { Partida } from '../../regras/tipos.ts'

/** Quem está sob o holofote. Quando muda, a luz apaga e acende no próximo. */
export function cenaDaVez(partida: Partida): string {
  const { fase, movimento, timeDaVez } = partida
  if (fase === 'ordem' || fase === 'fim') return fase

  // No movimento, o motor já passou a vez, mas quem está em cena é quem acabou de acertar.
  const time = movimento?.time ?? timeDaVez
  const { proximoMimico, jogadores } = buscarTime(partida, time)
  const recuo = movimento ? jogadores.length - 1 : 0
  return `${time} ${(proximoMimico + recuo) % jogadores.length}`
}

export type Tela = 'ordem' | 'tabuleiro' | 'carta' | 'mimica' | 'pergunta' | 'vitoria'

/** O que ocupa a tela inteira em cada fase. */
export function telaDaFase({ fase }: Partida): Tela {
  if (fase === 'confirmacao') return 'pergunta'
  if (fase === 'fim') return 'vitoria'
  return fase === 'ordem' || fase === 'carta' || fase === 'mimica' ? fase : 'tabuleiro'
}

/** Antes de uma rodada de todos os times e antes do desempate. */
export function pedeAnuncio(partida: Partida): boolean {
  if (partida.fase === 'categoria') return tipoDaRodada(partida) === 'todos'
  return partida.fase === 'carta' && partida.rodada?.desempate === true
}

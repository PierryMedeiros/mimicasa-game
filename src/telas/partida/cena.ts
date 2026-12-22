import { buscarTime } from '../../regras/seletores.ts'
import type { Partida } from '../../regras/tipos.ts'

/** Quem está sob o holofote. Quando muda, a luz apaga e acende no próximo. */
export function cenaDaVez(partida: Partida): string {
  const { fase, timeDaVez } = partida
  if (fase === 'ordem' || fase === 'fim') return fase

  const { proximoMimico, jogadores } = buscarTime(partida, timeDaVez)
  // No movimento, o motor já trocou o mímico, mas quem está em cena é o que acabou de atuar.
  const recuo = fase === 'movimento' ? jogadores.length - 1 : 0
  return `${timeDaVez} ${(proximoMimico + recuo) % jogadores.length}`
}

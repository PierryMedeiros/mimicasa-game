import type { TimeId } from '../regras/tipos.ts'
import { rolarNumero } from './dados.ts'

/** O dado de cada time que rolou. Depois da primeira, só os empatados aparecem. */
export type Rolagem = Partial<Record<TimeId, number>>

export interface Ordem {
  rolagens: Rolagem[]
  primeiro: TimeId
}

/** Regras em docs/regras.md, seção 4. */
export function sortearOrdem(times: TimeId[], aleatorio: () => number): Ordem {
  const rolagens: Rolagem[] = []
  let disputam = times
  do {
    const dados = disputam.map((time) => ({ time, dado: rolarNumero(aleatorio) }))
    rolagens.push(Object.fromEntries(dados.map(({ time, dado }) => [time, dado])))
    const maior = Math.max(...dados.map(({ dado }) => dado))
    disputam = dados.filter(({ dado }) => dado === maior).map(({ time }) => time)
  } while (disputam.length > 1)
  return { rolagens, primeiro: disputam[0] }
}

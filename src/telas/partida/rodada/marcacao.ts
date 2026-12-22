import type { TimeId } from '../../../regras/tipos.ts'

export function alternar(marcados: TimeId[], time: TimeId): TimeId[] {
  return marcados.includes(time)
    ? marcados.filter((marcado) => marcado !== time)
    : [...marcados, time]
}

export function podeDesempatar(marcados: TimeId[]): boolean {
  return marcados.length >= 2
}

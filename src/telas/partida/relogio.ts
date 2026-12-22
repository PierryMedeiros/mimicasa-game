/** Tempos em milissegundos. Quem chama diz que horas são, com `performance.now()`. */
export interface Relogio {
  /** Quanto faltava na última pausa. */
  restante: number
  /** Instante em que o tempo acaba, ou nulo se está parado. */
  fim: number | null
}

export function parado(restante: number): Relogio {
  return { restante, fim: null }
}

export function continuar(relogio: Relogio, agora: number): Relogio {
  return relogio.fim === null ? { ...relogio, fim: agora + relogio.restante } : relogio
}

export function pausar(relogio: Relogio, agora: number): Relogio {
  return relogio.fim === null ? relogio : parado(restanteEm(relogio, agora))
}

export function restanteEm({ restante, fim }: Relogio, agora: number): number {
  return fim === null ? restante : Math.max(0, fim - agora)
}

/** Arredonda para cima: 0:00 só aparece quando o tempo acaba. */
export function textoDoCronometro(ms: number): string {
  const segundos = Math.ceil(ms / 1000)
  return `${Math.floor(segundos / 60)}:${String(segundos % 60).padStart(2, '0')}`
}

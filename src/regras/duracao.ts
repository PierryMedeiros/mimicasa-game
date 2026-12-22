import type { Tamanho } from './tipos.ts'

interface Duracao {
  /** Em minutos. */
  de: number
  ate: number
}

/** Medida em partidas simuladas, com 90 segundos de ampulheta. Uma por número de times, de 2 a 4. */
const DURACOES: Readonly<Record<Tamanho, readonly Duracao[]>> = {
  completa: [
    { de: 60, ate: 75 },
    { de: 75, ate: 95 },
    { de: 95, ate: 115 },
  ],
  media: [
    { de: 40, ate: 50 },
    { de: 50, ate: 65 },
    { de: 60, ate: 80 },
  ],
  rapida: [
    { de: 25, ate: 35 },
    { de: 35, ate: 45 },
    { de: 40, ate: 50 },
  ],
}

export function duracaoEsperada(tamanho: Tamanho, times: number): Duracao {
  return DURACOES[tamanho][times - 2]
}

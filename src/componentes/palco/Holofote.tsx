import { ALTURA_DO_PALCO } from './escala.ts'

export interface Luz {
  /** Posição horizontal do facho, em pixels do palco. */
  centro: number
  /** Metade da largura do facho no teto. */
  topo: number
  /** Metade da largura do facho no chão. */
  base: number
}

export function Holofote({ centro, topo, base }: Luz) {
  const pontos = [
    `${centro - topo},0`,
    `${centro + topo},0`,
    `${centro + base},${ALTURA_DO_PALCO}`,
    `${centro - base},${ALTURA_DO_PALCO}`,
  ].join(' ')

  return (
    <>
      <polygon points={pontos} fill="var(--palco-700)" />
      <ellipse cx={centro} cy={1040} rx={base * 0.86} ry={44} fill="var(--palco-600)" />
    </>
  )
}

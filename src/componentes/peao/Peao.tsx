import { useId, type ReactNode } from 'react'
import type { TimeId } from '../../regras/tipos.ts'

const CORPO = 'M-30 0Q-32-46-15-60H15Q32-46 30 0z'
const LISTRAS = [-60, -38, -16]

/** Cada time tem o seu, para quem não distingue as cores. */
const CHAPEUS: Record<TimeId, ReactNode> = {
  laranja: (
    <>
      <path d="M-21-97a21 21 0 0 1 42 0z" />
      <rect x={-31} y={-100} width={62} height={8} rx={4} />
    </>
  ),
  azul: (
    <>
      <path d="M-28-94q-6-20 18-24q34-4 38 16q0 8-8 8z" />
      <rect x={3} y={-125} width={5} height={10} rx={2.5} />
    </>
  ),
  verde: (
    <>
      <rect x={-18} y={-134} width={36} height={40} rx={4} />
      <rect x={-31} y={-100} width={62} height={8} rx={4} />
    </>
  ),
  rosa: (
    <>
      <path d="M0-104L-26-120v30zM0-104L26-120v30z" strokeLinejoin="round" />
      <circle cy={-104} r={8} />
    </>
  ),
}

/** Desenho para usar dentro de um SVG. Os pés ficam na origem, e a altura é de uns 140. */
export function Peao({ time, semSombra = false }: { time: TimeId; semSombra?: boolean }) {
  const recorte = useId()
  const cor = `var(--time-${time})`

  return (
    <g>
      {!semSombra && <ellipse cy={2} rx={36} ry={10} fill="var(--palco-900)" opacity={0.35} />}
      <clipPath id={recorte}>
        <path d={CORPO} />
      </clipPath>
      <g clipPath={`url(#${recorte})`}>
        <rect x={-40} y={-64} width={80} height={66} fill="var(--papel)" />
        {LISTRAS.map((y) => (
          <rect key={y} x={-40} y={y} width={80} height={12} fill={cor} />
        ))}
      </g>
      <g stroke="var(--palco-900)" strokeLinecap="round">
        <path d={CORPO} fill="none" strokeWidth={5} strokeLinejoin="round" />
        <circle cy={-80} r={23} fill="var(--papel)" strokeWidth={5} />
        <path d="M-9-90v14M9-90v14" strokeWidth={2.5} />
      </g>
      <circle cx={-9} cy={-83} r={4} fill="var(--palco-900)" />
      <circle cx={9} cy={-83} r={4} fill="var(--palco-900)" />
      <path
        d="M-6-69q6 5 12 0"
        fill="none"
        stroke="var(--cortina)"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <g fill={cor} stroke="var(--palco-900)" strokeWidth={4}>
        {CHAPEUS[time]}
      </g>
    </g>
  )
}

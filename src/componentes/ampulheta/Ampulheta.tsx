import { useId } from 'react'

const VIDRO = 'M-52-84H52Q52-34 8 0Q52 34 52 84H-52Q-52 34-8 0Q-52-34-52-84z'
const DENTRO = 'M-48-84H48Q48-34 5 0Q48 34 48 84H-48Q-48 34-5 0Q-48-34-48-84z'
const ALTURA_DA_AREIA = 70

interface Props {
  /** Fração de areia que ainda não caiu, de 0 a 1. */
  emCima: number
  /** O fio de areia só aparece com o tempo correndo. */
  caindo?: boolean
}

/** Desenho para usar dentro de um SVG, com o centro na origem e uns 200 de altura. */
export function Ampulheta({ emCima, caindo = true }: Props) {
  const recorte = useId()
  const altura = ALTURA_DA_AREIA * emCima

  return (
    <g>
      <path
        d={VIDRO}
        fill="var(--papel)"
        fillOpacity={0.14}
        stroke="var(--creme)"
        strokeWidth={6}
      />
      <clipPath id={recorte}>
        <path d={DENTRO} />
      </clipPath>
      <g clipPath={`url(#${recorte})`} fill="var(--luz)">
        <rect x={-50} y={-4 - altura} width={100} height={altura + 2} />
        {caindo && <rect x={-2.5} y={-6} width={5} height={90} />}
        <path d={`M-52 84Q0 ${84 - 150 * (1 - emCima)} 52 84z`} />
      </g>
      <path d="M-66-90H66M-66 90H66" stroke="var(--luz)" strokeWidth={18} strokeLinecap="round" />
    </g>
  )
}

import { useId } from 'react'
import { ALTURA_DO_PALCO, LARGURA_DO_PALCO } from './escala.ts'
import { FORMAS_DOS_GOMOS } from './sanefa.ts'

const DOBRAS_POR_LADO = 8
const MEIO = LARGURA_DO_PALCO / 2
const LARGURA_DA_DOBRA = MEIO / DOBRAS_POR_LADO
const CHAO = 960
/** Altura do filete amarelo na ponta da cortina. */
const BARRA = 18
const FACHO = `680,0 1240,0 1700,${ALTURA_DO_PALCO} 220,${ALTURA_DO_PALCO}`

/** As duas metades são separadas para poderem correr cada uma para o seu lado. */
export function CortinasFechadas() {
  const facho = useId()

  return (
    <>
      <clipPath id={facho}>
        <polygon points={FACHO} />
      </clipPath>
      <rect
        y={CHAO}
        width={LARGURA_DO_PALCO}
        height={ALTURA_DO_PALCO - CHAO}
        fill="var(--palco-800)"
      />
      <Metade x={0} />
      <Metade x={MEIO} />
      <g clipPath={`url(#${facho})`}>
        <Metade x={0} iluminada />
        <Metade x={MEIO} iluminada />
      </g>
      <path
        d={FORMAS_DOS_GOMOS.join('')}
        transform="translate(0 14)"
        fill="var(--palco-900)"
        opacity={0.45}
      />
      <ellipse cx={MEIO} cy={1024} rx={640} ry={44} fill="var(--palco-600)" />
    </>
  )
}

function Metade({ x, iluminada = false }: { x: number; iluminada?: boolean }) {
  const altura = CHAO - BARRA
  return (
    <g transform={`translate(${x} 0)`}>
      <rect
        width={MEIO}
        height={altura}
        fill={iluminada ? 'var(--cortina)' : 'var(--cortina-escura)'}
      />
      {Array.from({ length: DOBRAS_POR_LADO }, (_, i) => (
        <rect
          key={i}
          x={i * LARGURA_DA_DOBRA}
          width={LARGURA_DA_DOBRA * 0.3}
          height={altura}
          fill="var(--palco-900)"
          opacity={0.16}
        />
      ))}
      {!iluminada && <rect y={altura} width={MEIO} height={BARRA} fill="var(--luz)" />}
    </g>
  )
}

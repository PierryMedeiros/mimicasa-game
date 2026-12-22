import { useId } from 'react'
import { ALTURA_DO_PALCO, LARGURA_DO_PALCO } from './escala.ts'

const DOBRAS_POR_LADO = 8
const LARGURA = LARGURA_DO_PALCO / 2
const LARGURA_DA_DOBRA = LARGURA / DOBRAS_POR_LADO
/** Altura do filete amarelo na ponta da cortina. */
const BARRA = 18
const FACHO = `680,0 1240,0 1700,${ALTURA_DO_PALCO} 220,${ALTURA_DO_PALCO}`

interface Props {
  lado: 'esquerda' | 'direita'
  altura: number
}

/** Fechada e com a luz do holofote no meio do palco. Cada metade corre para o seu lado. */
export function MetadeDaCortina({ lado, altura }: Props) {
  const facho = useId()
  const x = lado === 'esquerda' ? 0 : LARGURA
  const pano = altura - BARRA

  return (
    <>
      <clipPath id={facho}>
        <polygon points={FACHO} />
      </clipPath>
      <Pano x={x} altura={pano} cor="var(--cortina-escura)" />
      <g clipPath={`url(#${facho})`}>
        <Pano x={x} altura={pano} cor="var(--cortina)" />
      </g>
      <rect x={x} y={pano} width={LARGURA} height={BARRA} fill="var(--luz)" />
    </>
  )
}

function Pano({ x, altura, cor }: { x: number; altura: number; cor: string }) {
  return (
    <>
      <rect x={x} width={LARGURA} height={altura} fill={cor} />
      {Array.from({ length: DOBRAS_POR_LADO }, (_, i) => (
        <rect
          key={i}
          x={x + i * LARGURA_DA_DOBRA}
          width={LARGURA_DA_DOBRA * 0.3}
          height={altura}
          fill="var(--palco-900)"
          opacity={0.16}
        />
      ))}
    </>
  )
}

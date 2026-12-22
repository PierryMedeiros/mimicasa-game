interface Props {
  face: string
  tamanho: number
}

/** Dado parado, para usar dentro de um SVG, com o centro na origem. */
export function FaceDoDado({ face, tamanho }: Props) {
  return (
    <>
      <rect
        x={-tamanho / 2}
        y={-tamanho / 2}
        width={tamanho}
        height={tamanho}
        rx={tamanho * 0.2}
        fill="var(--papel)"
        stroke="var(--palco-900)"
        strokeWidth={Math.max(4, tamanho * 0.05)}
      />
      <text
        y={tamanho * 0.24}
        fontSize={tamanho * 0.66}
        fontFamily="var(--fonte-titulo)"
        textAnchor="middle"
        fill="var(--palco-900)"
      >
        {face}
      </text>
    </>
  )
}

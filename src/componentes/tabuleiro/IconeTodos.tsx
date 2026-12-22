const PESSOAS = [
  { x: -19, y: -7 },
  { x: 19, y: -7 },
  { x: 0, y: -13 },
]

/** Três pessoas, a marca de "Todos jogam". Para usar dentro de um SVG, com o centro na origem. */
export function IconeTodos({ escala = 1 }: { escala?: number }) {
  return (
    <g transform={`scale(${escala})`} fill="var(--papel)" stroke="var(--todos)" strokeWidth={3}>
      {PESSOAS.map(({ x, y }, i) => (
        <g key={x}>
          <circle cx={x} cy={y} r={9} />
          <path d={`M${x - 13} ${i === 2 ? 19 : 23}a13 17 0 0 1 26 0z`} />
        </g>
      ))}
    </g>
  )
}

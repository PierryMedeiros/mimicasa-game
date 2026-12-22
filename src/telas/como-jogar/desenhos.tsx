import { Ampulheta } from '../../componentes/ampulheta/Ampulheta.tsx'
import { Peao } from '../../componentes/peao/Peao.tsx'

/* Desenhos de 160 por 200, com o centro na origem. */

const LETRA = { fontFamily: 'var(--fonte-titulo)', textAnchor: 'middle' } as const

function Dado({ face, tamanho }: { face: string; tamanho: number }) {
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
        strokeWidth={6}
      />
      <text {...LETRA} y={tamanho * 0.24} fontSize={tamanho * 0.66} fill="var(--palco-900)">
        {face}
      </text>
    </>
  )
}

export function DesenhoDoDado() {
  return (
    <g transform="rotate(-10)">
      <Dado face="A" tamanho={116} />
    </g>
  )
}

export function DesenhoDaCarta() {
  return (
    <g transform="rotate(8)">
      <rect
        x={-52}
        y={-92}
        width={104}
        height={184}
        rx={18}
        fill="var(--palco-900)"
        stroke="var(--creme)"
        strokeWidth={6}
      />
      <rect x={-38} y={-52} width={76} height={96} rx={10} fill="var(--creme)" />
      <text {...LETRA} y={20} fontSize={60} fill="var(--palco-900)">
        ?
      </text>
      <path d="M-14 70h28" stroke="var(--creme)" strokeWidth={6} strokeLinecap="round" />
    </g>
  )
}

export function DesenhoDaMimica() {
  return (
    <g transform="scale(.92)">
      <Ampulheta emCima={0.6} />
    </g>
  )
}

export function DesenhoDoPasso() {
  return (
    <>
      <g transform="translate(-26 84)">
        <Peao time="laranja" />
      </g>
      <g transform="translate(42 -52) rotate(10)">
        <Dado face="4" tamanho={62} />
      </g>
    </>
  )
}

export function DesenhoDasCasas() {
  return (
    <>
      <g stroke="var(--palco-900)" strokeWidth={6}>
        <rect x={-68} y={-88} width={136} height={82} rx={14} fill="var(--todos)" />
        <rect x={-68} y={6} width={136} height={82} rx={14} fill="var(--escolha)" />
      </g>
      <g transform="translate(0 -50)" fill="var(--papel)" stroke="var(--todos)" strokeWidth={3}>
        <Pessoa x={-19} y={-7} />
        <Pessoa x={19} y={-7} />
        <Pessoa x={0} y={-11} />
      </g>
      <text {...LETRA} y={68} fontSize={58} fill="var(--palco-900)">
        ?
      </text>
    </>
  )
}

function Pessoa({ x, y }: { x: number; y: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={9} />
      <path d={`M${x - 13} ${y + 30}a13 17 0 0 1 26 0z`} />
    </>
  )
}

export function DesenhoDoFim() {
  return (
    <>
      <circle cy={44} r={52} fill="var(--luz)" stroke="var(--creme)" strokeWidth={6} />
      <text {...LETRA} y={76} fontSize={34} fill="var(--palco-900)">
        Fim
      </text>
      <g transform="translate(0 40) scale(.9)">
        <Peao time="azul" />
      </g>
    </>
  )
}

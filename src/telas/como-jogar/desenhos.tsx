import { Ampulheta } from '../../componentes/ampulheta/Ampulheta.tsx'
import { FaceDoDado } from '../../componentes/dado/FaceDoDado.tsx'
import { Peao } from '../../componentes/peao/Peao.tsx'
import { IconeTodos } from '../../componentes/tabuleiro/IconeTodos.tsx'

/* Desenhos de 160 por 200, com o centro na origem. */

const LETRA = { fontFamily: 'var(--fonte-titulo)', textAnchor: 'middle' } as const

export function DesenhoDosDados() {
  return (
    <>
      <g transform="translate(-26 -36) rotate(-10)">
        <FaceDoDado face="A" tamanho={92} />
      </g>
      <g transform="translate(28 48) rotate(8)">
        <FaceDoDado face="4" tamanho={80} />
      </g>
    </>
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
        <FaceDoDado face="4" tamanho={62} />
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
      <g transform="translate(0 -50)">
        <IconeTodos />
      </g>
      <text {...LETRA} y={68} fontSize={58} fill="var(--palco-900)">
        ?
      </text>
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

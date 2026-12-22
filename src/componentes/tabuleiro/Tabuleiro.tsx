import { memo } from 'react'
import { casaFinal, tipoDaCasa } from '../../regras/tabuleiros.ts'
import type { Tamanho, TipoDeCasa } from '../../regras/tipos.ts'
import { Casa } from './Casa.tsx'
import { caminhoDaTrilha, centroDaCasa, MEDIDAS } from './geometria.ts'
import { IconeTodos } from './IconeTodos.tsx'

interface Props {
  tamanho: Tamanho
}

const CORES: Record<TipoDeCasa, string> = {
  inicio: 'var(--luz)',
  fim: 'var(--luz)',
  comum: 'var(--casa)',
  todos: 'var(--todos)',
  escolha: 'var(--escolha)',
}

/** Meia faixa em que os ícones têm o tamanho original do desenho. */
const MEIA_FAIXA_DO_DESENHO = 50

/** Só a trilha, sem peões. Não muda durante a partida. */
export const Tabuleiro = memo(function Tabuleiro({ tamanho }: Props) {
  const { faixa } = MEDIDAS[tamanho]
  const fim = casaFinal(tamanho)
  const casas = Array.from({ length: fim + 1 }, (_, casa) => casa)

  return (
    <>
      <g transform="translate(0 12)">
        <Contorno tamanho={tamanho} cor="var(--palco-900)" largura={faixa + 22} />
      </g>
      <Contorno tamanho={tamanho} cor="var(--luz)" largura={faixa + 18} />
      <Contorno tamanho={tamanho} cor="var(--palco-900)" largura={faixa + 4} />
      {casas.map((casa) => (
        <Casa key={casa} tamanho={tamanho} casa={casa} cor={CORES[tipoDaCasa(tamanho, casa)]} />
      ))}
      {casas.slice(1, -1).map((casa) => (
        <MarcaDaCasa key={casa} tamanho={tamanho} casa={casa} />
      ))}
      <Ponta tamanho={tamanho} casa={0} nome="Início" letra={0.56} />
      <Ponta tamanho={tamanho} casa={fim} nome="Fim" letra={0.72} />
    </>
  )
})

function Contorno({ tamanho, cor, largura }: { tamanho: Tamanho; cor: string; largura: number }) {
  return <path d={caminhoDaTrilha(tamanho)} fill="none" stroke={cor} strokeWidth={largura} />
}

/** O que há dentro da casa. Ícones ficam em pé, e a seta segue o caminho. */
function MarcaDaCasa({ tamanho, casa }: { tamanho: Tamanho; casa: number }) {
  const { x, y, angulo } = centroDaCasa(tamanho, casa)
  const meiaFaixa = MEDIDAS[tamanho].faixa / 2
  const escala = meiaFaixa / MEIA_FAIXA_DO_DESENHO
  const tipo = tipoDaCasa(tamanho, casa)

  return (
    <g transform={`translate(${x} ${y})`}>
      {tipo === 'todos' && <IconeTodos escala={escala} />}
      {tipo === 'escolha' && (
        <text
          y={meiaFaixa * 0.42}
          fontSize={meiaFaixa * 1.15}
          fontFamily="var(--fonte-titulo)"
          textAnchor="middle"
          fill="var(--palco-900)"
        >
          ?
        </text>
      )}
      {tipo === 'comum' && (
        <path
          transform={`rotate(${angulo}) scale(${escala})`}
          d="M-8-15L8 0L-8 15"
          fill="none"
          stroke="var(--casa-seta)"
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </g>
  )
}

interface PropsDaPonta {
  tamanho: Tamanho
  casa: number
  nome: string
  /** Tamanho da letra, em metades da faixa. */
  letra: number
}

function Ponta({ tamanho, casa, nome, letra }: PropsDaPonta) {
  const { x, y } = centroDaCasa(tamanho, casa)
  const meiaFaixa = MEDIDAS[tamanho].faixa / 2
  const raio = meiaFaixa * 1.25

  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cy={10} r={raio + 4} fill="var(--palco-900)" />
      <circle r={raio} fill="var(--luz)" stroke="var(--creme)" strokeWidth={8} />
      <text
        y={meiaFaixa * 0.22}
        fontSize={meiaFaixa * letra}
        fontFamily="var(--fonte-titulo)"
        textAnchor="middle"
        fill="var(--palco-900)"
      >
        {nome}
      </text>
    </g>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import { Botao } from '../../componentes/botao/Botao.tsx'
import { ALTURA_DO_PALCO, LARGURA_DO_PALCO } from '../../componentes/palco/escala.ts'
import { Palco } from '../../componentes/palco/Palco.tsx'
import { Peao } from '../../componentes/peao/Peao.tsx'
import { TextoAjustado } from '../../componentes/texto-ajustado/TextoAjustado.tsx'
import type { Partida, Time } from '../../regras/tipos.ts'
import { useSom } from '../../sons/useSom.ts'
import { CONFETE } from './confete.ts'
import { Desfazer } from './UltimoResultado.tsx'
import { comTime, emLista } from './textos.ts'
import estilos from './Vitoria.module.css'

interface Props {
  partida: Partida
  vencedor: Time
  aoJogarDeNovo: () => void
  aoSair: () => void
}

/** Fase `fim`. */
export function Vitoria({ partida, vencedor, aoJogarDeNovo, aoSair }: Props) {
  const parado = useReducedMotion()
  useSom('vitoria')
  return (
    <Palco luz={{ centro: 960, topo: 300, base: 820 }}>
      {!parado &&
        CONFETE.map(({ x, cor, giro, duracao, atraso }) => (
          <span key={x} className={estilos.coluna} style={{ left: x, rotate: `${giro % 20}deg` }}>
            <span
              className={estilos.confete}
              style={{
                background: cor,
                animationDuration: `${duracao}s`,
                animationDelay: `${atraso}s`,
              }}
            />
          </span>
        ))}
      <svg
        className={estilos.peao}
        viewBox={`0 0 ${LARGURA_DO_PALCO} ${ALTURA_DO_PALCO}`}
        aria-hidden="true"
      >
        <ellipse cx={960} cy={800} rx={144} ry={40} fill="var(--palco-900)" opacity={0.35} />
        <motion.g
          animate={parado ? undefined : { y: [0, -40, 0] }}
          transition={{ duration: 0.6, ease: ['easeOut', 'easeIn'], repeat: Infinity }}
        >
          <g transform="translate(960 800) scale(3.5)">
            <Peao time={vencedor.id} semSombra />
          </g>
        </motion.g>
      </svg>

      <main className={estilos.vitoria}>
        <h1 className={estilos.titulo}>
          <TextoAjustado texto={`${comTime(vencedor.nome)} venceu!`} tamanho={130} largura={1740} />
        </h1>
        <p className={estilos.jogadores}>{emLista(vencedor.jogadores)}</p>
        <div className={estilos.botoes}>
          <Botao tipo="principal" tecla="Espaço" aoApertar={aoJogarDeNovo}>
            Jogar de novo
          </Botao>
          <Botao aoApertar={aoSair}>Início</Botao>
        </div>
      </main>
      {partida.anterior && (
        <div className={estilos.desfazer}>
          <Desfazer partida={partida} />
        </div>
      )}
    </Palco>
  )
}

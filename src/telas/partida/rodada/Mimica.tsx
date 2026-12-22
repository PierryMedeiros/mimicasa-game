import { motion, useIsPresent, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { Ampulheta } from '../../../componentes/ampulheta/Ampulheta.tsx'
import { Botao } from '../../../componentes/botao/Botao.tsx'
import { ALTURA_DO_PALCO, LARGURA_DO_PALCO } from '../../../componentes/palco/escala.ts'
import { agirSobre } from '../../../estado/partida.ts'
import { buscarTime } from '../../../regras/seletores.ts'
import type { Partida, Rodada } from '../../../regras/tipos.ts'
import { tocar } from '../../../sons/sons.ts'
import { useSom } from '../../../sons/useSom.ts'
import { NomeDoTime } from '../NomeDoTime.tsx'
import { textoDoCronometro } from '../relogio.ts'
import { pedidoDePalpite } from '../textos.ts'
import { useRelogio } from '../useRelogio.ts'
import { CenaDaRodada } from './CenaDaRodada.tsx'
import { Cronometro } from './Cronometro.tsx'
import { Mimicos } from './Mimicos.tsx'
import estilos from './Rodada.module.css'
import { useCursorEscondido } from './useCursorEscondido.ts'
import { Valor } from './Valor.tsx'

interface Props {
  partida: Partida
  rodada: Rodada
  /** Em segundos. */
  tempo: number
  pausado: boolean
  aoEsgotar: () => void
  aoAbrirMenu: () => void
}

const LUZ = { centro: 960, topo: 260, base: 760 }
const ULTIMOS_SEGUNDOS_EM_MS = 10_000

/** Fase `mimica`. O resultado vale na hora: o clarão passa enquanto a tela já está saindo. */
export function Mimica({ partida, rodada, tempo, pausado, aoEsgotar, aoAbrirMenu }: Props) {
  const [acertou, setAcertou] = useState(false)
  const saindo = !useIsPresent()
  useCursorEscondido(!pausado && !saindo)
  const time = buscarTime(partida, partida.timeDaVez)
  const todos = rodada.tipo === 'todos'

  function acertar() {
    tocar('acerto')
    setAcertou(true)
    agirSobre(partida, { tipo: 'ACERTOU' })
  }

  function desistir() {
    tocar('erro')
    agirSobre(partida, { tipo: 'DESISTIR' })
  }

  return (
    <CenaDaRodada
      luz={LUZ}
      aoAbrirMenu={aoAbrirMenu}
      frente={
        acertou &&
        saindo && (
          <motion.div
            className={estilos.clarao}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: 0.6 }}
          />
        )
      }
    >
      <main>
        <Tempo total={tempo * 1000} pausado={pausado} aoEsgotar={aoEsgotar} />
        <div className={estilos.quem}>
          {todos ? (
            <p className={estilos.todos}>Times, adivinhem!</p>
          ) : (
            <NomeDoTime time={time} texto={pedidoDePalpite(time.nome)} largura={860} />
          )}
        </div>
        <div className={estilos.mimica}>
          {todos ? (
            <Mimicos partida={partida} rodada={rodada} />
          ) : (
            <p className={estilos.apoio}>{rodada.participantes[0].mimico} está fazendo a mímica</p>
          )}
          <Valor rodada={rodada} />
        </div>
        <div className={`${estilos.botoes} ${estilos.embaixo}`}>
          <Botao tipo="certo" grande tecla="Espaço" aoApertar={acertar}>
            Acertou!
          </Botao>
          <Botao tecla="D" aoApertar={desistir}>
            {todos ? 'Todos desistem' : 'Desistir'}
          </Botao>
        </div>
      </main>
    </CenaDaRodada>
  )
}

interface PropsDoTempo {
  /** Em milissegundos. */
  total: number
  pausado: boolean
  aoEsgotar: () => void
}

/** Ampulheta e cronômetro, separados do resto porque são redesenhados a cada quadro. */
function Tempo({ total, pausado, aoEsgotar }: PropsDoTempo) {
  const semVirar = useReducedMotion()
  const [virou, setVirou] = useState(semVirar === true)
  const correndo = virou && !pausado
  const restante = useRelogio({ total, correndo, aoEsgotar })
  const acabando = restante <= ULTIMOS_SEGUNDOS_EM_MS
  useSom('ampulheta')
  // Um por segundo, de 0:10 a 0:01. No zero, quem toca é o alarme.
  useSom(acabando && restante > 0 ? 'tique' : null, Math.ceil(restante / 1000))

  return (
    <>
      <svg
        className={estilos.ampulheta}
        viewBox={`0 0 ${LARGURA_DO_PALCO} ${ALTURA_DO_PALCO}`}
        aria-hidden="true"
      >
        <g transform="translate(640 500) scale(2.9)">
          {/* De cabeça para baixo, a areia cheia está toda embaixo. */}
          <motion.g
            initial={virou ? false : { rotate: 180 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            onAnimationComplete={() => setVirou(true)}
          >
            <Ampulheta emCima={restante / total} caindo={correndo && restante > 0} />
          </motion.g>
        </g>
      </svg>
      <div className={estilos.cronometro}>
        <Cronometro texto={textoDoCronometro(restante)} acabando={acabando} />
      </div>
    </>
  )
}

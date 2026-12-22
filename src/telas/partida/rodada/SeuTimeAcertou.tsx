import { motion, useReducedMotion } from 'motion/react'
import { Botao } from '../../../componentes/botao/Botao.tsx'
import { agirSobre } from '../../../estado/partida.ts'
import { buscarTime } from '../../../regras/seletores.ts'
import type { Partida } from '../../../regras/tipos.ts'
import { NomeDoTime } from '../NomeDoTime.tsx'
import { CenaDaRodada } from './CenaDaRodada.tsx'
import estilos from './Rodada.module.css'

const LUZ = { centro: 960, topo: 260, base: 760 }

/** Fase `confirmacao` da rodada normal. Sem botão principal: a resposta é da sala. */
export function SeuTimeAcertou({
  partida,
  aoAbrirMenu,
}: {
  partida: Partida
  aoAbrirMenu: () => void
}) {
  const time = partida.timeDaVez
  return (
    <CenaDaRodada luz={LUZ} aoAbrirMenu={aoAbrirMenu}>
      <main>
        <Tremor>
          <div className={estilos.centro}>
            <NomeDoTime time={buscarTime(partida, time)} largura={900} />
            <TituloQueCai>
              <span className={estilos.tempo}>Tempo!</span>
              Seu time acertou?
            </TituloQueCai>
            <div className={`${estilos.botoes} ${estilos.resposta}`}>
              <Botao
                grande
                tecla="S"
                aoApertar={() => agirSobre(partida, { tipo: 'CONFIRMAR_TIME', time })}
              >
                Sim
              </Botao>
              <Botao
                grande
                tecla="N"
                aoApertar={() => agirSobre(partida, { tipo: 'CONFIRMAR_NINGUEM' })}
              >
                Não
              </Botao>
            </div>
          </div>
        </Tremor>
      </main>
    </CenaDaRodada>
  )
}

function Tremor({ children }: { children: React.ReactNode }) {
  const parado = useReducedMotion()
  return (
    <motion.div animate={parado ? undefined : { x: [0, -14, 12, -8, 5, 0] }} transition={QUEDA}>
      {children}
    </motion.div>
  )
}

const QUEDA = { duration: 0.5 }

function TituloQueCai({ children }: { children: React.ReactNode }) {
  const parado = useReducedMotion()
  return (
    <motion.h1
      className={estilos.fimDoTempo}
      initial={parado ? false : { y: -320, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ...QUEDA, ease: [0.3, 1.4, 0.6, 1] }}
    >
      {children}
    </motion.h1>
  )
}

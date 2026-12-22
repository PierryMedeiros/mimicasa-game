import { AnimatePresence, motion, type Variants } from 'motion/react'
import { useState } from 'react'
import { CamadaDeAtalhos } from '../../atalhos/CamadaDeAtalhos.tsx'
import { useBloqueio } from '../../atalhos/useBloqueio.ts'
import { encerrarPartida, usePartida } from '../../estado/partida.ts'
import type { Partida } from '../../regras/tipos.ts'
import { cenaDaVez, telaDaFase } from './cena.ts'
import { Menu } from './Menu.tsx'
import { Carta } from './rodada/Carta.tsx'
import { Mimica } from './rodada/Mimica.tsx'
import { SeuTimeAcertou } from './rodada/SeuTimeAcertou.tsx'
import { TabuleiroDaPartida } from './TabuleiroDaPartida.tsx'
import estilos from './TelaDaPartida.module.css'
import { useAjustesDaRodada } from './useAjustesDaRodada.ts'

interface Props {
  aoSair: () => void
}

/** Quem sai fica na frente enquanto some, e já não aceita toques. A tela nova espera embaixo. */
const SAINDO = { zIndex: 1, pointerEvents: 'none' } as const
const TROCA: Variants = {
  sair: (acertou: boolean) => ({
    ...SAINDO,
    // Com o acerto, há tempo de ver o cronômetro parado e o clarão.
    opacity: acertou ? [1, 1, 0] : 0,
    transition: {
      duration: acertou ? 0.7 : 0.3,
      zIndex: { duration: 0 },
      pointerEvents: { duration: 0 },
    },
  }),
}

export function TelaDaPartida({ aoSair }: Props) {
  const partida = usePartida((estado) => estado.partida)
  return partida && <PartidaAberta partida={partida} aoSair={aoSair} />
}

function PartidaAberta({ partida, aoSair }: Props & { partida: Partida }) {
  const { fase, rodada } = partida
  const [menuAberto, setMenuAberto] = useState(false)
  const { ajustes, trocarModo } = useAjustesDaRodada(rodada)
  const tela = telaDaFase(partida)
  // Quem continua a partida no meio de uma rodada entra direto na carta.
  const [cortinasAbertas, setCortinasAbertas] = useState(tela !== 'tabuleiro')
  const abrirMenu = () => setMenuAberto(true)
  useBloqueio(`${cenaDaVez(partida)} ${fase} ${menuAberto}`)

  return (
    <>
      {/* Continua montada com o menu aberto, para não perder o tempo nem os dados que rolam. */}
      <div inert={menuAberto}>
        {/* Sem `initial={false}`: ele desligaria também as animações de dentro, como as cortinas. */}
        <AnimatePresence custom={fase === 'movimento'}>
          <motion.div
            key={tela}
            className={estilos.tela}
            variants={TROCA}
            exit="sair"
            custom={fase === 'movimento'}
          >
            {rodada && tela === 'carta' && (
              <Carta
                partida={partida}
                rodada={rodada}
                modo={ajustes.modo}
                aoTrocarModo={trocarModo}
                pausado={menuAberto}
                aoAbrirMenu={abrirMenu}
              />
            )}
            {rodada && tela === 'mimica' && (
              <Mimica
                partida={partida}
                rodada={rodada}
                tempo={ajustes.tempo}
                pausado={menuAberto}
                aoAbrirMenu={abrirMenu}
              />
            )}
            {tela === 'pergunta' && <SeuTimeAcertou partida={partida} aoAbrirMenu={abrirMenu} />}
            {tela === 'tabuleiro' && (
              <TabuleiroDaPartida
                partida={partida}
                cortinasAbertas={cortinasAbertas}
                aoAbrirCortinas={() => setCortinasAbertas(true)}
                aoAbrirMenu={abrirMenu}
                aoSair={aoSair}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      {menuAberto && (
        <CamadaDeAtalhos>
          <Menu
            aoContinuar={() => setMenuAberto(false)}
            aoEncerrar={() => {
              encerrarPartida()
              aoSair()
            }}
          />
        </CamadaDeAtalhos>
      )}
    </>
  )
}

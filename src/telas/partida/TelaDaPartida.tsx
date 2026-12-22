import { AnimatePresence, motion, type Variants } from 'motion/react'
import { useState } from 'react'
import { flushSync } from 'react-dom'
import { CamadaDeAtalhos } from '../../atalhos/CamadaDeAtalhos.tsx'
import { useBloqueio } from '../../atalhos/useBloqueio.ts'
import { agirSobre, encerrarPartida, usePartida } from '../../estado/partida.ts'
import { buscarTime } from '../../regras/seletores.ts'
import type { Partida, Rodada } from '../../regras/tipos.ts'
import { calar, tocar } from '../../sons/sons.ts'
import { Anuncio } from './Anuncio.tsx'
import { cenaDaVez, pedeAnuncio, telaDaFase } from './cena.ts'
import { Menu } from './Menu.tsx'
import { Carta } from './rodada/Carta.tsx'
import { Mimica } from './rodada/Mimica.tsx'
import { QuemAcertou } from './rodada/QuemAcertou.tsx'
import { SeuTimeAcertou } from './rodada/SeuTimeAcertou.tsx'
import { TabuleiroDaPartida } from './TabuleiroDaPartida.tsx'
import estilos from './TelaDaPartida.module.css'
import { useAjustesDaRodada } from './useAjustesDaRodada.ts'
import { Vitoria } from './Vitoria.tsx'

interface Props {
  aoJogarDeNovo: () => void
  aoSair: () => void
}

/** Quem sai fica na frente enquanto some, e já não aceita toques. A tela nova espera embaixo. */
const SAINDO = { zIndex: 1, pointerEvents: 'none' } as const
const NA_HORA = { zIndex: { duration: 0 }, pointerEvents: { duration: 0 } }
const SUMIR = { ...SAINDO, opacity: 0, transition: { duration: 0.3, ...NA_HORA } }
/** Com o acerto, há tempo de ver o cronômetro parado e o clarão. */
const SUMIR_DEPOIS = {
  ...SAINDO,
  opacity: [1, 1, 0],
  transition: { duration: 0.7, ...NA_HORA },
}
const TROCA: Variants = { sair: SUMIR }
const TROCA_DA_MIMICA: Variants = {
  sair: (acertou: boolean) => (acertou ? SUMIR_DEPOIS : SUMIR),
}

export function TelaDaPartida(props: Props) {
  const partida = usePartida((estado) => estado.partida)
  return partida && <PartidaAberta partida={partida} {...props} />
}

function PartidaAberta({ partida, aoJogarDeNovo, aoSair }: Props & { partida: Partida }) {
  const { fase, rodada } = partida
  const [menuAberto, setMenuAberto] = useState(false)
  const { ajustes, trocarModo } = useAjustesDaRodada(rodada)
  const tela = telaDaFase(partida)
  // Quem continua a partida no meio de uma rodada entra direto na carta.
  const [cortinasAbertas, setCortinasAbertas] = useState(tela !== 'tabuleiro')
  // Guarda a situação, e não um sim ou não, para o anúncio não repetir nem faltar na seguinte.
  const [anunciada, setAnunciada] = useState<Partida | null>(null)
  const anunciando = pedeAnuncio(partida) && cortinasAbertas && anunciada !== partida
  const [esgotada, setEsgotada] = useState<Rodada | null>(null)
  const tempoAcabou = rodada !== null && esgotada === rodada
  const acertou = fase === 'movimento' || (fase === 'confirmacao' && !tempoAcabou)
  useBloqueio(`${cenaDaVez(partida)} ${fase} ${menuAberto} ${anunciando}`)

  function abrirMenu() {
    calar()
    setMenuAberto(true)
  }

  function esgotarTempo() {
    tocar('alarme')
    // A pergunta já precisa nascer sabendo por que apareceu.
    flushSync(() => setEsgotada(rodada))
    agirSobre(partida, { tipo: 'TEMPO_ESGOTADO' })
  }

  return (
    <>
      {/* Continua montada com o menu aberto, para não perder o tempo nem os dados que rolam. */}
      <div inert={menuAberto}>
        {/* Sem `initial={false}`: ele desligaria também as animações de dentro, como as cortinas. */}
        <AnimatePresence custom={acertou}>
          <motion.div
            key={tela}
            className={estilos.tela}
            variants={tela === 'mimica' ? TROCA_DA_MIMICA : TROCA}
            exit="sair"
            custom={acertou}
          >
            {rodada && tela === 'carta' && (
              <Carta
                partida={partida}
                rodada={rodada}
                modo={ajustes.modo}
                aoTrocarModo={trocarModo}
                pausado={menuAberto || anunciando}
                aoAbrirMenu={abrirMenu}
              />
            )}
            {rodada && tela === 'mimica' && (
              <Mimica
                partida={partida}
                rodada={rodada}
                tempo={ajustes.tempo}
                pausado={menuAberto}
                aoEsgotar={esgotarTempo}
                aoAbrirMenu={abrirMenu}
              />
            )}
            {rodada?.tipo === 'normal' && tela === 'pergunta' && (
              <SeuTimeAcertou partida={partida} aoAbrirMenu={abrirMenu} />
            )}
            {rodada?.tipo === 'todos' && tela === 'pergunta' && (
              <QuemAcertou
                partida={partida}
                rodada={rodada}
                esgotada={tempoAcabou}
                aoAbrirMenu={abrirMenu}
              />
            )}
            {tela === 'tabuleiro' && (
              <TabuleiroDaPartida
                partida={partida}
                cortinasAbertas={cortinasAbertas}
                aoAbrirCortinas={() => setCortinasAbertas(true)}
                aoAbrirMenu={abrirMenu}
              />
            )}
            {partida.vencedor && (
              <Vitoria
                partida={partida}
                vencedor={buscarTime(partida, partida.vencedor)}
                aoJogarDeNovo={aoJogarDeNovo}
                aoSair={aoSair}
              />
            )}
          </motion.div>
        </AnimatePresence>
        <AnimatePresence>
          {anunciando && (
            <motion.div
              key="anuncio"
              className={estilos.anuncio}
              exit={{ opacity: 0, pointerEvents: 'none', transition: { duration: 0.3 } }}
            >
              <Anuncio
                partida={partida}
                pausado={menuAberto}
                aoFechar={() => setAnunciada(partida)}
                aoAbrirMenu={abrirMenu}
              />
            </motion.div>
          )}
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

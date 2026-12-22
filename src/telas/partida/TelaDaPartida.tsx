import { AnimatePresence, motion, type Variants } from 'motion/react'
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { CamadaDeAtalhos } from '../../atalhos/CamadaDeAtalhos.tsx'
import { useBloqueio } from '../../atalhos/useBloqueio.ts'
import { agirSobre, encerrarPartida, usePartida } from '../../estado/partida.ts'
import { buscarTime } from '../../regras/seletores.ts'
import type { Partida, Rodada } from '../../regras/tipos.ts'
import { calar, tocar } from '../../sons/sons.ts'
import telas from '../tela.module.css'
import { SAINDO, tempoDeSair } from '../troca.ts'
import { Anuncio } from './Anuncio.tsx'
import { cenaDaVez, pedeAnuncio, telaDaFase, type Tela } from './cena.ts'
import { Menu } from './Menu.tsx'
import { QuemComeca } from './QuemComeca.tsx'
import { Carta } from './rodada/Carta.tsx'
import { Mimica } from './rodada/Mimica.tsx'
import { QuemAcertou } from './rodada/QuemAcertou.tsx'
import { SeuTimeAcertou } from './rodada/SeuTimeAcertou.tsx'
import { TabuleiroDaPartida } from './TabuleiroDaPartida.tsx'
import { manterTelaAcesa } from './telaAcesa.ts'
import estilos from './TelaDaPartida.module.css'
import { useAjustesDaRodada } from './useAjustesDaRodada.ts'
import { Vitoria } from './Vitoria.tsx'

interface Props {
  aoJogarDeNovo: () => void
  aoSair: () => void
}

const SUMIR = { ...SAINDO, opacity: 0, transition: tempoDeSair(0.3) }
/** Com o acerto, há tempo de ver o cronômetro parado e o clarão. */
const SUMIR_DEPOIS = { ...SAINDO, opacity: [1, 1, 0], transition: tempoDeSair(0.7) }
const TROCA: Variants = { sair: SUMIR }
const TROCAS: Partial<Record<Tela, Variants>> = {
  // Sai com as cortinas fechadas, e a tela seguinte começa com elas fechadas também.
  ordem: { sair: { ...SUMIR, transition: tempoDeSair(0) } },
  mimica: { sair: (acertou: boolean) => (acertou ? SUMIR_DEPOIS : SUMIR) },
}

export function TelaDaPartida(props: Props) {
  const partida = usePartida((estado) => estado.partida)
  useEffect(manterTelaAcesa, [])
  return partida && <PartidaAberta partida={partida} {...props} />
}

function PartidaAberta({ partida, aoJogarDeNovo, aoSair }: Props & { partida: Partida }) {
  const { fase, rodada } = partida
  const [menuAberto, setMenuAberto] = useState(false)
  const { ajustes, trocarModo } = useAjustesDaRodada(rodada)
  const tela = telaDaFase(partida)
  // Elas abrem em "Quem começa?" e de novo no tabuleiro, uma vez em cada. Quem continua a partida
  // no meio de uma rodada entra direto na carta.
  const temCortinas = tela === 'ordem' || tela === 'tabuleiro'
  const [abertasEm, setAbertasEm] = useState<Tela | null>(temCortinas ? null : 'tabuleiro')
  const cortinasAbertas = abertasEm === 'tabuleiro'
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
            className={telas.tela}
            variants={TROCAS[tela] ?? TROCA}
            exit="sair"
            custom={acertou}
          >
            {tela === 'ordem' && (
              <QuemComeca
                partida={partida}
                cortinasAbertas={abertasEm === 'ordem'}
                aoAbrirCortinas={() => setAbertasEm('ordem')}
                aoAbrirMenu={abrirMenu}
              />
            )}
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
                aoAbrirCortinas={() => setAbertasEm('tabuleiro')}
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

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { AberturaDasCortinas } from '../../componentes/palco/AberturaDasCortinas.tsx'
import { ALTURA_DO_PALCO, LARGURA_DO_PALCO } from '../../componentes/palco/escala.ts'
import { Holofote } from '../../componentes/palco/Holofote.tsx'
import { Palco } from '../../componentes/palco/Palco.tsx'
import { CasaAcesa } from '../../componentes/tabuleiro/CasaAcesa.tsx'
import { Peoes } from '../../componentes/tabuleiro/Peoes.tsx'
import { Tabuleiro } from '../../componentes/tabuleiro/Tabuleiro.tsx'
import { agirSobre } from '../../estado/partida.ts'
import { buscarTime } from '../../regras/seletores.ts'
import type { Movimento, Partida } from '../../regras/tipos.ts'
import { BotaoDoMenu } from './BotaoDoMenu.tsx'
import { cenaDaVez } from './cena.ts'
import { DefinirCategoria } from './DefinirCategoria.tsx'
import painel from './Painel.module.css'
import { PeaoAndando } from './PeaoAndando.tsx'
import { QuemComeca } from './QuemComeca.tsx'
import { RodadaProvisoria } from './RodadaProvisoria.tsx'
import estilos from './TabuleiroDaPartida.module.css'
import { VitoriaProvisoria } from './VitoriaProvisoria.tsx'

interface Props {
  partida: Partida
  /** As cortinas abrem uma vez só, e não a cada volta ao tabuleiro. */
  cortinasAbertas: boolean
  aoAbrirCortinas: () => void
  aoAbrirMenu: () => void
  aoSair: () => void
}

/** Apaga em 0,3 s e acende em 0,4 s: a troca da vez leva 0,7 s. */
const LUZ = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
}

/** A trilha à esquerda e, sob o holofote, quem joga e o que fazer. */
export function TabuleiroDaPartida({
  partida,
  cortinasAbertas,
  aoAbrirCortinas,
  aoAbrirMenu,
  aoSair,
}: Props) {
  const { tamanho, fase, movimento } = partida
  // Guardam o movimento, e não um sim ou não, para um aviso atrasado não valer para o seguinte.
  const [andando, setAndando] = useState<Movimento | null>(null)
  const [chegou, setChegou] = useState<Movimento | null>(null)
  const cena = cenaDaVez(partida)

  return (
    <Palco
      cenario={
        <AnimatePresence mode="wait">
          <motion.g key={cena} {...LUZ}>
            <Holofote centro={1620} topo={150} base={330} />
          </motion.g>
        </AnimatePresence>
      }
      frente={
        <>
          <Peoes
            partida={partida}
            andando={movimento !== null && andando === movimento}
            aoChegar={() => setChegou(movimento)}
          />
          {!cortinasAbertas && <AberturaDasCortinas aoAbrir={aoAbrirCortinas} />}
        </>
      }
    >
      <svg
        className={estilos.tabuleiro}
        viewBox={`0 0 ${LARGURA_DO_PALCO} ${ALTURA_DO_PALCO}`}
        aria-hidden="true"
      >
        <Tabuleiro tamanho={tamanho} />
        {movimento && chegou === movimento && (
          <CasaAcesa
            tamanho={tamanho}
            casa={movimento.para}
            aoApagar={() => agirSobre(partida, { tipo: 'MOVIMENTO_CONCLUIDO' })}
          />
        )}
      </svg>

      <main>
        <AnimatePresence mode="wait">
          <motion.div key={cena} className={painel.painel} {...LUZ}>
            {fase === 'ordem' && <QuemComeca partida={partida} pronto={cortinasAbertas} />}
            {fase === 'categoria' && <DefinirCategoria partida={partida} />}
            {partida.rodada && <RodadaProvisoria partida={partida} rodada={partida.rodada} />}
            {movimento && cortinasAbertas && (
              <PeaoAndando
                partida={partida}
                movimento={movimento}
                aoComecarAAndar={() => setAndando(movimento)}
              />
            )}
            {partida.vencedor && (
              <VitoriaProvisoria time={buscarTime(partida, partida.vencedor)} aoSair={aoSair} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {fase !== 'fim' && <BotaoDoMenu aoAbrir={aoAbrirMenu} />}
    </Palco>
  )
}

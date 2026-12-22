import { Botao } from '../../../componentes/botao/Botao.tsx'
import { agirSobre } from '../../../estado/partida.ts'
import { buscarTime } from '../../../regras/seletores.ts'
import type { Partida } from '../../../regras/tipos.ts'
import { tocar } from '../../../sons/sons.ts'
import { NomeDoTime } from '../NomeDoTime.tsx'
import { CenaDaRodada } from './CenaDaRodada.tsx'
import { FimDoTempo } from './FimDoTempo.tsx'
import estilos from './Rodada.module.css'

interface Props {
  partida: Partida
  aoAbrirMenu: () => void
}

const LUZ = { centro: 960, topo: 260, base: 760 }

/** Fase `confirmacao` da rodada normal. Sem botão principal: a resposta é da sala. */
export function SeuTimeAcertou({ partida, aoAbrirMenu }: Props) {
  const time = partida.timeDaVez

  function responder(acertou: boolean) {
    tocar(acertou ? 'acerto' : 'erro')
    agirSobre(partida, acertou ? { tipo: 'CONFIRMAR_TIME', time } : { tipo: 'CONFIRMAR_NINGUEM' })
  }

  return (
    <CenaDaRodada luz={LUZ} aoAbrirMenu={aoAbrirMenu}>
      <main>
        <FimDoTempo esgotado>
          <h1 className={estilos.pergunta}>Seu time acertou?</h1>
          <NomeDoTime time={buscarTime(partida, time)} largura={900} />
          <div className={`${estilos.botoes} ${estilos.resposta}`}>
            <Botao grande tecla="S" aoApertar={() => responder(true)}>
              Sim
            </Botao>
            <Botao grande tecla="N" aoApertar={() => responder(false)}>
              Não
            </Botao>
          </div>
        </FimDoTempo>
      </main>
    </CenaDaRodada>
  )
}

import { useState, type CSSProperties } from 'react'
import { useAtalho } from '../../../atalhos/useAtalho.ts'
import { useBloqueio } from '../../../atalhos/useBloqueio.ts'
import { Botao } from '../../../componentes/botao/Botao.tsx'
import { RetratoDoPeao } from '../../../componentes/peao/RetratoDoPeao.tsx'
import { TextoAjustado } from '../../../componentes/texto-ajustado/TextoAjustado.tsx'
import { baralho } from '../../../estado/baralho.ts'
import { agirSobre } from '../../../estado/partida.ts'
import { buscarTime, numeroDoTime, valeVitoria } from '../../../regras/seletores.ts'
import type { Partida, Rodada, Time, TimeId } from '../../../regras/tipos.ts'
import { tocar } from '../../../sons/sons.ts'
import { CenaDaRodada } from './CenaDaRodada.tsx'
import { FimDoTempo } from './FimDoTempo.tsx'
import { alternar, podeDesempatar } from './marcacao.ts'
import estilos from './QuemAcertou.module.css'
import rodadas from './Rodada.module.css'

interface Props {
  partida: Partida
  rodada: Rodada
  /** O tempo acabou sem ninguém apertar "Acertou!". */
  esgotada: boolean
  aoAbrirMenu: () => void
}

const LUZ = { centro: 960, topo: 260, base: 760 }

/** Fase `confirmacao` de "Todos jogam". */
export function QuemAcertou({ partida, rodada, esgotada, aoAbrirMenu }: Props) {
  /** Só existe enquanto a sala diz quem empatou. */
  const [marcados, setMarcados] = useState<TimeId[] | null>(null)
  useBloqueio(marcados ? 'marcando' : 'pergunta')
  const times = rodada.participantes.map(({ time }) => time)

  function desempatar(empatados: TimeId[]) {
    const palavra = baralho.sortear(rodada.categoria, partida.apimentado)
    agirSobre(partida, { tipo: 'CONFIRMAR_EMPATE', times: empatados, palavra })
  }

  function escolher(time: TimeId) {
    if (marcados) {
      setMarcados(alternar(marcados, time))
      return
    }
    // "Acertou!" já fez o som do acerto, e a vitória tem o dela.
    const vence = valeVitoria(partida) && time === partida.timeDaVez
    if (esgotada && !vence) tocar('acerto')
    agirSobre(partida, { tipo: 'CONFIRMAR_TIME', time })
  }

  function ninguem() {
    tocar('erro')
    agirSobre(partida, { tipo: 'CONFIRMAR_NINGUEM' })
  }

  const cartoes = (
    <div className={estilos.cartoes}>
      {times.map((id) => (
        <CartaoDeResposta
          key={id}
          time={buscarTime(partida, id)}
          numero={numeroDoTime(partida, id)}
          estreito={times.length > 3}
          marcado={marcados?.includes(id)}
          aoApertar={() => escolher(id)}
        />
      ))}
    </div>
  )

  return (
    <CenaDaRodada luz={LUZ} aoAbrirMenu={aoAbrirMenu}>
      <main>
        {marcados ? (
          <div className={rodadas.centro}>
            <h1 className={estilos.pergunta}>Quem empatou?</h1>
            {cartoes}
            <div className={`${rodadas.botoes} ${estilos.outras}`}>
              {podeDesempatar(marcados) ? (
                <Botao tipo="principal" tecla="Espaço" aoApertar={() => desempatar(marcados)}>
                  Desempatar
                </Botao>
              ) : (
                <p className={rodadas.apoio}>Marque pelo menos dois times.</p>
              )}
              <Botao tecla="V" aoApertar={() => setMarcados(null)}>
                Voltar
              </Botao>
            </div>
          </div>
        ) : (
          <FimDoTempo esgotado={esgotada}>
            <h1 className={`${estilos.pergunta} ${esgotada ? estilos.umaLinha : ''}`}>
              Quem acertou primeiro?
            </h1>
            {cartoes}
            <div className={`${rodadas.botoes} ${estilos.outras}`}>
              <Botao
                tecla="E"
                // Entre dois, só podem ser os dois.
                aoApertar={() => (times.length === 2 ? desempatar(times) : setMarcados([]))}
              >
                Empate
              </Botao>
              <Botao tecla="N" aoApertar={ninguem}>
                Ninguém
              </Botao>
            </div>
          </FimDoTempo>
        )}
      </main>
    </CenaDaRodada>
  )
}

interface PropsDoCartao {
  time: Time
  numero: number
  estreito: boolean
  /** Fora da marcação do empate, não existe. */
  marcado?: boolean
  aoApertar: () => void
}

function CartaoDeResposta({ time, numero, estreito, marcado, aoApertar }: PropsDoCartao) {
  const tecla = String(numero)
  useAtalho(tecla, aoApertar)
  return (
    <button
      type="button"
      className={`${estilos.cartao} ${marcado === false ? estilos.desmarcado : ''}`}
      style={{ '--cor': `var(--time-${time.id})` } as CSSProperties}
      aria-pressed={marcado}
      onClick={aoApertar}
    >
      <RetratoDoPeao time={time.id} altura={185} />
      <span className={estilos.nome}>
        <TextoAjustado texto={time.nome} tamanho={54} largura={estreito ? 360 : 480} />
      </span>
      <kbd className={estilos.tecla}>
        {tecla}
        {marcado && ' empatou'}
      </kbd>
    </button>
  )
}

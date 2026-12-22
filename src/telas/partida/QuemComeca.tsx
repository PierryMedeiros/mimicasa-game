import { motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { useAtalho } from '../../atalhos/useAtalho.ts'
import { useBloqueio } from '../../atalhos/useBloqueio.ts'
import { Botao } from '../../componentes/botao/Botao.tsx'
import { BotaoDiscreto } from '../../componentes/botao/BotaoDiscreto.tsx'
import { Dado } from '../../componentes/dado/Dado.tsx'
import { CortinasEmCena } from '../../componentes/palco/CortinasEmCena.tsx'
import { RetratoDoPeao } from '../../componentes/peao/RetratoDoPeao.tsx'
import { TextoAjustado } from '../../componentes/texto-ajustado/TextoAjustado.tsx'
import { sortearOrdem } from '../../estado/ordem.ts'
import { agirSobre } from '../../estado/partida.ts'
import { buscarTime } from '../../regras/seletores.ts'
import type { Partida, TimeId } from '../../regras/tipos.ts'
import { useSom } from '../../sons/useSom.ts'
import estilos from './QuemComeca.module.css'
import { CenaDaRodada } from './rodada/CenaDaRodada.tsx'
import { comTime } from './textos.ts'

interface Props {
  partida: Partida
  /** Só depois que as cortinas abrem os dados podem rolar. */
  cortinasAbertas: boolean
  aoAbrirCortinas: () => void
  aoAbrirMenu: () => void
}

const LUZ = { centro: 960, topo: 260, base: 820 }
const FACES = [1, 2, 3, 4, 5, 6]
const LARGURA_DA_COLUNA = 420

/** Fase `ordem`: cada time joga o dado, um depois do outro, antes de o tabuleiro aparecer. */
export function QuemComeca({ partida, cortinasAbertas, aoAbrirCortinas, aoAbrirMenu }: Props) {
  const { times } = partida
  const [{ rolagens, primeiro }] = useState(() =>
    sortearOrdem(
      times.map(({ id }) => id),
      Math.random,
    ),
  )
  /** Todos os dados em fila, na ordem em que rolam. */
  const fila = rolagens.flatMap((rolagem, rodada) =>
    times.flatMap(({ id }) => {
      const dado = rolagem[id]
      return dado === undefined ? [] : [{ id, dado, rodada }]
    }),
  )
  const [parados, setParados] = useState(0)
  const [fechando, setFechando] = useState(false)
  const terminou = parados >= fila.length
  const rodada = terminou ? rolagens.length - 1 : fila[parados].rodada

  useBloqueio(`${terminou} ${fechando}`)
  useSom(cortinasAbertas && !terminou ? 'dado' : null, parados)

  /** O último dado que o time jogou, ou o que está rolando agora. */
  function dadoDe(id: TimeId) {
    const ate = cortinasAbertas ? parados : -1
    return fila.findLastIndex((dado, i) => dado.id === id && i <= ate)
  }

  const empate = !terminou && rodada > 0
  const titulo = terminou
    ? `${comTime(buscarTime(partida, primeiro).nome)} começa!`
    : empate
      ? 'Empate!'
      : 'Quem começa?'
  const apoio = terminou
    ? comoVenceu(rolagens[rodada][primeiro], rolagens.length > 1)
    : empate
      ? 'Quem empatou joga o dado de novo.'
      : 'O maior dado joga primeiro.'

  return (
    <CenaDaRodada
      luz={LUZ}
      aoAbrirMenu={aoAbrirMenu}
      frente={
        fechando ? (
          <CortinasEmCena
            key="fechar"
            movimento="fechar"
            aoTerminar={() => agirSobre(partida, { tipo: 'DEFINIR_ORDEM', primeiro })}
          />
        ) : (
          !cortinasAbertas && (
            <CortinasEmCena key="abrir" movimento="abrir" aoTerminar={aoAbrirCortinas} />
          )
        )
      }
    >
      <main className={estilos.cena}>
        <h1 className={estilos.titulo}>
          <TextoAjustado texto={titulo} tamanho={120} largura={1700} />
        </h1>
        <p className={estilos.apoio}>{apoio}</p>
        <ul className={estilos.times}>
          {times.map(({ id, nome }, i) => {
            const posicao = dadoDe(id)
            const rolando = posicao === parados && !terminou
            const fora = terminou ? id !== primeiro : rolagens[rodada][id] === undefined
            return (
              <li key={id} className={`${estilos.time} ${fora ? estilos.fora : ''}`}>
                <div className={estilos.lugarDoDado}>
                  {posicao >= 0 && (
                    <Arremesso
                      key={posicao}
                      arremessa={rolando}
                      // Todos saem do meio do palco, na direção do seu time.
                      desvio={((times.length - 1) / 2 - i) * LARGURA_DA_COLUNA}
                    >
                      <Dado
                        faces={FACES}
                        face={fila[posicao].dado}
                        tamanho={170}
                        aoParar={rolando ? () => setParados(posicao + 1) : undefined}
                      />
                    </Arremesso>
                  )}
                </div>
                <PeaoQueTorce time={id} pula={terminou && id === primeiro} />
                <p className={estilos.nome}>
                  <TextoAjustado texto={nome} tamanho={40} largura={LARGURA_DA_COLUNA - 40} />
                </p>
              </li>
            )
          })}
        </ul>
        <div className={estilos.acao}>
          {terminou ? (
            <Botao tipo="principal" tecla="Espaço" aoApertar={() => setFechando(true)}>
              Vamos jogar
            </Botao>
          ) : (
            <Pular aoPular={() => cortinasAbertas && setParados(fila.length)} />
          )}
        </div>
      </main>
    </CenaDaRodada>
  )
}

/** No desempate, quem já saiu pode ter tirado um número maior antes. */
function comoVenceu(dado: number | undefined, desempatou: boolean): string {
  return desempatou ? `Venceu o desempate com ${dado}.` : `Tirou o maior dado: ${dado}.`
}

interface PropsDoArremesso {
  arremessa: boolean
  /** De onde ele vem, na horizontal, em relação ao lugar em que cai. */
  desvio: number
  children: React.ReactNode
}

/** O dado sobe da plateia em arco e cai no lugar, enquanto gira. */
function Arremesso({ arremessa, desvio, children }: PropsDoArremesso) {
  const semVoar = useReducedMotion()
  const [voa] = useState(arremessa && !semVoar)
  return (
    <motion.div
      initial={voa ? { x: desvio, y: 760 } : false}
      animate={voa ? { x: [desvio, 0, 0], y: [760, -90, 0] } : undefined}
      transition={{ duration: 0.8, times: [0, 0.6, 1], ease: ['easeOut', 'easeIn'] }}
    >
      {children}
    </motion.div>
  )
}

function PeaoQueTorce({ time, pula }: { time: TimeId; pula: boolean }) {
  const parado = useReducedMotion()
  return (
    <motion.div
      className={estilos.peao}
      animate={pula && !parado ? { y: [0, -36, 0] } : undefined}
      transition={{ duration: 0.6, ease: ['easeOut', 'easeIn'], repeat: Infinity }}
    >
      <RetratoDoPeao time={time} altura={300} />
    </motion.div>
  )
}

function Pular({ aoPular }: { aoPular: () => void }) {
  useAtalho('Espaço', aoPular)
  return <BotaoDiscreto aoApertar={aoPular}>Mostrar o resultado (Espaço)</BotaoDiscreto>
}

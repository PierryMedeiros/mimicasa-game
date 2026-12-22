import { motion, useReducedMotion } from 'motion/react'
import { CamadaDeAtalhos } from '../../atalhos/CamadaDeAtalhos.tsx'
import { useAtalho } from '../../atalhos/useAtalho.ts'
import { useBloqueio } from '../../atalhos/useBloqueio.ts'
import { ALTURA_DO_PALCO, LARGURA_DO_PALCO } from '../../componentes/palco/escala.ts'
import { Palco } from '../../componentes/palco/Palco.tsx'
import { Peao } from '../../componentes/peao/Peao.tsx'
import { TextoAjustado } from '../../componentes/texto-ajustado/TextoAjustado.tsx'
import { buscarTime, mimicosDaRodada, valeVitoria } from '../../regras/seletores.ts'
import type { Partida } from '../../regras/tipos.ts'
import { useSom } from '../../sons/useSom.ts'
import estilos from './Anuncio.module.css'
import { BotaoDoMenu } from './BotaoDoMenu.tsx'
import { comTime, textosDoAnuncio } from './textos.ts'
import { useRelogio } from './useRelogio.ts'

interface Props {
  partida: Partida
  pausado: boolean
  aoFechar: () => void
  aoAbrirMenu: () => void
}

const DURACAO_EM_MS = 3000
const PES = 850

/** Medidas por número de mímicos: quanto mais gente, menor cada um. */
const CENAS: Record<number, { centros: number[]; facho: number; escala: number; nome: number }> = {
  2: { centros: [540, 1380], facho: 420, escala: 3, nome: 76 },
  3: { centros: [350, 960, 1570], facho: 300, escala: 2.7, nome: 68 },
  4: { centros: [270, 730, 1190, 1650], facho: 228, escala: 2.4, nome: 60 },
}

/** "Todos jogam!", "Vale a vitória!" ou "Desempate!", por cima da tela que vem depois. */
export function Anuncio(props: Props) {
  return (
    <CamadaDeAtalhos>
      <Cena {...props} />
    </CamadaDeAtalhos>
  )
}

function Cena({ partida, pausado, aoFechar, aoAbrirMenu }: Props) {
  const parado = useReducedMotion()
  useAtalho('Espaço', aoFechar)
  useBloqueio('anuncio')
  useSom('todos')
  useRelogio({ total: DURACAO_EM_MS, correndo: !pausado, aoEsgotar: aoFechar })

  const mimicos = mimicosDaRodada(partida)
  const daVez = buscarTime(partida, partida.timeDaVez)
  const podeVencer = valeVitoria(partida)
  const { titulo, apoio } = textosDoAnuncio({
    mimicos: mimicos.length,
    desempate: partida.rodada?.desempate ?? false,
    podeVencer: podeVencer ? daVez.nome : null,
  })
  const { centros, facho, escala, nome } = CENAS[mimicos.length]

  /** Cada mímico salta para a cena depois do anterior. */
  const salto = (i: number) =>
    parado
      ? { initial: false as const }
      : {
          initial: { y: 260, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: {
            type: 'spring',
            duration: 0.35,
            bounce: 0.4,
            delay: 0.15 + i * 0.07,
          } as const,
        }

  return (
    <Palco
      transparente
      cenario={
        <motion.g
          initial={parado ? false : { y: ALTURA_DO_PALCO }}
          animate={{ y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <rect width={LARGURA_DO_PALCO} height={ALTURA_DO_PALCO} fill="var(--todos)" />
          {centros.map((x) => (
            <polygon
              key={x}
              points={`${x - facho / 4},0 ${x + facho / 4},0 ${x + facho},1080 ${x - facho},1080`}
              fill="var(--papel)"
              opacity={0.18}
            />
          ))}
        </motion.g>
      }
    >
      <main className={estilos.anuncio}>
        <motion.div className={estilos.topo} {...salto(0)}>
          <h1 className={estilos.titulo}>{titulo}</h1>
          <p className={estilos.apoio}>
            <TextoAjustado texto={apoio} tamanho={42} largura={1780} />
          </p>
          {!podeVencer && <p className={estilos.vez}>A vez é do {comTime(daVez.nome)}</p>}
        </motion.div>
        {mimicos.map(({ time, mimico }, i) => (
          <motion.div
            key={time}
            className={estilos.mimico}
            style={{ left: centros[i] - facho, width: facho * 2 }}
            {...salto(i + 1)}
          >
            <svg
              className={estilos.peao}
              viewBox={`${-facho} 0 ${facho * 2} ${ALTURA_DO_PALCO}`}
              aria-hidden="true"
            >
              <g transform={`translate(0 ${PES}) scale(${escala})`}>
                <Peao time={time} />
              </g>
            </svg>
            <h2 className={estilos.nome}>
              <TextoAjustado texto={mimico} tamanho={nome} largura={facho * 1.8} />
            </h2>
            <p className={estilos.time}>
              <TextoAjustado
                texto={buscarTime(partida, time).nome}
                tamanho={34}
                largura={facho * 1.8}
              />
            </p>
          </motion.div>
        ))}
        {mimicos.length === 2 && (
          <motion.p className={estilos.contra} aria-hidden="true" {...salto(3)}>
            x
          </motion.p>
        )}
      </main>
      <BotaoDoMenu sobreCor aoAbrir={aoAbrirMenu} />
    </Palco>
  )
}

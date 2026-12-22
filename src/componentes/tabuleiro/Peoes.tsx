import { useMemo } from 'react'
import { casasDoCaminho } from '../../regras/seletores.ts'
import type { Partida } from '../../regras/tipos.ts'
import { MEDIDAS } from './geometria.ts'
import { lugaresDosPeoes, lugarSozinho } from './lugares.ts'
import { PeaoNoTabuleiro } from './PeaoNoTabuleiro.tsx'
import estilos from './Peoes.module.css'

interface Props {
  partida: Partida
  /** O peão do movimento já pode ir. */
  andando: boolean
  aoPisar: (casas: number) => void
  aoChegar: () => void
}

/** Altura do pulo, em larguras da faixa. */
const ALTURA_DO_PULO = 0.3

export function Peoes({ partida, andando, aoPisar, aoChegar }: Props) {
  const { tamanho, times, movimento } = partida

  const { lugares, passeio } = useMemo(() => {
    // O motor já guarda a casa de chegada. Até começar a andar, o peão aparece de onde vai sair.
    const antes = lugaresDosPeoes(
      tamanho,
      times.map(({ id, posicao }) => ({
        id,
        casa: movimento?.time === id ? movimento.de : posicao,
      })),
    )
    if (!movimento || !andando) {
      return { lugares: antes, passeio: undefined }
    }

    const depois = lugaresDosPeoes(
      tamanho,
      times.map(({ id, posicao }) => ({ id, casa: posicao })),
    )
    const casas = casasDoCaminho(movimento).map((casa) => lugarSozinho(tamanho, casa))
    return {
      lugares: depois,
      // Ele já chega no lugar dele no grupo, e não por cima dos outros.
      passeio: [antes[movimento.time], ...casas.slice(0, -1), depois[movimento.time]].filter(
        (lugar) => lugar !== undefined,
      ),
    }
  }, [tamanho, times, movimento, andando])

  return (
    <div className={estilos.peoes}>
      {times.map(({ id }) => {
        const lugar = lugares[id]
        return (
          lugar && (
            <PeaoNoTabuleiro
              key={id}
              time={id}
              lugar={lugar}
              passeio={movimento?.time === id ? passeio : undefined}
              alturaDoPulo={MEDIDAS[tamanho].faixa * ALTURA_DO_PULO}
              aoPisar={aoPisar}
              aoChegar={aoChegar}
            />
          )
        )
      })}
    </div>
  )
}

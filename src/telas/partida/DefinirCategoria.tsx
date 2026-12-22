import { useState } from 'react'
import { Botao } from '../../componentes/botao/Botao.tsx'
import { Dado } from '../../componentes/dado/Dado.tsx'
import { RetratoDoPeao } from '../../componentes/peao/RetratoDoPeao.tsx'
import { baralho } from '../../estado/baralho.ts'
import { LETRAS, nomeDaCategoria, rolarLetra } from '../../estado/dados.ts'
import { agirSobre } from '../../estado/partida.ts'
import { buscarTime } from '../../regras/seletores.ts'
import { tipoDaCasa } from '../../regras/tabuleiros.ts'
import type { Categoria, Partida } from '../../regras/tipos.ts'
import { BotaoDeLista } from './BotaoDeLista.tsx'
import { Depois } from './Depois.tsx'
import estilos from './Painel.module.css'
import { QuemJoga } from './QuemJoga.tsx'

/** Fase `categoria`: o dado de letras ou, em casa de escolha, o time da vez. */
export function DefinirCategoria({ partida }: { partida: Partida }) {
  const { posicao } = buscarTime(partida, partida.timeDaVez)
  const escolhe = tipoDaCasa(partida.tamanho, posicao) === 'escolha'

  // A palavra fica só no estado da partida: a TV não pode mostrá-la.
  function definir(categoria: Categoria) {
    const palavra = baralho.sortear(categoria, partida.apimentado)
    agirSobre(partida, { tipo: 'DEFINIR_CATEGORIA', categoria, palavra })
  }

  return (
    <>
      <QuemJoga partida={partida} />
      {escolhe ? (
        <Escolha aoEscolher={definir} />
      ) : (
        <>
          <Sorteio partida={partida} aoSortear={definir} />
          <Depois partida={partida} />
        </>
      )}
    </>
  )
}

function Escolha({ aoEscolher }: { aoEscolher: (categoria: Categoria) => void }) {
  return (
    <div className={estilos.lista}>
      {LETRAS.map((letra) => (
        <BotaoDeLista
          key={letra}
          tecla={letra}
          aoApertar={() => aoEscolher(letra)}
          texto={nomeDaCategoria(letra)}
        />
      ))}
    </div>
  )
}

interface PropsDoSorteio {
  partida: Partida
  aoSortear: (categoria: Categoria) => void
}

function Sorteio({ partida, aoSortear }: PropsDoSorteio) {
  const [letra, setLetra] = useState<Categoria | null>(null)

  return (
    <>
      <div className={`${estilos.destaque} ${letra ? estilos.giro : ''}`}>
        {letra ? (
          <Dado faces={LETRAS} face={letra} tamanho={220} aoParar={() => aoSortear(letra)} />
        ) : (
          <RetratoDoPeao time={partida.timeDaVez} altura={280} />
        )}
      </div>
      {/* Enquanto o dado gira, não há o que apertar, mas o lugar do botão continua lá. */}
      <div style={{ height: 96 }}>
        {!letra && (
          <Botao
            tipo="principal"
            tecla="Espaço"
            teclaEscondida
            aoApertar={() => setLetra(rolarLetra(Math.random))}
          >
            Sortear categoria
          </Botao>
        )}
      </div>
      <p className={estilos.dica}>{!letra && 'ou aperte Espaço'}</p>
    </>
  )
}

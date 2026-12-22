import { useState } from 'react'
import { Botao } from '../../componentes/botao/Botao.tsx'
import { Dado } from '../../componentes/dado/Dado.tsx'
import { RetratoDoPeao } from '../../componentes/peao/RetratoDoPeao.tsx'
import { baralho } from '../../estado/baralho.ts'
import { LETRAS, nomeDaCategoria, rolarLetra, rolarNumero } from '../../estado/dados.ts'
import { agirSobre } from '../../estado/partida.ts'
import { buscarTime } from '../../regras/seletores.ts'
import { tipoDaCasa } from '../../regras/tabuleiros.ts'
import type { Categoria, Partida, TimeId } from '../../regras/tipos.ts'
import { BotaoDeLista } from './BotaoDeLista.tsx'
import { Depois } from './Depois.tsx'
import estilos from './Painel.module.css'
import { QuemJoga } from './QuemJoga.tsx'

const FACES = [1, 2, 3, 4, 5, 6]

interface Rolagem {
  letra: Categoria
  dado: number
}

/**
 * Fase `categoria`: o dado de letras ou, em casa de escolha, o time da vez. O dado de números rola
 * junto, para a sala já saber quanto a rodada vale.
 */
export function DefinirCategoria({ partida }: { partida: Partida }) {
  const [rolagem, setRolagem] = useState<Rolagem | null>(null)
  const { posicao } = buscarTime(partida, partida.timeDaVez)
  const escolhe = tipoDaCasa(partida.tamanho, posicao) === 'escolha'
  const rolar = (letra: Categoria) => setRolagem({ letra, dado: rolarNumero(Math.random) })

  // A palavra fica só no estado da partida: a TV não pode mostrá-la.
  function definir({ letra, dado }: Rolagem) {
    const palavra = baralho.sortear(letra, partida.apimentado)
    agirSobre(partida, { tipo: 'DEFINIR_CATEGORIA', categoria: letra, palavra, dado })
  }

  return (
    <>
      <QuemJoga partida={partida} />
      {rolagem ? (
        <div className={`${estilos.destaque} ${estilos.dados}`}>
          <Dado
            faces={LETRAS}
            face={rolagem.letra}
            tamanho={150}
            // A letra que o time escolheu já aparece parada.
            aoParar={escolhe ? undefined : () => {}}
          />
          <Dado faces={FACES} face={rolagem.dado} tamanho={150} aoParar={() => definir(rolagem)} />
        </div>
      ) : escolhe ? (
        <Escolha aoEscolher={rolar} />
      ) : (
        <Sorteio time={partida.timeDaVez} aoSortear={() => rolar(rolarLetra(Math.random))} />
      )}
      {/* Com os seis botões na tela, não sobra lugar. */}
      {!(escolhe && !rolagem) && <Depois partida={partida} />}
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

function Sorteio({ time, aoSortear }: { time: TimeId; aoSortear: () => void }) {
  return (
    <>
      <div className={estilos.destaque}>
        <RetratoDoPeao time={time} altura={280} />
      </div>
      <Botao tipo="principal" tecla="Espaço" teclaEscondida aoApertar={aoSortear}>
        Sortear categoria
      </Botao>
      <p className={estilos.dica}>ou aperte Espaço</p>
    </>
  )
}

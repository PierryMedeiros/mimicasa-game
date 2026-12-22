import { TextoAjustado } from '../../componentes/texto-ajustado/TextoAjustado.tsx'
import { buscarTime, mimicosDaRodada } from '../../regras/seletores.ts'
import { tipoDaCasa } from '../../regras/tabuleiros.ts'
import type { Partida } from '../../regras/tipos.ts'
import { NomeDoTime } from './NomeDoTime.tsx'
import estilos from './Painel.module.css'
import { mimicaEmGrupo } from './textos.ts'

/** Topo do painel: o time da vez e quem faz a mímica. */
export function QuemJoga({ partida }: { partida: Partida }) {
  const time = buscarTime(partida, partida.timeDaVez)
  const mimicos = mimicosDaRodada(partida)
  const mimico = mimicos.find((participante) => participante.time === time.id)?.mimico ?? ''
  const outros = mimicos.filter((participante) => participante.time !== time.id)
  // Depois da escolha, é uma rodada "Todos jogam" como as outras.
  const escolhe =
    partida.fase === 'categoria' && tipoDaCasa(partida.tamanho, time.posicao) === 'escolha'

  return (
    <>
      <NomeDoTime time={time} />
      <h1 className={estilos.mimico}>
        <TextoAjustado texto={mimico} tamanho={104} largura={470} />
      </h1>
      {outros.length === 0 ? (
        <p className={estilos.apoio}>faz a mímica</p>
      ) : (
        <>
          <p className={`${estilos.apoio} ${estilos.companhia}`}>
            {mimicaEmGrupo(outros.map((outro) => outro.mimico))}
          </p>
          <p
            className={estilos.aviso}
            style={{ background: escolhe ? 'var(--escolha)' : 'var(--todos)' }}
          >
            {escolhe ? 'Escolha a categoria' : 'Todos jogam'}
          </p>
        </>
      )}
    </>
  )
}

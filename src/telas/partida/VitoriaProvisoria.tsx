import { Botao } from '../../componentes/botao/Botao.tsx'
import { RetratoDoPeao } from '../../componentes/peao/RetratoDoPeao.tsx'
import type { Time } from '../../regras/tipos.ts'
import estilos from './Painel.module.css'
import { comTime, emLista } from './textos.ts'

/** Ocupa o lugar da tela de vitória até a fase 7. */
export function VitoriaProvisoria({ time, aoSair }: { time: Time; aoSair: () => void }) {
  return (
    <>
      <h1 className={estilos.titulo}>{comTime(time.nome)} venceu!</h1>
      <div className={estilos.destaque}>
        <RetratoDoPeao time={time.id} altura={320} />
        <p className={`${estilos.apoio} ${estilos.companhia}`}>{emLista(time.jogadores)}</p>
      </div>
      <Botao tipo="principal" tecla="Espaço" aoApertar={aoSair}>
        Início
      </Botao>
    </>
  )
}

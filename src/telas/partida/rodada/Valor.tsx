import { Etiqueta } from '../../../componentes/etiqueta/Etiqueta.tsx'
import { nomeDaCategoria } from '../../../estado/dados.ts'
import type { Rodada } from '../../../regras/tipos.ts'
import { quantasCasas } from '../textos.ts'
import estilos from './Rodada.module.css'

/** Categoria e quanto a rodada vale. */
export function Valor({ rodada }: { rodada: Rodada }) {
  return (
    <div className={estilos.valor}>
      <Etiqueta letra={rodada.categoria}>{nomeDaCategoria(rodada.categoria)}</Etiqueta>
      <Etiqueta>vale {quantasCasas(rodada.dado)}</Etiqueta>
    </div>
  )
}

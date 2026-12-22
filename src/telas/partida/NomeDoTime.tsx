import { TextoAjustado } from '../../componentes/texto-ajustado/TextoAjustado.tsx'
import type { Time } from '../../regras/tipos.ts'
import estilos from './Painel.module.css'

export function NomeDoTime({ time }: { time: Time }) {
  return (
    <p className={estilos.time}>
      <span className={estilos.cor} style={{ background: `var(--time-${time.id})` }} />
      <TextoAjustado texto={time.nome} tamanho={36} largura={420} />
    </p>
  )
}

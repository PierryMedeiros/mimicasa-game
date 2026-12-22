import { TextoAjustado } from '../../componentes/texto-ajustado/TextoAjustado.tsx'
import type { Time } from '../../regras/tipos.ts'
import estilos from './Painel.module.css'

interface Props {
  time: Time
  /** No lugar do nome, uma frase para o time. */
  texto?: string
  largura?: number
}

export function NomeDoTime({ time, texto = time.nome, largura = 420 }: Props) {
  return (
    <p className={estilos.time}>
      <span className={estilos.cor} style={{ background: `var(--time-${time.id})` }} />
      <TextoAjustado texto={texto} tamanho={36} largura={largura} />
    </p>
  )
}

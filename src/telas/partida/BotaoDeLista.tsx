import { useAtalho } from '../../atalhos/useAtalho.ts'
import { TextoAjustado } from '../../componentes/texto-ajustado/TextoAjustado.tsx'
import estilos from './BotaoDeLista.module.css'

interface Props {
  tecla: string
  texto: string
  aoApertar: () => void
}

/** Um por linha, com a tecla em um quadrado, para escolhas do mesmo peso. */
export function BotaoDeLista({ tecla, texto, aoApertar }: Props) {
  useAtalho(tecla, aoApertar)
  return (
    <button type="button" className={estilos.botao} onClick={aoApertar}>
      <kbd className={estilos.tecla}>{tecla}</kbd>
      <TextoAjustado texto={texto} tamanho={30} largura={390} />
    </button>
  )
}

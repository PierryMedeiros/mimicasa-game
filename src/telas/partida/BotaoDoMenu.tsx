import { useAtalho } from '../../atalhos/useAtalho.ts'
import estilos from './BotaoDoMenu.module.css'

interface Props {
  /** No anúncio, o fundo é claro. */
  sobreCor?: boolean
  aoAbrir: () => void
}

export function BotaoDoMenu({ sobreCor = false, aoAbrir }: Props) {
  useAtalho('Backspace', aoAbrir)
  return (
    <button
      type="button"
      className={`${estilos.menu} ${sobreCor ? estilos.sobreCor : ''}`}
      onClick={aoAbrir}
    >
      Menu <kbd className={estilos.tecla}>Backspace</kbd>
    </button>
  )
}

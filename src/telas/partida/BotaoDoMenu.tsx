import { useAtalho } from '../../atalhos/useAtalho.ts'
import estilos from './BotaoDoMenu.module.css'

export function BotaoDoMenu({ aoAbrir }: { aoAbrir: () => void }) {
  useAtalho('Backspace', aoAbrir)
  return (
    <button type="button" className={estilos.menu} onClick={aoAbrir}>
      Menu <kbd className={estilos.tecla}>Backspace</kbd>
    </button>
  )
}

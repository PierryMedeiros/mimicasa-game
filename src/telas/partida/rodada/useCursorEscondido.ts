import { useEffect } from 'react'

const ESPERA_EM_MS = 3000
/** Em `base.css`. */
const CLASSE = 'sem-cursor'

/** Com o mouse parado, a seta some da TV. Qualquer movimento a traz de volta. */
export function useCursorEscondido(ativo: boolean): void {
  useEffect(() => {
    if (!ativo) return
    const { classList } = document.documentElement
    let espera = 0
    function aoMexer() {
      classList.remove(CLASSE)
      clearTimeout(espera)
      espera = window.setTimeout(() => classList.add(CLASSE), ESPERA_EM_MS)
    }
    aoMexer()
    window.addEventListener('mousemove', aoMexer)
    return () => {
      window.removeEventListener('mousemove', aoMexer)
      clearTimeout(espera)
      classList.remove(CLASSE)
    }
  }, [ativo])
}

import { useEffect } from 'react'
import { tocar, type Som } from './sons.ts'

/** Toca ao entrar na tela e cada vez que `vez` muda. Sem som, não faz nada. */
export function useSom(som: Som | null, vez: unknown = null): void {
  useEffect(() => {
    if (!som) return
    // O modo estrito do React monta duas vezes: o som da primeira é cancelado antes de sair.
    const espera = setTimeout(() => tocar(som), 0)
    return () => clearTimeout(espera)
  }, [som, vez])
}

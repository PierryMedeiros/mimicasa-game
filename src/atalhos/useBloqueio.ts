import { useContext, useLayoutEffect } from 'react'
import { ContextoDosAtalhos } from './contexto.ts'

/** Cada vez que a etapa muda, cliques e teclas ficam bloqueados por um instante. */
export function useBloqueio(etapa: string): void {
  const { bloquear } = useContext(ContextoDosAtalhos)
  useLayoutEffect(bloquear, [bloquear, etapa])
}

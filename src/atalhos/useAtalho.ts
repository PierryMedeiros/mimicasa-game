import { useContext, useEffect, useEffectEvent } from 'react'
import { ContextoDosAtalhos } from './contexto.ts'

/** Enquanto o componente está na tela, a tecla executa a ação. Sem tecla, não faz nada. */
export function useAtalho(tecla: string | undefined, acao: () => void): void {
  const { ligar } = useContext(ContextoDosAtalhos)
  const aoApertar = useEffectEvent(acao)

  useEffect(() => {
    if (tecla) return ligar(tecla, () => aoApertar())
  }, [ligar, tecla])
}

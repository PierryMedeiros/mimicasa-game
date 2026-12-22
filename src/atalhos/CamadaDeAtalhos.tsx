import { useContext, useLayoutEffect, useState, type ReactNode } from 'react'
import { ContextoDosAtalhos } from './contexto.ts'

/** Para o que abre por cima de uma tela: enquanto está aberto, as teclas dela não funcionam. */
export function CamadaDeAtalhos({ children }: { children: ReactNode }) {
  const { criarCamada } = useContext(ContextoDosAtalhos)
  const [camada] = useState(criarCamada)
  useLayoutEffect(() => camada.abrir(), [camada])
  return <ContextoDosAtalhos value={camada.controle}>{children}</ContextoDosAtalhos>
}

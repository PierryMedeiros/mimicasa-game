import { vi } from 'vitest'

/** Só para testes. Troca o `localStorage` por um em memória e devolve o conteúdo dele. */
export function armazenamentoFalso(): Map<string, string> {
  const itens = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (chave: string) => itens.get(chave) ?? null,
    setItem: (chave: string, valor: string) => void itens.set(chave, valor),
  })
  return itens
}

/** Só para testes. Como no navegador que proíbe o armazenamento: só de acessar já dá erro. */
export function bloquearArmazenamento(): void {
  // Marca o global como trocado, para `vi.unstubAllGlobals` o devolver depois.
  vi.stubGlobal('localStorage', undefined)
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      throw new Error('SecurityError')
    },
  })
}

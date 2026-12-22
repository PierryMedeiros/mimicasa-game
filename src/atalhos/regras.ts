/** Tempo sem aceitar cliques nem teclas depois de cada troca de tela. */
const BLOQUEIO_EM_MS = 400

type Toque = Pick<KeyboardEvent, 'key' | 'repeat' | 'ctrlKey' | 'altKey' | 'metaKey'>

/** Nome da tecla como aparece nos botões, ou nulo se o toque não é para o jogo. */
export function teclaApertada(toque: Toque, digitando: boolean): string | null {
  if (digitando || toque.repeat || toque.ctrlKey || toque.altKey || toque.metaKey) return null
  if (toque.key === ' ') return 'Espaço'
  return toque.key.length === 1 ? toque.key.toUpperCase() : toque.key
}

/** Um toque duplo não pode pular uma etapa. */
export function bloqueado(trocaDeTela: number, agora: number): boolean {
  return agora - trocaDeTela < BLOQUEIO_EM_MS
}

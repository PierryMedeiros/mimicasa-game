import { criarBaralho } from '../palavras/baralho.ts'

/** Um só para o jogo inteiro, porque o histórico das palavras vive nele. */
export const baralho = criarBaralho(Math.random)

import { LARGURA_DO_PALCO } from './escala.ts'

const GOMOS = 16
const LARGURA_DO_GOMO = LARGURA_DO_PALCO / GOMOS

/** Contorno de cada gomo da sanefa, da esquerda para a direita. */
export const FORMAS_DOS_GOMOS = Array.from(
  { length: GOMOS },
  (_, i) => `M${i * LARGURA_DO_GOMO} 0h${LARGURA_DO_GOMO}v34a60 44 0 0 1-${LARGURA_DO_GOMO} 0z`,
)

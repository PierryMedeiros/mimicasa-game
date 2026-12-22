export const LARGURA_DO_PALCO = 1920
export const ALTURA_DO_PALCO = 1080

/** Maior escala em que o palco inteiro cabe na janela, sem cortar nem distorcer. */
export function escalaDoPalco(largura: number, altura: number): number {
  return Math.min(largura / LARGURA_DO_PALCO, altura / ALTURA_DO_PALCO)
}

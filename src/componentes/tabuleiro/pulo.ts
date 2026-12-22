import type { Lugar } from './lugares.ts'

/** Receita de docs/animacoes-e-sons.md, "O pulo do peão". */
export const MS_POR_CASA = 340
const MS_DO_ACHATAMENTO = 80
const ESTICA = 0.1
const ESTREITA = 0.06
const ACHATA = 0.08

export interface Quadro {
  x: number
  y: number
  /** Quanto os pés estão acima do chão. */
  altura: number
  escalaX: number
  escalaY: number
}

/** `lugares` começa onde o peão está e tem um lugar por casa do caminho. */
export function duracaoDoPasseio(lugares: Lugar[]): number {
  return (lugares.length - 1) * MS_POR_CASA + MS_DO_ACHATAMENTO
}

export function quadroDoPulo(lugares: Lugar[], alturaDoPulo: number, ms: number): Quadro {
  const ultima = lugares.length - 1
  const saida = casasPisadas(lugares, ms)
  const desdeOChao = ms - saida * MS_POR_CASA
  const progresso = saida === ultima ? 0 : desdeOChao / MS_POR_CASA
  const chao = entre(lugares[saida], lugares[Math.min(saida + 1, ultima)], progresso)

  // O primeiro pulo sai do lugar. Os outros começam ainda achatados pelo anterior.
  const achatando = saida > 0 && desdeOChao < MS_DO_ACHATAMENTO
  const chegada = saida > 0 ? MS_DO_ACHATAMENTO : 0
  const noAr = saida === ultima ? 0 : (desdeOChao - chegada) / (MS_POR_CASA - chegada)
  const deforma = achatando
    ? -ACHATA * Math.sin((Math.PI * desdeOChao) / MS_DO_ACHATAMENTO)
    : ESTICA * Math.sin(Math.PI * noAr)

  return {
    x: chao.x,
    y: chao.y,
    altura: alturaDoPulo * Math.sin(Math.PI * progresso),
    escalaX: chao.escala * (1 - (deforma * ESTREITA) / ESTICA),
    escalaY: chao.escala * (1 + deforma),
  }
}

/** Em quantas casas ele já pisou. Muda no mesmo quadro em que toca o chão. */
export function casasPisadas(lugares: Lugar[], ms: number): number {
  return Math.min(Math.floor(ms / MS_POR_CASA), lugares.length - 1)
}

/** Para quem prefere menos movimento: linha reta até a chegada. `progresso` vai de 0 a 1. */
export function quadroDoDeslize(lugares: Lugar[], progresso: number): Quadro {
  const { x, y, escala } = entre(lugares[0], lugares[lugares.length - 1], progresso)
  return { x, y, altura: 0, escalaX: escala, escalaY: escala }
}

function entre(de: Lugar, para: Lugar, progresso: number): Lugar {
  const misturar = (a: number, b: number) => a + (b - a) * progresso
  return {
    x: misturar(de.x, para.x),
    y: misturar(de.y, para.y),
    escala: misturar(de.escala, para.escala),
  }
}

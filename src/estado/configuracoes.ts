import { create } from 'zustand'
import { campo, guardar, ler } from '../armazenamento.ts'

const CHAVE = 'mimicasa:config'
const VERSAO = 1

export type ModoDaPalavra = 'qr' | 'olhos-fechados'

export interface Configuracoes {
  /** Tempo da ampulheta, em segundos. */
  tempo: number
  modoDaPalavra: ModoDaPalavra
  /** De 0 a 100. */
  volume: number
}

export const TEMPO = { minimo: 30, maximo: 180, passo: 15 }

const PADRAO: Configuracoes = { tempo: 90, modoDaPalavra: 'qr', volume: 80 }

export const useConfiguracoes = create<Configuracoes>(() => aproveitar(ler(CHAVE, VERSAO), PADRAO))

useConfiguracoes.subscribe((configuracoes) => guardar(CHAVE, VERSAO, configuracoes))

/** Valor fora dos limites é ignorado. */
export function configurar(mudancas: Partial<Configuracoes>): void {
  useConfiguracoes.setState((atual) => aproveitar({ ...atual, ...mudancas }, atual))
}

/** Fica com cada valor que for válido e completa o resto com a reserva. */
function aproveitar(dados: unknown, reserva: Configuracoes): Configuracoes {
  const tempo = campo(dados, 'tempo')
  const modoDaPalavra = campo(dados, 'modoDaPalavra')
  const volume = campo(dados, 'volume')
  return {
    tempo: tempoValido(tempo) ? tempo : reserva.tempo,
    modoDaPalavra: modoValido(modoDaPalavra) ? modoDaPalavra : reserva.modoDaPalavra,
    volume: volumeValido(volume) ? volume : reserva.volume,
  }
}

function tempoValido(valor: unknown): valor is number {
  return (
    typeof valor === 'number' &&
    valor >= TEMPO.minimo &&
    valor <= TEMPO.maximo &&
    valor % TEMPO.passo === 0
  )
}

function modoValido(valor: unknown): valor is ModoDaPalavra {
  return valor === 'qr' || valor === 'olhos-fechados'
}

function volumeValido(valor: unknown): valor is number {
  return typeof valor === 'number' && Number.isInteger(valor) && valor >= 0 && valor <= 100
}

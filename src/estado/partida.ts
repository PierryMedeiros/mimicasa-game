import { create } from 'zustand'
import { guardar, ler } from '../armazenamento.ts'
import { criarPartida, type ErroDePartida, type NovaPartida } from '../regras/criarPartida.ts'
import { reduzir } from '../regras/reduzir.ts'
import { retomar } from '../regras/retomar.ts'
import type { Acao, Partida } from '../regras/tipos.ts'
import { partidaValida } from './validarPartida.ts'

const CHAVE = 'mimicasa:partida'
/** 3: os times se alternam, e nenhum peão espera no Fim. */
const VERSAO = 3

interface EstadoDaPartida {
  partida: Partida | null
}

export const usePartida = create<EstadoDaPartida>(() => ({ partida: lerPartida() }))

usePartida.subscribe(({ partida }) => guardar(CHAVE, VERSAO, partida))

/** Se houver erros, devolve todos e deixa a partida atual como está. */
export function iniciarPartida(nova: NovaPartida): ErroDePartida[] {
  const resultado = criarPartida(nova)
  if (!resultado.ok) return resultado.erros
  usePartida.setState({ partida: resultado.partida })
  return []
}

export function agir(acao: Acao): void {
  const { partida } = usePartida.getState()
  if (partida) usePartida.setState({ partida: reduzir(partida, acao) })
}

/**
 * Aplica as ações só se a partida ainda for a que a tela mostrou. Assim, um toque repetido ou
 * uma animação atrasada não resolve a etapa seguinte.
 */
export function agirSobre(vista: Partida, ...acoes: Acao[]): void {
  if (usePartida.getState().partida !== vista) return
  usePartida.setState({ partida: acoes.reduce(reduzir, vista) })
}

export function encerrarPartida(): void {
  usePartida.setState({ partida: null })
}

/** Partida vencida continua salva, mas não há o que continuar. */
export function temPartidaEmAndamento({ partida }: EstadoDaPartida): boolean {
  return partida !== null && partida.fase !== 'fim'
}

function lerPartida(): Partida | null {
  const guardada = ler(CHAVE, VERSAO)
  return partidaValida(guardada) ? retomar(guardada) : null
}

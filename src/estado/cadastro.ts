import { create } from 'zustand'
import { campo, guardar, ler } from '../armazenamento.ts'
import { LIMITE_DE_JOGADORES, LIMITE_DE_TIMES, type NovoTime } from '../regras/criarPartida.ts'
import type { TimeId } from '../regras/tipos.ts'

const CHAVE = 'mimicasa:times'
const VERSAO = 1

export const LETRAS_DO_TIME = 16
export const LETRAS_DO_JOGADOR = 14

/** Na ordem em que as cores são oferecidas. */
const NOMES: Record<TimeId, string> = {
  laranja: 'Time Laranja',
  azul: 'Time Azul',
  verde: 'Time Verde',
  rosa: 'Time Rosa',
}
const CORES = Object.keys(NOMES) as TimeId[]

interface Cadastro {
  /** Como está nos campos da tela, inclusive os vazios. */
  times: NovoTime[]
}

export const useCadastro = create<Cadastro>(() => ({ times: lerTimes() }))

useCadastro.subscribe((cadastro) => guardar(CHAVE, VERSAO, cadastro))

export function adicionarTime(): void {
  mudar((times) => {
    const livre = CORES.find((cor) => !times.some(({ id }) => id === cor))
    return livre ? [...times, timeVazio(livre)] : times
  })
}

export function removerTime(id: TimeId): void {
  mudar((times) =>
    times.length > LIMITE_DE_TIMES.minimo ? times.filter((time) => time.id !== id) : times,
  )
}

export function renomearTime(id: TimeId, nome: string): void {
  mudarTime(id, (time) => ({ ...time, nome: nome.slice(0, LETRAS_DO_TIME) }))
}

export function escreverJogador(id: TimeId, posicao: number, nome: string): void {
  mudarJogadores(id, (jogadores) => jogadores.with(posicao, nome.slice(0, LETRAS_DO_JOGADOR)))
}

export function adicionarJogador(id: TimeId): void {
  mudarJogadores(id, (jogadores) =>
    jogadores.length < LIMITE_DE_JOGADORES.maximo ? [...jogadores, ''] : jogadores,
  )
}

export function removerJogador(id: TimeId, posicao: number): void {
  mudarJogadores(id, (jogadores) =>
    jogadores.length > LIMITE_DE_JOGADORES.minimo ? jogadores.toSpliced(posicao, 1) : jogadores,
  )
}

/** Campo vazio que sobrou no cadastro não é um jogador. */
export function timesParaJogar(times: NovoTime[]): NovoTime[] {
  return times.map((time) => ({
    ...time,
    jogadores: time.jogadores.filter((jogador) => jogador.trim() !== ''),
  }))
}

function mudar(mudanca: (times: NovoTime[]) => NovoTime[]) {
  useCadastro.setState(({ times }) => ({ times: mudanca(times) }))
}

function mudarTime(id: TimeId, mudanca: (time: NovoTime) => NovoTime) {
  mudar((times) => times.map((time) => (time.id === id ? mudanca(time) : time)))
}

function mudarJogadores(id: TimeId, mudanca: (jogadores: string[]) => string[]) {
  mudarTime(id, (time) => ({ ...time, jogadores: mudanca(time.jogadores) }))
}

function timeVazio(id: TimeId): NovoTime {
  return { id, nome: NOMES[id], jogadores: comCamposMinimos([]) }
}

function comCamposMinimos(jogadores: string[]): string[] {
  const faltam = Math.max(0, LIMITE_DE_JOGADORES.minimo - jogadores.length)
  return [...jogadores, ...Array<string>(faltam).fill('')]
}

function lerTimes(): NovoTime[] {
  const guardados = campo(ler(CHAVE, VERSAO), 'times')
  const times = Array.isArray(guardados) ? guardados.flatMap(aproveitarTime) : []
  const cores = new Set(times.map(({ id }) => id))
  if (cores.size !== times.length || times.length < LIMITE_DE_TIMES.minimo) {
    return [timeVazio('laranja'), timeVazio('azul')]
  }
  return times
}

function aproveitarTime(guardado: unknown): NovoTime[] {
  const id = CORES.find((cor) => cor === campo(guardado, 'id'))
  if (!id) return []

  const nome = campo(guardado, 'nome')
  const jogadores = campo(guardado, 'jogadores')
  const nomes = Array.isArray(jogadores)
    ? jogadores.filter((jogador) => typeof jogador === 'string')
    : []
  return [
    {
      id,
      nome: typeof nome === 'string' ? nome.slice(0, LETRAS_DO_TIME) : NOMES[id],
      jogadores: comCamposMinimos(
        nomes
          .slice(0, LIMITE_DE_JOGADORES.maximo)
          .map((jogador) => jogador.slice(0, LETRAS_DO_JOGADOR)),
      ),
    },
  ]
}

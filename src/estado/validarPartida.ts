import { campo } from '../armazenamento.ts'
import { LIMITE_DE_JOGADORES, LIMITE_DE_TIMES } from '../regras/criarPartida.ts'
import { casaFinal, TABULEIROS } from '../regras/tabuleiros.ts'
import type { Categoria, Fase, Partida, Tamanho, TimeId } from '../regras/tipos.ts'

const TIMES: Record<TimeId, true> = { laranja: true, azul: true, verde: true, rosa: true }
const CATEGORIAS: Record<Categoria, true> = { P: true, O: true, A: true, D: true, L: true, M: true }

/** O que existe em cada fase, como o motor deixa. */
const FASES: Record<Fase, 'rodada' | 'movimento' | 'vencedor' | null> = {
  ordem: null,
  categoria: null,
  carta: 'rodada',
  mimica: 'rodada',
  confirmacao: 'rodada',
  movimento: 'movimento',
  fim: 'vencedor',
}

/** Confere campo por campo o que veio do navegador, para uma partida estragada não travar o jogo. */
export function partidaValida(valor: unknown): valor is Partida {
  const anterior = campo(valor, 'anterior')
  if (anterior === null) return situacaoValida(valor)
  return situacaoValida(valor) && campo(anterior, 'anterior') === null && situacaoValida(anterior)
}

function situacaoValida(valor: unknown): boolean {
  const tamanho = campo(valor, 'tamanho')
  const fase = campo(valor, 'fase')
  if (!chaveDe(TABULEIROS, tamanho) || !chaveDe(FASES, fase)) return false
  if (typeof campo(valor, 'apimentado') !== 'boolean') return false

  const times = campo(valor, 'times')
  if (!listaEntre(times, LIMITE_DE_TIMES)) return false
  if (!times.every((time) => timeValido(time, tamanho))) return false
  const ids = times.map((time) => campo(time, 'id'))
  if (new Set(ids).size !== ids.length || !ids.includes(campo(valor, 'timeDaVez'))) return false

  if (
    !fimLivre(
      times,
      casaFinal(tamanho),
      campo(campo(valor, 'movimento'), 'time') ?? campo(valor, 'vencedor'),
    )
  )
    return false

  const conferir = {
    rodada: (rodada: unknown) => rodadaValida(rodada, ids),
    movimento: (movimento: unknown) => movimentoValido(movimento, times),
    vencedor: (vencedor: unknown) =>
      times.some(
        (time) => campo(time, 'id') === vencedor && campo(time, 'posicao') === casaFinal(tamanho),
      ),
  }
  return Object.entries(conferir).every(([nome, valido]) => {
    const parte = campo(valor, nome)
    return FASES[fase] === nome ? valido(parte) : parte === null
  })
}

/** Só está no Fim quem acabou de chegar, porque chegar vence. */
function fimLivre(times: unknown[], fim: number, chegando: unknown): boolean {
  return times.every((time) => campo(time, 'posicao') !== fim || campo(time, 'id') === chegando)
}

function timeValido(time: unknown, tamanho: Tamanho): boolean {
  const jogadores = campo(time, 'jogadores')
  return (
    chaveDe(TIMES, campo(time, 'id')) &&
    textoPreenchido(campo(time, 'nome')) &&
    listaEntre(jogadores, LIMITE_DE_JOGADORES) &&
    jogadores.every(textoPreenchido) &&
    inteiroEntre(campo(time, 'proximoMimico'), 0, jogadores.length - 1) &&
    inteiroEntre(campo(time, 'posicao'), 0, casaFinal(tamanho))
  )
}

function rodadaValida(rodada: unknown, ids: unknown[]): boolean {
  const tipo = campo(rodada, 'tipo')
  const participantes = campo(rodada, 'participantes')
  return (
    (tipo === 'normal' || tipo === 'todos') &&
    chaveDe(CATEGORIAS, campo(rodada, 'categoria')) &&
    textoPreenchido(campo(rodada, 'palavra')) &&
    inteiroEntre(campo(rodada, 'dado'), 1, 6) &&
    typeof campo(rodada, 'desempate') === 'boolean' &&
    Array.isArray(participantes) &&
    participantes.length > 0 &&
    participantes.every(
      (participante) =>
        ids.includes(campo(participante, 'time')) && textoPreenchido(campo(participante, 'mimico')),
    )
  )
}

function movimentoValido(movimento: unknown, times: unknown[]): boolean {
  const time = times.find((candidato) => campo(candidato, 'id') === campo(movimento, 'time'))
  const de = campo(movimento, 'de')
  const para = campo(movimento, 'para')
  return (
    time !== undefined &&
    inteiroEntre(campo(movimento, 'dado'), 1, 6) &&
    typeof para === 'number' &&
    para === campo(time, 'posicao') &&
    inteiroEntre(de, Math.max(0, para - 6), para - 1)
  )
}

function chaveDe<T extends object>(registro: T, valor: unknown): valor is keyof T {
  return typeof valor === 'string' && Object.hasOwn(registro, valor)
}

function textoPreenchido(valor: unknown): valor is string {
  return typeof valor === 'string' && valor.trim() !== ''
}

function inteiroEntre(valor: unknown, minimo: number, maximo: number): valor is number {
  return Number.isInteger(valor) && (valor as number) >= minimo && (valor as number) <= maximo
}

function listaEntre(
  valor: unknown,
  { minimo, maximo }: { minimo: number; maximo: number },
): valor is unknown[] {
  return Array.isArray(valor) && valor.length >= minimo && valor.length <= maximo
}

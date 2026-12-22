import type { Partida, Tamanho, TimeId } from './tipos.ts'

const MINIMO_DE_TIMES = 2
const MAXIMO_DE_TIMES = 4
const MINIMO_DE_JOGADORES = 2
const MAXIMO_DE_JOGADORES = 8

export interface NovoTime {
  id: TimeId
  nome: string
  jogadores: string[]
}

export interface NovaPartida {
  tamanho: Tamanho
  apimentado: boolean
  times: NovoTime[]
}

export type ErroDePartida =
  | { tipo: 'poucos-times' }
  | { tipo: 'times-demais' }
  | { tipo: 'cor-repetida'; time: TimeId }
  | { tipo: 'time-sem-nome'; time: TimeId }
  | { tipo: 'faltam-jogadores'; time: TimeId; faltam: number }
  | { tipo: 'jogadores-demais'; time: TimeId; sobram: number }
  /** `jogador` é a posição no cadastro, a partir de 0. */
  | { tipo: 'jogador-sem-nome'; time: TimeId; jogador: number }

export type ResultadoDeCriar =
  { ok: true; partida: Partida } | { ok: false; erros: ErroDePartida[] }

export function criarPartida({ tamanho, apimentado, times }: NovaPartida): ResultadoDeCriar {
  const limpos = times.map(({ id, nome, jogadores }) => ({
    id,
    nome: nome.trim(),
    jogadores: jogadores.map((jogador) => jogador.trim()),
  }))

  const erros = [...errosDaLista(limpos), ...limpos.flatMap(errosDoTime)]
  const primeiro = limpos[0]
  if (erros.length > 0 || !primeiro) return { ok: false, erros }

  return {
    ok: true,
    partida: {
      tamanho,
      apimentado,
      times: limpos.map((time) => ({ ...time, proximoMimico: 0, posicao: 0 })),
      timeDaVez: primeiro.id,
      fase: 'ordem',
      rodada: null,
      movimento: null,
      vencedor: null,
      anterior: null,
    },
  }
}

function errosDaLista(times: NovoTime[]): ErroDePartida[] {
  const erros: ErroDePartida[] = []
  if (times.length < MINIMO_DE_TIMES) erros.push({ tipo: 'poucos-times' })
  if (times.length > MAXIMO_DE_TIMES) erros.push({ tipo: 'times-demais' })

  const cores = times.map((time) => time.id)
  const repetidas = new Set(cores.filter((cor, i) => cores.indexOf(cor) !== i))
  for (const time of repetidas) erros.push({ tipo: 'cor-repetida', time })
  return erros
}

function errosDoTime({ id: time, nome, jogadores }: NovoTime): ErroDePartida[] {
  const erros: ErroDePartida[] = []
  if (nome === '') erros.push({ tipo: 'time-sem-nome', time })

  const faltam = MINIMO_DE_JOGADORES - jogadores.length
  if (faltam > 0) erros.push({ tipo: 'faltam-jogadores', time, faltam })
  const sobram = jogadores.length - MAXIMO_DE_JOGADORES
  if (sobram > 0) erros.push({ tipo: 'jogadores-demais', time, sobram })

  jogadores.forEach((jogador, i) => {
    if (jogador === '') erros.push({ tipo: 'jogador-sem-nome', time, jogador: i })
  })
  return erros
}

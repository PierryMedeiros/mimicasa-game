export type TimeId = 'laranja' | 'azul' | 'verde' | 'rosa'
export type Categoria = 'P' | 'O' | 'A' | 'D' | 'L' | 'M'
export type Tamanho = 'completa' | 'media' | 'rapida'
export type TipoDeCasa = 'inicio' | 'comum' | 'todos' | 'escolha' | 'fim'
export type TipoDeRodada = 'normal' | 'todos'
export type Fase = 'ordem' | 'categoria' | 'carta' | 'mimica' | 'confirmacao' | 'movimento' | 'fim'

export interface Time {
  id: TimeId
  nome: string
  jogadores: string[]
  /** Índice, em `jogadores`, de quem faz a próxima mímica do time. */
  proximoMimico: number
  /** Casa do peão. 0 é o Início. */
  posicao: number
}

export interface Participante {
  time: TimeId
  mimico: string
}

/** Nasce quando a categoria e a palavra são definidas. */
export interface Rodada {
  tipo: TipoDeRodada
  categoria: Categoria
  palavra: string
  /** Quem ainda disputa a rodada. No desempate, só os times empatados. */
  participantes: Participante[]
  desempate: boolean
}

export interface Movimento {
  time: TimeId
  dado: number
  de: number
  para: number
}

export interface Partida {
  tamanho: Tamanho
  apimentado: boolean
  /** Na ordem do cadastro, que é também a ordem dos turnos. */
  times: Time[]
  /** Na fase `ordem`, ainda não vale: é só o primeiro time do cadastro. */
  timeDaVez: TimeId
  fase: Fase
  rodada: Rodada | null
  movimento: Movimento | null
  vencedor: TimeId | null
  /** Situação para onde "Desfazer" volta. O `anterior` dela é sempre nulo. */
  anterior: Partida | null
}

export type Acao =
  | { tipo: 'DEFINIR_ORDEM'; primeiro: TimeId }
  | { tipo: 'DEFINIR_CATEGORIA'; categoria: Categoria; palavra: string }
  | { tipo: 'COMECAR' }
  /** Em "Todos jogam", o dado é ignorado: ainda não se sabe quem acertou. */
  | { tipo: 'ACERTOU'; dado: number }
  | { tipo: 'TEMPO_ESGOTADO' }
  /** Na rodada normal, é o "Sim" de "Seu time acertou?". */
  | { tipo: 'CONFIRMAR_TIME'; time: TimeId; dado: number }
  | { tipo: 'CONFIRMAR_EMPATE'; times: TimeId[]; palavra: string }
  /** Na rodada normal, é o "Não" de "Seu time acertou?". */
  | { tipo: 'CONFIRMAR_NINGUEM' }
  | { tipo: 'DESISTIR' }
  | { tipo: 'MOVIMENTO_CONCLUIDO' }
  | { tipo: 'DESFAZER' }

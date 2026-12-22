import type { Acao, Partida, TimeId } from '../../regras/tipos.ts'

/* Enquanto não há carta nem ampulheta, um botão só leva a rodada até o resultado. */

export function acoesDeAcerto(partida: Partida, time: TimeId, dado: number): Acao[] {
  return [...ateAPergunta(partida), { tipo: 'CONFIRMAR_TIME', time, dado }]
}

export function acoesDeErro(partida: Partida): Acao[] {
  return [...ateAPergunta(partida), { tipo: 'CONFIRMAR_NINGUEM' }]
}

function ateAPergunta({ fase }: Partida): Acao[] {
  if (fase === 'confirmacao') return []
  const esgotar: Acao = { tipo: 'TEMPO_ESGOTADO' }
  return fase === 'carta' ? [{ tipo: 'COMECAR' }, esgotar] : [esgotar]
}

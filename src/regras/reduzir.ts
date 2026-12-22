import { buscarTime, mimicosDaRodada, timeDepoisDaVez, tipoDaRodada } from './seletores.ts'
import { casaFinal } from './tabuleiros.ts'
import type { Acao, Partida, TimeId } from './tipos.ts'

type FaseDeVolta = 'carta' | 'confirmacao'

/**
 * Única porta de entrada das regras de `docs/regras.md`.
 * Ação fora de hora ou com valor impossível devolve a mesma partida, sem cópia.
 */
export function reduzir(partida: Partida, acao: Acao): Partida {
  switch (acao.tipo) {
    case 'DEFINIR_ORDEM':
      return definirOrdem(partida, acao.primeiro)
    case 'DEFINIR_CATEGORIA':
      return definirCategoria(partida, acao)
    case 'COMECAR':
      return comecar(partida)
    case 'TEMPO_ESGOTADO':
      return esgotarTempo(partida)
    case 'ACERTOU':
      return acertar(partida)
    case 'CONFIRMAR_TIME':
      return confirmarTime(partida, acao.time)
    case 'CONFIRMAR_EMPATE':
      return confirmarEmpate(partida, acao.times, acao.palavra)
    case 'CONFIRMAR_NINGUEM':
      return confirmarNinguem(partida)
    case 'DESISTIR':
      return desistir(partida)
    case 'MOVIMENTO_CONCLUIDO':
      return concluirMovimento(partida)
    case 'DESFAZER':
      return partida.anterior ?? partida
  }
}

function definirOrdem(partida: Partida, primeiro: TimeId): Partida {
  if (partida.fase !== 'ordem') return partida
  if (!partida.times.some((time) => time.id === primeiro)) return partida
  return { ...partida, timeDaVez: primeiro, fase: 'categoria' }
}

type DefinirCategoria = Extract<Acao, { tipo: 'DEFINIR_CATEGORIA' }>

function definirCategoria(
  partida: Partida,
  { categoria, palavra, dado }: DefinirCategoria,
): Partida {
  if (partida.fase !== 'categoria') return partida
  if (!palavraValida(palavra) || !dadoValido(dado)) return partida
  return {
    ...partida,
    fase: 'carta',
    anterior: null,
    rodada: {
      tipo: tipoDaRodada(partida),
      categoria,
      palavra,
      dado,
      participantes: mimicosDaRodada(partida),
      desempate: false,
    },
  }
}

function comecar(partida: Partida): Partida {
  if (partida.fase !== 'carta') return partida
  return { ...partida, fase: 'mimica', anterior: null }
}

function esgotarTempo(partida: Partida): Partida {
  if (partida.fase !== 'mimica') return partida
  return { ...partida, fase: 'confirmacao' }
}

function acertar(partida: Partida): Partida {
  if (partida.fase !== 'mimica') return partida
  // Em "Todos jogam", ainda é preciso perguntar quem acertou primeiro.
  if (partida.rodada?.tipo === 'todos') return { ...partida, fase: 'confirmacao' }
  return vencerRodada(partida, partida.timeDaVez)
}

function confirmarTime(partida: Partida, time: TimeId): Partida {
  if (partida.fase !== 'confirmacao' || !disputa(partida, time)) return partida
  return vencerRodada(partida, time)
}

function confirmarEmpate(partida: Partida, times: TimeId[], palavra: string): Partida {
  const { fase, rodada } = partida
  if (fase !== 'confirmacao' || rodada?.tipo !== 'todos' || !palavraValida(palavra)) return partida

  const empatados = rodada.participantes.filter(({ time }) => times.includes(time))
  if (empatados.length < 2 || empatados.length !== times.length) return partida
  return {
    ...partida,
    fase: 'carta',
    anterior: voltarPara('confirmacao', partida),
    rodada: { ...rodada, palavra, participantes: empatados, desempate: true },
  }
}

function confirmarNinguem(partida: Partida): Partida {
  if (partida.fase !== 'confirmacao') return partida
  return perderRodada(partida, 'confirmacao')
}

function desistir(partida: Partida): Partida {
  if (partida.fase !== 'carta' && partida.fase !== 'mimica') return partida
  return perderRodada(partida, 'carta')
}

function concluirMovimento(partida: Partida): Partida {
  if (partida.fase !== 'movimento') return partida
  return { ...partida, fase: 'categoria', movimento: null }
}

/** O vencedor fica com a vez. Fora do Fim, ele anda. No Fim, só vence se a vez já era dele. */
function vencerRodada(partida: Partida, vencedor: TimeId): Partida {
  if (!partida.rodada) return partida
  const { dado } = partida.rodada
  const encerrada = { ...encerrarRodada(partida, 'confirmacao'), timeDaVez: vencedor }
  const fim = casaFinal(partida.tamanho)
  const de = buscarTime(partida, vencedor).posicao

  if (de === fim) {
    return vencedor === partida.timeDaVez
      ? { ...encerrada, fase: 'fim', vencedor }
      : { ...encerrada, fase: 'categoria' }
  }

  // O que sobra do dado depois do Fim é ignorado.
  const para = Math.min(de + dado, fim)
  return {
    ...encerrada,
    times: encerrada.times.map((time) =>
      time.id === vencedor ? { ...time, posicao: para } : time,
    ),
    fase: 'movimento',
    movimento: { time: vencedor, dado, de, para },
  }
}

/** Ninguém anda, e a vez passa para depois do time da vez. */
function perderRodada(partida: Partida, volta: FaseDeVolta): Partida {
  return {
    ...encerrarRodada(partida, volta),
    timeDaVez: timeDepoisDaVez(partida).id,
    fase: 'categoria',
  }
}

/** Troca o mímico de cada time que atuou, guarda a carta e deixa o resultado pronto para desfazer. */
function encerrarRodada(partida: Partida, volta: FaseDeVolta): Partida {
  const atuou = (id: TimeId) => partida.rodada?.tipo === 'todos' || id === partida.timeDaVez
  return {
    ...partida,
    times: partida.times.map((time) =>
      atuou(time.id)
        ? { ...time, proximoMimico: (time.proximoMimico + 1) % time.jogadores.length }
        : time,
    ),
    rodada: null,
    anterior: voltarPara(volta, partida),
  }
}

/** Situação que "Desfazer" devolve. Sem o `anterior` dela, porque só há um nível. */
function voltarPara(fase: FaseDeVolta, partida: Partida): Partida {
  return { ...partida, fase, anterior: null }
}

function disputa(partida: Partida, id: TimeId): boolean {
  return mimicosDaRodada(partida).some(({ time }) => time === id)
}

function dadoValido(dado: number): boolean {
  return Number.isInteger(dado) && dado >= 1 && dado <= 6
}

function palavraValida(palavra: string): boolean {
  return palavra.trim() !== ''
}

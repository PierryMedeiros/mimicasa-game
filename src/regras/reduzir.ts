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

/** Quem chega ao Fim vence na hora. */
function concluirMovimento(partida: Partida): Partida {
  const { movimento } = partida
  if (partida.fase !== 'movimento' || !movimento) return partida
  return movimento.para === casaFinal(partida.tamanho)
    ? { ...partida, fase: 'fim', movimento: null, vencedor: movimento.time }
    : { ...partida, fase: 'categoria', movimento: null }
}

/** Quem acertou anda. O que sobra do dado depois do Fim é ignorado. */
function vencerRodada(partida: Partida, time: TimeId): Partida {
  if (!partida.rodada) return partida
  const { dado } = partida.rodada
  const de = buscarTime(partida, time).posicao
  const para = Math.min(de + dado, casaFinal(partida.tamanho))
  const encerrada = encerrarRodada(partida, 'confirmacao')
  return {
    ...encerrada,
    times: encerrada.times.map((outro) =>
      outro.id === time ? { ...outro, posicao: para } : outro,
    ),
    fase: 'movimento',
    movimento: { time, dado, de, para },
  }
}

/** Ninguém anda. */
function perderRodada(partida: Partida, volta: FaseDeVolta): Partida {
  return { ...encerrarRodada(partida, volta), fase: 'categoria' }
}

/**
 * Passa a vez para o próximo time, com acerto ou erro, e troca o mímico de cada time que atuou.
 * Guarda a carta e deixa o resultado pronto para desfazer.
 */
function encerrarRodada(partida: Partida, volta: FaseDeVolta): Partida {
  const atuou = (id: TimeId) => partida.rodada?.tipo === 'todos' || id === partida.timeDaVez
  return {
    ...partida,
    times: partida.times.map((time) =>
      atuou(time.id)
        ? { ...time, proximoMimico: (time.proximoMimico + 1) % time.jogadores.length }
        : time,
    ),
    timeDaVez: timeDepoisDaVez(partida).id,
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

import { LIMITE_DE_TIMES, type ErroDePartida } from '../../regras/criarPartida.ts'

/** Diz o que fazer, em poucas palavras: aparece no rodapé do cartão do time. */
export function mensagemDoErro(erro: ErroDePartida): string {
  switch (erro.tipo) {
    case 'poucos-times':
      return 'Adicione mais um time'
    case 'times-demais':
      return `Remova um time: o limite é ${LIMITE_DE_TIMES.maximo}`
    case 'cor-repetida':
      return 'Há dois times com esta cor'
    case 'time-sem-nome':
      return 'Dê um nome ao time'
    case 'faltam-jogadores':
      return erro.faltam === 1 ? 'Falta 1 jogador' : `Faltam ${erro.faltam} jogadores`
    case 'jogadores-demais':
      return erro.sobram === 1 ? 'Remova 1 jogador' : `Remova ${erro.sobram} jogadores`
    case 'jogador-sem-nome':
      return 'Dê um nome a cada jogador'
  }
}

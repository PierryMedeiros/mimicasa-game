import type { ControleDosAtalhos } from './contexto.ts'
import { bloqueado } from './regras.ts'

type Teclas = Map<string, () => void>

/** Vive fora do React: mudar um atalho não precisa redesenhar nada. */
export function criarCentral() {
  /** Só a última recebe as teclas. A primeira é a das telas, e as outras se abrem por cima. */
  const camadas: Teclas[] = []
  let bloqueio = -Infinity

  function criarCamada() {
    const teclas: Teclas = new Map()
    const controle: ControleDosAtalhos = {
      ligar(tecla, acao) {
        teclas.set(tecla, acao)
        return () => {
          if (teclas.get(tecla) === acao) teclas.delete(tecla)
        }
      },
      bloquear() {
        bloqueio = performance.now()
      },
      criarCamada,
    }
    return {
      controle,
      abrir() {
        camadas.push(teclas)
        return () => {
          camadas.splice(camadas.indexOf(teclas), 1)
        }
      },
    }
  }

  const base = criarCamada()
  base.abrir()
  return {
    controle: base.controle,
    acaoDe: (tecla: string) => camadas.at(-1)?.get(tecla),
    bloqueada: () => bloqueado(bloqueio, performance.now()),
  }
}

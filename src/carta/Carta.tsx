import { useState, useSyncExternalStore, type CSSProperties } from 'react'
import { NOMES_DAS_CATEGORIAS } from '../palavras/categorias.ts'
import estilos from './Carta.module.css'
import { decodificar, type Carta as DadosDaCarta } from './codigo.ts'
import { codigoNoEndereco } from './endereco.ts'
import { larguraDoMaiorTrecho } from './tamanho.ts'

const GOMOS = [0, 1, 2, 3, 4, 5]

function ouvirEndereco(avisar: () => void) {
  window.addEventListener('hashchange', avisar)
  return () => window.removeEventListener('hashchange', avisar)
}

function codigoAtual() {
  return codigoNoEndereco(window.location.hash) ?? ''
}

/** Página que o celular abre ao ler o QR code. Não carrega nada do jogo. */
export function Carta() {
  // O celular pode reaproveitar a aba ao ler o código da rodada seguinte.
  const codigo = useSyncExternalStore(ouvirEndereco, codigoAtual)
  const carta = decodificar(codigo)

  return (
    <div className={estilos.pagina}>
      <svg
        className={estilos.sanefa}
        viewBox="0 0 390 48"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {GOMOS.map((i) => (
          <path
            key={i}
            d={`M${i * 65} 0h65v22a32.5 26 0 0 1-65 0z`}
            fill={i % 2 === 0 ? 'var(--cortina)' : 'var(--cortina-escura)'}
          />
        ))}
      </svg>
      {carta ? (
        // Cada carta começa escondida.
        <Palavra key={codigo} {...carta} />
      ) : (
        <main className={estilos.conteudo}>
          <p className={estilos.erro}>Esta carta não abriu. Leia o QR code da TV de novo.</p>
        </main>
      )}
    </div>
  )
}

function Palavra({ categoria, palavra }: DadosDaCarta) {
  const [aberta, setAberta] = useState(false)

  return (
    <main className={estilos.conteudo}>
      <h1 className={estilos.titulo}>Sua palavra</h1>
      <p className={estilos.categoria}>
        <span className={estilos.letra} aria-hidden="true">
          {categoria}
        </span>
        {NOMES_DAS_CATEGORIAS[categoria]}
      </p>
      <div className={estilos.carta} aria-live="polite">
        {aberta ? (
          <p
            className={estilos.palavra}
            style={{ '--largura': larguraDoMaiorTrecho(palavra) } as CSSProperties}
          >
            {palavra}
          </p>
        ) : (
          <p className={estilos.escondida} aria-label="Palavra escondida">
            ?
          </p>
        )}
      </div>
      <button type="button" className={estilos.botao} onClick={() => setAberta(!aberta)}>
        {aberta ? 'Esconder palavra' : 'Mostrar palavra'}
      </button>
      <p className={estilos.regras}>
        Sem falar, sem fazer sons, sem soletrar e sem apontar para objetos.
      </p>
    </main>
  )
}

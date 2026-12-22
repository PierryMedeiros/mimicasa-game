export function alternarTelaCheia(): void {
  const pedido = document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen()
  // O navegador pode recusar. O jogo segue igual na janela.
  pedido.catch(() => {})
}

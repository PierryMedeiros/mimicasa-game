/**
 * Na mímica, ninguém mexe no notebook, e a tela poderia apagar. Só funciona em `https`, e o
 * navegador pode recusar: aí vale a configuração do computador. Devolve como soltar.
 */
export function manterTelaAcesa(): () => void {
  if (!('wakeLock' in navigator)) return () => {}
  let trava: WakeLockSentinel | null = null
  let naPartida = true

  async function pedir() {
    if (document.visibilityState !== 'visible' || (trava && !trava.released)) return
    try {
      const nova = await navigator.wakeLock.request('screen')
      if (naPartida) trava = nova
      else await nova.release()
    } catch {
      // Sem a trava, o jogo segue igual.
    }
  }

  void pedir()
  // O navegador solta a trava quando a aba é escondida.
  document.addEventListener('visibilitychange', pedir)
  return () => {
    naPartida = false
    document.removeEventListener('visibilitychange', pedir)
    trava?.release().catch(() => {})
  }
}

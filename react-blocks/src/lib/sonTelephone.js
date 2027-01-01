// Sur iPhone et iPad, un son fabriqué par la page (Web Audio) est traité comme un bruitage : le bouton « silencieux » le coupe
// en entier, voix comprises. Un film doit sonner comme une vidéo. Deux moyens, ensemble, pour toutes les versions d'iOS :
// - navigator.audioSession (iOS 16.4 et plus) : la page déclare qu'elle « joue » ;
// - un lecteur <audio> muet en boucle : tant qu'il tourne, l'iPhone range tout le son de la page avec les vidéos.
// À appeler dans le toucher qui lance le film. Rend la fonction qui remet tout comme avant.
const estIOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

// Une demi-seconde de silence, en WAV (8 kHz, 8 bits, mono : 128 = zéro).
export function wavMuet(n = 4000, fréquence = 8000) {
  const o = new Uint8Array(44 + n).fill(128), v = new DataView(o.buffer), texte = (p, t) => { for (let i = 0; i < t.length; i++) o[p + i] = t.charCodeAt(i) }
  texte(0, 'RIFF'); v.setUint32(4, 36 + n, true); texte(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true)
  v.setUint32(24, fréquence, true); v.setUint32(28, fréquence, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); texte(36, 'data'); v.setUint32(40, n, true)
  return o
}

let lecteur = null, demandes = 0
const session = type => { try { if (navigator.audioSession) navigator.audioSession.type = type } catch { /* navigateur plus ancien */ } }
const relancer = () => {
  if (!demandes || !lecteur) return
  if (document.hidden) lecteur.pause(); else lecteur.play().catch(() => {}) // page quittée : rien ne doit tourner en fond
}
export function sonnerCommeUneVidéo() {
  demandes++
  session('playback')
  if (estIOS()) {
    if (!lecteur) {
      lecteur = new Audio(URL.createObjectURL(new Blob([wavMuet()], { type: 'audio/wav' })))
      lecteur.loop = true; lecteur.preload = 'auto'; lecteur.setAttribute('playsinline', '')
      document.addEventListener('visibilitychange', relancer)
    }
    relancer()
  }
  let rendu = false
  return () => {
    if (rendu) return
    rendu = true
    if (--demandes > 0) return
    lecteur?.pause(); session('auto')
  }
}

// Après un appel, un écran verrouillé ou un casque débranché, l'iPhone endort le son de la page : il repart au retour ou au
// prochain toucher. `actif` dit si le son doit tourner. Rend la fonction qui arrête la surveillance.
export function garderÉveillé(ctx, actif) {
  const réveiller = () => { if (actif() && !document.hidden && ctx.state !== 'running' && ctx.state !== 'closed') ctx.resume?.()?.catch?.(() => {}) }
  ctx.addEventListener?.('statechange', réveiller)
  document.addEventListener('visibilitychange', réveiller)
  for (const g of ['touchend', 'click']) document.addEventListener(g, réveiller, true)
  return () => { ctx.removeEventListener?.('statechange', réveiller); document.removeEventListener('visibilitychange', réveiller); for (const g of ['touchend', 'click']) document.removeEventListener(g, réveiller, true) }
}

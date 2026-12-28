// Une piste sonore : une liste de fichiers MP3 joués à la suite, en boucle, par deux lecteurs qui se relaient. Le Timer en a deux, la
// musique et l'ambiance, qui jouent ensemble. Le volume est mis dans le son lui-même quand le téléphone ne permet pas de le régler.
import { atténuer, courbe, cransPour, estMp3 } from './volumeMp3.js'

const mémoire = new Map() // fichier → octets : revenir à un son déjà entendu est immédiat (les derniers, jusqu'à 24 Mo)
const enRoute = new Map() // fichier → { promesse, contrôle } : demandé deux fois, il n'est téléchargé qu'une fois
export function télécharger(fichier) {
  if (mémoire.has(fichier)) { const o = mémoire.get(fichier); mémoire.delete(fichier); mémoire.set(fichier, o); return Promise.resolve(o) }
  if (!enRoute.has(fichier)) { const contrôle = new AbortController(), promesse = chercher(fichier, contrôle.signal).finally(() => { if (enRoute.get(fichier)?.contrôle === contrôle) enRoute.delete(fichier) }); enRoute.set(fichier, { promesse, contrôle }) }
  return enRoute.get(fichier).promesse
}
// On a changé d'avis : ce qui se chargeait pour rien laisse toute la place au son qu'on attend.
const abandonner = fichiers => { for (const f of fichiers) { enRoute.get(f)?.contrôle.abort(); enRoute.delete(f) } }
async function chercher(fichier, signal) {
  const r = await fetch(`${import.meta.env.BASE_URL}sons/${fichier}.mp3`, { signal })
  if (!r.ok) throw new Error('introuvable')
  const o = new Uint8Array(await r.arrayBuffer())
  if (!estMp3(o)) throw new Error('illisible') // hors ligne, une page peut arriver à la place du son
  mémoire.set(fichier, o)
  for (const f of mémoire.keys()) { if ([...mémoire.values()].reduce((n, x) => n + x.length, 0) < 24e6) break; mémoire.delete(f) }
  return o
}
export const adresseMp3 = o => URL.createObjectURL(new Blob([o], { type: 'audio/mpeg' }))
export const jouer = a => { try { return a.play() || Promise.resolve() } catch (e) { return Promise.reject(e) } }

// `relais` : secondes pendant lesquelles deux fichiers se chevauchent (les ambiances ont un fondu aux deux bouts).
export function créerCanal(lecteurs, { volumeDirect, relais = 0 }) {
  let voulu = null, fichiers = [], prêt = false, rang = 0, actif = 0, volume = .5, jeton = 0, volumeChangé = false, sort = null, suite = null, départ = null
  const autre = () => 1 - actif, suivant = () => (rang + 1) % fichiers.length
  function mettre(k, octets, fichier) {
    const l = lecteurs[k], vieux = l.src
    l.src = adresseMp3(volumeDirect ? octets : atténuer(octets, cransPour(volume))); l.muted = false; l.loop = fichiers.length === 1; l.fichier = fichier
    if (volumeDirect) l.volume = courbe(volume)
    if (vieux?.startsWith('blob:') && !l.vide) setTimeout(() => URL.revokeObjectURL(vieux), 4000)
    l.vide = false
  }
  // Le lecteur qui attend reçoit déjà la suite : pas de trou entre deux morceaux.
  async function préparerSuite(moi) {
    const f = fichiers[suivant()]
    try { const o = await télécharger(f); if (moi === jeton) mettre(autre(), o, f) } catch { /* sans réseau : le morceau en cours recommencera */ }
  }
  async function lancer(départ = 0) {
    const moi = jeton, o = await télécharger(fichiers[rang])
    if (moi !== jeton) return
    lecteurs[autre()].pause(); clearTimeout(sort); clearTimeout(suite); mettre(actif, o, fichiers[rang]); volumeChangé = false; prêt = true
    const l = lecteurs[actif]
    if (départ > 0) l.addEventListener('loadedmetadata', () => { try { l.currentTime = départ } catch { /* début du morceau */ } }, { once: true })
    // le morceau suivant attend un peu : on essaie peut-être plusieurs musiques
    if (fichiers.length > 1) suite = setTimeout(préparerSuite, 6000, moi); else préparerSuite(moi)
    await jouer(l)
  }
  function passer() {
    const k = autre(), l = lecteurs[k], vieux = lecteurs[actif], moi = jeton
    if (l.fichier !== fichiers[suivant()]) { if (vieux.ended) { vieux.currentTime = 0; jouer(vieux).catch(() => {}) } préparerSuite(moi); return }
    try { l.currentTime = 0 } catch { /* pas encore chargé */ }
    actif = k; rang = suivant(); jouer(l).catch(() => {})
    // le précédent finit son fondu, puis reçoit la suite
    clearTimeout(sort); sort = setTimeout(() => { if (moi !== jeton) return; vieux.pause(); if (fichiers.length > 2) préparerSuite(moi) }, (relais + .4) * 1000)
  }
  lecteurs.forEach((l, k) => {
    l.addEventListener('timeupdate', () => { if (prêt && k === actif && !l.paused && l.duration > 0 && l.currentTime > l.duration - relais - .25 && lecteurs[autre()].paused) passer() })
    l.addEventListener('ended', () => { if (prêt && k === actif) passer() }) // page endormie : le relais ci-dessus n'a pas eu lieu
  })
  const couper = () => { jeton++; clearTimeout(sort); clearTimeout(suite); abandonner(fichiers); lecteurs.forEach(l => l.pause()) }
  const arrêter = () => { couper(); voulu = null; prêt = false; rang = 0 }
  return {
    arrêter,
    suspendre() { couper(); if (!prêt) voulu = null },
    // Rend faux si le son n'a pas pu être chargé. Le même son demandé deux fois continue ; après une pause, il reprend où il en était.
    async jouer(nom, liste, v) {
      if (v != null) volume = v
      if (!liste.length) { arrêter(); return true }
      const l = lecteurs[actif]
      if (voulu === nom && prêt) {
        if (l.paused) { if (volumeChangé) await lancer(l.currentTime).catch(() => {}); else { const moi = jeton; jouer(l).catch(() => {}); if (lecteurs[autre()].fichier !== liste[suivant()]) préparerSuite(moi) } }
        return true
      }
      if (voulu === nom) return départ // déjà en route
      arrêter(); voulu = nom; fichiers = liste; rang = Math.floor(Math.random() * liste.length) // pas toujours le même début
      const moi = jeton
      départ = lancer().then(() => true, e => {
        if (moi !== jeton) return true // autre choix, pause ou arrêt entre-temps
        if (e?.name === 'NotAllowedError' || e?.name === 'AbortError') return true // il manque un toucher : on réessaiera
        voulu = null; prêt = false
        return false
      })
      return départ
    },
    volume(v, fini = true) {
      volume = v
      if (volumeDirect) { for (const l of lecteurs) l.volume = courbe(v); return }
      if (!fini || !prêt) return // en cours de chargement : il prendra ce volume
      const l = lecteurs[actif]
      if (l.paused) volumeChangé = true; else { jeton++; lancer(l.currentTime).catch(() => {}) }
    },
  }
}

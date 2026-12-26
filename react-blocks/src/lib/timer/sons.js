// Jouer les sons du minuteur. Trois règles de l'iPhone décident de tout ici :
// - rien ne sonne sans un premier toucher : déverrouiller() est appelé dans le geste qui allume la bougie ;
// - un lecteur <audio> sonne même quand le téléphone est en mode silencieux et continue si l'on change d'app, un son fabriqué
//   en direct non : tout passe donc par des lecteurs ;
// - une page ne peut pas régler le volume d'un lecteur : il est mis dans le son lui-même.
import { annoncerTexte, bip, déverrouillerAudio } from '../texteFormate'
import { FRÉQUENCE } from './dsp.js'
import { SONNERIES, enWav, entiers, fabriquerSonnerie } from './sonneries.js'

export { SONNERIES }
export const AMBIANCES = ['silence', 'pluie', 'cafe', 'vagues', 'feu', 'foret']
export const NOMS = { silence: 'Silence', pluie: 'Pluie', cafe: 'Café', vagues: 'Vagues', feu: 'Feu', foret: 'Forêt', gong: 'Gong', cloche: 'Cloche', oiseaux: 'Oiseaux', bip: 'Bip' }
const FONDU = 3 // secondes pendant lesquelles deux copies de l'ambiance se relaient

const audio = typeof Audio !== 'undefined'
const lecteur = () => { const a = new Audio(); a.preload = 'auto'; return a }
const lecteurs = audio ? { a: lecteur(), b: lecteur(), sonnerie: lecteur() } : null
// Ailleurs que sur iPhone, le volume d'un lecteur se règle en direct.
const volumeDirect = (() => { if (!audio) return false; const a = new Audio(); a.volume = .5; return a.volume === .5 })()
const courbe = v => Math.max(0, Math.min(1, v)) ** 1.6 // l'oreille ne compte pas comme un curseur
const adresse = son => URL.createObjectURL(new Blob([son], { type: 'audio/wav' }))
const jouer = a => { try { return a.play() || Promise.resolve() } catch (e) { return Promise.reject(e) } }

let muet = null, déverrouillé = false
export function déverrouiller() {
  déverrouillerAudio()
  if (déverrouillé || !lecteurs) return
  déverrouillé = true
  muet ||= adresse(enWav(new Int16Array(FRÉQUENCE / 5)))
  // en sourdine : débloquer les lecteurs ne doit pas couper la musique d'une autre app
  for (const l of Object.values(lecteurs)) if (l.paused && !l.src) { l.muted = true; l.src = muet; jouer(l).catch(e => { if (e?.name !== 'AbortError') { déverrouillé = false; l.removeAttribute('src') } }) }
}

// ---------- ambiance ----------
// `voulue` : celle qu'on a demandée. `chargée` : celle qui est dans les lecteurs. `actif` : le lecteur qu'on entend.
let voulue = null, chargée = null, volume = .5, jeton = 0, actif = null, durée = 0, maître = null, relais = null, volumeChangé = false
const sonsPrêts = new Map() // nom → échantillons : revenir à une ambiance déjà entendue est immédiat (les deux dernières)

async function charger(nom) {
  if (sonsPrêts.has(nom)) return sonsPrêts.get(nom)
  const r = await fetch(`${import.meta.env.BASE_URL}sons/${nom}.mp3`)
  if (!r.ok) throw new Error('introuvable')
  const Contexte = window.OfflineAudioContext || window.webkitOfflineAudioContext, brut = await r.arrayBuffer(), c = new Contexte(2, 1, FRÉQUENCE)
  const son = await new Promise((oui, non) => { const p = c.decodeAudioData(brut, oui, non); p?.then?.(oui, non) })
  const s = { canaux: Math.min(2, son.numberOfChannels), durée: son.duration, données: entiers([son.getChannelData(0), son.getChannelData(Math.min(1, son.numberOfChannels - 1))]) }
  if (sonsPrêts.size > 1) sonsPrêts.delete(sonsPrêts.keys().next().value)
  sonsPrêts.set(nom, s)
  return s
}
const libérer = u => { if (u && u !== muet) setTimeout(() => URL.revokeObjectURL(u), 4000) }
function préparer(départ) {
  const { a, b } = lecteurs, vieux = a.src, neuf = adresse(enWav(maître.données, { volume: volumeDirect ? 1 : courbe(volume), fondu: FONDU }))
  a.pause(); b.pause(); relais = null; volumeChangé = false
  for (const l of [a, b]) { l.src = neuf; l.loop = true; l.muted = false; if (volumeDirect) l.volume = courbe(volume) }
  if (vieux.startsWith('blob:')) libérer(vieux)
  actif = a
  if (départ > 0) a.addEventListener('loadedmetadata', () => { if (a.src === neuf) a.currentTime = départ }, { once: true })
  return jouer(a)
}
// La copie qui finit laisse la place à l'autre : pas de trou dans la pluie. (Si la page dort, le lecteur boucle seul.)
function surveiller() {
  if (!actif || !durée) return
  const autre = actif === lecteurs.a ? lecteurs.b : lecteurs.a
  if (actif.currentTime > durée - FONDU - .2 && autre.paused) { try { autre.currentTime = 0 } catch { /* pas encore chargé */ } jouer(autre).catch(() => {}); relais = actif; actif = autre } else if (relais && actif.currentTime > FONDU + .3) { if (!relais.paused) relais.pause(); relais = null }
}
const couper = () => { jeton++; lecteurs?.a.pause(); lecteurs?.b.pause(); relais = null }
export async function ambiance(nom, v = volume) {
  volume = v
  if (!lecteurs) return true
  if (!nom || nom === 'silence') { arrêterAmbiance(); return true }
  if (voulue === nom && chargée === nom) { if (actif.paused) await (volumeChangé ? préparer(actif.currentTime) : jouer(actif)).catch(() => {}); return true }
  if (voulue === nom) return true // déjà en route
  couper(); voulue = nom
  const moi = jeton
  try {
    const s = await charger(nom)
    if (moi !== jeton) return true // autre choix, pause ou arrêt entre-temps
    maître = s; durée = s.durée; chargée = nom
    await préparer(0)
    return true
  } catch (e) {
    if (moi !== jeton) return true
    voulue = null
    return e?.name === 'NotAllowedError' || e?.name === 'AbortError' // il manque un toucher : on réessaiera. Sinon, le son est absent
  }
}
export function réglerVolume(v, fini = true) {
  volume = v
  if (volumeDirect) { if (lecteurs) lecteurs.a.volume = lecteurs.b.volume = courbe(v); return }
  if (!fini || chargée !== voulue || !actif) return // en cours de chargement : elle prendra ce volume
  if (actif.paused) volumeChangé = true; else préparer(actif.currentTime).catch(() => {})
}
export function suspendreAmbiance() { couper(); if (chargée !== voulue) voulue = null }
export function arrêterAmbiance() { couper(); voulue = chargée = actif = maître = null }
export const ambianceJoue = () => !!actif && !actif.paused
if (lecteurs) for (const l of [lecteurs.a, lecteurs.b]) l.addEventListener('timeupdate', surveiller)

// ---------- sonnerie ----------
const prêtes = new Map()
export const préparerSonnerie = nom => { if (!prêtes.has(nom)) prêtes.set(nom, adresse(enWav(entiers(fabriquerSonnerie(nom))))); return prêtes.get(nom) }
let finSonnerie = null, secours = null, prévenirFin = null
export function arrêterSonnerie() {
  clearTimeout(finSonnerie); clearInterval(secours); finSonnerie = secours = null; prévenirFin?.(); prévenirFin = null
  if (lecteurs && !lecteurs.sonnerie.paused) lecteurs.sonnerie.pause()
  if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(0)
}
// `longtemps` : jusqu'à une minute (fin de séance). Sinon un seul coup (essai, ou séance finie pendant que le téléphone dormait).
export function sonner(nom, longtemps = true, auSilence = null) {
  arrêterSonnerie()
  if (longtemps) { finSonnerie = setTimeout(arrêterSonnerie, 60e3); prévenirFin = auSilence }
  const vibrer = () => { if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.([300, 150, 300]) }
  if (longtemps) { vibrer(); secours = setInterval(vibrer, 1000) }
  // le lecteur refuse (aucun toucher depuis l'ouverture) : les bips d'avant, s'ils passent
  const bips = () => { clearInterval(secours); const coup = () => { bip(988, .18); setTimeout(() => bip(988, .18), 260); vibrer() }; coup(); if (longtemps) secours = setInterval(coup, 1000) }
  if (!lecteurs) return bips()
  const l = lecteurs.sonnerie
  l.src = préparerSonnerie(nom); l.loop = longtemps; l.muted = false
  jouer(l).catch(e => { if (e?.name !== 'AbortError') bips() })
}

// ---------- voix ----------
const PHRASES = { cinq: 'Il reste cinq minutes.', moitié: 'Tu es à mi-chemin.' }
export const annoncer = quoi => annoncerTexte(quoi.map(q => PHRASES[q]).join(' '))

// Jouer les sons du minuteur. Trois règles de l'iPhone décident de tout ici :
// - rien ne sonne sans un premier toucher : déverrouiller() est appelé dans le geste qui allume la bougie ;
// - un lecteur <audio> sonne même quand le téléphone est en mode silencieux et continue si l'on change d'app, un son fabriqué
//   en direct non : tout passe donc par des lecteurs ;
// - une page ne peut pas régler le volume d'un lecteur : il est mis dans le son lui-même (volumeMp3.js).
import { annoncerTexte, bip, déverrouillerAudio } from '../texteFormate'
import { adresseMp3, créerCanal, jouer, télécharger } from './canal.js'
import { FINS, PHRASES, fichierVoix, pistesDe } from './catalogue.js'
import { FRÉQUENCE } from './dsp.js'
import { enWav, entiers, fabriquerSonnerie } from './sonneries.js'

const audio = typeof Audio !== 'undefined'
const lecteur = () => { const a = new Audio(); a.preload = 'auto'; return a }
const lecteurs = audio ? { m1: lecteur(), m2: lecteur(), a1: lecteur(), a2: lecteur(), voix: lecteur(), sonnerie: lecteur() } : null
// Ailleurs que sur iPhone, le volume d'un lecteur se règle en direct.
const volumeDirect = (() => { if (!audio) return false; const a = new Audio(); a.volume = .5; return a.volume === .5 })()
const adresseWav = son => URL.createObjectURL(new Blob([son], { type: 'audio/wav' }))

let muet = null, déverrouillé = false
export function déverrouiller() {
  déverrouillerAudio()
  if (déverrouillé || !lecteurs) return
  déverrouillé = true
  muet ||= adresseWav(enWav(new Int16Array(FRÉQUENCE / 5)))
  // en sourdine : débloquer les lecteurs ne doit pas couper la musique d'une autre app
  for (const l of Object.values(lecteurs)) if (l.paused && !l.src) { l.muted = true; l.vide = true; l.src = muet; jouer(l).catch(e => { if (e?.name !== 'AbortError') { déverrouillé = false; l.removeAttribute('src') } }) }
}

// ---------- pendant la séance ----------
const musique = audio && créerCanal([lecteurs.m1, lecteurs.m2], { volumeDirect }), ambiance = audio && créerCanal([lecteurs.a1, lecteurs.a2], { volumeDirect, relais: 3 })
let demande = 0, surAttente = () => {}
export const suivreAttente = f => { surAttente = f } // appelée avec vrai quand un son tarde à venir, puis avec faux
// La musique et l'ambiance choisies, ensemble. Rend faux si l'une des deux n'a pas pu être chargée.
export async function accompagner(s) {
  if (!audio) return true
  const moi = ++demande, minuterie = setTimeout(() => { if (moi === demande) surAttente(true) }, 350)
  try { return await lancerLesDeux(s) } finally { clearTimeout(minuterie); if (moi === demande) surAttente(false) }
}
async function lancerLesDeux(s) {
  return (await Promise.all([musique.jouer(s.musique, pistesDe(s.musique), s.volumeMusique), ambiance.jouer(s.ambiance, s.ambiance === 'silence' ? [] : [`ambiances/${s.ambiance}`], s.volume)])).every(Boolean)
}
export function suspendre() { if (audio) { musique.suspendre(); ambiance.suspendre() } }
export function arrêter() { if (audio) { musique.arrêter(); ambiance.arrêter() } }
export const réglerVolume = (quoi, v, fini) => { if (audio) (quoi === 'volumeMusique' ? musique : ambiance).volume(v, fini) }

// ---------- sonnerie de fin ----------
const prêtes = new Map(), SECOURS = 'cloche' // calculée dans l'app : une fin de séance ne peut pas manquer, même sans réseau
const calculée = nom => { if (!prêtes.has(nom)) prêtes.set(nom, adresseWav(enWav(entiers(fabriquerSonnerie(nom))))); return prêtes.get(nom) }
const phraseDe = nom => FINS.find(f => f.id === nom)?.phrase
export async function préparerSonnerie(nom) {
  if (!phraseDe(nom)) return calculée(nom)
  if (!prêtes.has(nom)) { try { const o = await télécharger(`fins/${nom}`); if (!prêtes.has(nom)) prêtes.set(nom, adresseMp3(o)) } catch { calculée(SECOURS) } }
  return prêtes.get(nom)
}
let finSonnerie = null, secours = null, prévenirFin = null, essai = 0
export function arrêterSonnerie() {
  essai++; clearTimeout(finSonnerie); clearInterval(secours); finSonnerie = secours = null; prévenirFin?.(); prévenirFin = null
  if (lecteurs && !lecteurs.sonnerie.paused) lecteurs.sonnerie.pause()
  if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(0)
}
// `longtemps` : jusqu'à une minute, en montant doucement (fin de séance). Sinon une seule phrase (essai, ou séance finie pendant que le
// téléphone dormait).
export function sonner(nom, longtemps = true, auSilence = null) {
  arrêterSonnerie()
  if (longtemps) { finSonnerie = setTimeout(arrêterSonnerie, 60e3); prévenirFin = auSilence }
  const vibrer = () => { if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.([300, 150, 300]) }
  if (longtemps) { vibrer(); secours = setInterval(vibrer, 1000) }
  // le lecteur refuse (aucun toucher depuis l'ouverture) : les bips d'avant, s'ils passent
  const bips = () => { clearInterval(secours); const coup = () => { bip(988, .18); setTimeout(() => bip(988, .18), 260); vibrer() }; coup(); if (longtemps) secours = setInterval(coup, 1000) }
  if (!lecteurs) return bips()
  const l = lecteurs.sonnerie, phrase = phraseDe(nom), moi = essai
  const partir = (src, musicale) => {
    l.src = src; l.loop = longtemps; l.muted = false; l.vide = false; l.fichier = musicale ? `fins/${nom}` : 'calculée'
    if (musicale && !longtemps) { // une phrase du milieu, à pleine voix
      l.addEventListener('loadedmetadata', () => { try { l.currentTime = phrase * 4 } catch { /* depuis le début */ } }, { once: true }); finSonnerie = setTimeout(arrêterSonnerie, phrase * 1000)
    }
    jouer(l).catch(e => { if (e?.name !== 'AbortError') bips() })
  }
  if (!phrase) partir(calculée(nom), false)
  else if (prêtes.has(nom)) partir(prêtes.get(nom), true)
  else if (longtemps) partir(calculée(SECOURS), false) // pas arrivée à temps : on n'attend pas
  else préparerSonnerie(nom).then(src => { if (moi === essai) partir(src || calculée(SECOURS), !!src) })
}

// ---------- la voix ----------
const dites = {} // la dernière phrase de chaque sorte, pour ne pas la redire tout de suite
export const préparerVoix = quoi => Promise.all(quoi.flatMap(q => PHRASES[q].map((_, n) => télécharger(fichierVoix(q, n))))).catch(() => {})
export async function annoncer(quoi) {
  const q = quoi.at(-1), L = PHRASES[q]
  if (!L) return
  const n = (dites[q] == null ? Math.floor(Math.random() * L.length) : (dites[q] + 1 + Math.floor(Math.random() * (L.length - 1))) % L.length); dites[q] = n
  try {
    if (!lecteurs) throw new Error('pas de lecteur')
    const o = await télécharger(fichierVoix(q, n)), l = lecteurs.voix, vieux = l.src
    l.src = adresseMp3(o); l.muted = false; l.fichier = fichierVoix(q, n)
    if (!l.vide && vieux) setTimeout(() => URL.revokeObjectURL(vieux), 4000)
    l.vide = false
    await jouer(l)
  } catch { annoncerTexte(L[n]) } // la voix du téléphone, à défaut
}
export const seTaire = () => { if (lecteurs && !lecteurs.voix.paused) lecteurs.voix.pause() }

// Le minuteur de l'app : un seul, partagé par la page Timer et la pastille. Il vit en dehors des pages : c'est lui, et pas une
// page, qui annonce, qui sonne et qui compte le temps. Changer de page ne l'arrête pas.
import { useSyncExternalStore } from 'react'
import { lireLocal } from '../donneesFoyer'
import { aujourdhuiLocal } from '../habitudes'
import * as M from './moteur.js'
import * as Sons from './sons.js'
import { lireRéglages, sonsChoisis } from './catalogue.js'
import { cocherSéance, défaire, enregistrer, libérerPlan } from './enregistrer.js'
import { enAttente, envoyer } from './envois.js'
import { séanceFaite, àJour } from './lien.js'
import { compléterPlan } from '../plan/moteur.js'

const CLÉ = 'react-blocs-timer', CLÉ_SONS = 'react-blocs-timer-sons', CLÉ_VUE = 'react-blocs-timer-vue' // minuteur | heure
const lire = clé => { try { return localStorage.getItem(clé) } catch { return null } }
const écrire = (clé, v) => { try { localStorage.setItem(clé, v) } catch { /* stockage plein ou interdit : le minuteur marche quand même */ } }
export const lireVue = () => (lire(CLÉ_VUE) === 'heure' ? 'heure' : 'minuteur')
export const retenirVue = v => écrire(CLÉ_VUE, v)
const chargerSons = () => lireRéglages(lire(CLÉ_SONS))

// ---------- état partagé ----------
let enregistré = lire(CLÉ) // ce que cet onglet a lu ou écrit en dernier
let état = { t: M.charger(enregistré), sons: chargerSons(), maintenant: Date.now(), sonManquant: false, sonAttendu: false, sonne: false }
const abonnés = new Set()
const publier = changement => { état = { ...état, ...changement }; for (const f of abonnés) f() }
const abonner = f => { abonnés.add(f); return () => abonnés.delete(f) }
export const useTimer = () => useSyncExternalStore(abonner, () => état)
const occupé = () => ['en cours', 'pause'].includes(état.t.état)
export const useTimerOccupé = () => useSyncExternalStore(abonner, occupé) // ne se réveille pas à chaque seconde

Sons.suivreAttente(sonAttendu => { if (état.sonAttendu !== sonAttendu) publier({ sonAttendu }) })

function poser(t) {
  écrire(CLÉ, JSON.stringify(t)); enregistré = lire(CLÉ)
  publier({ t, maintenant: Date.now() })
  rythmer(); accompagner()
}
// Un autre onglet a pu changer le minuteur pendant que celui-ci dormait. Avant d'agir, on part toujours de ce qui est enregistré :
// sinon un onglet réveillé finirait une vieille séance par-dessus la nouvelle.
function relire() {
  const brut = lire(CLÉ)
  if (brut === enregistré) return
  enregistré = brut
  const avant = état.t, t = M.charger(brut), finie = avant.état === 'en cours' && t.état === 'fini' && t.id === avant.id && t.faites == null
  if (t.état !== 'fini' || t.tu) Sons.arrêterSonnerie()
  publier({ t, maintenant: Date.now() })
  rythmer(); accompagner()
  if (finie && ici) sonnerFin(Date.now() - t.fin) // l'autre onglet a vu la fin le premier, mais c'est celui-ci qui a le son
}

// ---------- le temps qui passe ----------
let horloge = null, métronome = null, dernier = Date.now()
const seconde = (t, à) => (t.mode === 'chrono' ? Math.floor(M.écoulé(t, à) / 1000) : Math.ceil(M.restant(t, à) / 1000))
function tic() {
  relire()
  const { t, sons } = état, avant = dernier, maintenant = dernier = Date.now()
  if (t.état !== 'en cours') return
  const dues = M.annoncesDues(t, avant, maintenant, sons)
  if (dues.length && ici) Sons.annoncer(dues)
  if (M.estFini(t, maintenant)) terminer(t, maintenant)
  else if (seconde(t, maintenant) !== seconde(t, état.maintenant)) publier({ maintenant })
}
// Dans un onglet caché, l'ordinateur ne réveille la page qu'une fois par minute : un petit programme à part garde la cadence.
const CADENCE = 'setInterval(() => postMessage(0), 1000)'
function rythmer() {
  const marche = état.t.état === 'en cours'
  if (marche && !horloge) {
    dernier = Date.now(); horloge = setInterval(tic, 250)
    try { const u = URL.createObjectURL(new Blob([CADENCE], { type: 'text/javascript' })); métronome = new Worker(u); métronome.onmessage = () => { if (document.hidden) tic() }; setTimeout(() => URL.revokeObjectURL(u), 5000) } catch { métronome = null }
  }
  if (!marche && horloge) { clearInterval(horloge); métronome?.terminate(); horloge = métronome = null }
}

// ---------- un seul onglet a le son ----------
// Celui où l'on a allumé la bougie (ou rouvert l'app) joue l'ambiance, parle et sonne. Le verrou se libère tout seul s'il se ferme.
const VERROU = 'react-blocs-timer-son'
let ici = false, prise = 0
function prendreLeSon(voler) {
  if (ici) return
  if (voler || !navigator.locks) ici = true // dans le toucher : le son part tout de suite
  if (!navigator.locks) return
  const moi = ++prise
  navigator.locks.request(VERROU, voler ? { steal: true } : { ifAvailable: true }, v => {
    if (!v || moi !== prise) return
    if (!ici) { ici = true; accompagner() }
    return new Promise(() => {}) // gardé tant que l'onglet vit
  }).catch(() => { if (moi === prise) { ici = false; accompagner() } }) // un autre onglet l'a pris
}
const sonAilleurs = async () => { if (ici || !navigator.locks?.query) return false; try { return (await navigator.locks.query()).held.some(v => v.name === VERROU) } catch { return false } }

// ---------- fin de séance ----------
// Le téléphone dormait ? Inutile de sonner une minute pour une séance finie depuis longtemps.
async function sonnerFin(retard) {
  if (retard >= 10 * 60e3 || await sonAilleurs() || état.t.état !== 'fini' || état.t.tu) return
  const longtemps = retard < 90e3
  Sons.sonner(état.sons.sonnerie, longtemps, () => publier({ sonne: false }))
  if (longtemps) publier({ sonne: true })
}
function terminer(t, maintenant) {
  poser(M.finir(t))
  sonnerFin(maintenant - t.fin)
  prévenir(t)
  compter()
}
function prévenir(t) {
  try {
    if (document.visibilityState === 'visible' || !('Notification' in window) || Notification.permission !== 'granted') return
    navigator.serviceWorker?.getRegistration?.().then(r => r?.showNotification('C\'est fini', { body: [M.enMots(t.durée), t.lien?.titre].filter(Boolean).join(', '), tag: 'timer', icon: '/WebTest/icons/icon-192.png' })).catch(() => {})
  } catch { /* pas de notification sur cet appareil */ }
}
const retoucherBilan = (id, f) => { relire(); const { t } = état; if (t.id === id && t.état === 'fini' && t.bilan) poser({ ...t, bilan: f(t.bilan) }) }
// Le temps rejoint la tâche et l'habitude choisies. Le bilan reste avec la séance : rouvrir l'app ne compte pas une seconde fois.
export function compter() {
  relire()
  const { t } = état, maintenant = Date.now()
  if (t.état !== 'fini' || t.bilan || (!t.lien && !t.habitude) || !M.minutesFaites(t, maintenant)) return
  const { envoi, ...bilan } = enregistrer(t, maintenant)
  poser({ ...t, bilan })
  envoi.then(({ enLigne, perdues, séance }) => {
    if (enLigne && !perdues.length && !séance) return
    retoucherBilan(t.id, b => (b.annulé ? b : {
      ...b, enLigne,
      ...(perdues.length ? { lignes: [...perdues, ...b.lignes.filter(l => !/ à « /.test(l))] } : {}),
      ...(séance && !b.faite ? { faite: séance.faite, àCocher: !séance.faite, lignes: séance.faite ? [b.lignes[0], 'Séance du jour cochée', ...b.lignes.slice(1)] : b.lignes } : {}),
    }))
  })
}

// ---------- les sons suivent le minuteur ----------
async function accompagner() {
  const { t, sons } = état
  afficherLecteur()
  if (t.état !== 'en cours') Sons.seTaire()
  if (t.état !== 'en cours' || !ici) return t.état === 'pause' && ici ? Sons.suspendre() : Sons.arrêter()
  const bon = await Sons.accompagner(sons)
  if (état.sonManquant === bon) publier({ sonManquant: !bon })
}
// Écran verrouillé, écouteurs : quand une musique ou une ambiance joue, le téléphone montre la séance et son bouton pause.
function afficherLecteur() {
  const s = navigator.mediaSession, { t, sons } = état
  if (!s || typeof MediaMetadata === 'undefined') return
  const actif = ici && sonsChoisis(sons).length > 0 && ['en cours', 'pause'].includes(t.état)
  try {
    s.metadata = actif ? new MediaMetadata({ title: t.lien?.titre || 'Timer', artist: t.mode === 'rebours' && t.fin ? `Fini à ${M.heure(t.fin)}` : 'Timer', album: sonsChoisis(sons).join(', ') }) : null
    s.setActionHandler('pause', actif ? souffler : null); s.setActionHandler('play', actif ? allumer : null)
  } catch { /* commande inconnue de ce navigateur */ }
}

// ---------- les gestes ----------
const nouvelId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
// La séance choisie est d'un autre jour, ou déjà cochée ? On travaille encore sur la tâche, mais c'est du temps en plus.
function lienDuJour(l) {
  const lien = àJour(l, aujourdhuiLocal())
  return lien?.placementId && séanceFaite(compléterPlan(lireLocal('plan', lien.espace)), lien.placementId) ? { ...lien, placementId: null, jour: null } : lien
}
// La fin et les phrases de la voix sont chargées d'avance : le réseau peut manquer le moment venu.
function préparerFin() {
  const { t, sons } = état
  if (t.état !== 'en cours' || !ici) return
  Sons.préparerSonnerie(sons.sonnerie)
  if (t.mode === 'rebours') Sons.préparerVoix(['moitié', 'cinq'].filter(k => sons[k]))
}
// À appeler dans le toucher lui-même (règle de l'iPhone pour le son).
export function allumer() {
  relire()
  Sons.déverrouiller(); Sons.arrêterSonnerie(); prendreLeSon(true)
  const { t } = état, maintenant = Date.now(), suite = M.démarrer(t.état === 'arrêté' ? { ...t, lien: lienDuJour(t.lien) } : t, maintenant, nouvelId())
  if (suite.état !== 'en cours' || t.état === 'en cours') return
  if (t.état === 'arrêté') {
    const l = t.lien
    if (l?.type === 'plan' && lireLocal('plan', l.espace).enCours) libérerPlan(l.espace, maintenant)
    if (état.sons.début) setTimeout(() => { if (état.t.état === 'en cours' && ici) Sons.annoncer(['début']) }, 900)
  }
  poser(suite)
  setTimeout(préparerFin, 1200) // quand la flamme est lancée
}
export const souffler = () => { relire(); poser(M.pause(état.t, Date.now())) }
export const effacer = () => { relire(); Sons.arrêterSonnerie(); const { t } = état; poser({ ...M.remettreÀZéro(t), ...(t.bilan?.faite ? { lien: null } : {}) }) }
export const finirIci = () => { relire(); poser(M.finirIci(état.t, Date.now())); compter() }
export const régler = ms => { relire(); if (état.t.état === 'arrêté') poser({ ...état.t, durée: M.durée(ms) }) }
export const changerMode = mode => { relire(); Sons.arrêterSonnerie(); poser(M.changerMode(état.t, mode)) }
export const tour = () => { relire(); poser(M.tour(état.t, Date.now())) }
export const taire = () => { relire(); Sons.arrêterSonnerie(); if (état.t.état === 'fini' && !état.t.tu) poser({ ...état.t, tu: true }) } // et dans tous les onglets

// ---------- sur quoi je travaille ----------
// Choisir une séance propose sa durée.
export function choisirLien(lien) {
  relire()
  const { t } = état, minutes = lien?.minutes, propre = lien && { type: lien.type, espace: lien.espace, titre: lien.titre, ...(lien.type === 'plan' ? { tâcheId: lien.tâcheId, placementId: lien.placementId || null, jour: lien.placementId ? lien.jour || aujourdhuiLocal() : null } : { carteId: lien.carteId }) }
  poser({ ...t, lien: propre || null, ...(t.état === 'arrêté' && t.mode === 'rebours' && minutes ? { durée: M.durée(minutes * 60e3) } : {}) })
}
export const choisirHabitude = habitude => { relire(); poser({ ...état.t, habitude }) }
// Le bouton ▶ d'une séance ou d'une tâche du plan : la bougie s'allume pour sa durée.
export function lancerSéance(lien) {
  relire()
  if (occupé()) return false
  Sons.arrêterSonnerie(); retenirVue('minuteur')
  poser(M.changerMode(M.remettreÀZéro(état.t), 'rebours')); choisirLien(lien); allumer()
  return true
}
export function cocher() {
  relire()
  const { t } = état
  if (!t.lien?.placementId || !t.bilan) return
  const { retour, envoi } = cocherSéance(t)
  poser({ ...t, bilan: { ...t.bilan, faite: true, àCocher: false, retours: [...(t.bilan.retours || []), ...(retour ? [retour] : [])], lignes: [...t.bilan.lignes, 'Séance du jour cochée'] } })
  envoi.then(r => { if (!r.parti) retoucherBilan(t.id, b => ({ ...b, enLigne: false })) })
}
// Défait ce que cette séance a ajouté, et seulement cela.
export function annuler() {
  relire()
  const { t } = état, b = t.bilan
  if (!b?.retours?.length) return
  défaire(b.retours)
  poser({ ...t, bilan: { ...b, retours: [], annulé: true, faite: false, àCocher: false, lignes: ['Annulé : ce temps n\'est pas compté'] } })
}

// ---------- réglages des sons ----------
export function réglerSons(changement, fini = true) {
  const sons = { ...état.sons, ...changement }
  if (fini) écrire(CLÉ_SONS, JSON.stringify(sons))
  publier({ sons })
  for (const k of ['volume', 'volumeMusique']) if (k in changement) Sons.réglerVolume(k, sons[k], fini)
  if ('ambiance' in changement || 'musique' in changement) accompagner()
  if (fini) préparerFin()
}

// ---------- branchement (une fois, au démarrage de l'app) ----------
export function brancher() {
  rythmer()
  // ce que le réseau n'avait pas laissé partir ; deux fois, car un essai a pu commencer juste avant son retour
  const envois = () => { if (enAttente()) envoyer().then(() => { if (enAttente()) envoyer() }) }
  const auRetour = () => { if (document.visibilityState !== 'visible') return; relire(); tic(); if (état.t.état === 'en cours' && ici) accompagner(); envois() }
  const ailleurs = e => { if (e.key === CLÉ) relire(); else if (e.key === CLÉ_SONS) publier({ sons: chargerSons() }) }
  // l'app vient d'être rouverte pendant une séance : le premier toucher rend le son, sauf si un autre onglet l'a déjà
  const réveil = () => { if (état.t.état !== 'en cours' || ici) return; Sons.déverrouiller(); prendreLeSon(false); accompagner(); préparerFin() }
  document.addEventListener('visibilitychange', auRetour); window.addEventListener('pageshow', auRetour); window.addEventListener('storage', ailleurs); window.addEventListener('online', envois); document.addEventListener('click', réveil, true)
  tic(); envois()
  return () => { clearInterval(horloge); métronome?.terminate(); horloge = métronome = null; document.removeEventListener('visibilitychange', auRetour); window.removeEventListener('pageshow', auRetour); window.removeEventListener('storage', ailleurs); window.removeEventListener('online', envois); document.removeEventListener('click', réveil, true) }
}

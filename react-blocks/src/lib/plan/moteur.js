// Plan unifié : une seule source de vérité (plan-<espace>.json) pour les objectifs, les tâches, le temps réellement
// passé et le planning accepté. Fonctions pures, testées sans navigateur (outils/plan/moteur.test.mjs).
//
// Règles de fond
// - Le temps réalisé n'est jamais stocké en compteur : c'est la somme des sessions, ajoutées sans jamais être effacées
//   (la synchro fusionne les listes élément par élément, deux appareils ne perdent donc pas de minutes).
// - « Bloquée » n'est pas stocké : une tâche est bloquée tant qu'un de ses prérequis n'est pas terminé.
// - Score de priorité ≠ possibilité de planifier : une tâche n'est placée qu'une fois ses prérequis finis (dans la
//   réalité ou plus tôt dans la simulation), et jamais avant sa date de début possible.
// - Le planning accepté (placements) n'est remplacé que sur validation ; ce qui est fait, épinglé ou manqué est gardé.

// ---------- constantes ----------
export const HORIZONS = [
  { id: 'court', nom: 'Court terme', durée: 'd\'ici 1 mois', emoji: '⚡', couleur: '#e2574c' },
  { id: 'moyen', nom: 'Moyen terme', durée: '1 à 6 mois', emoji: '🛠️', couleur: '#d98a00' },
  { id: 'long', nom: 'Long terme', durée: 'plus de 6 mois', emoji: '🚀', couleur: '#4f7fc4' },
]
export const TYPES_OBJECTIF = [
  { id: 'certification', nom: 'Certification', emoji: '🎓' },
  { id: 'formation', nom: 'Formation', emoji: '📚' },
  { id: 'projet', nom: 'Projet', emoji: '🛠️' },
  { id: 'carrière', nom: 'Carrière', emoji: '🚀' },
  { id: 'perso', nom: 'Projet perso', emoji: '🌱' },
]
export const STATUTS = { bloquée: ['🔒', 'Bloquée'], 'à faire': ['⬜', 'À faire'], 'en cours': ['🟡', 'En cours'], terminée: ['✅', 'Terminée'], abandonnée: ['🗑️', 'Abandonnée'] }
// Priorité choisie par l'utilisateur : elle passe avant le calcul automatique.
export const PRIORITÉS = [
  { id: 'premier', emoji: '🔥', nom: 'En premier', points: 40, aide: 'planifiée avant tout le reste, même les échéances de certification' },
  { id: 'haute', emoji: '⬆️', nom: 'Haute', points: 20, aide: 'passe avant les tâches sans urgence' },
  { id: 'auto', emoji: '⚖️', nom: 'Auto', points: 0, aide: 'le moteur décide (échéance, valeur, déblocage)' },
  { id: 'basse', emoji: '⬇️', nom: 'Basse', points: -20, aide: 'quand il ne reste rien de plus important' },
]
export const priorité = id => PRIORITÉS.find(p => p.id === id) || PRIORITÉS[2]
export const CONFIANCES = { faible: 'faible', moyenne: 'moyenne', haute: 'haute' }
export const JOURS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
const QUOTAS = { court: 60, moyen: 30, long: 10 }

// ---------- dates ----------
const pad = n => String(n).padStart(2, '0')
export const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const jour = s => new Date(`${s}T12:00:00`)
export const aujourdhui = () => iso(new Date())
export const ajouter = (s, n) => { const d = jour(s); d.setDate(d.getDate() + n); return iso(d) }
export const écart = (a, b) => Math.round((jour(b) - jour(a)) / 86400000)
export const lundi = s => ajouter(s, -((jour(s).getDay() + 6) % 7))
export const heures = m => { m = Math.round(m); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${pad(m % 60)}` : ''}` }
export const dateCourte = s => jour(s).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })

// ---------- données ----------
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
const borne = (x, a, b, déf) => (Number.isFinite(Number(x)) ? Math.max(a, Math.min(b, Number(x))) : déf)
const objet = o => (o && typeof o === 'object' && !Array.isArray(o) ? o : {})
const liste = l => (Array.isArray(l) ? l : [])

export const DISPO_DÉFAUT = { semaine: [60, 60, 60, 60, 60, 60, 60], heure: '19:30', exceptions: {}, marge: 0, séanceMax: 60 }

export function nouvelleTâche(champs = {}) {
  return {
    id: uid(), objectifId: '', titre: '', description: '', horizon: 'court', valeur: 3, importance: 3, estimation: 60,
    confiance: 'moyenne', difficulté: 2, prérequis: [], fractionnable: true, blocMin: 15, blocMax: 0, débutPossible: '',
    échéance: '', priorité: 'auto', statut: 'à faire', validation: null, résultat: null, révisions: null, source: null, ordre: Date.now(), ...champs,
  }
}
export const nouvelObjectif = (champs = {}) => ({ id: uid(), titre: '', type: 'formation', horizon: 'court', valeur: 3, échéance: '', source: null, ...champs })

function tâcheValide(t) {
  return {
    ...t,
    prérequis: liste(t.prérequis).filter(x => typeof x === 'string' && x !== t.id),
    estimation: borne(t.estimation, 5, 100000, 60), valeur: borne(t.valeur, 1, 5, 3), importance: borne(t.importance, 1, 5, 3),
    difficulté: borne(t.difficulté, 1, 3, 2), blocMin: borne(t.blocMin, 5, 600, 15), blocMax: borne(t.blocMax, 0, 600, 0),
    horizon: HORIZONS.some(h => h.id === t.horizon) ? t.horizon : 'court',
    confiance: CONFIANCES[t.confiance] ? t.confiance : 'moyenne',
    statut: ['à faire', 'en cours', 'terminée', 'abandonnée'].includes(t.statut) ? t.statut : 'à faire',
    fractionnable: t.fractionnable !== false, débutPossible: t.débutPossible || '', échéance: t.échéance || '',
    priorité: PRIORITÉS.some(p => p.id === t.priorité) ? t.priorité : 'auto', description: typeof t.description === 'string' ? t.description : '',
  }
}
export function compléterPlan(d) {
  const o = objet(d)
  const dispo = objet(o.dispo), q = objet(objet(o.réglages).quotas)
  const semaine = liste(dispo.semaine).length === 7 ? dispo.semaine.map(x => borne(x, 0, 960, 60)) : [...DISPO_DÉFAUT.semaine]
  return {
    version: 1,
    objectifs: liste(o.objectifs).filter(x => x && x.id && x.titre),
    tâches: liste(o.tâches).filter(x => x && x.id && x.titre).map(tâcheValide),
    sessions: liste(o.sessions).filter(x => x && x.id && x.tâcheId && Number(x.minutes) > 0),
    placements: liste(o.placements).filter(x => x && x.id && x.tâcheId && x.date && Number(x.minutes) > 0),
    dispo: { ...DISPO_DÉFAUT, ...dispo, semaine, exceptions: objet(dispo.exceptions), marge: borne(dispo.marge, 0, 40, 0), séanceMax: borne(dispo.séanceMax, 15, 240, 60) },
    réglages: { ...objet(o.réglages), quotas: { court: borne(q.court, 0, 100, QUOTAS.court), moyen: borne(q.moyen, 0, 100, QUOTAS.moyen), long: borne(q.long, 0, 100, QUOTAS.long) } },
    revues: liste(o.revues),
    enCours: o.enCours && o.enCours.tâcheId ? o.enCours : null,
    migré: objet(o.migré),
  }
}

// ---------- temps réalisé ----------
export function réalisés(sessions) {
  const m = new Map()
  for (const s of sessions) m.set(s.tâcheId, (m.get(s.tâcheId) || 0) + Number(s.minutes))
  return m
}
export const réaliséDe = (data, id) => data.sessions.filter(s => s.tâcheId === id).reduce((n, s) => n + Number(s.minutes), 0)
export const restantDe = (t, réal) => (t.statut === 'terminée' || t.statut === 'abandonnée' ? 0 : Math.max(0, t.estimation - (réal.get(t.id) || 0)))
export function avancement(t, réal) {
  const fait = réal.get(t.id) || 0
  return { estimé: t.estimation, réalisé: fait, restant: restantDe(t, réal), pourcent: t.statut === 'terminée' ? 100 : Math.min(100, Math.round((fait / t.estimation) * 100)), écart: fait - t.estimation }
}

// ---------- dépendances ----------
export const parId = tâches => new Map(tâches.map(t => [t.id, t]))
export function successeurs(tâches) {
  const s = new Map(tâches.map(t => [t.id, []]))
  for (const t of tâches) for (const p of t.prérequis) if (s.has(p)) s.get(p).push(t.id)
  return s
}
// Premier cycle trouvé (liste d'ids, le premier répété à la fin), ou null.
export function cycle(tâches) {
  const idx = parId(tâches), couleur = new Map(), pile = []
  const visiter = id => {
    couleur.set(id, 1); pile.push(id)
    for (const p of idx.get(id)?.prérequis || []) {
      if (!idx.has(p)) continue
      if (couleur.get(p) === 1) return [...pile.slice(pile.indexOf(p)), p]
      if (!couleur.get(p)) { const c = visiter(p); if (c) return c }
    }
    couleur.set(id, 2); pile.pop(); return null
  }
  for (const t of tâches) if (!couleur.get(t.id)) { const c = visiter(t.id); if (c) return c }
  return null
}
// Ajouter « prérequis » à « tâche » créerait-il un cycle ? (vrai si le prérequis dépend déjà de la tâche)
export function créeraitCycle(tâches, tâcheId, prérequisId) {
  if (tâcheId === prérequisId) return true
  const idx = parId(tâches), vus = new Set(), pile = [prérequisId]
  while (pile.length) { const x = pile.pop(); if (x === tâcheId) return true; if (vus.has(x)) continue; vus.add(x); pile.push(...(idx.get(x)?.prérequis || [])) }
  return false
}
export const prérequisManquants = (t, idx) => t.prérequis.filter(p => !idx.has(p))
const fini = t => t?.statut === 'terminée' || t?.statut === 'abandonnée'
export function bloquantes(t, idx) { return t.prérequis.map(p => idx.get(p)).filter(p => p && !fini(p)) }
export function statutEffectif(t, idx, réal) {
  if (t.statut === 'terminée' || t.statut === 'abandonnée') return t.statut
  if (bloquantes(t, idx).length) return 'bloquée'
  return (réal.get(t.id) || 0) > 0 ? 'en cours' : 'à faire'
}
export function nbDébloquées(id, succ) {
  const vus = new Set(), pile = [...(succ.get(id) || [])]
  while (pile.length) { const x = pile.pop(); if (vus.has(x)) continue; vus.add(x); pile.push(...(succ.get(x) || [])) }
  return vus.size
}

// ---------- terminer une tâche : conditions de validation ----------
export function peutTerminer(data, id, résultat) {
  const idx = parId(data.tâches), t = idx.get(id)
  if (!t) return { ok: false, raison: 'Tâche introuvable.' }
  const b = bloquantes(t, idx)
  if (b.length) return { ok: false, raison: `Prérequis pas terminé${b.length > 1 ? 's' : ''} : ${b.map(x => x.titre).join(', ')}.` }
  if (t.validation?.type === 'score') {
    if (résultat == null || résultat === '') return { ok: false, raison: `Saisis ton score : il faut au moins ${t.validation.min} % pour valider.` }
    if (Number(résultat) < t.validation.min) return { ok: false, raison: `Score ${résultat} % : il faut au moins ${t.validation.min} %. La tâche reste en cours ; revois les domaines faibles.` }
  }
  return { ok: true }
}
// Terminer, en créant les révisions espacées prévues (une fois, clés stables).
export function terminer(data, id, { résultat = null, auj = aujourdhui() } = {}) {
  const v = peutTerminer(data, id, résultat)
  if (!v.ok) return { data, ...v }
  const t = data.tâches.find(x => x.id === id)
  const nouvelles = []
  for (const [k, délai] of (t.révisions || []).entries()) {
    const clé = `rév:${t.id}:${k + 1}`
    if (data.tâches.some(x => x.source?.clé === clé)) continue
    nouvelles.push(nouvelleTâche({
      id: `${t.id}-r${k + 1}`, objectifId: t.objectifId, titre: `Révision : ${t.titre.replace(/^(Cours|Lab) · /, '')}`, horizon: t.horizon, valeur: Math.max(2, t.valeur - 1),
      importance: 2, estimation: 15, fractionnable: false, prérequis: [t.id], débutPossible: ajouter(auj, délai), source: { type: 'révision', clé }, ordre: t.ordre + 0.5 + k / 10,
    }))
  }
  return { ok: true, data: { ...data, tâches: [...data.tâches.map(x => (x.id === id ? { ...x, statut: 'terminée', résultat: résultat ?? x.résultat, terminéeLe: auj } : x)), ...nouvelles] } }
}

// ---------- temps : sessions et minuteur ----------
export function ajouterSession(data, tâcheId, minutes, { date = aujourdhui(), origine = 'manuel', début = null, fin = null, placementId = null } = {}) {
  const m = Math.round(Number(minutes))
  if (!(m > 0)) return data
  const t = data.tâches.find(x => x.id === tâcheId)
  return {
    ...data,
    sessions: [...data.sessions, { id: uid(), tâcheId, minutes: m, date, origine, début, fin, placementId }],
    tâches: data.tâches.map(x => (x.id === tâcheId && t.statut === 'à faire' ? { ...x, statut: 'en cours' } : x)),
  }
}
export const démarrer = (data, tâcheId, maintenant) => ({ ...arrêter(data, maintenant), enCours: { tâcheId, début: maintenant, pause: false } })
export function pause(data, maintenant) {
  if (!data.enCours || data.enCours.pause) return data
  const d = arrêter(data, maintenant)
  return { ...d, enCours: { tâcheId: data.enCours.tâcheId, début: null, pause: true } }
}
export const reprendre = (data, maintenant) => (data.enCours?.pause ? { ...data, enCours: { ...data.enCours, début: maintenant, pause: false } } : data)
export function arrêter(data, maintenant) {
  const e = data.enCours
  if (!e) return data
  const base = { ...data, enCours: null }
  if (e.pause || !e.début) return base
  const minutes = Math.round((new Date(maintenant) - new Date(e.début)) / 60000)
  return minutes >= 1 ? ajouterSession(base, e.tâcheId, minutes, { date: iso(new Date(maintenant)), origine: 'minuteur', début: e.début, fin: maintenant }) : base
}

// ---------- capacité ----------
export const capacité = (dispo, date) => (dispo.exceptions[date] != null ? Number(dispo.exceptions[date]) : dispo.semaine[jour(date).getDay()])
const utile = (dispo, date) => Math.round(capacité(dispo, date) * (1 - dispo.marge / 100))
const capMoyenne = dispo => Math.max(1, dispo.semaine.reduce((a, b) => a + b, 0) * (1 - dispo.marge / 100) / 7)

// Échéance effective : la sienne, celle de son objectif (la veille d'un examen), ou ce qu'exigent ses successeurs.
export function échéancesEffectives(data) {
  const idx = parId(data.tâches), succ = successeurs(data.tâches), réal = réalisés(data.sessions), cap = capMoyenne(data.dispo)
  const obj = new Map(data.objectifs.map(o => [o.id, o]))
  const mémo = new Map(), enCours = new Set()
  const eff = id => {
    if (mémo.has(id)) return mémo.get(id)
    if (enCours.has(id)) return ''
    enCours.add(id)
    const t = idx.get(id), o = obj.get(t.objectifId)
    const cand = [t.échéance, o?.échéance ? ajouter(o.échéance, o.type === 'certification' ? -1 : 0) : ''].filter(Boolean)
    for (const s of succ.get(id) || []) { const e = eff(s); const ts = idx.get(s); if (e && !fini(ts)) cand.push(ajouter(e, -Math.ceil(restantDe(ts, réal) / cap))) }
    enCours.delete(id)
    const r = cand.sort()[0] || ''
    mémo.set(id, r); return r
  }
  return new Map(data.tâches.map(t => [t.id, eff(t.id)]))
}

// ---------- priorité (explicable) ----------
// Composantes, chacune avec ses points et sa raison : urgence réelle (0-30), valeur stratégique (0-25),
// déblocage (0-15), rendement (0-15), risque (0-10), déficit d'horizon dans la semaine (0-5).
export function priorités(data, auj = aujourdhui(), { déficit = {} } = {}) {
  const idx = parId(data.tâches), succ = successeurs(data.tâches), réal = réalisés(data.sessions), eff = échéancesEffectives(data)
  const obj = new Map(data.objectifs.map(o => [o.id, o])), cap = capMoyenne(data.dispo)
  const res = []
  for (const t of data.tâches) {
    const statut = statutEffectif(t, idx, réal)
    if (statut === 'terminée' || statut === 'abandonnée') continue
    const restant = restantDe(t, réal), c = []
    const e = eff.get(t.id)
    if (e) {
      const amont = [...ancêtres(t.id, idx)].map(id => idx.get(id)).filter(x => x && !fini(x)).reduce((n, x) => n + restantDe(x, réal), 0)
      const margeJ = écart(auj, e) + 1 - (restant + amont) / cap
      const pts = margeJ < 0 ? 30 : margeJ <= 3 ? 24 : margeJ <= 7 ? 18 : margeJ <= 14 ? 10 : margeJ <= 30 ? 5 : 0
      const oo = obj.get(t.objectifId), réelle = t.échéance || oo?.échéance || e
      if (pts) c.push({ clé: 'urgence', points: pts, texte: margeJ < 0 ? `en retard pour tenir le ${dateCourte(réelle)}` : `marge de ${Math.max(0, Math.floor(margeJ))} j pour tenir le ${dateCourte(réelle)}` })
    }
    const o = obj.get(t.objectifId)
    const val = Math.round(15 * (t.valeur / 5) + 10 * (t.importance / 5) * ((o?.valeur || 3) / 5))
    c.push({ clé: 'valeur', points: val, texte: `valeur ${t.valeur}/5${o ? ` pour « ${o.titre} »` : ''}` })
    const n = nbDébloquées(t.id, succ)
    if (n) c.push({ clé: 'déblocage', points: Math.round(15 * Math.min(1, n / 5)), texte: `débloque ${n} tâche${n > 1 ? 's' : ''}` })
    const rend = Math.round(15 * Math.min(1, (t.valeur / 5) / Math.sqrt(Math.max(0.5, restant / 60))))
    if (rend) c.push({ clé: 'rendement', points: rend, texte: `${heures(restant || t.estimation)} pour une valeur ${t.valeur}/5` })
    const risque = (t.confiance === 'faible' ? 6 : t.confiance === 'moyenne' ? 2 : 0) + (data.placements.some(p => p.tâcheId === t.id && p.état === 'manqué') ? 4 : 0)
    if (risque) c.push({ clé: 'risque', points: risque, texte: risque >= 6 ? 'estimation peu sûre ou séance manquée' : 'estimation à confirmer' })
    if (déficit[t.horizon] > 0) c.push({ clé: 'horizon', points: Math.round(5 * Math.min(1, déficit[t.horizon])), texte: `${HORIZONS.find(h => h.id === t.horizon).nom.toLowerCase()} en retard sur son quota` })
    const choisie = priorité(t.priorité)
    if (choisie.points) c.push({ clé: 'choix', points: choisie.points, texte: `${choisie.emoji} priorité choisie : ${choisie.nom.toLowerCase()}` })
    const score = Math.max(0, c.reduce((s, x) => s + x.points, 0))
    res.push({ t, statut, restant, échéance: e, score, composantes: c.sort((a, b) => b.points - a.points), bloquantes: bloquantes(t, idx) })
  }
  // la priorité choisie passe d'abord (en premier > haute > auto > basse), puis le score
  const rang = p => PRIORITÉS.length - PRIORITÉS.indexOf(priorité(p.t.priorité))
  return res.sort((a, b) => rang(b) - rang(a) || b.score - a.score || a.t.ordre - b.t.ordre)
}
function ancêtres(id, idx) {
  const vus = new Set(), pile = [...(idx.get(id)?.prérequis || [])]
  while (pile.length) { const x = pile.pop(); if (vus.has(x)) continue; vus.add(x); pile.push(...(idx.get(x)?.prérequis || [])) }
  return vus
}
export const raisons = p => p.composantes.slice(0, 3).map(c => c.texte)

// ---------- quotas d'horizon ----------
// Objectifs de répartition, ajustés : un examen dans les 30 jours renforce le court terme.
export function quotasDu(data, date) {
  const q = { ...data.réglages.quotas }
  const examen = data.objectifs.some(o => o.type === 'certification' && o.échéance && écart(date, o.échéance) >= 0 && écart(date, o.échéance) <= 30)
  if (examen) { q.court += 20; q.moyen = Math.max(0, q.moyen - 12); q.long = Math.max(0, q.long - 8) }
  const s = q.court + q.moyen + q.long || 1
  return { court: q.court / s, moyen: q.moyen / s, long: q.long / s, examen }
}

// ---------- planificateur ----------
// Jour par jour à partir d'aujourd'hui : d'abord les tâches dont l'échéance est menacée (plus proche échéance d'abord),
// sinon l'horizon le plus en retard sur son quota de la semaine, puis le meilleur score parmi les tâches prêtes.
export function planifier(data, auj = aujourdhui(), { horizonJours = 400, simulation = false } = {}) {
  const idx = parId(data.tâches), réal = réalisés(data.sessions), eff = échéancesEffectives(data)
  const alertes = []
  const c = cycle(data.tâches)
  const dansCycle = new Set(c || [])
  if (c) alertes.push({ type: 'cycle', gravité: 'erreur', tâches: c, texte: `Dépendance circulaire : ${c.map(id => idx.get(id)?.titre).join(' → ')}. Ces tâches ne peuvent pas être planifiées.` })
  for (const t of data.tâches) { const m = prérequisManquants(t, idx); if (m.length && !fini(t)) alertes.push({ type: 'manquant', gravité: 'attention', tâches: [t.id], texte: `« ${t.titre} » cite un prérequis qui n'existe plus : il est ignoré.` }) }

  const restant = new Map(), finLe = new Map()
  for (const t of data.tâches) {
    const r = restantDe(t, réal)
    restant.set(t.id, r)
    if (fini(t) || r === 0) finLe.set(t.id, ajouter(auj, -1))
  }
  // placements fixes : épinglés à venir (pas faits)
  const fixes = data.placements.filter(p => p.épinglé && !p.fait && p.état !== 'manqué' && p.date >= auj && idx.has(p.tâcheId))
  const chargeFixe = new Map()
  for (const p of fixes) { chargeFixe.set(p.date, (chargeFixe.get(p.date) || 0) + p.minutes); restant.set(p.tâcheId, Math.max(0, restant.get(p.tâcheId) - p.minutes)); if (restant.get(p.tâcheId) === 0) finLe.set(p.tâcheId, p.date > (finLe.get(p.tâcheId) || '') ? p.date : finLe.get(p.tâcheId)) }

  const placements = [], charge = new Map()
  const prio = new Map(priorités(data, auj).map(p => [p.t.id, p.score]))
  const prête = (t, d) => !fini(t) && restant.get(t.id) > 0 && !dansCycle.has(t.id) && (!t.débutPossible || t.débutPossible <= d)
    && t.prérequis.every(p => !idx.has(p) || fini(idx.get(p)) || (finLe.has(p) && finLe.get(p) <= d))
  // capacité cumulée (pour l'urgence) : calculée à la volée sur l'horizon
  const jours = Array.from({ length: horizonJours }, (_, i) => ajouter(auj, i))
  const cumul = []; jours.reduce((s, d, i) => (cumul[i] = s + Math.max(0, utile(data.dispo, d) - (chargeFixe.get(d) || 0))), 0)
  const capEntre = (i, date) => { const j = Math.min(jours.length - 1, écart(auj, date)); return j < i ? 0 : cumul[j] - (i ? cumul[i - 1] : 0) }
  let semaine = null, parHorizon = { court: 0, moyen: 0, long: 0 }
  const signalés = new Set()
  const amont = new Map(data.tâches.map(t => [t.id, [...ancêtres(t.id, idx)]]))
  const avecÉchéance = data.tâches.filter(t => eff.get(t.id) && !dansCycle.has(t.id)).sort((a, b) => eff.get(a.id).localeCompare(eff.get(b.id)))

  for (let i = 0; i < jours.length; i++) {
    const d = jours[i]
    if (lundi(d) !== semaine) { semaine = lundi(d); parHorizon = { court: 0, moyen: 0, long: 0 }; for (const p of fixes) if (lundi(p.date) === semaine) parHorizon[idx.get(p.tâcheId).horizon] += p.minutes }
    const cap = capacité(data.dispo, d), use = utile(data.dispo, d)
    let placé = chargeFixe.get(d) || 0
    const déjà = new Set(fixes.filter(p => p.date === d).map(p => p.tâcheId))
    // une tâche reçoit une séance par jour ; une deuxième seulement si la journée est plus longue qu'une séance
    const encore = t => !déjà.has(t.id) || (t.fractionnable && cap > data.dispo.séanceMax && placementsDuJour.filter(x => x === t.id).length < 2)
    const placementsDuJour = []
    const quotas = quotasDu(data, d)
    for (let essai = 0; essai < 12; essai++) {
      const candidates = data.tâches.filter(t => encore(t) && prête(t, d))
      if (!candidates.length) break
      const limite = placé === 0 ? cap : use
      const libre = limite - placé
      if (libre < 5) break
      const taille = t => {
        const r = restant.get(t.id)
        if (!t.fractionnable) return r <= libre ? r : 0
        let bloc = Math.min(r, t.blocMax || data.dispo.séanceMax, libre)
        // pas de reliquat ridicule : 50 min avec des séances de 45 → 50 d'un coup si ça tient, sinon 35 + 15
        if (r - bloc > 0 && r - bloc < t.blocMin) bloc = r <= libre ? r : r - t.blocMin
        return bloc >= Math.min(t.blocMin, r) ? bloc : 0
      }
      const placables = candidates.filter(t => taille(t) > 0)
      if (!placables.length) break
      // 1. échéances menacées : dès qu'une échéance est serrée, tout ce qui doit finir avant passe par ordre d'échéance
      //    (les tâches déjà impossibles à tenir après celles qu'on peut encore sauver)
      let serrée = '', besoin = 0
      for (const t of avecÉchéance) { besoin += restant.get(t.id); if (besoin >= 0.9 * capEntre(i, eff.get(t.id))) serrée = eff.get(t.id) }
      const perdue = t => restant.get(t.id) + amont.get(t.id).reduce((n, x) => n + (restant.get(x) || 0), 0) > capEntre(i, eff.get(t.id))
      const urgentes = !serrée ? [] : placables.filter(t => eff.get(t.id) && eff.get(t.id) <= serrée)
        .map(t => [t, perdue(t)]).sort(([a, pa], [b, pb]) => pa - pb || eff.get(a.id).localeCompare(eff.get(b.id)) || prio.get(b.id) - prio.get(a.id)).map(([t]) => t)
      // 0. ce que l'utilisateur veut « en premier » passe avant tout (échéance la plus proche, puis son ordre)
      const parÉchéance = (a, b) => (eff.get(a.id) || '9999').localeCompare(eff.get(b.id) || '9999') || a.ordre - b.ordre
      let choix = placables.filter(t => t.priorité === 'premier').sort(parÉchéance)[0] || urgentes[0]
      // 1 bis. priorité haute choisie
      if (!choix) choix = placables.filter(t => t.priorité === 'haute').sort((a, b) => prio.get(b.id) - prio.get(a.id) || parÉchéance(a, b))[0]
      // 2. horizon le plus en retard sur son quota, puis meilleur score (les tâches « basse » en dernier)
      if (!choix) {
        const pool = placables.some(t => t.priorité !== 'basse') ? placables.filter(t => t.priorité !== 'basse') : placables
        const total = parHorizon.court + parHorizon.moyen + parHorizon.long
        const horizonsDispo = [...new Set(pool.map(t => t.horizon))]
        const h = horizonsDispo.sort((a, b) => (quotas[b] - (total ? parHorizon[b] / total : 0)) - (quotas[a] - (total ? parHorizon[a] / total : 0)) || quotas[b] - quotas[a])[0]
        choix = pool.filter(t => t.horizon === h).sort((a, b) => prio.get(b.id) - prio.get(a.id) || a.ordre - b.ordre)[0]
      }
      const m = taille(choix)
      placements.push({ tâcheId: choix.id, date: d, minutes: m })
      placé += m; parHorizon[choix.horizon] += m; déjà.add(choix.id); placementsDuJour.push(choix.id)
      restant.set(choix.id, restant.get(choix.id) - m)
      if (restant.get(choix.id) === 0) finLe.set(choix.id, d)
    }
    charge.set(d, placé)
    if (data.tâches.every(t => fini(t) || restant.get(t.id) === 0 || dansCycle.has(t.id))) break
  }

  // non placées et échéances dépassées
  const nonPlacées = data.tâches.filter(t => !fini(t) && restant.get(t.id) > 0)
  const nonPlacéesId = new Set(nonPlacées.map(t => t.id))
  const racines = nonPlacées.filter(t => !t.prérequis.some(p => nonPlacéesId.has(p)))
  for (const t of racines.filter(t => !t.fractionnable && !dansCycle.has(t.id))) {
    const prêteLe = [auj, t.débutPossible, ...t.prérequis.map(p => (finLe.get(p) ? ajouter(finLe.get(p), 1) : ''))].filter(Boolean).sort().pop()
    const réservé = new Set(fixes.map(p => p.date))
    const samedi = jours.find(x => x >= ajouter(prêteLe, 1) && jour(x).getDay() === 6 && !réservé.has(x)) || prêteLe
    const auPlusTôt = jours.find(x => x >= ajouter(prêteLe, 1) && !réservé.has(x)) || prêteLe
    const max = Math.max(...jours.slice(0, 120).map(x => capacité(data.dispo, x)))
    signalés.add(t.id)
    alertes.push({ type: 'insécable', gravité: 'erreur', tâches: [t.id], texte: `« ${t.titre} » (${heures(restant.get(t.id))} d'un seul bloc) ne trouve aucune journée assez longue${max < restant.get(t.id) ? ` (${heures(max)} au plus)` : ' de libre'}.`, arbitrages: [samedi, auPlusTôt].filter((x, k, l) => l.indexOf(x) === k).map(date => ({ type: 'allonger', tâcheId: t.id, date, minutes: restant.get(t.id), texte: `Réserver ${heures(restant.get(t.id))} le ${dateCourte(date)}${date === samedi && jour(date).getDay() === 6 ? '' : ' (au plus tôt)'}` })) })
  }
  for (const racine of racines) {
    const enAttente = nonPlacées.filter(t => t.id !== racine.id && ancêtres(t.id, idx).has(racine.id))
    if (dansCycle.has(racine.id)) continue
    const suite = enAttente.length ? ` ${enAttente.length} tâche${enAttente.length > 1 ? 's' : ''} en dépend${enAttente.length > 1 ? 'ent' : ''} et attend${enAttente.length > 1 ? 'ent' : ''} aussi.` : ''
    if (signalés.has(racine.id)) { const a = alertes.find(x => x.type === 'insécable' && x.tâches[0] === racine.id); if (a) { a.texte += suite; a.tâches.push(...enAttente.map(t => t.id)) } continue }
    alertes.push({ type: 'non-placée', gravité: 'attention', tâches: [racine.id, ...enAttente.map(t => t.id)], texte: `« ${racine.titre} » : ${heures(restant.get(racine.id))} sans créneau dans les ${horizonJours} prochains jours.${suite}` })
  }
  for (const o of data.objectifs.filter(o => o.échéance)) {
    const limite = o.type === 'certification' ? ajouter(o.échéance, -1) : o.échéance
    const siennes = data.tâches.filter(t => t.objectifId === o.id && !fini(t))
    if (!siennes.length) continue
    const après = placements.filter(p => idx.get(p.tâcheId).objectifId === o.id && p.date > limite)
    const manque = après.reduce((n, p) => n + p.minutes, 0) + siennes.filter(t => restant.get(t.id) > 0).reduce((n, t) => n + restant.get(t.id), 0)
    if (!manque) continue
    const finObj = [...après.map(p => p.date), ...siennes.map(t => finLe.get(t.id) || '')].filter(Boolean).sort().pop()
    const semainesRestantes = Math.max(1, écart(auj, limite) / 7)
    const parSemaine = Math.ceil(manque / semainesRestantes / 15) * 15
    const retirables = priorités({ ...data, tâches: siennes }, auj).filter(p => !p.t.validation && !siennes.some(x => x.prérequis.includes(p.t.id))).reverse()
    const àRetirer = []; let cumulR = 0
    for (const p of retirables) { if (cumulR >= manque) break; àRetirer.push(p.t); cumulR += p.restant }
    alertes.push({
      type: 'irréalisable', gravité: 'erreur', objectifId: o.id, manque,
      texte: `« ${o.titre} » le ${dateCourte(o.échéance)} : il manque ${heures(manque)} de travail avant cette date.`,
      arbitrages: [
        finObj && { type: 'décaler', date: o.type === 'certification' ? ajouter(finObj, 1) : finObj, texte: `Décaler l'échéance au ${dateCourte(o.type === 'certification' ? ajouter(finObj, 1) : finObj)}` },
        { type: 'temps', minutesParSemaine: parSemaine, texte: `Ajouter ${heures(parSemaine)} par semaine jusque-là` },
        àRetirer.length && cumulR >= manque && { type: 'retirer', tâches: àRetirer.map(t => t.id), texte: `Retirer ${àRetirer.length} tâche${àRetirer.length > 1 ? 's' : ''} de faible valeur (${heures(cumulR)}) : ${àRetirer.slice(0, 3).map(t => t.titre.replace(/^(Cours|Lab) · /, '')).join(', ')}${àRetirer.length > 3 ? '…' : ''}` },
      ].filter(Boolean),
    })
  }
  // tâches avec leur propre date de fin, qui finiraient trop tard (ou sans créneau)
  for (const t of data.tâches.filter(t => t.échéance && !fini(t) && !dansCycle.has(t.id) && restantDe(t, réal) > 0)) {
    const f = finLe.get(t.id)
    if (f && f <= t.échéance) continue
    // date qui tient vraiment : repousser rend la tâche moins urgente, donc on simule sans échéance (borne haute)
    let repli = f
    if (!simulation) { const sans = planifier({ ...data, tâches: data.tâches.map(x => (x.id === t.id ? { ...x, échéance: '' } : x)) }, auj, { horizonJours, simulation: true }).finLe.get(t.id); if (sans && (!repli || sans > repli)) repli = sans }
    alertes.push({
      type: 'date-de-fin', gravité: 'erreur', tâches: [t.id],
      texte: f ? `« ${t.titre} » finirait le ${dateCourte(f)}, après sa date de fin du ${dateCourte(t.échéance)}.` : `« ${t.titre} » ne trouve pas de créneau avant sa date de fin du ${dateCourte(t.échéance)}.`,
      arbitrages: [
        t.priorité !== 'premier' && { type: 'prioriser', tâcheId: t.id, texte: '🔥 La passer en premier' },
        repli && { type: 'décaler-tâche', tâcheId: t.id, date: repli, texte: `Repousser sa date de fin au ${dateCourte(repli)}` },
      ].filter(Boolean),
    })
  }
  // conflit : une séance épinglée tombe avant la fin (prévue) de ses prérequis
  for (const p of fixes) {
    // même jour permis si le prérequis passe avant dans la journée (à l'heure, sinon dans l'ordre où elles sont posées)
    const plusTôt = x => fixes.filter(q => q.tâcheId === x && q.date === p.date).every(q => (q.heure && p.heure ? q.heure < p.heure : fixes.indexOf(q) < fixes.indexOf(p)))
    const t = idx.get(p.tâcheId), avant = t.prérequis.filter(x => idx.has(x) && !fini(idx.get(x)) && (!finLe.get(x) || finLe.get(x) > p.date || (finLe.get(x) === p.date && !(fixes.some(q => q.tâcheId === x && q.date === p.date) && plusTôt(x)))))
    if (avant.length) alertes.push({ type: 'conflit', gravité: 'erreur', tâches: [t.id, ...avant], texte: `« ${t.titre} » est fixée au ${dateCourte(p.date)}, avant la fin de ${avant.map(x => `« ${idx.get(x).titre} »`).join(', ')}. Déplace-la plus tard.` })
  }
  // surcharge : des placements épinglés dépassent la capacité d'un jour
  for (const [d, m] of chargeFixe) if (m > capacité(data.dispo, d)) alertes.push({ type: 'surcharge', gravité: 'attention', tâches: [], texte: `${dateCourte(d)} : ${heures(m)} épinglées pour ${heures(capacité(data.dispo, d))} disponibles.` })
  return { placements, alertes, charge, finLe, nonPlacées: nonPlacées.map(t => t.id) }
}

// ---------- manipuler les tâches ----------
// Supprimer : seulement sans temps enregistré (sinon on abandonne, pour ne jamais perdre de sessions).
// Les tâches qui en dépendaient héritent de ses prérequis : l'ordre reste respecté.
export function supprimerTâche(data, id) {
  const t = data.tâches.find(x => x.id === id)
  if (!t) return { ok: false, data, raison: 'Tâche introuvable.' }
  if (data.sessions.some(s => s.tâcheId === id)) return { ok: false, data, raison: 'Du temps est déjà enregistré sur cette tâche : abandonne-la plutôt, l\'historique sera gardé.' }
  const tâches = data.tâches.filter(x => x.id !== id).map(x => (x.prérequis.includes(id) ? { ...x, prérequis: [...new Set([...x.prérequis.filter(p => p !== id), ...t.prérequis])].filter(p => p !== x.id) } : x))
  return { ok: true, data: { ...data, tâches, placements: data.placements.filter(p => p.tâcheId !== id), enCours: data.enCours?.tâcheId === id ? null : data.enCours } }
}
export function dupliquerTâche(data, id, nouvelId = uid()) {
  const t = data.tâches.find(x => x.id === id)
  if (!t) return { data, id: null }
  const copie = { ...t, id: nouvelId, titre: `${t.titre} (copie)`, statut: 'à faire', résultat: null, source: null, ordre: t.ordre + 0.01 }
  delete copie.terminéeLe
  return { data: { ...data, tâches: [...data.tâches, copie] }, id: copie.id }
}

// Appliquer un arbitrage proposé par une alerte (toujours à la demande de l'utilisateur).
export function appliquerArbitrage(data, a, objectifId) {
  if (a.type === 'allonger') return {
    ...data,
    dispo: { ...data.dispo, exceptions: { ...data.dispo.exceptions, [a.date]: Math.max(capacité(data.dispo, a.date), a.minutes) } },
    placements: a.tâcheId ? [...data.placements, { id: uid(), tâcheId: a.tâcheId, date: a.date, minutes: a.minutes, état: 'confirmé', épinglé: true, fait: false }] : data.placements,
  }
  if (a.type === 'temps') { const plus = Math.ceil(a.minutesParSemaine / 7 / 5) * 5; return { ...data, dispo: { ...data.dispo, semaine: data.dispo.semaine.map(m => m + plus) } } }
  if (a.type === 'décaler') return { ...data, objectifs: data.objectifs.map(o => (o.id === objectifId ? { ...o, échéance: a.date } : o)) }
  if (a.type === 'prioriser') return { ...data, tâches: data.tâches.map(t => (t.id === a.tâcheId ? { ...t, priorité: 'premier' } : t)) }
  if (a.type === 'décaler-tâche') return { ...data, tâches: data.tâches.map(t => (t.id === a.tâcheId ? { ...t, échéance: a.date } : t)) }
  if (a.type === 'retirer') return { ...data, tâches: data.tâches.map(t => (a.tâches.includes(t.id) ? { ...t, statut: 'abandonnée' } : t)) }
  return data
}

// Répartition par horizon d'une liste de placements, comparée aux quotas.
export function répartition(data, placements, auj = aujourdhui()) {
  const idx = parId(data.tâches), r = { court: 0, moyen: 0, long: 0 }
  for (const p of placements) { const t = idx.get(p.tâcheId); if (t) r[t.horizon] += p.minutes }
  const total = r.court + r.moyen + r.long, q = quotasDu(data, auj)
  return HORIZONS.map(h => ({ ...h, minutes: r[h.id], part: total ? r[h.id] / total : 0, objectif: q[h.id], écart: total ? r[h.id] / total - q[h.id] : 0 }))
}

// ---------- planning accepté et replanification ----------
const futurAccepté = (data, auj) => data.placements.filter(p => p.date >= auj && !p.fait && p.état !== 'manqué' && !p.épinglé)
const clé = l => l.map(p => `${p.tâcheId}|${p.date}|${p.minutes}`).sort().join(';')
export function proposition(data, auj = aujourdhui()) {
  const plan = planifier(data, auj)
  const avant = futurAccepté(data, auj), après = plan.placements
  const manqués = data.placements.filter(p => p.date < auj && !p.fait && p.état !== 'manqué')
  const àJour = clé(avant) === clé(après) && !manqués.length
  const idx = parId(data.tâches), changements = []
  const parTâche = l => l.reduce((m, p) => m.set(p.tâcheId, [...(m.get(p.tâcheId) || []), p]), new Map())
  const A = parTâche(avant), B = parTâche(après)
  for (const id of new Set([...A.keys(), ...B.keys()])) {
    const a = (A.get(id) || []).map(p => p.date).sort(), b = (B.get(id) || []).map(p => p.date).sort()
    if (clé(A.get(id) || []) === clé(B.get(id) || [])) continue
    const titre = idx.get(id)?.titre || '?'
    changements.push({ tâcheId: id, titre, avant: a, après: b, texte: !a.length ? `${titre} : ajoutée (${b.map(dateCourte).slice(0, 3).join(', ')}${b.length > 3 ? '…' : ''})` : !b.length ? `${titre} : retirée du planning` : `${titre} : ${dateCourte(a[0])} → ${dateCourte(b[0])}${b.length !== a.length ? ` (${a.length} → ${b.length} séances)` : ''}` })
  }
  for (const p of manqués) changements.unshift({ tâcheId: p.tâcheId, titre: idx.get(p.tâcheId)?.titre || '?', manqué: true, texte: `${idx.get(p.tâcheId)?.titre || '?'} : séance du ${dateCourte(p.date)} manquée, replacée plus tard` })
  return { ...plan, àJour, changements, accepté: avant }
}
// Valider : on garde le fait, l'épinglé et l'historique (les séances passées non faites deviennent « manquées »).
export function valider(data, prop, auj = aujourdhui()) {
  const gardés = data.placements.filter(p => p.fait || p.épinglé || p.état === 'manqué' || p.date < auj).map(p => (p.date < auj && !p.fait && p.état !== 'manqué' ? { ...p, état: 'manqué' } : p))
  const nouveaux = prop.placements.map(p => ({ id: uid(), ...p, état: 'confirmé', épinglé: false, fait: false }))
  return { ...data, placements: [...gardés, ...nouveaux] }
}
// Déplacer à la main un placement : il devient épinglé (jamais déplacé par le moteur ensuite).
// Une séance répétée (Atelier) garde son jour d'origine (`créneau`) : la répétition se prolonge ainsi au bon rythme.
export const déplacer = (data, placementId, date) => ({ ...data, placements: data.placements.map(p => (p.id === placementId ? { ...p, date, épinglé: true, ...(p.série ? { créneau: p.créneau || p.date } : {}) } : p)) })
// Faire une séance prévue : session du temps indiqué, placement marqué fait.
export function faireSéance(data, placementId, minutes, auj = aujourdhui()) {
  const p = data.placements.find(x => x.id === placementId)
  if (!p) return data
  const d = ajouterSession(data, p.tâcheId, minutes ?? p.minutes, { date: auj, origine: 'séance', placementId })
  return { ...d, placements: d.placements.map(x => (x.id === placementId ? { ...x, fait: true, état: 'fait' } : x)) }
}

// ---------- export agenda ----------
export function versIcs(data, auj = aujourdhui()) {
  const idx = parId(data.tâches)
  const [h, mi] = (data.dispo.heure || '19:30').split(':').map(Number)
  // décalage en minutes depuis l'heure de début par défaut, ou depuis l'heure propre à la séance
  const horo = (date, décalage, heure) => { const [a, mo, j] = date.split('-').map(Number), [hh, mm] = heure ? heure.split(':').map(Number) : [h, mi]; const d = new Date(a, mo - 1, j, hh, mm + décalage); return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00` }
  const échap = t => String(t).replace(/[\\;,]/g, x => `\\${x}`).replace(/\n/g, '\\n')
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//React Blocs//Plan unifie//FR', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Mon plan']
  const stamp = horo(auj, 0), décalages = new Map()
  for (const p of data.placements.filter(p => p.date >= auj && !p.fait && p.état !== 'manqué').sort((a, b) => a.date.localeCompare(b.date))) {
    const t = idx.get(p.tâcheId); if (!t) continue
    const déc = p.heure ? 0 : décalages.get(p.date) || 0
    L.push('BEGIN:VEVENT', `UID:${p.id}@react-blocs-plan`, `DTSTAMP:${stamp}`, `DTSTART:${horo(p.date, déc, p.heure)}`, `DTEND:${horo(p.date, déc + p.minutes, p.heure)}`, `SUMMARY:${échap(t.titre)}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${échap(t.titre)}`, 'TRIGGER:-PT10M', 'END:VALARM', 'END:VEVENT')
    if (!p.heure) décalages.set(p.date, déc + p.minutes + 5)
  }
  for (const o of data.objectifs.filter(o => o.échéance && o.échéance >= auj)) L.push('BEGIN:VEVENT', `UID:obj-${o.id}@react-blocs-plan`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${o.échéance.replace(/-/g, '')}`, `SUMMARY:${échap(`🎯 ${o.titre}`)}`, 'END:VEVENT')
  L.push('END:VCALENDAR')
  return L.join('\r\n') + '\r\n'
}

// ---------- revue de la semaine ----------
export function bilanSemaine(data, lundiSemaine) {
  const fin = ajouter(lundiSemaine, 6), idx = parId(data.tâches)
  const prévus = data.placements.filter(p => p.date >= lundiSemaine && p.date <= fin)
  const sessions = data.sessions.filter(s => s.date >= lundiSemaine && s.date <= fin)
  const fait = sessions.reduce((n, s) => n + s.minutes, 0)
  const prévu = prévus.reduce((n, p) => n + p.minutes, 0)
  const nonFaits = prévus.filter(p => !p.fait).map(p => ({ ...p, titre: idx.get(p.tâcheId)?.titre || '?' }))
  const terminées = data.tâches.filter(t => t.terminéeLe && t.terminéeLe >= lundiSemaine && t.terminéeLe <= fin)
  const capa = Array.from({ length: 7 }, (_, i) => capacité(data.dispo, ajouter(lundiSemaine, i))).reduce((a, b) => a + b, 0)
  return { prévu, fait, capacité: capa, nonFaits, terminées, sessions: sessions.length }
}

// ---------- résumé pour l'accueil ----------
export function résumé(brut, auj = aujourdhui()) {
  const data = compléterPlan(brut)
  const idx = parId(data.tâches)
  const duJour = data.placements.filter(p => p.date === auj && idx.has(p.tâcheId))
  const àFaire = duJour.filter(p => !p.fait)
  return { séances: duJour.length, restantes: àFaire.length, minutes: àFaire.reduce((n, p) => n + p.minutes, 0), premier: idx.get(àFaire[0]?.tâcheId)?.titre || '', tâches: data.tâches.filter(t => !fini(t)).length }
}

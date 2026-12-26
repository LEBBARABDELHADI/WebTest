// Atelier — des idées aux tâches. Fonctions pures, testées sans navigateur (outils/atelier/atelier.test.mjs).
//
// Les idées et les sujets vivent dans atelier-<espace>.json. Dès qu'un sujet devient un objectif, l'objectif, ses
// tâches et ses séances vivent dans le plan (plan-<espace>.json) : une seule source de vérité, partagée avec
// « Mon plan », la certification et l'Agenda. Ici, on ne garde que le lien (sujet.objectifId, idée.tâcheId).
import { nouvelleTâche, nouvelObjectif, uid, ajouter, jour, iso, écart } from '../plan/moteur.js'

// ---------- données ----------
const objet = o => (o && typeof o === 'object' && !Array.isArray(o) ? o : {})
const liste = l => (Array.isArray(l) ? l : [])
const entre01 = v => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : null)

export const COULEURS = ['#4a9d94', '#5b8dc9', '#d97fa6', '#8b7ab8', '#7fa650', '#d98a4a', '#c9605a', '#5aa9b8']

export function compléterAtelier(d) {
  const o = objet(d)
  return {
    version: 1,
    sujets: liste(o.sujets).filter(s => s && s.id && typeof s.titre === 'string'),
    idées: liste(o.idées).filter(i => i && i.id && i.sujetId && i.texte).map(i => ({ ...i, x: entre01(i.x), y: entre01(i.y), état: i.état === 'écartée' ? 'écartée' : 'active' })),
    tempêtes: liste(o.tempêtes).filter(t => t && t.id),
    rythme: objet(o.rythme),       // { '0'..'6' (dimanche d'abord) : { nom, emoji, objectifId } }
    jours: objet(o.jours),         // { 'AAAA-MM-JJ' : { emoji, note } }
  }
}

export const nouveauSujet = (titre, auj) => ({ id: uid(), titre: titre.trim(), créé: auj, objectifId: null })

// ---------- effort × impact ----------
// La position d'une idée sur la carte EST son réglage : de gauche à droite la durée, de bas en haut l'impact.
export const DURÉES = [15, 30, 45, 60, 90, 120, 180, 240, 360, 480, 720, 1200]
const dernier = DURÉES.length - 1
export const minutesDe = x => DURÉES[Math.round(entre01(x) * dernier)]
export const impactDe = y => 1 + Math.round(entre01(y) * 4)
export const yDe = impact => (Math.max(1, Math.min(5, impact)) - 1) / 4
// position exacte entre deux graduations : 100 min se place entre 90 et 120
export function xDe(minutes) {
  if (minutes <= DURÉES[0]) return 0
  if (minutes >= DURÉES[dernier]) return 1
  const i = DURÉES.findIndex(d => d >= minutes)
  return (i - 1 + (minutes - DURÉES[i - 1]) / (DURÉES[i] - DURÉES[i - 1])) / dernier
}

export const placée = i => i.x != null && i.y != null
export const placer = (i, x, y) => ({ ...i, x: entre01(x), y: entre01(y), minutes: minutesDe(x), impact: impactDe(y) })
export const réglerDurée = (i, minutes) => ({ ...i, minutes, x: xDe(minutes), y: i.y ?? 0.5, impact: i.impact ?? 3 })
export const réglerImpact = (i, impact) => ({ ...i, impact, y: yDe(impact), x: i.x ?? xDe(60), minutes: i.minutes ?? 60 })

export const ZONES = {
  pépite: { emoji: '💎', nom: 'Pépites', aide: 'vite fait, gros effet : commence par là' },
  chantier: { emoji: '🏗️', nom: 'Grands chantiers', aide: 'gros effet mais long : à étaler sur le calendrier' },
  bonus: { emoji: '🍿', nom: 'Petits plus', aide: 'vite fait, petit effet : pour les creux' },
  trou: { emoji: '🕳️', nom: 'À laisser', aide: 'long pour peu d\'effet : à écarter, sauf bonne raison' },
}
export const zoneDe = i => (!placée(i) ? null : i.x < 0.5 ? (i.y >= 0.5 ? 'pépite' : 'bonus') : (i.y >= 0.5 ? 'chantier' : 'trou'))

// Ordre conseillé : ce qui rapporte le plus par heure passée. Une date tapée dans l'idée passe devant.
const rendement = i => (i.impact ?? 3) / Math.sqrt(Math.max(0.25, (i.minutes ?? 60) / 60))
export const ordreConseillé = idées => [...idées].sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999') || rendement(b) - rendement(a) || String(a.créée || '').localeCompare(String(b.créée || '')))

// Écarte les étiquettes qui se chevauchent, sans changer les réglages (affichage seulement). Tailles en pixels.
export function désempiler(bulles, largeur, hauteur, { l = 104, h = 30, tours = 60 } = {}) {
  const p = bulles.map(b => ({ id: b.id, cx: b.x * largeur, cy: (1 - b.y) * hauteur }))
  const borner = q => { q.cx = Math.max(l / 2, Math.min(largeur - l / 2, q.cx)); q.cy = Math.max(h / 2, Math.min(hauteur - h / 2, q.cy)) }
  p.forEach(borner)
  for (let t = 0; t < tours; t++) {
    let bougé = false
    for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) {
      const dx = l - Math.abs(p[i].cx - p[j].cx), dy = h - Math.abs(p[i].cy - p[j].cy)
      if (dx <= 0.5 || dy <= 0.5) continue
      bougé = true
      // on pousse surtout en vertical : la durée (horizontale) reste lisible
      const sens = p[i].cy <= p[j].cy ? 1 : -1, pas = dy / 2 + 0.5
      p[i].cy -= sens * pas; p[j].cy += sens * pas
      borner(p[i]); borner(p[j])
      if (h - Math.abs(p[i].cy - p[j].cy) > 0.5) { const s = p[i].cx <= p[j].cx ? 1 : -1; p[i].cx -= s * 9; p[j].cx += s * 9; borner(p[i]); borner(p[j]) }
    }
    if (!bougé) break
  }
  return new Map(p.map(q => [q.id, { cx: q.cx, cy: q.cy }]))
}

// ---------- lire une idée tapée d'un trait ----------
// « Appeler le notaire 30 min vendredi !! » → texte, 30 min, vendredi, impact 5.
const JOURS_FR = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
const MOIS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
const sansAccent = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const FIN = '(?=[\\s,.;:!?)]|$)'
const pad = n => String(n).padStart(2, '0')

function dateValide(an, mois, j) {
  const d = new Date(an, mois, j, 12)
  return d.getMonth() === mois && d.getDate() === j ? iso(d) : null
}
// jour et mois sans année : la prochaine fois que cette date arrive
function prochaine(auj, mois, j) {
  const an = jour(auj).getFullYear(), d = dateValide(an, mois, j)
  if (d && d >= auj) return d
  return dateValide(an + 1, mois, j)
}

// `calendrier` : le texte est tapé dans un jour. « 19 h » ou « 9h30 » y est donc une heure, pas une durée (à partir de 7 h).
export function lireIdée(brut, auj, { calendrier = false } = {}) {
  let t = ` ${String(brut).replace(/\s+/g, ' ').trim()} `
  const r = { texte: '', minutes: null, impact: null, date: null, heure: null }
  const prendre = (regex, fn, saufAprès) => { const m = t.match(regex); if (!m || saufAprès?.test(t.slice(0, m.index))) return false; const v = fn(m); if (v === false) return false; t = t.replace(m[0], ' '); return true }

  // impact : « ! » en fin de phrase
  prendre(/\s?(!{1,3})\s*$/, m => { r.impact = [4, 5, 5][m[1].length - 1] })
  // dates
  const poser = d => { if (!d) return false; r.date = d }
  const mots = `(?:(?:avant|pour|d'ici|jusqu'au|jusqu'à)\\s)?(?:le\\s|ce\\s|au\\s)?`
  const essais = [
    [new RegExp(`\\s${mots}(aujourd'hui|aujourd’hui)${FIN}`, 'i'), () => poser(auj)],
    [new RegExp(`\\s${mots}(après-demain|apres-demain)${FIN}`, 'i'), () => poser(ajouter(auj, 2))],
    [new RegExp(`\\s${mots}(demain)${FIN}`, 'i'), () => poser(ajouter(auj, 1))],
    [new RegExp(`\\sdans\\s(\\d{1,3})\\s(jours?|semaines?|mois)${FIN}`, 'i'), m => {
      const n = +m[1]
      if (/^mois/i.test(m[2])) { const d = jour(auj); d.setMonth(d.getMonth() + n); return poser(iso(d)) }
      return poser(ajouter(auj, /^s/i.test(m[2]) ? n * 7 : n))
    }],
    [new RegExp(`\\s${mots}(${JOURS_FR.join('|')})(?:\\sprochain)?${FIN}`, 'i'), m => { const n = (JOURS_FR.indexOf(m[1].toLowerCase()) - jour(auj).getDay() + 7) % 7 || 7; return poser(ajouter(auj, n)) }],
    [new RegExp(`\\s${mots}(\\d{1,2})(?:er)?\\s(${MOIS_FR.join('|')}|fevrier|aout|decembre)(?:\\s(20\\d{2}))?${FIN}`, 'i'), m => {
      const mois = MOIS_FR.findIndex(x => sansAccent(x) === sansAccent(m[2]))
      return poser(m[3] ? dateValide(+m[3], mois, +m[1]) : prochaine(auj, mois, +m[1]))
    }],
    [new RegExp(`\\s${mots}(\\d{1,2})/(\\d{1,2})(?:/(20\\d{2}|\\d{2}))?${FIN}`), m => (+m[2] < 1 || +m[2] > 12 ? false
      : poser(m[3] ? dateValide(m[3].length === 2 ? 2000 + +m[3] : +m[3], +m[2] - 1, +m[1]) : prochaine(auj, +m[2] - 1, +m[1])))],
  ]
  // « le marché du mardi », « les photos du 14 juillet » : la date fait partie de l'idée, on n'y touche pas
  const COMPLÉMENT = /(?:^|\s)(?:du|de|des|un|une|chaque|les|la|tous les)$/i
  for (const [regex, fn] of essais) if (prendre(regex, fn, COMPLÉMENT)) break

  // heure : « à 18h30 », « vers 14h », ou « 14h lundi » (au-delà de midi et avec une date, ce n'est pas une durée)
  const heure = (h, m) => { if (h > 23 || m > 59) return false; r.heure = `${pad(h)}:${pad(m)}` }
  // « de 18h à 20h », « de 18 à 20h », « entre 9h30 et 11h », « 14h-16h », « de 18:00 à 20:00 » : un début et une durée.
  // « de 22h à 1h » finit le lendemain.
  prendre(new RegExp(`\\s(?:(?:de|entre)\\s(\\d{1,2})(?:\\s?[h:]\\s?(\\d{2})?)?|(\\d{1,2})\\s?[h:]\\s?(\\d{2})?)\\s?(?:à|a|et|-|–|jusqu'à|jusqu’à)\\s?(\\d{1,2})\\s?[h:]\\s?(\\d{2})?${FIN}`, 'i'), m => {
    const h = +(m[1] ?? m[3]), min = +(m[2] ?? m[4] ?? 0), début = h * 60 + min, fin = +m[5] * 60 + +(m[6] || 0)
    const durée = fin > début ? fin - début : début >= 1080 && fin <= 360 ? fin + 1440 - début : 0
    if (h < 6 || +m[5] > 24 || !durée || heure(h, min) === false) return false
    r.minutes = durée
  })
  if (!r.heure) prendre(new RegExp(`\\s(?:[àa]|vers|dès)\\s?(\\d{1,2})\\s?[h:]\\s?(\\d{2})?${FIN}`, 'i'), m => heure(+m[1], +(m[2] || 0)))
  if (calendrier && !r.heure) prendre(new RegExp(`\\s([7-9]|1\\d|2[0-3])\\s?h\\s?(\\d{2})?${FIN}`, 'i'), m => heure(+m[1], +(m[2] || 0)))
  // durées
  const durée = n => { const v = Math.round(n / 5) * 5; if (v < 5 || v > 6000) return false; r.minutes = v }
  prendre(new RegExp(`\\s(\\d{1,2})\\s?h\\s?(\\d{2})${FIN}`, 'i'), m => (calendrier && +m[1] >= 7 ? false : +m[1] > 12 && r.date ? (r.heure ? false : heure(+m[1], +m[2])) : durée(+m[1] * 60 + +m[2])))
  if (!r.minutes) prendre(new RegExp(`\\s(\\d{1,2}(?:[.,]\\d)?)\\s?h(eures?)?${FIN}`, 'i'), m => { const n = parseFloat(m[1].replace(',', '.')); if (calendrier && n >= 7 && !m[2]) return false; return n > 12 && r.date ? (r.heure ? false : heure(n, 0)) : durée(n * 60) })
  if (!r.minutes) prendre(new RegExp(`\\s(\\d{1,3})\\s?(?:min|mn|minutes?)${FIN}`, 'i'), m => durée(+m[1]))

  r.texte = t.replace(/\s+/g, ' ').replace(/\s+([,.;:])/g, '$1').replace(/^[\s,;:–-]+|[\s,;:–-]+$/g, '').trim()
  if (r.minutes || r.heure) r.texte = r.texte.replace(/(?:\s(?:de|pendant))+$/i, '')      // « réviser pendant 2 h » : réviser
  // une idée réduite à une date ou une durée n'est pas une idée : on garde le texte tel quel
  if (!r.texte) return { texte: String(brut).trim(), minutes: null, impact: null, date: null, heure: null }
  return r
}

// Un collage de plusieurs lignes donne une idée par ligne, puces et numéros retirés.
export const découper = texte => String(texte).split(/\r?\n/).map(l => l.replace(/^\s*(?:[-–•*▪◦]|\d{1,2}[.)]|\[[ x]?\])\s+/i, '').trim()).filter(Boolean)

export function nouvelleIdée(brut, sujetId, auj, extra = {}) {
  const l = lireIdée(brut, auj)
  let i = { id: uid(), sujetId, texte: l.texte, minutes: null, impact: null, x: null, y: null, date: l.date, heure: l.heure, état: 'active', tâcheId: null, créée: new Date().toISOString(), ...extra }
  // une durée ou un impact tapé place déjà l'idée sur la carte
  if (l.minutes) i = réglerDurée(i, l.minutes)
  if (l.impact) i = réglerImpact(i, l.impact)
  return i
}

// ---------- déclics : des questions qui relancent quand ça bloque ----------
export const DÉCLICS = [
  'Si tu n\'avais que deux heures, que ferais-tu ?',
  'Qu\'est-ce qui pourrait tout faire rater ? Écris l\'inverse.',
  'Qui a déjà réussi ça ? Que lui demanderais-tu ?',
  'Quelle est la plus petite étape faisable ce soir ?',
  'Que ferais-tu si l\'argent n\'était pas un problème ? Et sans un euro ?',
  'Imagine que c\'est fini. Quelle a été la dernière étape ?',
  'De quoi as-tu besoin avant de commencer ? Un outil, un accord, une info ?',
  'Quelle partie repousses-tu depuis longtemps ?',
  'Que peux-tu supprimer, déléguer ou réutiliser ?',
  'Quelle idée paraît ridicule ? Écris-la quand même.',
  'Comment sauras-tu que c\'est réussi ?',
  'Qui pourrait t\'aider dès cette semaine ?',
  'Et si tu devais l\'expliquer à un enfant de dix ans ?',
  'Qu\'est-ce qui te donnerait envie de continuer demain ?',
]

// ---------- d'un sujet à un objectif du plan ----------
export const horizonPour = (échéance, auj) => { if (!échéance) return 'moyen'; const n = écart(auj, échéance); return n <= 31 ? 'court' : n <= 183 ? 'moyen' : 'long' }

// Ajoute au plan l'objectif du sujet et une tâche par idée choisie, dans l'ordre donné. Relancer n'ajoute que les
// nouvelles idées : rien n'est créé en double, et une tâche déjà commencée n'est jamais modifiée.
export function créerObjectif(plan, sujet, idées, { titre, échéance = '', type = 'projet', enchaîner = false, couleur } = {}, auj) {
  const existant = plan.objectifs.find(o => o.id === sujet.objectifId)
  const horizon = horizonPour(échéance, auj)
  const champs = { titre: (titre || sujet.titre).trim(), échéance: échéance || '', type, horizon }
  const objectif = existant
    ? { ...existant, ...champs }
    : nouvelObjectif({ ...champs, valeur: 4, couleur: couleur || COULEURS[plan.objectifs.length % COULEURS.length], source: { type: 'atelier', sujetId: sujet.id } })
  const connues = new Set(plan.tâches.map(t => t.id))
  const àCréer = idées.filter(i => !(i.tâcheId && connues.has(i.tâcheId)))
  const siennes = plan.tâches.filter(t => t.objectifId === objectif.id)
  let ordre = siennes.reduce((n, t) => Math.max(n, t.ordre), Date.now())
  let précédente = enchaîner ? [...siennes].sort((a, b) => a.ordre - b.ordre).at(-1)?.id : null
  const liens = {}
  const tâches = àCréer.map(i => {
    const minutes = i.minutes ?? 60
    const t = nouvelleTâche({
      objectifId: objectif.id, titre: i.texte, estimation: minutes, valeur: i.impact ?? 3, importance: i.impact ?? 3, horizon,
      fractionnable: minutes > 45, échéance: i.date || '', prérequis: précédente ? [précédente] : [], ordre: ++ordre, source: { type: 'atelier', idéeId: i.id },
    })
    if (enchaîner) précédente = t.id
    liens[i.id] = t.id
    return t
  })
  return {
    objectifId: objectif.id, liens, créées: tâches.length,
    plan: { ...plan, objectifs: existant ? plan.objectifs.map(o => (o.id === objectif.id ? objectif : o)) : [...plan.objectifs, objectif], tâches: [...plan.tâches, ...tâches] },
  }
}

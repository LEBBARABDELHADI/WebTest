// Atelier — poser une séance de la durée voulue, la répéter chaque semaine, la décaler, repartir de zéro.
// Fonctions pures sur le plan. Une répétition est une suite de séances ordinaires (même `série`) : chacune se coche,
// se décale ou se retire seule, ou avec les suivantes. Le temps déjà fait n'est jamais touché.
import { nouvelleTâche, uid, ajouter, écart, jour, lundi, heures, dateCourte, réaliséDe, DISPO_DÉFAUT } from '../plan/moteur.js'
import { libre, àVenir } from './calendrier.js'

const pad = n => String(n).padStart(2, '0')
const enMinutes = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b }
const enHeure = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`

// ---------- la tâche suit ses séances ----------
// Poser plus de temps que prévu agrandit la tâche ; retirer ces séances lui rend sa durée d'origine. Si sa durée a été
// changée à la main entre-temps (Mon plan, carte de tri), c'est cette nouvelle durée qui devient l'origine.
function ajuster(plan, ids) {
  const visées = new Set(ids)
  return {
    ...plan,
    tâches: plan.tâches.map(t => {
      if (!visées.has(t.id)) return t
      const { agrandie, ...reste } = t
      const origine = agrandie && agrandie.à === t.estimation ? agrandie.de : t.estimation
      const besoin = réaliséDe(plan, t.id) + plan.placements.filter(p => p.tâcheId === t.id && p.épinglé && !p.fait && p.état !== 'manqué').reduce((n, p) => n + Number(p.minutes), 0)
      return besoin > origine ? { ...reste, estimation: besoin, agrandie: { de: origine, à: besoin } } : { ...reste, estimation: origine }
    }),
  }
}

// ---------- répétition ----------
// Dates d'une répétition : les jours choisis (0 = dimanche), toutes les `toutes` semaines, de `du` à `au` inclus.
export function occurrences({ du, jours, toutes = 1, au }) {
  if (!jours?.length || !au || au < du) return []
  const dates = [], choisis = new Set(jours)
  for (let s = lundi(du); s <= au && dates.length < 400; s = ajouter(s, 7 * toutes)) {
    for (let k = 0; k < 7; k++) { const d = ajouter(s, k); if (d >= du && d <= au && choisis.has(jour(d).getDay())) dates.push(d) }
  }
  return dates
}

// Jours où la séance ne tient pas dans le temps libre.
export const débordements = (plan, dates, minutes) => dates.filter(d => libre(plan, d) < minutes)

// Pose la même séance à toutes ces dates, pour une tâche existante ou une nouvelle (titre + objectif).
export function poserSéances(plan, { tâcheId, titre, objectifId = '', minutes, heure = '', dates, auj = '' }) {
  if (!dates.length || !(minutes > 0)) return { plan, tâcheId: null, ids: [] }
  let p = plan, t = plan.tâches.find(x => x.id === tâcheId)
  if (!t) {
    const o = plan.objectifs.find(x => x.id === objectifId)
    t = nouvelleTâche({ titre: titre.trim(), objectifId: o ? o.id : '', estimation: minutes, fractionnable: minutes > 45, horizon: o?.horizon || 'court', source: { type: 'atelier' } })
    p = { ...p, tâches: [...p.tâches, t] }
  }
  const série = dates.length > 1 ? uid() : null
  const neuves = dates.map(date => ({ id: uid(), tâcheId: t.id, date, minutes, état: 'confirmé', épinglé: true, fait: false, ...(heure ? { heure } : {}), ...(série ? { série } : {}) }))
  p = {
    ...p,
    // posée à la main : les séances que Mon plan avait prévues pour cette tâche sont remplacées
    placements: [...p.placements.filter(x => x.tâcheId !== t.id || x.épinglé || x.fait || x.date < auj), ...neuves],
    tâches: série ? p.tâches.map(x => (x.id === t.id ? { ...x, fractionnable: true } : x)) : p.tâches,
  }
  return { plan: ajuster(p, [t.id]), tâcheId: t.id, ids: neuves.map(x => x.id) }
}

// ---------- une séance, ou celle-ci et les suivantes ----------
export function suite(plan, id, portée = 'une') {
  const p = plan.placements.find(x => x.id === id)
  if (!p) return []
  if (portée !== 'suite' || !p.série) return [p]
  return plan.placements.filter(x => x.série === p.série && !x.fait && x.état !== 'manqué' && x.date >= p.date).sort((a, b) => a.date.localeCompare(b.date))
}
export function rangDans(plan, p) {
  if (!p.série) return null
  const s = plan.placements.filter(x => x.série === p.série).sort((a, b) => a.date.localeCompare(b.date))
  return s.length > 1 ? { rang: s.findIndex(x => x.id === p.id) + 1, sur: s.length, suivantes: suite(plan, p.id, 'suite').length } : null
}

const modifier = (plan, séances, fn) => { const ids = new Set(séances.map(x => x.id)); return { ...plan, placements: plan.placements.map(x => (ids.has(x.id) ? { ...x, ...fn(x), épinglé: true } : x)) } }

// Décaler : d'un nombre de jours (dans la semaine, ou de semaine en semaine) et/ou de minutes dans la journée.
export function décaler(plan, id, { jours = 0, minutes = 0 }, portée, auj) {
  const s = suite(plan, id, portée)
  if (!s.length) return { plan, raison: 'Séance introuvable.' }
  if (ajouter(s[0].date, jours) < auj) return { plan, raison: 'Ce serait dans le passé.' }
  const début = x => enMinutes(x.heure || plan.dispo.heure || DISPO_DÉFAUT.heure) + minutes
  if (minutes && s.some(x => début(x) < 0 || début(x) + Number(x.minutes) > 1440)) return { plan, raison: 'La séance sortirait de la journée.' }
  return { plan: modifier(plan, s, x => ({ date: ajouter(x.date, jours), ...(minutes ? { heure: enHeure(début(x)) } : {}) })), nombre: s.length }
}
export const décalerAu = (plan, id, date, portée, auj) => { const p = plan.placements.find(x => x.id === id); return p ? décaler(plan, id, { jours: écart(p.date, date) }, portée, auj) : { plan, raison: 'Séance introuvable.' } }

// Changer l'heure ou la durée.
export function régler(plan, id, champs, portée) {
  const s = suite(plan, id, portée), p = modifier(plan, s, () => champs)
  return champs.minutes ? ajuster(p, s.map(x => x.tâcheId)) : p
}
export function retirer(plan, id, portée) {
  const s = suite(plan, id, portée), ids = new Set(s.map(x => x.id))
  return { plan: ajuster({ ...plan, placements: plan.placements.filter(x => !ids.has(x.id)) }, s.map(x => x.tâcheId)), nombre: s.length }
}

// Une autre séance à la même heure ce jour-là ? (seulement entre séances qui ont une heure)
export function chevauche(plan, p) {
  if (!p.heure) return null
  const a = enMinutes(p.heure), b = a + Number(p.minutes)
  const autre = plan.placements.find(x => x.id !== p.id && x.date === p.date && x.heure && x.état !== 'manqué' && enMinutes(x.heure) < b && enMinutes(x.heure) + Number(x.minutes) > a)
  return autre ? plan.tâches.find(t => t.id === autre.tâcheId)?.titre || null : null
}

// ---------- repartir de zéro ----------
// Retire les séances à venir (de tout, ou d'un objectif). Les séances passées non cochées quittent le calendrier mais
// restent comptées comme manquées dans les bilans. Objectifs, tâches et temps fait restent.
export function réinitialiser(plan, atelier, { objectifId = '*', jours = false, rythme = false }, auj) {
  const siennes = new Set(plan.tâches.filter(t => objectifId === '*' || (t.objectifId || '') === objectifId).map(t => t.id))
  const visée = p => siennes.has(p.tâcheId) && !p.fait && p.état !== 'manqué'
  const futures = plan.placements.filter(p => visée(p) && p.date >= auj)
  const placements = plan.placements.filter(p => !(visée(p) && p.date >= auj)).map(p => (visée(p) ? { ...p, état: 'manqué' } : p))
  let p = ajuster({ ...plan, placements }, [...siennes]), a = atelier
  if (jours) { p = { ...p, dispo: { ...p.dispo, exceptions: Object.fromEntries(Object.entries(p.dispo.exceptions).filter(([d]) => d < auj)) } }; a = { ...a, jours: {} } }
  if (rythme) { p = { ...p, dispo: { ...p.dispo, semaine: [...DISPO_DÉFAUT.semaine] } }; a = { ...a, rythme: {} } }
  return { plan: p, atelier: a, retirées: futures.length }
}
export function àEffacer(plan, objectifId, auj) {
  const idx = new Map(plan.tâches.map(t => [t.id, t])), l = plan.placements.filter(p => idx.has(p.tâcheId) && (objectifId === '*' || (idx.get(p.tâcheId).objectifId || '') === objectifId))
  const futures = l.filter(p => àVenir(p, auj))
  return { futures: futures.length, passées: l.filter(p => !p.fait && p.état !== 'manqué' && p.date < auj).length, monPlan: futures.filter(p => !p.épinglé).length, minutes: futures.reduce((n, p) => n + Number(p.minutes), 0) }
}

// ---------- phrases ----------
const NOMS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
export const heureFr = h => { const [a, b] = h.split(':'); return `${+a} h${b === '00' ? '' : ` ${b}`}` }   // 18:00 → 18 h
const enListe = l => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} et ${l.at(-1)}`)
export const joursEnMots = jours => enListe([1, 2, 3, 4, 5, 6, 0].filter(j => jours.includes(j)).map(j => NOMS[j]))
export function décrireSéances({ dates, minutes, heure, jours, toutes }) {
  const h = heure ? ` à ${heureFr(heure)}` : ''
  if (!dates.length) return ''
  if (!jours) return `${heures(minutes)}, ${dateCourte(dates[0])}${h}`
  return `${dates.length} séance${dates.length > 1 ? 's' : ''} de ${heures(minutes)}, ${toutes === 2 ? 'une semaine sur deux : ' : ''}chaque ${joursEnMots(jours)}${h}, ${dates.length > 1 ? `du ${dateCourte(dates[0])} au ${dateCourte(dates.at(-1))} (${heures(dates.length * minutes)} en tout)` : `le ${dateCourte(dates[0])}`}`
}

// Aides des tests : les répétitions telles que la première version de l'Atelier les enregistrait (même `série`, sans règle).
// Elles existent peut-être dans les données : tout doit marcher avec elles.
import { ajouter, jour, lundi, nouvelleTâche, uid } from '../../src/lib/plan/moteur.js'
import { ajuster } from '../../src/lib/atelier/seances.js'
import { décalerAu } from '../../src/lib/atelier/series.js'

// Dates d'une répétition : les jours choisis (0 = dimanche), toutes les `toutes` semaines, de `du` à `au` inclus.
export function occurrences({ du, jours, toutes = 1, au }) {
  if (!jours?.length || !au || au < du) return []
  const dates = [], choisis = new Set(jours)
  for (let s = lundi(du); s <= au && dates.length < 400; s = ajouter(s, 7 * toutes)) {
    for (let k = 0; k < 7; k++) { const d = ajouter(s, k); if (d >= du && d <= au && choisis.has(jour(d).getDay())) dates.push(d) }
  }
  return dates
}

// Pose la même séance à toutes ces dates, pour une tâche existante ou une nouvelle (titre + objectif).
export function poserSéances(plan, { tâcheId, titre, objectifId = '', minutes, heure = '', dates, auj = '2026-12-25' }) {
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
  return { plan: ajuster(p, [t.id], auj), tâcheId: t.id, ids: neuves.map(x => x.id) }
}

// Décaler d'un nombre de jours, comme on toucherait le jour correspondant.
export const décaler = (plan, id, { jours }, portée, auj) => décalerAu(plan, id, ajouter(plan.placements.find(p => p.id === id).date, jours), portée, auj)

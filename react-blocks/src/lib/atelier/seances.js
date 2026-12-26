// Atelier — poser une séance d'un toucher ou d'un trait, vider des jours, supprimer une tâche ou un objectif, repartir de zéro.
// Fonctions pures sur le plan. Le temps déjà fait n'est jamais touché. La répétition est dans series.js.
import { nouvelleTâche, réaliséDe, réalisés, restantDe, supprimerTâche, faireSéance, terminer, capacité, DISPO_DÉFAUT } from '../plan/moteur.js'
import { libre, occupé, resteÀPoser, posableLe, enPlacement, rattraper, attendue, àVenir } from './calendrier.js'

const enMinutes = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b }

// ---------- la tâche suit ses séances ----------
const CLOSES = ['terminée', 'abandonnée'], total = l => l.reduce((n, p) => n + Number(p.minutes), 0)

// La durée. Poser plus de temps que prévu agrandit la tâche ; retirer ces séances lui rend sa durée d'origine. Si sa durée a
// été changée à la main entre-temps (Mon plan, carte de tri), c'est cette nouvelle durée qui devient l'origine. Une séance en
// retard reste comptée si elle l'était, mais n'agrandit jamais la tâche : reposer son temps ailleurs ne le compte pas deux fois.
// Une tâche écrite dans un jour n'a pas d'origine (0) : elle dure ce que durent ses séances, ou une seule (`une`) s'il n'en
// reste pas.
// L'état. Une tâche close à qui l'on redonne une séance à venir redevient en cours ; répétée, une tâche d'un bloc se coupe.
// `avant` retient ce qui a changé, pour le rendre quand il n'en reste rien.
export function ajuster(plan, ids, auj) {
  const visées = new Set(ids)
  return {
    ...plan,
    tâches: plan.tâches.map(t => {
      if (!visées.has(t.id)) return t
      const { agrandie, avant: noté, ...r } = t, fait = réaliséDe(plan, t.id)
      const posées = plan.placements.filter(p => p.tâcheId === t.id && p.épinglé && attendue(p, auj)).sort((a, b) => a.date.localeCompare(b.date)), futures = posées.filter(p => p.date >= auj)
      const suivie = !!agrandie && agrandie.à === t.estimation, origine = suivie ? agrandie.de : t.estimation
      const besoin = suivie || futures.length ? Math.max(fait + total(futures), Math.min(t.estimation, fait + total(posées))) : 0
      const une = origine ? 0 : posées.at(-1)?.minutes || agrandie?.une || t.estimation
      r.estimation = Math.max(besoin, origine) || une
      if (r.estimation > origine) r.agrandie = { de: origine, à: r.estimation, ...(une ? { une } : {}) }

      const avant = { ...noté }
      if (CLOSES.includes(t.statut) && futures.length && t.source?.type !== 'certification') { Object.assign(avant, { statut: t.statut, terminéeLe: t.terminéeLe || '', fait }); r.statut = 'en cours'; delete r.terminéeLe }
      if (avant.bloc && !posées.some(p => p.série)) { r.fractionnable = false; delete avant.bloc }
      if (avant.statut && !posées.length) {
        // travaillée depuis, elle ne redevient pas ce qu'elle était
        if (fait === avant.fait) { r.statut = avant.statut; if (avant.terminéeLe) r.terminéeLe = avant.terminéeLe }
        for (const c of ['statut', 'terminéeLe', 'fait']) delete avant[c]
      }
      return Object.keys(avant).length ? { ...r, avant } : r
    }),
  }
}

// Une tâche est finie quand tout son temps est fait et qu'aucune séance n'est attendue ; sa date est celle de la dernière
// séance faite. Écrite dans un jour, elle n'existe que par ses séances : si la dernière est supprimée sans que rien n'ait été
// fait, elle part aussi (rangée si d'anciennes séances comptent comme manquées), sinon elle reviendrait « à poser ».
export function clore(plan, tâcheIds, auj) {
  let p = plan
  const closes = []
  for (const id of new Set(tâcheIds)) {
    const t = p.tâches.find(x => x.id === id), siennes = p.placements.filter(x => x.tâcheId === id), faites = p.sessions.filter(x => x.tâcheId === id).map(x => x.date).sort()
    if (!t || CLOSES.includes(t.statut) || siennes.some(x => attendue(x, auj))) continue
    if (faites.length) {
      const r = restantDe(t, réalisés(p.sessions)) || t.validation ? null : terminer(p, id, { auj: faites.at(-1) })
      if (r?.ok) { p = r.data; closes.push({ id, finie: true }) }
    } else if (t.source?.directe) {
      p = siennes.length ? { ...p, tâches: p.tâches.map(x => (x.id === id ? { ...x, statut: 'abandonnée' } : x)), placements: p.placements.map(x => (x.tâcheId === id ? { ...x, état: 'manqué' } : x)) } : supprimerTâche(p, id).data
      closes.push({ id, finie: false })
    }
  }
  return { plan: p, closes }
}

// Temps déjà chronométré ce jour-là pour cette tâche et pas encore attribué à une séance de ce jour : cocher ne le compte pas
// deux fois. (Une séance cochée en avance s'ajoute, elle.)
export function déjàChronométré(plan, tâcheId, date) {
  const duJour = plan.sessions.filter(s => s.tâcheId === tâcheId && s.date === date), libre = duJour.filter(s => !s.placementId).reduce((n, s) => n + Number(s.minutes), 0)
  const attribué = plan.placements.filter(p => p.tâcheId === tâcheId && p.date === date && p.fait).reduce((n, p) => n + Math.max(0, Number(p.minutes) - duJour.filter(s => s.placementId === p.id).reduce((m, s) => m + Number(s.minutes), 0)), 0)
  return Math.max(0, libre - attribué)
}

// Cocher une séance. Une séance en retard a été faite le jour où elle était prévue : c'est là que son temps est enregistré.
export function cocher(plan, id, auj) {
  const p = plan.placements.find(x => x.id === id)
  if (!p || p.fait) return plan
  const le = p.date < auj ? p.date : auj, d = faireSéance(plan, id, p.date === le ? Math.max(0, p.minutes - déjàChronométré(plan, p.tâcheId, le)) : p.minutes, le)
  const commencée = { ...d, tâches: d.tâches.map(t => (t.id === p.tâcheId && t.statut === 'à faire' ? { ...t, statut: 'en cours' } : t)) }
  return clore(ajuster(commencée, [p.tâcheId], auj), [p.tâcheId], auj).plan
}

// De combien ce jour dépasse-t-il le temps qu'on lui a donné ?
export const débordeDe = (plan, date) => Math.max(0, occupé(plan, date) - capacité(plan.dispo, date))

// ---------- poser une tâche nouvelle ----------
// Écrite dans un jour du calendrier : la tâche est créée avec sa séance, et marquée `directe` (elle partira avec la dernière).
export function poserNouvelle(plan, { titre, objectifId = '', minutes, heure = '', date }) {
  const o = plan.objectifs.find(x => x.id === objectifId), t = nouvelleTâche({ titre: titre.trim(), objectifId: o ? o.id : '', estimation: minutes, fractionnable: minutes > 45, horizon: o?.horizon || 'court', source: { type: 'atelier', directe: true }, agrandie: { de: 0, à: minutes, une: minutes } })
  const p = enPlacement({ tâcheId: t.id, date, minutes, heure })
  const suivant = { ...plan, tâches: [...plan.tâches, t], placements: [...plan.placements, p] }
  return { plan: suivant, id: p.id, minutes, déborde: débordeDe(suivant, date) }
}

// Une autre séance à la même heure ce jour-là ? (seulement entre séances qui ont une heure)
export function chevauche(plan, p) {
  if (!p.heure) return null
  const a = enMinutes(p.heure), b = a + Number(p.minutes)
  const autre = plan.placements.find(x => x.id !== p.id && x.date === p.date && x.heure && x.état !== 'manqué' && enMinutes(x.heure) < b && enMinutes(x.heure) + Number(x.minutes) > a)
  return autre ? plan.tâches.find(t => t.id === autre.tâcheId)?.titre || null : null
}

// ---------- poser d'un toucher ----------
// Ce qui reste à poser de la tâche, limité à la place libre si elle peut se couper. S'il ne reste rien, c'est une séance de
// plus : la tâche s'agrandit d'autant. Un jour trop plein n'est pas refusé : `déborde` le dit.
export function poserIci(plan, tâcheId, date, { heure, minutes, auj }) {
  const t = plan.tâches.find(x => x.id === tâcheId)
  if (!t) return { plan, raison: 'Tâche introuvable.' }
  if (date < auj) return { plan, raison: 'Ce jour est passé.' }
  const place = libre(plan, date), reste = resteÀPoser(plan, t, auj), dernière = plan.placements.filter(p => p.tâcheId === t.id).sort((a, b) => a.date.localeCompare(b.date)).at(-1)
  const voulu = minutes || reste || dernière?.minutes || Math.min(t.estimation, plan.dispo.séanceMax)
  let m = voulu
  if (!minutes && reste && t.fractionnable) {
    m = Math.min(voulu, 240, place >= 15 ? place : plan.dispo.séanceMax)
    if (voulu - m > 0 && voulu - m < 15 && m >= 30) m = voulu - 15      // pas de miette à poser ensuite
  }
  const p = enPlacement({ tâcheId, date, minutes: m, heure }), gêne = posableLe(plan, t, date, auj)
  const posée = ajuster({ ...plan, placements: [...plan.placements, p] }, [tâcheId], auj), suivant = reste ? rattraper(posée, [tâcheId], auj) : posée
  return { plan: suivant, id: p.id, minutes: m, déborde: débordeDe(suivant, date), reste: resteÀPoser(suivant, suivant.tâches.find(x => x.id === tâcheId), auj), gêne }
}

// ---------- supprimer ----------
// Vide ces jours de leurs séances à venir. Celles que Mon plan a calculées (non épinglées) restent : il les replacerait.
export function viderJours(plan, dates, auj) {
  const d = new Set(dates), idx = new Set(plan.tâches.map(t => t.id)), là = plan.placements.filter(p => d.has(p.date) && àVenir(p, auj) && idx.has(p.tâcheId))
  const parties = là.filter(p => p.épinglé), ids = new Set(parties.map(p => p.id)), tâches = parties.map(p => p.tâcheId)
  const r = clore(ajuster({ ...plan, placements: plan.placements.filter(p => !ids.has(p.id)) }, tâches, auj), tâches, auj)
  return { plan: r.plan, nombre: parties.length, restent: là.length - parties.length }
}

// Une tâche : ses séances à venir partent avec elle. Si du temps y est enregistré, elle est rangée (« abandonnée ») pour
// garder l'historique, et ses séances passées non cochées sont comptées comme manquées ; sinon elle disparaît.
export function enleverTâche(plan, id, auj) {
  const r = supprimerTâche(plan, id)
  if (r.ok) return { plan: r.data, gardée: false }
  if (!plan.tâches.some(t => t.id === id)) return { plan, raison: r.raison }
  const placements = plan.placements.filter(p => p.tâcheId !== id || !àVenir(p, auj)).map(p => (p.tâcheId === id && !p.fait && p.état !== 'manqué' ? { ...p, état: 'manqué' } : p))
  const p = ajuster({ ...plan, placements }, [id], auj)
  return { plan: { ...p, tâches: p.tâches.map(t => (t.id === id ? { ...t, statut: 'abandonnée' } : t)) }, gardée: true }
}

// Un objectif et ses tâches. Celles où du temps est enregistré sont rangées sans objectif : le temps fait reste dans les
// bilans. Côté Atelier, le sujet et ses idées redeviennent libres, et les jours réservés à cet objectif aussi.
export function enleverObjectif(plan, atelier, id, auj) {
  let p = plan, gardées = 0
  const siennes = plan.tâches.filter(t => t.objectifId === id)
  for (const t of siennes) { const r = enleverTâche(p, t.id, auj); p = r.plan; if (r.gardée) gardées++ }
  p = { ...p, objectifs: p.objectifs.filter(o => o.id !== id), tâches: p.tâches.map(t => (t.objectifId === id ? { ...t, objectifId: '' } : t)) }
  const rythme = Object.fromEntries(Object.entries(atelier.rythme).map(([j, r]) => [j, r?.objectifId === id ? { ...r, objectifId: '' } : r]))
  const ids = new Set(siennes.map(t => t.id)), idées = atelier.idées.map(i => (ids.has(i.tâcheId) ? { ...i, tâcheId: null } : i))
  return { plan: p, atelier: { ...atelier, rythme, idées, sujets: atelier.sujets.map(s => (s.objectifId === id ? { ...s, objectifId: null } : s)) }, tâches: siennes.length, gardées }
}

// ---------- repartir de zéro ----------
// Retire les séances à venir (de tout, ou d'un objectif). Les séances passées non cochées quittent le calendrier mais
// restent comptées comme manquées dans les bilans. Objectifs, tâches et temps fait restent.
export function réinitialiser(plan, atelier, { objectifId = '*', jours = false, rythme = false }, auj) {
  const siennes = new Set(plan.tâches.filter(t => objectifId === '*' || (t.objectifId || '') === objectifId).map(t => t.id))
  const visée = p => siennes.has(p.tâcheId) && !p.fait && p.état !== 'manqué'
  const futures = plan.placements.filter(p => visée(p) && p.date >= auj)
  const placements = plan.placements.filter(p => !(visée(p) && p.date >= auj)).map(p => (visée(p) ? { ...p, état: 'manqué' } : p))
  // la durée suit ; une tâche dont tout est fait est finie. Les autres restent, « à poser »
  const suivies = ajuster({ ...plan, placements }, [...siennes], auj), faites = new Set(plan.sessions.map(x => x.tâcheId))
  let p = clore(suivies, [...siennes].filter(id => faites.has(id)), auj).plan, a = atelier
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

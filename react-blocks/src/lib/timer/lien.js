// Sur quoi je travaille : ce que l'on peut choisir, et où va le temps à la fin. Fonctions pures.
import { compléterPlan, parId, priorités, arrêter } from '../plan/moteur.js'
import { séancesLe } from '../atelier/calendrier.js'
import { cocher, déjàChronométré } from '../atelier/seances.js'
import { analyserAujourdhui } from '../aujourdhui.js'
import { fusionner } from '../fusion.js'

const titreDe = texte => String(texte || '').split('\n')[0].trim() || 'Tâche'

// ---------- choisir ----------
// Les séances d'aujourd'hui pas encore faites. Le temps proposé est ce qu'il en reste : 45 min prévues, 20 déjà chronométrées → 25.
export function séancesDuJour(brut, espace, auj) {
  const plan = compléterPlan(brut), idx = parId(plan.tâches)
  return séancesLe(plan, auj).filter(p => !p.fait).sort((a, b) => (a.heure || '99').localeCompare(b.heure || '99')).map(p => {
    const reste = p.minutes - déjàChronométré(plan, p.tâcheId, auj)
    return { type: 'plan', espace, tâcheId: p.tâcheId, placementId: p.id, titre: idx.get(p.tâcheId).titre, minutes: reste > 0 ? reste : p.minutes, prévu: p.minutes, heure: p.heure || '', jour: auj }
  })
}
// Les autres tâches du plan que l'on peut avancer, la plus utile d'abord.
export function autresDuPlan(brut, espace, auj, max = 12) {
  const plan = compléterPlan(brut), prévues = new Set(séancesLe(plan, auj).filter(p => !p.fait).map(p => p.tâcheId))
  return priorités(plan, auj).filter(p => ['à faire', 'en cours'].includes(p.statut) && p.restant > 0 && !prévues.has(p.t.id)).slice(0, max)
    .map(p => ({ type: 'plan', espace, tâcheId: p.t.id, placementId: null, titre: p.t.titre, minutes: Math.min(p.restant, plan.dispo.séanceMax) }))
}
// Les cartes de Programme : celles du jour, puis les autres.
export function duProgramme(brut, espace, auj) {
  const data = brut || {}, a = analyserAujourdhui(data, auj), cartes = new Map((data.cartes || []).map(c => [c.id, c]))
  const jour = [...a.enRetard, ...a.échéance, ...a.colonne, ...a.planifiées.map(e => cartes.get(e.carteId)).filter(Boolean)], vues = new Set(jour.map(c => c.id))
  const autres = (data.cartes || []).filter(c => !c.archivé && !c.fait && c.colonneId !== a.colonneTerminée?.id && !vues.has(c.id))
  const lien = c => ({ type: 'programme', espace, carteId: c.id, titre: titreDe(c.texte), minutes: null })
  return { jour: jour.map(lien), autres: autres.map(lien) }
}

// Un choix qui vise la séance d'un autre jour ne garde que sa tâche.
export const àJour = (lien, jour) => (lien?.placementId && lien.jour !== jour ? { ...lien, placementId: null, jour: null } : lien)

// ---------- compter ----------
// Les mêmes écritures sont faites sur la copie de l'appareil, puis sur la version en ligne, parfois après un essai manqué, et
// deux appareils finissent par réunir leurs copies. Chaque ajout porte donc un identifiant fixe : fait deux fois, il ne compte
// qu'une fois. Quand il n'y a rien à changer, la donnée revient telle quelle (même objet).
const objet = o => (o && typeof o === 'object' && !Array.isArray(o) ? o : {})
// Cocher ajoute au besoin le temps manquant de la séance : cette session reçoit un identifiant fixe, elle aussi.
function cocherFixe(plan, placementId, jour, id) {
  const là = new Set(plan.sessions.map(x => x.id)), d = cocher(plan, placementId, jour)
  return { ...d, sessions: d.sessions.map(x => (là.has(x.id) ? x : { ...x, id })) }
}
// Une séance cochée à la main pendant que la bougie brûlait contient déjà son temps : on n'ajoute que ce qui dépasse.
// `déjà` : ce que l'appareil sait de cette séance cochée, et que la version en ligne n'a peut-être pas encore reçu.
export function tempsCoché(brut, { placementId, jour }) {
  const plan = compléterPlan(brut), p = placementId && plan.placements.find(x => x.id === placementId && x.date === jour)
  return p?.fait ? plan.sessions.filter(x => x.placementId === placementId).map(x => [x.id, Number(x.minutes)]) : []
}
export function resteÀCompter(brut, { placementId, jour, minutes, déjà = [] }) {
  return Math.max(0, minutes - [...new Map([...déjà, ...tempsCoché(brut, { placementId, jour })]).values()].reduce((n, m) => n + m, 0))
}
export function compterPlan(brut, { id, tâcheId, placementId, jour, minutes, déjà, début = null, fin = null }) {
  const plan = compléterPlan(brut), reste = resteÀCompter(plan, { placementId, jour, minutes, déjà })
  if (!reste || plan.sessions.some(x => x.id === id) || !plan.tâches.some(t => t.id === tâcheId)) return brut
  const d = {
    ...plan,
    sessions: [...plan.sessions, { id, tâcheId, minutes: reste, date: jour, origine: 'minuteur', début, fin, placementId: null }],
    tâches: plan.tâches.map(t => (t.id === tâcheId && t.statut === 'à faire' ? { ...t, statut: 'en cours' } : t)),
  }
  // tout le temps prévu pour la séance de ce jour y est : elle est cochée
  const p = placementId && d.placements.find(x => x.id === placementId && x.date === jour && !x.fait)
  return p && déjàChronométré(d, tâcheId, jour) >= p.minutes ? cocherFixe(d, placementId, jour, `${id}-reste`) : d
}
export function cocherSéance(brut, { id, placementId, jour }) {
  const plan = compléterPlan(brut)
  return plan.placements.some(p => p.id === placementId && !p.fait) ? cocherFixe(plan, placementId, jour, id) : brut
}
export const séanceFaite = (plan, placementId) => !!plan?.placements?.find(p => p.id === placementId)?.fait
// Le chronomètre de Mon plan tourne encore ? On l'arrête (son temps est gardé) : deux minuteurs compteraient deux fois.
export function libérerPlan(brut, { à }) {
  const plan = compléterPlan(brut), e = plan.enCours
  if (!e) return brut
  const là = new Set(plan.sessions.map(x => x.id)), d = arrêter(plan, new Date(à).toISOString())
  return { ...d, sessions: d.sessions.map(x => (là.has(x.id) ? x : { ...x, id: `chrono-${e.tâcheId}-${new Date(e.début).getTime()}` })) }
}
// Le temps d'une carte et d'une habitude est rangé par séance, pas en un seul total : deux appareils s'additionnent.
export function compterCarte(brut, { id, carteId, minutes }) {
  const c = (brut?.cartes || []).find(x => x.id === carteId)
  return !c || objet(c.temps)[id] ? brut : { ...brut, cartes: brut.cartes.map(x => (x.id === carteId ? { ...x, temps: { ...objet(x.temps), [id]: minutes } } : x)) }
}
export const tempsDeCarte = c => Object.values(objet(c?.temps)).reduce((n, m) => n + (Number(m) || 0), 0)
// `cochéesParMinuteur` retient les jours cochés par le Timer et non à la main : annuler ne décoche que ceux-là.
export function compterHabitude(brut, { id, habitudeId, minutes, jour }) {
  const d = objet(brut), duJour = objet(objet(d.minuteur)[jour]), siennes = objet(duJour[habitudeId]), coches = objet(objet(d.coches)[jour]), poser = (o, v) => ({ ...objet(o), [jour]: { ...objet(objet(o)[jour]), [habitudeId]: v } })
  if (siennes[id]) return brut
  return { ...d, minuteur: poser(d.minuteur, { ...siennes, [id]: minutes }), ...(coches[habitudeId] ? {} : { coches: poser(d.coches, true), cochéesParMinuteur: poser(d.cochéesParMinuteur, true) }) }
}

// ---------- annuler ----------
// Ce qu'une écriture a changé dans le plan, et rien d'autre : de quoi la défaire sans toucher au reste.
export function retouche(avant, après, { tâcheId, placementId }) {
  const a = compléterPlan(avant), b = compléterPlan(après), sans = (l, m) => { const là = new Set(m.map(x => x.id)); return l.filter(x => !là.has(x.id)).map(x => x.id) }, de = (l, id) => l.find(x => x.id === id) || null
  return { tâcheId, placementId, sessions: sans(b.sessions, a.sessions), ajoutées: sans(b.tâches, a.tâches), tâche: [de(a.tâches, tâcheId), de(b.tâches, tâcheId)], placement: [de(a.placements, placementId), de(b.placements, placementId)] }
}
export function défairePlan(brut, r) {
  const plan = compléterPlan(brut), revenir = (x, [avant, après]) => (avant && après ? fusionner(après, avant, x) : x), sessions = plan.sessions.filter(x => !r.sessions.includes(x.id))
  const cochéeAutrement = sessions.some(x => x.placementId && x.placementId === r.placementId) // à la main, depuis : elle le reste
  return {
    ...plan,
    sessions,
    tâches: plan.tâches.filter(x => !r.ajoutées.includes(x.id)).map(x => (x.id === r.tâcheId ? revenir(x, r.tâche) : x)),
    placements: plan.placements.map(x => (x.id === r.placementId && !cochéeAutrement ? revenir(x, r.placement) : x)),
  }
}
const sansClé = (o, clé) => Object.fromEntries(Object.entries(objet(o)).filter(([k]) => k !== clé))
// Un compteur vidé reste en place, vide : enlevé, il emporterait le temps ajouté au même moment par un autre appareil.
export function défaireCarte(brut, { id, carteId }) {
  return { ...brut, cartes: (brut?.cartes || []).map(x => (x.id === carteId && objet(x.temps)[id] ? { ...x, temps: sansClé(x.temps, id) } : x)) }
}
export function défaireHabitude(brut, { id, habitudeId, jour }) {
  const d = objet(brut), duJour = objet(objet(d.minuteur)[jour]), siennes = sansClé(duJour[habitudeId], id), encore = Object.keys(siennes).length > 0, enlever = o => ({ ...objet(o), [jour]: sansClé(objet(o)[jour], habitudeId) })
  return { ...d, minuteur: { ...objet(d.minuteur), [jour]: { ...duJour, [habitudeId]: siennes } }, ...(!encore && objet(objet(d.cochéesParMinuteur)[jour])[habitudeId] ? { coches: enlever(d.coches), cochéesParMinuteur: enlever(d.cochéesParMinuteur) } : {}) }
}

// Tout est parti en ligne : pour ce que le Timer est seul à écrire, c'est la version en ligne qui a raison. (Le temps ajouté par « Séance
// faite » ou les jours cochés par le Timer dépendent de ce que chaque copie connaissait.) Le reste de la copie ne change pas.
export function commeEnLigne(local, enLigne) {
  const parId = l => new Map((Array.isArray(l) ? l : []).map(x => [x.id, x])), d = { ...local }
  if (Array.isArray(local.sessions)) { const m = parId(enLigne.sessions); d.sessions = local.sessions.map(x => (/^timer-/.test(x.id) && m.get(x.id)) || x) }
  if (Array.isArray(local.cartes)) { const m = parId(enLigne.cartes); d.cartes = local.cartes.map(x => (m.get(x.id)?.temps ? { ...x, temps: m.get(x.id).temps } : x)) }
  for (const k of ['minuteur', 'cochéesParMinuteur']) if (enLigne[k]) d[k] = enLigne[k]
  return d
}

// ---------- les écritures, telles qu'elles attendent dans envois.js ----------
export const ÉCRITURES = { plan: compterPlan, cocher: cocherSéance, libérer: libérerPlan, carte: compterCarte, habitude: compterHabitude, 'défaire-plan': défairePlan, 'défaire-carte': défaireCarte, 'défaire-habitude': défaireHabitude }
// Ce sur quoi porte l'écriture existe-t-il dans cette copie ? (tâche supprimée, ou créée ailleurs et pas encore reçue ici)
export function cibleLà(brut, { type, args }) {
  if (type === 'plan') return compléterPlan(brut).tâches.some(t => t.id === args.tâcheId)
  return type === 'carte' ? (brut?.cartes || []).some(c => c.id === args.carteId) : true
}

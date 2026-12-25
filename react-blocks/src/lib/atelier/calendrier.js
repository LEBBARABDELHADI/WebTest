// Atelier — le calendrier en bocaux : chaque jour contient un temps limité, les séances le remplissent.
// Fonctions pures sur le plan (lib/plan/moteur.js). Les séances posées ici sont épinglées : « Mon plan » s'organise
// autour et ne les déplace jamais. Rien n'est posé sans validation : répartir() ne fait que proposer.
import { capacité, réalisés, restantDe, parId, uid, ajouter, écart, jour, heures, dateCourte, proposition, valider, faireSéance, terminer } from '../plan/moteur.js'

export const àVenir = (p, auj) => !p.fait && p.état !== 'manqué' && p.date >= auj

// Temps déjà pris un jour donné. `devant` : les séances que le moteur peut déplacer ne comptent pas.
export const occupé = (plan, date, { devant = false } = {}) => plan.placements
  .filter(p => p.date === date && p.état !== 'manqué' && !(devant && !p.épinglé && !p.fait)).reduce((n, p) => n + Number(p.minutes), 0)
export const libre = (plan, date, opts) => Math.max(0, capacité(plan.dispo, date) - occupé(plan, date, opts))

const vivante = t => t.statut !== 'terminée' && t.statut !== 'abandonnée'
const posé = (plan, id, auj) => plan.placements.filter(p => p.tâcheId === id && àVenir(p, auj)).reduce((n, p) => n + Number(p.minutes), 0)
export const resteÀPoser = (plan, t, auj, réal = réalisés(plan.sessions)) => Math.max(0, restantDe(t, réal) - posé(plan, t.id, auj))

// Tâches vivantes d'un objectif, prérequis d'abord, puis date propre, puis ordre choisi.
export function fileDe(plan, objectifId) {
  const siennes = plan.tâches.filter(t => t.objectifId === objectifId && vivante(t))
  const ids = new Set(siennes.map(t => t.id)), faites = new Set(), file = []
  const suivantes = () => siennes.filter(t => !faites.has(t.id) && t.prérequis.every(p => !ids.has(p) || faites.has(p)))
    .sort((a, b) => (a.échéance || '9999').localeCompare(b.échéance || '9999') || a.ordre - b.ordre)
  for (let t = suivantes()[0]; t; t = suivantes()[0]) { file.push(t); faites.add(t.id) }
  return file.concat(siennes.filter(t => !faites.has(t.id)))   // cycle éventuel : gardées, jamais perdues
}

export const RYTHMES = [
  { id: 'sprint', emoji: '🐇', nom: 'Sprint', aide: 'le plus tôt possible' },
  { id: 'régulier', emoji: '🌊', nom: 'Régulier', aide: 'des séances espacées jusqu\'à l\'arrivée' },
  { id: 'rebours', emoji: '🎯', nom: 'À rebours', aide: 'en partant de l\'arrivée, avec une marge' },
]

// Dernier jour utilisable : l'échéance, ou la veille pour un examen.
const limiteDe = o => (o?.échéance ? (o.type === 'certification' ? ajouter(o.échéance, -1) : o.échéance) : '')

// Jours réservés dans « Mon rythme » : ceux de cet objectif d'abord ; ceux d'un autre objectif, jamais.
const réservéÀ = (rythmeSemaine, d) => rythmeSemaine?.[jour(d).getDay()]?.objectifId || null

// `souple` : autorise à couper une tâche qui tiendrait dans une seule séance, et les petits morceaux (dernier recours).
function remplir(plan, file, jours, { plafond = Infinity, sens = 1, devant, auj, limite, souple = false }) {
  const réal = réalisés(plan.sessions), idx = parId(plan.tâches)
  const place = new Map(jours.map(d => [d, libre(plan, d, { devant })])), mien = new Map()
  const séances = [], premier = new Map(), dernier = new Map()
  // ce qui est déjà posé borne aussi l'ordre des tâches enchaînées
  for (const p of plan.placements.filter(p => àVenir(p, auj))) {
    if (!premier.has(p.tâcheId) || p.date < premier.get(p.tâcheId)) premier.set(p.tâcheId, p.date)
    if (!dernier.has(p.tâcheId) || p.date > dernier.get(p.tâcheId)) dernier.set(p.tâcheId, p.date)
  }
  const nonPosées = []
  let manque = 0
  const ordre = sens === 1 ? file : [...file].reverse()
  for (const t of ordre) {
    let reste = resteÀPoser(plan, t, auj, réal)
    if (!reste) continue
    const pré = t.prérequis.map(p => idx.get(p)).filter(p => p && vivante(p))
    const bloquée = sens === 1 && pré.some(p => nonPosées.includes(p.id) || (!dernier.has(p.id) && resteÀPoser(plan, p, auj, réal) > 0))
    const dès = [auj, t.débutPossible, ...(sens === 1 ? pré.map(p => dernier.get(p.id)) : [])].filter(Boolean).sort().at(-1)
    const suivantes = sens === -1 ? file.filter(x => x.prérequis.includes(t.id)).map(x => premier.get(x.id)) : []
    const jusque = [limite, t.échéance, ...suivantes].filter(Boolean).sort()[0] || '9999'
    const possibles = bloquée ? [] : jours.filter(d => d >= dès && d <= jusque)
    if (sens === -1) possibles.reverse()
    const mettre = (d, m) => {
      séances.push({ tâcheId: t.id, date: d, minutes: m }); place.set(d, place.get(d) - m); mien.set(d, (mien.get(d) || 0) + m); reste -= m
      if (!premier.has(t.id) || d < premier.get(t.id)) premier.set(t.id, d)
      if (!dernier.has(t.id) || d > dernier.get(t.id)) dernier.set(t.id, d)
    }
    if (!t.fractionnable || (!souple && reste <= plan.dispo.séanceMax)) {
      const d = possibles.find(d => place.get(d) >= reste && (reste > plafond ? !mien.get(d) : (mien.get(d) || 0) + reste <= plafond))
      if (d) mettre(d, reste)
    } else {
      for (const d of possibles) {
        if (!reste) break
        const dispo = Math.min(place.get(d), plafond - (mien.get(d) || 0))
        let bloc = Math.floor(Math.min(reste, dispo) / 5) * 5 || (reste < 5 && dispo >= reste ? reste : 0)
        if (reste <= dispo) bloc = reste
        else if (reste - bloc < (souple ? 15 : 30)) bloc = reste - (souple ? 15 : 30)   // pas de miette à la fin
        if (bloc < Math.min(souple ? 15 : 30, reste)) continue
        mettre(d, bloc)
      }
    }
    if (reste > 0) { nonPosées.push(t.id); manque += reste }
  }
  const rang = new Map(file.map((t, i) => [t.id, i]))
  séances.sort((a, b) => a.date.localeCompare(b.date) || rang.get(a.tâcheId) - rang.get(b.tâcheId))
  return { séances, manque, nonPosées }
}

// Propose une répartition des séances d'un objectif. Ne modifie rien.
export function répartir(plan, objectifId, { rythme = 'régulier', semaine = {}, devant = false, auj } = {}) {
  const o = plan.objectifs.find(x => x.id === objectifId)
  const file = fileDe(plan, objectifId), limite = limiteDe(o)
  const total = file.reduce((n, t) => n + resteÀPoser(plan, t, auj), 0)
  const vide = { séances: [], manque: total, nonPosées: file.filter(t => resteÀPoser(plan, t, auj)).map(t => t.id), limite, fin: null, espacement: null, marge: 0, total }
  if (!total || (limite && limite < auj) || (!limite && rythme !== 'sprint')) return vide
  const nb = limite ? écart(auj, limite) + 1 : 365
  // à rebours : on garde de l'air avant l'arrivée (10 % du temps, 1 à 5 jours) si la période le permet
  const marge = rythme === 'rebours' && nb > 4 ? Math.max(1, Math.min(5, Math.round(nb / 10))) : 0
  const tous = Array.from({ length: nb }, (_, i) => ajouter(auj, i)).filter(d => { const r = réservéÀ(semaine, d); return !r || r === objectifId })
  const siens = tous.filter(d => réservéÀ(semaine, d) === objectifId)
  const opts = { devant, auj, limite }

  // d'abord sans couper les petites tâches ; en morceaux seulement si ça ne tient pas autrement
  const deuxFois = (jours, o2) => { const r = remplir(plan, file, jours, o2); return r.manque ? [remplir(plan, file, jours, { ...o2, souple: true }), r].sort((a, b) => a.manque - b.manque)[0] : r }
  const essayer = jours => {
    if (rythme === 'sprint') return { ...deuxFois(jours, opts), espacement: null }
    if (rythme === 'rebours') {
      const avec = deuxFois(jours.filter(d => d <= ajouter(limite, -marge)), { ...opts, sens: -1, limite: ajouter(limite, -marge) })
      if (!avec.manque) return { ...avec, marge }
      const sans = deuxFois(jours, { ...opts, sens: -1 })
      // pas assez de temps : partir de la fin laisserait le début des enchaînements sans place, on commence donc tout de suite
      return { ...(sans.manque ? deuxFois(jours, opts) : sans), marge: 0 }
    }
    // régulier : la séance la plus courte qui suffit, puis l'espacement le plus large qui tient encore
    const utiles = jours.filter(d => libre(plan, d, { devant }) >= 15)
    for (const plafond of [...new Set([plan.dispo.séanceMax, 90, 120, 180, Infinity])].filter(p => p >= plan.dispo.séanceMax)) {
      for (let k = Math.min(7, Math.max(1, utiles.length)); k >= 1; k--) {
        const r = remplir(plan, file, utiles.filter((_, i) => i % k === 0), { ...opts, plafond })
        if (!r.manque) return { ...r, espacement: k, plafond }
      }
    }
    return { ...deuxFois(jours, opts), espacement: 1 }
  }
  let r = siens.length ? essayer(siens) : null
  if (!r || r.manque) r = essayer(tous)
  return { ...vide, ...r, fin: r.séances.at(-1)?.date || null }
}

// Phrase d'aperçu : « 6 séances de 1 h, un jour sur 3, du … au … ».
export function décrire(r) {
  if (!r.séances.length) return 'Aucune séance possible dans cette période.'
  const jours = [...new Set(r.séances.map(s => s.date))], t = r.séances.reduce((n, s) => n + s.minutes, 0)
  const max = Math.max(...jours.map(d => r.séances.filter(s => s.date === d).reduce((n, s) => n + s.minutes, 0)))
  const n = r.séances.length
  return `${n} séance${n > 1 ? 's' : ''} sur ${jours.length} jour${jours.length > 1 ? 's' : ''} (${heures(t)}, ${heures(max)} par jour au plus), ${jours.length > 1 ? `du ${dateCourte(jours[0])} au ${dateCourte(jours.at(-1))}` : `le ${dateCourte(jours[0])}`}`
}

const enPlacement = s => ({ id: uid(), tâcheId: s.tâcheId, date: s.date, minutes: s.minutes, état: 'confirmé', épinglé: true, fait: false, ...(s.heure ? { heure: s.heure } : {}) })
export const poser = (plan, séances) => ({ ...plan, placements: [...plan.placements, ...séances.map(enPlacement)] })

// Poser « devant » : les séances déplaçables des autres objectifs sont replanifiées autour des nouvelles.
// prix : ce que ça coûte aux autres objectifs (date de fin prévue avant → après), à montrer avant de valider.
const aDesDéplaçables = (plan, auj) => plan.placements.some(p => àVenir(p, auj) && !p.épinglé)
export function poserDevant(plan, séances, auj) {
  const après = poser(plan, séances)
  return aDesDéplaçables(plan, auj) ? valider(après, proposition(après, auj), auj) : après
}
export function prix(plan, séances, objectifId, auj) {
  const fins = p => {
    const prop = proposition(p, auj), m = new Map()
    for (const t of p.tâches) { if (!vivante(t) || t.objectifId === objectifId) continue; const f = prop.finLe.get(t.id); if (f && f > (m.get(t.objectifId) || '')) m.set(t.objectifId, f) }
    return m
  }
  // avant : le plan tel qu'il est, sans ce qui n'est pas encore posé pour cet objectif
  const réal = réalisés(plan.sessions)
  const avant = fins({ ...plan, tâches: plan.tâches.map(t => (t.objectifId === objectifId && vivante(t) ? { ...t, estimation: t.estimation - resteÀPoser(plan, t, auj, réal) } : t)) })
  const après = fins(poser(plan, séances))
  return plan.objectifs.filter(o => avant.has(o.id) && après.has(o.id) && après.get(o.id) > avant.get(o.id))
    .map(o => ({ id: o.id, titre: o.titre, avant: avant.get(o.id), après: après.get(o.id), jours: écart(avant.get(o.id), après.get(o.id)) }))
}

// ---------- météo d'un objectif : le temps libre suffit-il ? ----------
export function météo(plan, objectifId, { semaine = {}, auj } = {}) {
  const o = plan.objectifs.find(x => x.id === objectifId), réal = réalisés(plan.sessions)
  const siennes = plan.tâches.filter(t => t.objectifId === objectifId && t.statut !== 'abandonnée')
  const total = siennes.reduce((n, t) => n + t.estimation, 0)
  const restant = siennes.reduce((n, t) => n + restantDe(t, réal), 0)
  const àPoser = siennes.reduce((n, t) => n + resteÀPoser(plan, t, auj, réal), 0)
  const limite = limiteDe(o), base = { total, fait: total - restant, posé: restant - àPoser, àPoser, limite, jours: limite ? écart(auj, limite) : null }
  if (!siennes.length) return { ...base, id: 'vide', emoji: '🌱', texte: 'Aucune tâche pour l\'instant.' }
  if (!restant) return { ...base, id: 'fini', emoji: '🏆', texte: 'Tout est fait. Bravo !' }
  if (limite && limite < auj) return { ...base, id: 'dépassé', emoji: '🌪️', texte: `La date d'arrivée est passée et il reste ${heures(restant)}. Choisis une nouvelle date.` }
  if (!àPoser) return { ...base, id: 'posé', emoji: '🌈', texte: 'Tout est posé sur le calendrier : il n\'y a plus qu\'à suivre.' }
  if (!limite) return { ...base, id: 'libre', emoji: '🧭', texte: `${heures(àPoser)} à poser. Fixe une date d'arrivée pour savoir si ça tient.` }
  let dispo = 0
  for (let d = auj; d <= limite; d = ajouter(d, 1)) { const r = réservéÀ(semaine, d); if (!r || r === objectifId) dispo += libre(plan, d) }
  const m = { ...base, dispo, manque: Math.max(0, àPoser - dispo) }
  if (dispo >= 1.6 * àPoser) return { ...m, id: 'soleil', emoji: '☀️', texte: `Large : ${heures(dispo)} libres pour ${heures(àPoser)} à poser.` }
  if (dispo >= 1.15 * àPoser) return { ...m, id: 'éclaircies', emoji: '🌤️', texte: `Ça tient : ${heures(dispo)} libres pour ${heures(àPoser)} à poser.` }
  if (dispo >= àPoser) return { ...m, id: 'pluie', emoji: '🌧️', texte: `Tout juste : ${heures(dispo)} libres pour ${heures(àPoser)}. Un imprévu et ça déborde.` }
  return { ...m, id: 'orage', emoji: '⛈️', texte: `Il manque ${heures(àPoser - dispo)} de temps libre avant l'arrivée.` }
}

// ---------- gestes sur une séance ou un jour ----------
export const retirerSéance = (plan, id) => ({ ...plan, placements: plan.placements.filter(p => p.id !== id) })
export const réglerSéance = (plan, id, champs) => ({ ...plan, placements: plan.placements.map(p => (p.id === id ? { ...p, ...champs, épinglé: true } : p)) })
export function réglerJour(plan, date, minutes) {
  const { [date]: _ancien, ...reste } = plan.dispo.exceptions
  void _ancien
  return { ...plan, dispo: { ...plan.dispo, exceptions: minutes == null ? reste : { ...reste, [date]: minutes } } }
}
export const réglerSemaine = (plan, j, minutes) => ({ ...plan, dispo: { ...plan.dispo, semaine: plan.dispo.semaine.map((m, i) => (i === j ? minutes : m)) } })

// Une tâche posée avant la fin de son prérequis : prévenir, sans bloquer.
export function posableLe(plan, t, date, auj) {
  const idx = parId(plan.tâches), réal = réalisés(plan.sessions)
  const gêne = t.prérequis.map(p => idx.get(p)).filter(p => p && vivante(p))
    .find(p => resteÀPoser(plan, p, auj, réal) > 0 || plan.placements.some(x => x.tâcheId === p.id && àVenir(x, auj) && x.date > date))
  return gêne ? `« ${gêne.titre} » doit être finie avant.` : ''
}

// Cocher une séance : le temps est enregistré ; la tâche se termine toute seule quand il ne reste rien à faire.
export function cocher(plan, placementId, auj) {
  const p = plan.placements.find(x => x.id === placementId)
  if (!p || p.fait) return plan
  const d = faireSéance(plan, placementId, p.minutes, auj)
  const t = d.tâches.find(x => x.id === p.tâcheId)
  if (t && vivante(t) && !t.validation && restantDe(t, réalisés(d.sessions)) === 0) { const r = terminer(d, t.id, { auj }); if (r.ok) return r.data }
  return d
}

// Atelier — la répétition : créer, prolonger, raccourcir, changer les jours, déplacer, supprimer.
// Une répétition est une suite de séances ordinaires (même `série`) : chacune se coche, se déplace ou se supprime seule.
// Chaque séance garde la `règle` suivie ({ jours, toutes, ancre }) et, si on l'a déplacée seule, son jour d'origine
// (`créneau`) : prolonger repart toujours du bon rythme. Les répétitions d'avant n'ont pas de règle : on la retrouve.
import { uid, ajouter, écart, jour, lundi, dateCourte } from '../plan/moteur.js'
import { libre, àVenir } from './calendrier.js'
import { ajuster, clore, joursEnMots } from './seances.js'

const jourDe = d => jour(d).getDay()
const créneau = p => p.créneau || p.date
const parCréneau = (a, b) => créneau(a).localeCompare(créneau(b)) || a.date.localeCompare(b.date)
// jours de la semaine, lundi d'abord, sans doublon
const enOrdre = jours => [...new Set(jours)].sort((a, b) => (a + 6) % 7 - (b + 6) % 7)
const sans = (o, ...clés) => { const r = { ...o }; for (const c of clés) delete r[c]; return r }
const entre = (a, b) => Array.from({ length: Math.max(0, Math.min(800, écart(a, b) + 1)) }, (_, i) => ajouter(a, i))

// `ancre` : le lundi d'une semaine où la répétition a lieu (utile une semaine sur deux seulement)
const nouvelleRègle = (jours, toutes, ancre) => ({ jours: enOrdre(jours), toutes, ...(toutes === 2 ? { ancre: lundi(ancre) } : {}) })
const suit = r => d => r.jours.includes(jourDe(d)) && (r.toutes !== 2 || Math.abs(écart(r.ancre, lundi(d)) / 7) % 2 === 0)

// ---------- lire une répétition ----------
export const séancesDe = (plan, série) => (série ? plan.placements.filter(p => p.série === série).sort(parCréneau) : [])

// Répétition sans règle notée (créée avant). Un jour de la semaine en fait partie s'il est présent dans l'une de ses deux
// dernières semaines (la toute dernière ne compte que si la répétition va jusqu'à ce jour-là). Vu une seule fois alors que
// la répétition a au moins trois semaines, c'est une séance déplacée, pas un jour de la répétition.
function retrouver(s) {
  const semaines = [...new Set(s.map(p => lundi(créneau(p))))].sort(), dernier = créneau(s.at(-1)), prises = new Set(s.map(créneau))
  const trous = semaines.slice(1).map((x, i) => écart(semaines[i], x) / 7)
  const jours = [1, 2, 3, 4, 5, 6, 0].filter(j => {
    const siens = semaines.map(l => ajouter(l, (j + 6) % 7)).filter(d => d <= dernier)
    return siens.slice(-2).some(d => prises.has(d)) && (semaines.length < 3 || siens.slice(-4).filter(d => prises.has(d)).length > 1)
  })
  return nouvelleRègle(jours.length ? jours : [jourDe(dernier)], trous.length && Math.min(...trous) >= 2 ? 2 : 1, dernier)
}

export function règleDe(plan, série) {
  const s = séancesDe(plan, série)
  if (!s.length) return null
  const notée = [...s].reverse().find(p => p.règle?.jours?.length)?.règle
  return notée ? nouvelleRègle(notée.jours, notée.toutes === 2 ? 2 : 1, notée.ancre || créneau(s.at(-1))) : retrouver(s)
}

// Le dernier jour de la répétition : la dernière séance qui suit le rythme (une séance ajoutée hors rythme ne le décale pas).
const finDe = (s, règle) => { const r = suit(règle), d = [...s].reverse().find(p => r(créneau(p))); return créneau(d || s.at(-1)) }

// Répétée, même réduite à une seule séance (ses boutons « + » restent utiles) ?
export const estRépétée = (plan, p) => !!p?.série && (!!p.règle || séancesDe(plan, p.série).length > 1)

// « chaque lundi et jeudi », « chaque jour », « un lundi sur deux », « lundi et jeudi, une semaine sur deux »
export function rythmeEnMots({ jours, toutes }) {
  const liste = joursEnMots(jours)
  if (jours.length === 7) return toutes === 2 ? 'tous les jours, une semaine sur deux' : 'chaque jour'
  return toutes === 2 ? (jours.length === 1 ? `un ${liste} sur deux` : `${liste}, une semaine sur deux`) : `chaque ${liste}`
}

// La séance à venir la plus proche de ce jour (après d'abord), quand celle qu'on regardait a disparu.
export const voisine = (plan, série, date, auj) => { const s = séancesDe(plan, série).filter(p => àVenir(p, auj)).sort((a, b) => a.date.localeCompare(b.date)); return s.find(p => p.date >= date) || s.at(-1) || null }

// Tout ce que l'écran doit savoir d'une répétition.
export function répétitionDe(plan, série, auj) {
  const s = séancesDe(plan, série)
  if (!s.length) return null
  const règle = règleDe(plan, série), futures = s.filter(p => àVenir(p, auj))
  return { série, tâcheId: s[0].tâcheId, ...règle, total: s.length, faites: s.filter(p => p.fait).length, futures, fin: finDe(s, règle) }
}

// Les jours où la répétition peut continuer après sa fin, jusqu'à `au` : le calendrier y montre un « + ».
export function suitesDe(plan, série, au, auj) {
  const s = séancesDe(plan, série)
  if (!s.length) return []
  const règle = règleDe(plan, série), fin = finDe(s, règle), prises = new Set(s.map(p => p.date))
  return entre(ajouter(fin >= auj ? fin : ajouter(auj, -1), 1), au).filter(suit(règle)).filter(d => !prises.has(d))
}

// ---------- écrire ----------
// Note la règle sur toutes les séances de la répétition, faites et passées comprises : quel que soit ce qu'il en reste
// plus tard, on y lit toujours le dernier rythme choisi.
const noter = (plan, série, règle) => ({ ...plan, placements: plan.placements.map(p => (p.série === série ? { ...p, règle } : p)) })

// Ajoute la répétition à ces dates. Chaque jour de la semaine garde l'heure et la durée de sa dernière séance. Les jours
// trop pleins sont sautés et rendus dans `sautés`, sauf ceux que `forcer` accepte.
function ajouterDates(plan, série, dates, règle, { auj, forcer = () => false }) {
  const s = séancesDe(plan, série), prises = new Set(s.map(p => p.date)), ids = new Set(plan.placements.map(p => p.id)), ajoutées = [], sautés = [], neuves = []
  for (const d of dates) {
    if (d < auj || prises.has(d)) continue
    const modèle = [...s].reverse().find(p => jourDe(créneau(p)) === jourDe(d)) || s.at(-1)
    if (!forcer(d) && libre(plan, d) < modèle.minutes) { sautés.push(d); continue }
    ajoutées.push(d)
    // identifiant tiré de la date : prolongée sur deux appareils à la fois, la répétition ne se dédouble pas à la synchro
    const id = `${série}-${d}`
    neuves.push({ id: ids.has(id) ? uid() + neuves.length.toString(36) : id, tâcheId: modèle.tâcheId, date: d, minutes: modèle.minutes, état: 'confirmé', épinglé: true, fait: false, ...(modèle.heure ? { heure: modèle.heure } : {}), série, règle })
  }
  if (!neuves.length) return { plan, ajoutées, sautés }
  const id = neuves[0].tâcheId
  const p = noter({
    ...plan, placements: [...plan.placements, ...neuves],
    // répétée, une tâche se fait forcément en plusieurs fois ; on le retient, pour le rendre si la répétition est retirée
    tâches: plan.tâches.map(t => (t.id === id && !t.fractionnable ? { ...t, fractionnable: true, avant: { ...t.avant, bloc: true } } : t)),
  }, série, règle)
  return { plan: ajuster(p, [id], auj), ajoutées, sautés }
}

const PLEINS = 'Pas assez de temps libre ces jours-là.'

// La date de fin choisie est-elle utilisable ? (l'iPhone laisse choisir hors des limites du champ)
const finRefusée = (date, après, auj) => (!date || date <= après ? `Choisis une date après le ${dateCourte(après)}` : date > ajouter(auj, 366) ? 'Choisis une date d\'ici un an.' : '')

// Transforme une séance posée en répétition : le même jour chaque semaine, quatre semaines en tout, ou jusqu'à la date `jusquau`.
export function répéter(plan, id, { jours, toutes = 1, semaines = 4, jusquau, déborder = false } = {}, auj) {
  const p = plan.placements.find(x => x.id === id), début = p?.date > auj ? p.date : auj
  const non = !p ? 'Séance introuvable.' : jusquau != null && finRefusée(jusquau, début, auj)
  if (non) return { plan, raison: non, ajoutées: [], sautés: [] }
  const règle = nouvelleRègle(jours?.length ? jours : [jourDe(p.date)], toutes, p.date), série = uid()
  const base = { ...plan, placements: plan.placements.map(x => (x.id === id ? { ...sans(x, 'créneau'), série, règle, épinglé: true } : x)) }
  const r = ajouterDates(base, série, entre(ajouter(p.date, 1), jusquau || ajouter(début, 7 * semaines - 1)).filter(suit(règle)), règle, { auj, forcer: () => déborder })
  return r.ajoutées.length ? { ...r, série } : { plan, raison: PLEINS, ajoutées: [], sautés: r.sautés }
}

// Prolonge au même rythme, de n semaines du calendrier. Si tout y est plein, on regarde encore quatre semaines plus loin,
// pas davantage : une séance posée des mois après, hors de l'écran, passerait inaperçue.
export function prolonger(plan, série, { semaines = 1, déborder = false } = {}, auj) {
  const s = séancesDe(plan, série)
  if (!s.length) return { plan, raison: 'Répétition introuvable.', ajoutées: [], sautés: [] }
  const règle = règleDe(plan, série), fin = finDe(s, règle), départ = fin >= auj ? fin : ajouter(auj, -1)
  let demandées
  for (let n = semaines; n <= semaines + 4; n += règle.toutes) {
    const r = ajouterDates(plan, série, entre(ajouter(départ, 1), ajouter(départ, 7 * n)).filter(suit(règle)), règle, { auj, forcer: () => déborder })
    if (r.ajoutées.length) return r
    if (!demandées?.sautés.length) demandées = r
  }
  return { ...demandées, raison: PLEINS }
}

// Prolonge jusqu'au jour touché. Lui est toujours posé, même plein ; les jours pleins traversés en route sont sautés.
export function prolongerJusquà(plan, série, date, auj) {
  const dates = suitesDe(plan, série, date, auj)
  return ajouterDates(plan, série, dates.includes(date) ? dates : [...dates, date], règleDe(plan, série), { auj, forcer: d => d === date })
}

// « Poser quand même » : les jours pleins qui ont été sautés.
export const poserSautés = (plan, série, dates, auj) => ajouterDates(plan, série, dates, règleDe(plan, série), { auj, forcer: () => true })

const enlever = (plan, séances, auj) => { const ids = new Set(séances.map(p => p.id)); return ajuster({ ...plan, placements: plan.placements.filter(p => !ids.has(p.id)) }, séances.map(p => p.tâcheId), auj) }

// Raccourcit de n semaines. Il reste toujours une séance à venir : pour tout enlever, on supprime.
export function raccourcir(plan, série, { semaines = 1 } = {}, auj) {
  const s = séancesDe(plan, série), futures = s.filter(p => àVenir(p, auj))
  if (!futures.length) return { plan, raison: 'Plus aucune séance à venir.', retirées: [] }
  const limite = ajouter(finDe(futures, règleDe(plan, série)), -7 * semaines)
  let trop = futures.filter(p => créneau(p) > limite)
  if (trop.length === futures.length) trop = trop.slice(1)
  if (!trop.length) return { plan, raison: 'Il ne reste qu\'une séance.', retirées: [] }
  return { plan: noter(enlever(plan, trop, auj), série, règleDe(plan, série)), retirées: trop.map(p => p.date) }
}

// Fait finir la répétition à cette date : elle se prolonge ou se raccourcit. Il reste toujours une séance à venir.
export function finirLe(plan, série, date, auj) {
  const futures = séancesDe(plan, série).filter(p => àVenir(p, auj)), rien = raison => ({ plan, raison, ajoutées: [], sautés: [], retirées: [] })
  const non = finRefusée(date, ajouter(futures.map(p => p.date).sort()[0] || auj, -1), auj)
  if (non) return rien(non)
  const trop = futures.filter(p => p.date > date || créneau(p) > date)
  if (trop.length) return { plan: noter(enlever(plan, trop, auj), série, règleDe(plan, série)), ajoutées: [], sautés: [], retirées: trop.map(p => p.date) }
  const r = ajouterDates(plan, série, suitesDe(plan, série, date, auj), règleDe(plan, série), { auj })
  return r.ajoutées.length ? { ...r, retirées: [] } : { ...rien(r.sautés.length ? PLEINS : 'Rien à ajouter d\'ici cette date.'), sautés: r.sautés }
}

// Change les jours, ou passe à une semaine sur deux (et retour), de la première séance à venir à la fin actuelle.
// Ce qu'on avait supprimé ou déplacé à la main dans la répétition n'est pas refait. `garder` : semaine à conserver quand
// on passe à une sur deux (celle de la séance ouverte).
export function changerRythme(plan, série, champs, { déborder = false, garder } = {}, auj) {
  const s = séancesDe(plan, série), futures = s.filter(p => àVenir(p, auj))
  if (!futures.length) return { plan, raison: 'Plus aucune séance à venir : prolonge d\'abord.' }
  const avant = règleDe(plan, série), toutes = champs.toutes || avant.toutes
  const après = nouvelleRègle(champs.jours || avant.jours, toutes, toutes === avant.toutes ? avant.ancre || auj : garder || créneau(futures[0]))
  if (!après.jours.length) return { plan, raison: 'Garde au moins un jour.' }
  const attendueAvant = suit(avant), attendueAprès = suit(après), début = créneau(s[0]) > auj ? créneau(s[0]) : auj
  const enTrop = futures.filter(p => attendueAvant(créneau(p)) && !attendueAprès(créneau(p)))
  const restent = new Set(s.filter(p => !enTrop.includes(p)).map(créneau))
  const àAjouter = entre(début, ajouter(lundi(finDe(futures, avant)), 6)).filter(d => attendueAprès(d) && !attendueAvant(d) && !restent.has(d))
  // s'il ne reste rien d'autre, une séance enlevée sert encore de modèle le temps d'ajouter les nouvelles
  const allégé = { ...plan, placements: plan.placements.filter(p => !enTrop.some(x => x.id === p.id)) }
  const reste = séancesDe(allégé, série).some(p => àVenir(p, auj)), modèle = enTrop[0]
  const r = ajouterDates(reste ? allégé : { ...allégé, placements: [...allégé.placements, modèle] }, série, àAjouter, après, { auj, forcer: () => déborder })
  if (!reste && !r.ajoutées.length) return { plan, raison: PLEINS, sautés: r.sautés }
  const p = reste ? r.plan : enlever(r.plan, [modèle], auj)
  return { plan: ajuster(noter(p, série, après), [futures[0].tâcheId], auj), ajoutées: r.ajoutées, sautés: r.sautés, retirées: enTrop.map(x => x.date) }
}

// ---------- une séance, celle-ci et les suivantes, ou toute la répétition ----------
export function suite(plan, id, portée, auj) {
  const p = plan.placements.find(x => x.id === id)
  if (!p) return []
  if (portée === 'une' || !p.série) return [p]
  return séancesDe(plan, p.série).filter(x => àVenir(x, auj) && (portée === 'toutes' || x.date >= p.date))
}

const DÉJÀ = 'La répétition a déjà une séance ce jour-là.'

// Le jour où elle serait si elle suivait encore le rythme : son jour d'origine ou, repoussée de plusieurs semaines, le même
// jour d'une semaine plus proche. Un décalage avec les suivantes se compte de là.
export function jourHabituel(plan, p) {
  if (!p.créneau || p.date < p.créneau) return créneau(p)
  const pas = 7 * (règleDe(plan, p.série)?.toutes || 1)
  return ajouter(p.créneau, pas * Math.floor(écart(p.créneau, p.date) / pas))
}

// Déplace une séance au jour `date`. Seule, elle se souvient de son jour d'origine, sauf si elle y revient. Avec les suivantes :
// d'un jour à l'autre, celles du même jour de la semaine suivent (« tous mes jeudis passent au vendredi ») ; d'une semaine
// entière, toutes suivent. Elle va toujours exactement à `date`, et les autres bougent d'autant.
export function décalerAu(plan, id, date, portée, auj) {
  const p = plan.placements.find(x => x.id === id)
  if (!p) return { plan, raison: 'Séance introuvable.' }
  if (date < auj) return { plan, raison: 'Ce serait dans le passé.' }
  const origine = créneau(p), habituel = jourHabituel(plan, p), pas = écart(habituel, date), semaines = écart(lundi(habituel), lundi(date)), change = jourDe(date) !== jourDe(habituel)
  const suivent = portée !== 'une' && p.série && pas ? suite(plan, id, portée, auj).filter(x => x.id !== id && (!change || jourDe(créneau(x)) === jourDe(habituel))) : []
  const cibles = [date, ...suivent.map(x => ajouter(x.date, pas))], bougent = new Set([id, ...suivent.map(x => x.id)])
  if (cibles.some(d => d < auj)) return { plan, raison: 'Ce serait dans le passé.' }
  // jamais deux séances de la même répétition le même jour
  const prises = new Set(séancesDe(plan, p.série).filter(x => !bougent.has(x.id) && x.état !== 'manqué').map(x => x.date))
  if (cibles.some(d => prises.has(d)) || new Set(cibles).size < cibles.length) return { plan, raison: DÉJÀ }
  const règle = suivent.length ? règleDe(plan, p.série) : null
  if (règle && change && règle.jours.includes(jourDe(date))) return { plan, raison: DÉJÀ }
  if (règle && change && semaines && règle.jours.length > 1) return { plan, raison: 'Avec plusieurs jours par semaine, reste dans la même semaine ou décale d\'une semaine entière.' }
  const elle = { ...sans(p, 'créneau'), date, épinglé: true, ...(p.série && !suivent.length && date !== origine ? { créneau: origine } : {}) }
  const r = { ...plan, placements: plan.placements.map(x => (x.id === id ? elle : bougent.has(x.id) ? { ...x, date: ajouter(x.date, pas), ...(x.créneau ? { créneau: ajouter(x.créneau, pas) } : {}), épinglé: true } : x)) }
  const jours = règle && change ? [...règle.jours.filter(j => j !== jourDe(origine)), jourDe(date)] : règle?.jours
  return { plan: ajuster(règle ? noter(r, p.série, nouvelleRègle(jours, règle.toutes, règle.ancre ? ajouter(règle.ancre, semaines) : date)) : r, [p.tâcheId], auj), nombre: cibles.length }
}

// Ramener une séance en retard à aujourd'hui. Si sa répétition a déjà une séance ce jour-là, elle en sort : les deux restent.
export function ramener(plan, id, auj) {
  const r = décalerAu(plan, id, auj, 'une', auj)
  return r.raison === DÉJÀ ? décalerAu({ ...plan, placements: plan.placements.map(p => (p.id === id ? sans(p, 'série', 'règle', 'créneau') : p)) }, id, auj, 'une', auj) : r
}

// Changer l'heure ou la durée.
export function régler(plan, id, champs, portée, auj) {
  const s = suite(plan, id, portée, auj), ids = new Set(s.map(x => x.id))
  const p = { ...plan, placements: plan.placements.map(x => (ids.has(x.id) ? { ...x, ...champs, épinglé: true } : x)) }
  return { plan: champs.minutes ? ajuster(p, s.map(x => x.tâcheId), auj) : p, nombre: s.length }
}

// Supprimer cette séance, elle et les suivantes, ou toute la répétition. Le temps fait reste. Une séance passée non cochée
// quitte le calendrier mais reste comptée comme manquée dans les bilans.
export function retirer(plan, id, portée, auj) {
  const p = plan.placements.find(x => x.id === id)
  if (!p || p.fait) return { plan, raison: p ? 'Cette séance est faite : son temps est gardé.' : 'Séance introuvable.', nombre: 0 }
  const s = suite(plan, id, portée, auj), oubliées = new Set((portée === 'toutes' && p.série ? séancesDe(plan, p.série) : s).filter(x => !x.fait && x.état !== 'manqué' && x.date < auj).map(x => x.id))
  const parties = s.filter(x => !oubliées.has(x.id))
  let r = enlever(plan, parties, auj)
  // une séance gardée, avancée avant la coupure, ne fixe plus la fin de la répétition par son jour d'origine
  if (portée === 'suite' && p.série) r = { ...r, placements: r.placements.map(x => (x.série === p.série && x.créneau >= p.date ? sans(x, 'créneau') : x)) }
  if (oubliées.size) r = ajuster({ ...r, placements: r.placements.map(x => (oubliées.has(x.id) ? { ...x, état: 'manqué' } : x)) }, [p.tâcheId], auj)
  // plus aucune séance à venir ce jour de la semaine : il sort de la répétition (sinon prolonger le ferait revenir)
  if (portée === 'une' && p.série) {
    const règle = règleDe(plan, p.série), j = jourDe(créneau(p)), encore = séancesDe(r, p.série).filter(x => àVenir(x, auj))
    const jours = règle.jours.length > 1 && encore.length && !encore.some(x => jourDe(créneau(x)) === j) ? règle.jours.filter(x => x !== j) : règle.jours
    r = noter(r, p.série, { ...règle, jours })
  }
  return { plan: r, nombre: portée === 'une' ? 1 : parties.length }
}

// Supprimer depuis l'écran : la séance (ou la suite), et la tâche avec elle si elle n'existait que par ses séances.
export function supprimerSéance(plan, id, portée, auj) {
  const p = plan.placements.find(x => x.id === id), r = retirer(plan, id, portée, auj)
  if (r.raison) return r
  const n = clore(r.plan, [p.tâcheId], auj)
  return { ...r, plan: n.plan, tâcheAussi: n.closes.some(x => !x.finie), tâcheFinie: n.closes.some(x => x.finie), manquée: p.date < auj }
}

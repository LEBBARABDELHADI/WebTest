// « Suis-je prêt ? » : estimation par domaine à partir des réponses au Set et des cartes, priorités de révision, et tenue de
// la date d'examen. Fonctions pures. Tout est affiché en fourchette : quelques réponses ne permettent pas d'être précis.
import { POIDS, SEUIL } from './examenBlanc.js'
import { ajouter, écart } from './plan/moteur.js'

export const MIN_DOMAINE = 6, MIN_TOTAL = 40
const VISÉ = 85          // au-delà, réviser ce domaine rapporte peu
const POIDS_CARTES = 6   // les cartes ne pèsent jamais plus que 6 réponses au Set
const OBJECTIF = { surveillance: 'o1', fiabilite: 'o2', deploiement: 'o3', securite: 'o4', reseau: 'o5' }
export const domainePlan = d => OBJECTIF[d]

// Intervalle de Wilson à 80 % : large avec peu de réponses, étroit avec beaucoup.
export function fourchette(p, n, z = 1.28) {
  if (!n) return { bas: 0, haut: 1 }
  const d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, e = (z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))) / d
  return { bas: Math.max(0, c - e), haut: Math.min(1, c + e) }
}

// Une carte compte si elle a déjà été révisée ; elle est « sue » si la dernière révision était bonne.
const vue = c => (c.niveau || 0) > 0 || (c.fautesConsécutives || 0) > 0

export function parDomaine(questions, progrès, mémoire, auj) {
  const paquets = mémoire?.paquets || [], cartes = mémoire?.cartes || []
  return Object.entries(POIDS).map(([id, poids]) => {
    // réponse discutée par la communauté : elle ne juge personne
    const siennes = questions.filter(q => q.domaine === id), sûres = siennes.filter(q => !q.doute && q.accord !== false)
    const faites = sûres.filter(q => progrès[q.n]?.choix), justes = faites.filter(q => progrès[q.n].juste).length
    const sesPaquets = new Set(paquets.filter(p => p.modèle === `aws-${id}`).map(p => p.id)), c = cartes.filter(x => sesPaquets.has(x.paquetId)), vues = c.filter(vue), sues = vues.filter(x => (x.niveau || 0) > 0).length
    const w = faites.length ? Math.min(POIDS_CARTES, vues.length / 4) : 0, n = faites.length + w
    const p = n ? (justes + (w ? w * (sues / vues.length) : 0)) / n : null
    const mesuré = faites.length >= MIN_DOMAINE, f = fourchette(p || 0, n)
    return {
      id, poids, mesuré, faites: faites.length, justes, total: siennes.length,
      ratées: siennes.filter(q => progrès[q.n]?.choix && !progrès[q.n].juste).length, nouvelles: siennes.filter(q => !progrès[q.n]?.choix).length,
      cartes: c.length, vues: vues.length, sues, dues: c.filter(x => vue(x) && x.prochaineRevision && x.prochaineRevision <= auj).length,
      niveau: p == null ? null : Math.round(p * 100), bas: Math.round(f.bas * 100), haut: Math.round(f.haut * 100),
      // points d'examen à gagner ; un domaine peu mesuré est supposé moyen
      gain: (poids * Math.max(0, VISÉ - (mesuré ? p * 100 : 50))) / 100,
    }
  })
}

export function bilan(domaines) {
  const réponses = domaines.reduce((n, d) => n + d.faites, 0), manque = domaines.filter(d => !d.mesuré)
  const àFaire = Math.max(MIN_TOTAL - réponses, manque.reduce((n, d) => n + MIN_DOMAINE - d.faites, 0))
  if (manque.length || réponses < MIN_TOTAL) return { état: 'inconnu', réponses, àFaire: Math.max(1, àFaire) }
  const total = domaines.reduce((n, d) => n + d.poids, 0), niveau = domaines.reduce((n, d) => n + d.poids * d.niveau, 0) / total
  const marge = Math.sqrt(domaines.reduce((n, d) => n + ((d.poids / total) * ((d.haut - d.bas) / 2)) ** 2, 0)), bas = Math.round(niveau - marge), haut = Math.round(niveau + marge)
  return { état: bas >= SEUIL ? 'prêt' : niveau >= SEUIL ? 'proche' : haut >= SEUIL ? 'presque' : 'pas encore', niveau: Math.round(niveau), bas: Math.max(0, bas), haut: Math.min(100, haut), réponses }
}
export const àRéviser = domaines => [...domaines].filter(d => d.gain > 0).sort((a, b) => b.gain - a.gain)

// La date tient-elle ? `manque` vient du moteur du plan (temps qui ne rentre pas avant l'examen).
export function dateTient({ objectif, tâches, sessions, restantDe, manque = 0, auj }) {
  if (!objectif) return { état: 'sans plan' }
  if (!objectif.échéance) return { état: 'sans date' }
  const siennes = tâches.filter(t => t.objectifId === objectif.id && t.statut !== 'abandonnée'), ids = new Set(siennes.map(t => t.id))
  const restant = siennes.reduce((n, t) => n + restantDe(t), 0), jours = écart(auj, objectif.échéance), base = { date: objectif.échéance, restant, jours, manque }
  if (jours < 0) return { ...base, état: 'passée' }
  if (!restant) return { ...base, état: 'fini' }
  const lesSiennes = sessions.filter(s => ids.has(s.tâcheId)), deux = ajouter(auj, -13)
  const parSemaine = Math.round(restant / Math.max(1, jours / 7)), réel = lesSiennes.length ? Math.round(lesSiennes.filter(s => s.date >= deux && s.date <= auj).reduce((n, s) => n + Number(s.minutes), 0) / 2) : null
  const état = manque ? 'trop court' : réel !== null && réel < parSemaine * 0.8 ? 'accélérer' : réel === null ? 'possible' : 'tient'
  return { ...base, parSemaine, réel, état }
}

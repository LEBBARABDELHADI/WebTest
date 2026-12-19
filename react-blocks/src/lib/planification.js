// Planification : organiser sa formation et prioriser ses tâches selon ce qu'elles rapportent à court, moyen et long
// terme. Fonctions pures (testées sans navigateur).
//
// Chaque tâche a une durée et trois notes de 0 à 3 (« ça me rapporte beaucoup à ce terme-là ? »). Le classement
// pondère ces notes par l'horizon qui compte pour toi en ce moment (le « mode »), divise par la racine de l'effort
// (une petite tâche qui rapporte autant passe devant, sans écraser les grosses) et ajoute un bonus d'urgence.

export const HORIZONS = [
  { id: 'court', nom: 'Court terme', durée: 'd\'ici 1 mois', emoji: '⚡', couleur: '#e2574c', exemple: 'réussir l\'examen, combler une lacune vite' },
  { id: 'moyen', nom: 'Moyen terme', durée: '1 à 6 mois', emoji: '🛠️', couleur: '#d98a00', exemple: 'compétence utile en mission, CV' },
  { id: 'long', nom: 'Long terme', durée: 'plus de 6 mois', emoji: '🚀', couleur: '#4f7fc4', exemple: 'évolution, spécialisation, salaire' },
]
export const NOTES = ['—', '+', '++', '+++']
export const NOMS_NOTES = ['rien', 'un peu', 'beaucoup', 'énormément']
export const CATÉGORIES = [
  { id: 'examen', nom: 'Examen', emoji: '📝' },
  { id: 'cours', nom: 'Cours', emoji: '📚' },
  { id: 'pratique', nom: 'Pratique', emoji: '🛠️' },
  { id: 'carrière', nom: 'Carrière', emoji: '🚀' },
]
export const MODES = [
  { id: 'équilibré', nom: 'Équilibré', poids: { court: 3, moyen: 2, long: 2 }, aide: 'les trois horizons comptent, un peu plus le court terme' },
  { id: 'court', nom: 'Court terme', poids: { court: 5, moyen: 1, long: 0 }, aide: 'examen proche, résultats rapides' },
  { id: 'moyen', nom: 'Moyen terme', poids: { court: 1, moyen: 5, long: 1 }, aide: 'compétences utiles dans les prochains mois' },
  { id: 'long', nom: 'Long terme', poids: { court: 0, moyen: 1, long: 5 }, aide: 'carrière, spécialisation' },
]
export const DURÉES = [15, 30, 45, 60, 90, 120, 180, 240, 360, 480, 600, 900, 1200, 1800, 2400, 3000]

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
const note = x => Math.max(0, Math.min(3, Math.round(Number(x) || 0)))
const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
export const aujourdhui = () => iso(new Date())
const jour = s => new Date(`${s}T12:00:00`)
const joursAvant = (date, depuis) => Math.round((jour(date) - jour(depuis)) / 86400000)
export const heures = m => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')}` : ''}`)

// ---------- données ----------
export const nouvelleTâche = (champs = {}) => ({
  id: uid(), titre: '', cat: 'cours', minutes: 60, court: 1, moyen: 1, long: 1, échéance: '', fait: '', ...champs,
})
export function compléter(d) {
  const poids = d?.poids && typeof d.poids === 'object' ? d.poids : {}
  const mode = MODES.some(m => m.id === d?.mode) || d?.mode === 'perso' ? d.mode : 'équilibré'
  const base = MODES.find(m => m.id === mode)?.poids || MODES[0].poids
  return {
    tâches: Array.isArray(d?.tâches) ? d.tâches.filter(t => t && t.id && t.titre).map(t => ({ ...nouvelleTâche(), ...t, minutes: Math.max(5, Number(t.minutes) || 60), court: note(t.court), moyen: note(t.moyen), long: note(t.long) })) : [],
    mode,
    poids: { court: Math.max(0, Math.min(5, Number(poids.court ?? base.court))), moyen: Math.max(0, Math.min(5, Number(poids.moyen ?? base.moyen))), long: Math.max(0, Math.min(5, Number(poids.long ?? base.long))) },
    heuresSemaine: [3.5, 5, 7, 10, 14, 20].includes(Number(d?.heuresSemaine)) ? Number(d.heuresSemaine) : 7,
  }
}
export const poidsDuMode = id => ({ ...(MODES.find(m => m.id === id) || MODES[0]).poids })

// ---------- classement ----------
// Valeur pondérée (0 à 3) : moyenne des trois notes, pondérée par l'horizon qui compte.
export function valeur(t, poids) {
  const s = poids.court + poids.moyen + poids.long
  return s ? (poids.court * t.court + poids.moyen * t.moyen + poids.long * t.long) / s : 0
}
// Horizon qui rapporte le plus à cette tâche, vu avec les poids (à égalité : le plus proche).
export function horizonDominant(t, poids) {
  let meilleur = 'court', max = -1
  for (const h of HORIZONS) { const v = poids[h.id] * t[h.id]; if (v > max) { max = v; meilleur = h.id } }
  return max > 0 ? meilleur : HORIZONS.map(h => h.id).sort((a, b) => t[b] - t[a])[0]
}
// Bonus d'urgence : en retard +25, dans 3 jours +20, 7 jours +12, 14 jours +6.
export function urgence(t, auj = aujourdhui()) {
  if (!t.échéance) return { points: 0, jours: null, texte: '' }
  const j = joursAvant(t.échéance, auj)
  const points = j < 0 ? 25 : j <= 3 ? 20 : j <= 7 ? 12 : j <= 14 ? 6 : 0
  const texte = j < 0 ? `en retard de ${-j} j` : j === 0 ? 'pour aujourd\'hui' : j === 1 ? 'pour demain' : `dans ${j} j`
  return { points, jours: j, texte }
}
export function score(t, poids, auj = aujourdhui()) {
  const h = Math.max(0.5, t.minutes / 60)
  return Math.round((25 * valeur(t, poids)) / Math.sqrt(h) + urgence(t, auj).points)
}
// Tâches à faire, de la plus rentable à la moins rentable.
export function classer(tâches, poids, auj = aujourdhui()) {
  return tâches.filter(t => !t.fait).map(t => ({ ...t, score: score(t, poids, auj), horizon: horizonDominant(t, poids), urg: urgence(t, auj) }))
    .sort((a, b) => b.score - a.score || a.minutes - b.minutes || a.titre.localeCompare(b.titre))
}
// Pourquoi cette tâche est là : l'horizon qui pèse le plus, la durée, l'échéance.
export function raison(t) {
  const h = HORIZONS.find(x => x.id === t.horizon)
  const forte = t[t.horizon] >= 2 ? `rapporte ${NOMS_NOTES[t[t.horizon]]} à ${h.nom.toLowerCase()}` : `surtout ${h.nom.toLowerCase()}`
  return [forte, heures(t.minutes), t.urg.texte].filter(Boolean).join(' · ')
}

// ---------- semaines ----------
// Remplit les semaines dans l'ordre du classement ; une grosse tâche déborde sur la semaine suivante.
export function planSemaines(classées, heuresSemaine, nb = 4) {
  const capacité = Math.max(30, Math.round(heuresSemaine * 60))
  const semaines = Array.from({ length: nb }, () => ({ minutes: 0, tâches: [] }))
  const plusTard = []
  let s = 0
  for (const t of classées) {
    let reste = Math.max(5, t.minutes)
    const total = reste
    while (reste > 0 && s < nb) {
      const libre = capacité - semaines[s].minutes
      if (libre <= 0) { s++; continue }
      const pris = Math.min(libre, reste)
      semaines[s].tâches.push({ id: t.id, titre: t.titre, horizon: t.horizon, minutes: pris, total, début: reste === total, fin: reste - pris === 0, score: t.score })
      semaines[s].minutes += pris; reste -= pris
      if (semaines[s].minutes >= capacité) s++
    }
    if (reste > 0) plusTard.push({ ...t, minutes: reste, total })
  }
  return { capacité, semaines, plusTard }
}
// Répartition du temps planifié par horizon (en minutes).
export function répartition(semaines) {
  const r = { court: 0, moyen: 0, long: 0 }
  for (const s of semaines) for (const t of s.tâches) r[t.horizon] += t.minutes
  return r
}

// Résumé pour l'accueil.
export function résumé(données) {
  const d = compléter(données)
  const l = classer(d.tâches, d.poids)
  return { restantes: l.length, premier: l[0]?.titre || '', horizon: l[0]?.horizon || '', faites: d.tâches.filter(t => t.fait).length }
}

// ---------- suggestions pour une formation de certification ----------
// Notes données à titre de départ (mon estimation, à ajuster) : 0 rien, 1 un peu, 2 beaucoup, 3 énormément.
export const SUGGESTIONS = [
  { modèle: 'aws-guide', titre: 'Lire le guide officiel de l\'examen AWS CloudOps', cat: 'examen', minutes: 60, court: 3, moyen: 1, long: 0 },
  { modèle: 'aws-pretest', titre: 'Passer l\'Official Pretest AWS (diagnostic de départ)', cat: 'examen', minutes: 130, court: 3, moyen: 1, long: 0 },
  { modèle: 'aws-esl', titre: 'Demander l\'aménagement ESL +30 et réserver l\'examen', cat: 'examen', minutes: 30, court: 3, moyen: 0, long: 1 },
  { modèle: 'aws-iam', titre: 'Cours Managing Access (IAM)', cat: 'cours', minutes: 180, court: 3, moyen: 3, long: 3 },
  { modèle: 'aws-monitoring', titre: 'Cours Monitoring (CloudWatch, journaux, alarmes)', cat: 'cours', minutes: 420, court: 3, moyen: 3, long: 2 },
  { modèle: 'aws-labs-reseau', titre: 'Labs réseau AWS : VPC Logging, peering dépanné, VPC 3 tiers', cat: 'pratique', minutes: 270, court: 3, moyen: 3, long: 2 },
  { modèle: 'aws-lab-ssm', titre: 'Lab Systems Manager Patch Manager', cat: 'pratique', minutes: 60, court: 2, moyen: 3, long: 2 },
  { modèle: 'aws-set', titre: 'Questions du Set SOA-C03 du site (une heure)', cat: 'examen', minutes: 60, court: 3, moyen: 1, long: 0 },
  { modèle: 'aws-practice', titre: 'Official Practice Exam AWS (2 h 10)', cat: 'examen', minutes: 130, court: 3, moyen: 1, long: 0 },
  { modèle: 'lab-jenkins-ansible', titre: 'Lab Jenkins + Ansible du site', cat: 'pratique', minutes: 100, court: 0, moyen: 3, long: 2 },
  { modèle: 'terraform', titre: 'Préparer Terraform Associate', cat: 'cours', minutes: 1800, court: 0, moyen: 3, long: 2 },
  { modèle: 'cka', titre: 'Préparer la CKA (Kubernetes)', cat: 'cours', minutes: 3000, court: 0, moyen: 2, long: 3 },
  { modèle: 'projet', titre: 'Projet perso déployé sur AWS (CloudFormation + pipeline)', cat: 'pratique', minutes: 600, court: 1, moyen: 3, long: 3 },
  { modèle: 'cv', titre: 'Mettre à jour CV et LinkedIn avec la certification visée', cat: 'carrière', minutes: 90, court: 0, moyen: 3, long: 2 },
  { modèle: 'veille', titre: 'Veille AWS : « What\'s New » de la semaine', cat: 'carrière', minutes: 30, court: 0, moyen: 1, long: 2 },
]

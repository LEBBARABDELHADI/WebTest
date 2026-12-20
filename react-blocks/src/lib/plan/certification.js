// Pont entre les programmes de certification (lib/certification.js) et le plan unifié.
// Les identifiants sont stables (obj-<cert>, c-<cert>-<sujet>) : importer deux fois, ou depuis deux appareils,
// met à jour les mêmes tâches au lieu d'en créer des doublons.
import { nouvelleTâche, nouvelObjectif } from './moteur.js'

export const idObjectif = cert => `obj-${cert}`
export const idTâche = (cert, sujet) => `c-${cert}-${sujet}`

// Tâches générées pour un programme, avec leurs prérequis pédagogiques :
// guide → question set → Pretest (diagnostic) → cours, dans l'ordre → chaque lab après son cours
// → révisions de domaine après toutes les formations → Practice Exam après la dernière révision.
export function tâchesDuProgramme(cert, prog) {
  const id = s => idTâche(cert, s)
  const seuil = Math.round(parseInt(prog.examen.réussite, 10) / (prog.examen.échelle === 1000 ? 10 : 1)) || 70
  const sujets = new Map(prog.domaines.flatMap(d => d.sujets.map(s => [s.id, { s, d }])))
  const ordre = prog.ordre || prog.domaines.flatMap(d => d.sujets.map(s => s.id))
  const tâches = []
  const domPoids = d => (d.poids >= 20 ? 5 : 4)
  const base = (s, d, i, champs) => nouvelleTâche({
    id: id(s.id), objectifId: idObjectif(cert), titre: s.titre, estimation: s.minutes, ordre: 1000 + i, importance: domPoids(d),
    source: { type: 'certification', cert, sujet: s.id, domaine: d.id, clé: `cert:${cert}:${s.id}` }, ...champs,
  })
  ordre.forEach((sid, i) => {
    const x = sujets.get(sid); if (!x) return
    const { s, d } = x
    const étape = /^Étape \d/.test(s.titre)
    if (s.pratique) tâches.push(base(s, d, i, { horizon: 'moyen', valeur: 3, fractionnable: s.minutes > 60, blocMin: 30, blocMax: 60 }))
    else tâches.push(base(s, d, i, { horizon: 'court', valeur: étape ? 4 : 4, fractionnable: true, blocMin: 15, blocMax: 45, révisions: étape || s.rév === false ? null : [2, 7] }))
  })
  // examens blancs du programme (ou trois génériques)
  const blancs = (prog.blancs || [0.5, 0.72, 0.86].map(fraction => ({ fraction }))).map((b, k) => nouvelleTâche({
    id: id(`blanc-${k + 1}`), objectifId: idObjectif(cert), titre: `📝 ${b.nom || `Examen blanc n°${k + 1}`}`, estimation: b.minutes || prog.examen.minutes,
    horizon: 'court', valeur: 5, importance: 5, fractionnable: false, ordre: 1000 + (b.après ? ordre.length + 1 : b.fraction ? Math.round(ordre.length * b.fraction) : 0) + 0.5,
    validation: b.diagnostic ? null : { type: 'score', min: seuil }, source: { type: 'certification', cert, sujet: `blanc-${k + 1}`, clé: `cert:${cert}:blanc-${k + 1}`, diagnostic: !!b.diagnostic },
  }))
  // prérequis
  const parSujet = new Map(tâches.map(t => [t.source.sujet, t]))
  const cours = tâches.filter(t => !/^Étape/.test(t.titre) && !sujets.get(t.source.sujet).s.pratique)
  const formations = tâches.filter(t => !/^Étape/.test(t.titre))
  const étape1 = tâches.filter(t => /^Étape 1/.test(t.titre)), étape3 = tâches.filter(t => /^Étape 3/.test(t.titre))
  let précédent = null
  étape1.forEach(t => { if (précédent) t.prérequis = [précédent.id]; précédent = t })
  const [pretest, ...autresBlancs] = blancs
  const diagnostic = pretest?.source.diagnostic
  if (diagnostic && étape1.length) pretest.prérequis = [étape1.at(-1).id]
  let dernierCours = diagnostic ? pretest : étape1.at(-1) || null
  for (const sid of ordre) {
    const t = parSujet.get(sid); if (!t || /^Étape/.test(t.titre)) continue
    if (sujets.get(sid).s.pratique) t.prérequis = dernierCours ? [dernierCours.id] : []
    else { t.prérequis = dernierCours ? [dernierCours.id] : []; dernierCours = t }
  }
  précédent = null
  étape3.forEach((t, k) => { t.prérequis = k === 0 ? formations.map(f => f.id) : [précédent.id]; précédent = t })
  const génériques = diagnostic ? autresBlancs : blancs
  génériques.forEach((b, k) => {
    const modèle = (prog.blancs || [])[blancs.indexOf(b)] || {}
    if (modèle.après && parSujet.get(modèle.après)) b.prérequis = [parSujet.get(modèle.après).id]
    else {
      const f = modèle.fraction ?? [0.5, 0.72, 0.86][k] ?? 0.5
      const repère = cours[Math.max(0, Math.round(cours.length * f) - 1)]
      b.prérequis = [repère?.id, k ? génériques[k - 1].id : null].filter(Boolean)
    }
  })
  return [...tâches, ...blancs]
}

// Importer (ou réimporter) un programme. Ne touche jamais au temps passé ni au statut d'une tâche déjà commencée.
export function importerCertification(data, cert, prog, { examen = '', acquis = {} } = {}) {
  const oid = idObjectif(cert)
  const existant = data.objectifs.find(o => o.id === oid)
  const objectif = existant ? { ...existant, titre: `${prog.court} (${prog.code})`, échéance: examen || existant.échéance } : nouvelObjectif({ id: oid, titre: `${prog.court} (${prog.code})`, type: 'certification', horizon: 'court', valeur: 5, échéance: examen, source: { type: 'certification', cert } })
  const générées = tâchesDuProgramme(cert, prog)
  const déjà = new Map(data.tâches.map(t => [t.id, t]))
  const avecTemps = new Set(data.sessions.map(s => s.tâcheId))
  let créées = 0, mises = 0
  const tâches = data.tâches.map(t => {
    const g = générées.find(x => x.id === t.id); if (!g) return t
    mises++
    const neuve = t.statut === 'à faire' && !avecTemps.has(t.id)
    return { ...t, titre: g.titre, source: g.source, prérequis: [...new Set([...t.prérequis, ...g.prérequis])], ...(neuve ? { estimation: g.estimation, fractionnable: g.fractionnable, blocMin: g.blocMin, blocMax: g.blocMax } : {}) }
  })
  for (const g of générées) if (!déjà.has(g.id)) { tâches.push(g); créées++ }
  const final = tâches.map(t => (t.source?.cert === cert && acquis[t.source.sujet] && t.statut !== 'terminée' ? { ...t, statut: 'terminée', acquis: true } : t))
  return { data: { ...data, objectifs: existant ? data.objectifs.map(o => (o.id === oid ? objectif : o)) : [...data.objectifs, objectif], tâches: final }, créées, mises }
}

// Avancement d'une certification par domaine, à partir du plan.
export function avancementCertification(data, cert, prog) {
  const réal = new Map()
  for (const s of data.sessions) réal.set(s.tâcheId, (réal.get(s.tâcheId) || 0) + s.minutes)
  const siennes = data.tâches.filter(t => t.source?.cert === cert)
  const fait = t => (t.statut === 'terminée' ? t.estimation : Math.min(t.estimation, réal.get(t.id) || 0))
  const total = siennes.reduce((n, t) => n + t.estimation, 0), faitTotal = siennes.reduce((n, t) => n + fait(t), 0)
  return {
    total, fait: faitTotal, pourcent: total ? Math.round((faitTotal / total) * 100) : 0,
    domaines: prog.domaines.map(d => { const l = siennes.filter(t => t.source.domaine === d.id); const tot = l.reduce((n, t) => n + t.estimation, 0); return { ...d, total: tot, fait: l.reduce((n, t) => n + fait(t), 0) } }),
  }
}

// Ancienne « Planification » (notes court/moyen/long de 0 à 3) → tâches du plan unifié.
export function migrerPlanification(data, ancienne) {
  const l = Array.isArray(ancienne?.tâches) ? ancienne.tâches.filter(t => t && t.id && t.titre) : []
  const déjà = new Set(data.tâches.map(t => t.id))
  const nouvelles = l.filter(t => !déjà.has(`pl-${t.id}`)).map((t, i) => {
    const notes = { court: +t.court || 0, moyen: +t.moyen || 0, long: +t.long || 0 }
    const horizon = Object.entries(notes).sort((a, b) => b[1] - a[1])[0][0]
    const max = Math.max(notes.court, notes.moyen, notes.long)
    return nouvelleTâche({ id: `pl-${t.id}`, titre: t.titre, estimation: Math.max(5, +t.minutes || 60), horizon, valeur: 1 + Math.round((max * 4) / 3), échéance: t.échéance || '', statut: t.fait ? 'terminée' : 'à faire', ordre: 500 + i, source: { type: 'planification', clé: `pl:${t.id}` } })
  })
  return { ...data, tâches: [...data.tâches, ...nouvelles], migré: { ...data.migré, planification: true } }
}

// Modèles de tâches hors certification (à ajuster) : carrière, pratique, autres certifications.
export const MODÈLES = [
  { id: 'm-projet', titre: 'Projet perso déployé sur AWS (CloudFormation + pipeline)', estimation: 600, horizon: 'long', valeur: 5, importance: 4, confiance: 'faible' },
  { id: 'm-cv', titre: 'Mettre à jour CV et LinkedIn', estimation: 90, horizon: 'moyen', valeur: 4, importance: 3 },
  { id: 'm-lab', titre: 'Lab Jenkins + Ansible du site', estimation: 100, horizon: 'moyen', valeur: 4, importance: 3 },
  { id: 'm-veille', titre: 'Veille AWS : « What\'s New » de la semaine', estimation: 30, horizon: 'long', valeur: 2, importance: 2 },
  { id: 'm-terraform', titre: 'Préparer Terraform Associate', estimation: 1800, horizon: 'moyen', valeur: 4, importance: 3, confiance: 'faible' },
  { id: 'm-cka', titre: 'Préparer la CKA (Kubernetes)', estimation: 3000, horizon: 'long', valeur: 4, importance: 3, confiance: 'faible' },
]

// Date d'examen et acquis enregistrés par la page « Préparation certification » (copie locale, non modifiée).
// Pour CloudOps, l'ancien plan (« aws-soa ») garde ta date choisie si le nouveau n'en a pas.
export function réglagesDepuisCertification(brut, cert) {
  const c = brut?.certs?.[cert]
  const ancien = cert === 'aws-cloudops' ? brut?.anciens?.['aws-soa'] || brut?.certs?.['aws-soa'] : null
  return { examen: c?.examen || ancien?.examen || '', acquis: c?.acquis || {}, origine: c?.examen ? 'plan' : ancien?.examen ? 'ancien' : '' }
}

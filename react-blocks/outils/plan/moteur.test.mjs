// Tests du plan unifié : les 14 critères d'acceptation, plus les invariants (aucune tâche perdue, aucune dépendance
// violée, aucun temps réalisé perdu).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  compléterPlan, nouvelleTâche, nouvelObjectif, planifier, proposition, valider, déplacer, faireSéance, ajouterSession, terminer,
  peutTerminer, statutEffectif, parId, réalisés, avancement, cycle, créeraitCycle, démarrer, pause, reprendre, arrêter, répartition,
  priorités, raisons, versIcs, bilanSemaine, ajouter, lundi, appliquerArbitrage, supprimerTâche, dupliquerTâche,
} from '../../src/lib/plan/moteur.js'
import { importerCertification, tâchesDuProgramme, avancementCertification, migrerPlanification, idTâche } from '../../src/lib/plan/certification.js'
import { PROGRAMMES } from '../../src/lib/certification.js'

const AUJ = '2026-12-21' // lundi
const T = (id, champs = {}) => nouvelleTâche({ id, titre: id, ordre: champs.ordre ?? id.charCodeAt(0), ...champs })
const plan = (tâches, champs = {}) => compléterPlan({ tâches, ...champs })
const placementsDe = (r, id) => r.placements.filter(p => p.tâcheId === id)
const premier = (r, id) => placementsDe(r, id).map(p => p.date).sort()[0]
const dernier = (r, id) => placementsDe(r, id).map(p => p.date).sort().at(-1)
// invariant : jamais une séance d'une tâche avant la fin (planifiée) de ses prérequis
function dépendancesRespectées(data, r) {
  const idx = parId(data.tâches)
  const épinglés = data.placements.filter(p => p.épinglé && !p.fait)
  const toutes = { placements: [...r.placements, ...épinglés] }
  for (const p of toutes.placements) for (const pr of idx.get(p.tâcheId).prérequis) {
    const t = idx.get(pr); if (!t || t.statut === 'terminée') continue
    const fin = dernier(toutes, pr)
    // même jour permis : la séance du prérequis est placée avant dans la journée
    assert.ok(fin && (fin < p.date || (fin === p.date && toutes.placements.indexOf(toutes.placements.find(x => x.tâcheId === pr && x.date === fin)) < toutes.placements.indexOf(p))), `${p.tâcheId} le ${p.date} avant la fin de ${pr} (${fin})`)
  }
}
// invariant : aucun jour au-dessus de sa capacité
function capacitéRespectée(data, r) {
  const parJour = new Map()
  for (const p of r.placements) parJour.set(p.date, (parJour.get(p.date) || 0) + p.minutes)
  for (const [d, m] of parJour) { const cap = data.dispo.exceptions[d] ?? data.dispo.semaine[new Date(`${d}T12:00:00`).getDay()]; assert.ok(m <= cap, `${d} : ${m} > ${cap}`) }
}
// invariant : rien ne disparaît
function rienNeDisparaît(data, r) {
  const réal = réalisés(data.sessions)
  for (const t of data.tâches.filter(t => !['terminée', 'abandonnée'].includes(t.statut))) {
    const restant = Math.max(0, t.estimation - (réal.get(t.id) || 0))
    const planifié = placementsDe(r, t.id).reduce((n, p) => n + p.minutes, 0) + data.placements.filter(p => p.tâcheId === t.id && p.épinglé && !p.fait && p.date >= AUJ).reduce((n, p) => n + p.minutes, 0)
    assert.ok(planifié === restant || r.nonPlacées.includes(t.id), `${t.id} : ${planifié} planifiées pour ${restant} restantes`)
  }
}

test('1. trois prérequis successifs : ordre respecté, statuts bloqués, déblocage automatique', () => {
  let d = plan([T('a', { estimation: 60 }), T('b', { prérequis: ['a'] }), T('c', { prérequis: ['b'] }), T('d', { prérequis: ['c'], valeur: 5, importance: 5 })])
  const r = planifier(d, AUJ)
  assert.ok(premier(r, 'a') <= premier(r, 'b') && premier(r, 'b') <= premier(r, 'c') && premier(r, 'c') <= premier(r, 'd'))
  dépendancesRespectées(d, r); rienNeDisparaît(d, r)
  const idx = parId(d.tâches), réal = réalisés(d.sessions)
  assert.deepEqual(['a', 'b', 'c', 'd'].map(id => statutEffectif(idx.get(id), idx, réal)), ['à faire', 'bloquée', 'bloquée', 'bloquée'])
  // score ≠ planifiable : d a le meilleur score de valeur mais reste bloquée
  assert.equal(peutTerminer(d, 'd').ok, false)
  d = terminer(d, 'a', { auj: AUJ }).data
  const idx2 = parId(d.tâches)
  assert.equal(statutEffectif(idx2.get('b'), idx2, réalisés(d.sessions)), 'à faire', 'b débloquée dès que a est terminée')
  assert.equal(statutEffectif(idx2.get('c'), idx2, réalisés(d.sessions)), 'bloquée')
})

test('2. deux tâches à plusieurs prérequis', () => {
  const d = plan([T('a'), T('b'), T('c'), T('x', { prérequis: ['a', 'b'] }), T('y', { prérequis: ['b', 'c', 'x'] })])
  const r = planifier(d, AUJ)
  dépendancesRespectées(d, r); rienNeDisparaît(d, r)
  assert.ok(premier(r, 'x') >= [dernier(r, 'a'), dernier(r, 'b')].sort().at(-1))
  assert.ok(premier(r, 'y') >= [dernier(r, 'b'), dernier(r, 'c'), dernier(r, 'x')].sort().at(-1))
})

test('3. dépendance circulaire : détectée, refusée à l\'ajout, signalée, le reste est planifié', () => {
  const d = plan([T('a', { prérequis: ['c'] }), T('b', { prérequis: ['a'] }), T('c', { prérequis: ['b'] }), T('libre')])
  assert.ok(cycle(d.tâches))
  const ok = plan([T('a'), T('b', { prérequis: ['a'] })])
  assert.equal(créeraitCycle(ok.tâches, 'a', 'b'), true, 'a ne peut pas dépendre de b qui dépend de a')
  assert.equal(créeraitCycle(ok.tâches, 'b', 'a'), false)
  assert.equal(créeraitCycle(ok.tâches, 'a', 'a'), true)
  const r = planifier(d, AUJ)
  assert.ok(r.alertes.some(a => a.type === 'cycle'))
  assert.equal(r.placements.filter(p => ['a', 'b', 'c'].includes(p.tâcheId)).length, 0)
  assert.equal(placementsDe(r, 'libre').length, 1)
})

test('4. examen blanc insécable : jamais coupé ; signalé si aucun jour ne suffit, placé d\'un bloc sinon', () => {
  const exam = T('blanc', { estimation: 130, fractionnable: false })
  const r = planifier(plan([exam]), AUJ)
  assert.equal(placementsDe(r, 'blanc').length, 0)
  const a = r.alertes.find(x => x.type === 'insécable')
  assert.ok(a && a.arbitrages[0].type === 'allonger' && a.arbitrages[0].minutes === 130)
  // l'arbitrage appliqué : un samedi à 2 h 30
  const d2 = plan([exam], { dispo: { exceptions: { [a.arbitrages[0].date]: 150 } } })
  const r2 = planifier(d2, AUJ)
  assert.deepEqual(placementsDe(r2, 'blanc').map(p => [p.date, p.minutes]), [[a.arbitrages[0].date, 130]])
  capacitéRespectée(d2, r2)
})

test('5. formation fractionnable : découpée en séances bornées, rien ne se perd', () => {
  const d = plan([T('cours', { estimation: 420, blocMax: 45 })])
  const r = planifier(d, AUJ)
  const s = placementsDe(r, 'cours')
  assert.ok(s.every(p => p.minutes <= 45))
  assert.equal(s.reduce((n, p) => n + p.minutes, 0), 420)
  assert.equal(new Set(s.map(p => p.date)).size, s.length, 'une séance par jour pour une même tâche')
})

test('6. semaine à capacité insuffisante : aucun jour surchargé, le reste glisse, rien ne disparaît', () => {
  const d = plan([T('a', { estimation: 300 }), T('b', { estimation: 300 }), T('c', { estimation: 300 })], { dispo: { semaine: [0, 60, 60, 0, 0, 0, 0] } })
  const r = planifier(d, AUJ)
  capacitéRespectée(d, r); rienNeDisparaît(d, r)
  const semaine1 = r.placements.filter(p => p.date < ajouter(AUJ, 7)).reduce((n, p) => n + p.minutes, 0)
  assert.equal(semaine1, 120)
  assert.ok(r.placements.some(p => p.date >= ajouter(AUJ, 21)))
})

test('7. objectif à échéance proche : ses tâches passent avant des tâches de plus grande valeur', () => {
  const o = nouvelObjectif({ id: 'o', titre: 'Livrable', échéance: ajouter(AUJ, 4) })
  const d = compléterPlan({ objectifs: [o], tâches: [T('valeur', { valeur: 5, importance: 5, estimation: 120, ordre: 1 }), T('urgent', { objectifId: 'o', valeur: 2, importance: 2, estimation: 180, ordre: 2 })] })
  const r = planifier(d, AUJ)
  assert.ok(dernier(r, 'urgent') <= ajouter(AUJ, 4), `fini le ${dernier(r, 'urgent')}`)
  assert.ok(premier(r, 'urgent') < premier(r, 'valeur'))
  const p = priorités(d, AUJ).find(x => x.t.id === 'urgent')
  assert.ok(p.composantes.some(c => c.clé === 'urgence' && c.points >= 18), JSON.stringify(p.composantes))
  assert.ok(raisons(p).some(x => /marge|danger/.test(x)))
})

test('8. tâche partiellement réalisée : temps restant, avancement, seul le reste est planifié', () => {
  let d = plan([T('cours', { estimation: 420 })])
  d = ajouterSession(d, 'cours', 180, { date: '2026-12-20' })
  const a = avancement(d.tâches[0], réalisés(d.sessions))
  assert.deepEqual([a.réalisé, a.restant, a.pourcent], [180, 240, 43])
  assert.equal(d.tâches[0].statut, 'en cours')
  const r = planifier(d, AUJ)
  assert.equal(placementsDe(r, 'cours').reduce((n, p) => n + p.minutes, 0), 240)
})

test('9. replanification après retard : proposition avant validation, historique et temps conservés', () => {
  let d = plan([T('a', { estimation: 120 }), T('b', { estimation: 60, prérequis: ['a'] })])
  d = valider(d, proposition(d, AUJ), AUJ)
  assert.equal(proposition(d, AUJ).àJour, true, 'juste après validation, rien à changer')
  // le lundi est fait, le mardi est manqué
  const lun = d.placements.find(p => p.date === AUJ)
  d = faireSéance(d, lun.id, 60, AUJ)
  const demain = ajouter(AUJ, 2)
  const prop = proposition(d, demain)
  assert.equal(prop.àJour, false)
  assert.ok(prop.changements.some(c => c.manqué))
  const avantValidation = JSON.stringify(d.placements)
  assert.equal(JSON.stringify(d.placements), avantValidation, 'rien ne change sans validation')
  const d2 = valider(d, prop, demain)
  assert.ok(d2.placements.some(p => p.état === 'manqué' && p.date === ajouter(AUJ, 1)), 'la séance manquée reste dans l\'historique')
  assert.ok(d2.placements.some(p => p.fait && p.date === AUJ), 'la séance faite est gardée')
  assert.equal(d2.sessions.length, 1, 'le temps réalisé n\'est jamais perdu')
  assert.ok(d2.placements.filter(p => p.date >= demain && !p.fait).every(p => p.date >= demain))
  assert.equal(proposition(d2, demain).àJour, true)
})

test('10. synchronisation certification ↔ plan : import sans doublon, acquis, séance, avancement, date d\'examen', () => {
  const prog = PROGRAMMES['aws-cloudops']
  const vide = compléterPlan({})
  const { data: d1, créées } = importerCertification(vide, 'aws-cloudops', prog, { examen: '2027-02-15', acquis: { 'lab-iam': true } })
  assert.equal(créées, 49 + 3)
  const { data: d2, créées: c2 } = importerCertification(d1, 'aws-cloudops', prog, { examen: '2027-02-15' })
  assert.equal(c2, 0, 'réimport : aucun doublon')
  assert.equal(d2.tâches.length, d1.tâches.length)
  // depuis un autre appareil : mêmes identifiants
  assert.deepEqual(importerCertification(compléterPlan({}), 'aws-cloudops', prog, {}).data.tâches.map(t => t.id).sort(), d1.tâches.map(t => t.id).sort())
  assert.equal(d1.tâches.find(t => t.id === idTâche('aws-cloudops', 'lab-iam')).statut, 'terminée')
  assert.equal(d1.objectifs[0].échéance, '2027-02-15')
  // avec 1 h par jour, le Pretest (2 h 10 d'un bloc) bloque la formation : une seule alerte, qui regroupe la suite
  const r0 = planifier(d1, AUJ)
  const ins = r0.alertes.filter(x => x.type === 'insécable')
  assert.equal(ins.length, 1); assert.ok(ins[0].tâches.length > 40, 'les tâches en attente sont regroupées sous la cause')
  assert.equal(r0.alertes.filter(x => x.type === 'non-placée').length, 0, 'pas une alerte par tâche bloquée')
  // on accepte chaque arbitrage « allonger un samedi » proposé pour les examens blancs
  let dA = d1
  for (let k = 0; k < 6; k++) { const a = planifier(dA, AUJ).alertes.find(x => x.type === 'insécable'); if (!a) break; dA = appliquerArbitrage(dA, a.arbitrages[0]) }
  assert.equal(Object.keys(dA.dispo.exceptions).length, 3, 'trois samedis réservés : Pretest, examen du Set, Practice Exam')
  assert.equal(dA.placements.filter(p => p.épinglé).length, 3)
  assert.equal(planifier(dA, AUJ).alertes.filter(x => x.type === 'conflit').length, 0, 'aucun examen réservé avant ses prérequis')
  // ordre pédagogique : Pretest après l'étape 1, chaque lab après son cours, Practice Exam après la dernière révision
  const r = planifier(dA, AUJ)
  assert.equal(r.nonPlacées.length, 0)
  rienNeDisparaît(dA, r)
  dépendancesRespectées(dA, r); capacitéRespectée(dA, r)
  const id = s => idTâche('aws-cloudops', s)
  assert.ok(premier(r, id('lab-logs')) >= dernier(r, id('monitoring')))
  assert.ok(d1.tâches.find(t => t.id === id('apercu')).prérequis.includes(id('blanc-1')), 'formation après le Pretest')
  assert.deepEqual(d1.tâches.find(t => t.id === id('blanc-3')).prérequis, [id('prat5')])
  // une séance faite actualise l'avancement de la certification
  let d3 = valider(dA, proposition(dA, AUJ), AUJ)
  const séance = d3.placements.find(p => p.date === AUJ)
  d3 = faireSéance(d3, séance.id, séance.minutes, AUJ)
  assert.ok(avancementCertification(d3, 'aws-cloudops', prog).fait > avancementCertification(d1, 'aws-cloudops', prog).fait)
  // 15 février avec 1 h par jour : irréalisable, avec arbitrages chiffrés
  const a = r.alertes.find(x => x.type === 'irréalisable')
  assert.ok(a && a.manque > 3000, `il manque ${a?.manque} min`)
  assert.deepEqual(a.arbitrages.map(x => x.type).slice(0, 2), ['décaler', 'temps'])
  // les tâches générées couvrent tout le programme
  assert.equal(tâchesDuProgramme('cka', PROGRAMMES.cka).filter(t => !t.id.includes('blanc')).length, PROGRAMMES.cka.domaines.flatMap(x => x.sujets).length)
})

test('11. actualisation après rechargement : mêmes données, même planning', () => {
  let d = plan([T('a', { estimation: 90 }), T('b', { prérequis: ['a'] })])
  d = ajouterSession(d, 'a', 30, { date: AUJ })
  d = valider(d, proposition(d, AUJ), AUJ)
  const rechargé = compléterPlan(JSON.parse(JSON.stringify(d)))
  assert.deepEqual(rechargé, d)
  assert.deepEqual(planifier(rechargé, AUJ).placements, planifier(d, AUJ).placements)
  assert.equal(proposition(rechargé, AUJ).àJour, true)
})

test('12. déplacement manuel : la séance est épinglée, le moteur ne la bouge plus', () => {
  let d = plan([T('a', { estimation: 60 }), T('b', { estimation: 60 })])
  d = valider(d, proposition(d, AUJ), AUJ)
  const p = d.placements.find(x => x.tâcheId === 'b')
  const vendredi = ajouter(AUJ, 4)
  d = déplacer(d, p.id, vendredi)
  assert.ok(d.placements.find(x => x.id === p.id).épinglé)
  const prop = proposition(d, AUJ)
  assert.equal(placementsDe(prop, 'b').length, 0, 'le moteur ne replanifie pas ce qui est épinglé')
  const d2 = valider(d, prop, AUJ)
  assert.equal(d2.placements.find(x => x.id === p.id).date, vendredi)
})

test('13. répartition entre les trois horizons : proche de 60 / 30 / 10 chaque semaine', () => {
  const tâches = []
  for (let i = 0; i < 12; i++) tâches.push(T(`c${i}`, { horizon: 'court', estimation: 120, ordre: i }), T(`m${i}`, { horizon: 'moyen', estimation: 120, ordre: 20 + i }), T(`l${i}`, { horizon: 'long', estimation: 120, ordre: 40 + i }))
  const d = plan(tâches)
  const r = planifier(d, AUJ)
  for (let s = 0; s < 4; s++) {
    const l = r.placements.filter(p => p.date >= ajouter(AUJ, 7 * s) && p.date < ajouter(AUJ, 7 * s + 7))
    const rép = répartition(d, l, AUJ)
    for (const h of rép) assert.ok(Math.abs(h.écart) <= 0.15, `semaine ${s + 1} ${h.id} : ${Math.round(h.part * 100)} % pour ${Math.round(h.objectif * 100)} %`)
  }
  capacitéRespectée(d, r); rienNeDisparaît(d, r)
})

test('14. tâche devenue irréalisable : alerte et arbitrages ; l\'arbitrage « temps » la rend tenable', () => {
  const o = nouvelObjectif({ id: 'o', titre: 'Examen', type: 'certification', échéance: ajouter(AUJ, 14) })
  const d = compléterPlan({ objectifs: [o], tâches: [T('gros', { objectifId: 'o', estimation: 1500 }), T('petit', { objectifId: 'o', estimation: 60, valeur: 1 })] })
  const a = planifier(d, AUJ).alertes.find(x => x.type === 'irréalisable')
  assert.ok(a)
  const plusDeTemps = appliquerArbitrage(d, a.arbitrages.find(x => x.type === 'temps'))
  assert.equal(planifier(plusDeTemps, AUJ).alertes.filter(x => x.type === 'irréalisable').length, 0)
  const sansPetit = appliquerArbitrage(d, { type: 'retirer', tâches: ['petit'] })
  assert.equal(sansPetit.tâches.find(t => t.id === 'petit').statut, 'abandonnée', 'retirer = abandonner, jamais supprimer')
  const décaler = a.arbitrages.find(x => x.type === 'décaler')
  const plusTard = compléterPlan({ ...d, objectifs: [{ ...o, échéance: décaler.date }] })
  assert.equal(planifier(plusTard, AUJ).alertes.filter(x => x.type === 'irréalisable').length, 0)
})

test('validation : un examen blanc ne se termine qu\'avec le score requis ; révisions créées une fois', () => {
  let d = plan([T('blanc', { validation: { type: 'score', min: 72 } }), T('cours', { révisions: [2, 7] })])
  assert.equal(peutTerminer(d, 'blanc').ok, false)
  assert.equal(peutTerminer(d, 'blanc', 65).ok, false)
  assert.equal(terminer(d, 'blanc', { résultat: 80, auj: AUJ }).data.tâches.find(t => t.id === 'blanc').statut, 'terminée')
  d = terminer(d, 'cours', { auj: AUJ }).data
  const rév = d.tâches.filter(t => t.source?.type === 'révision')
  assert.deepEqual(rév.map(t => t.débutPossible), [ajouter(AUJ, 2), ajouter(AUJ, 7)])
  assert.equal(terminer({ ...d, tâches: d.tâches.map(t => (t.id === 'cours' ? { ...t, statut: 'en cours' } : t)) }, 'cours', { auj: AUJ }).data.tâches.filter(t => t.source?.type === 'révision').length, 2)
})

test('minuteur : démarrer, pause, reprendre, arrêter = sessions, jamais de temps perdu', () => {
  let d = plan([T('a')])
  d = démarrer(d, 'a', '2026-12-21T19:30:00')
  d = pause(d, '2026-12-21T19:55:00')
  assert.equal(d.sessions.length, 1); assert.equal(d.sessions[0].minutes, 25)
  d = reprendre(d, '2026-12-21T20:10:00')
  d = arrêter(d, '2026-12-21T20:30:00')
  assert.deepEqual(d.sessions.map(s => s.minutes), [25, 20])
  assert.equal(d.enCours, null)
  d = démarrer(d, 'a', '2026-12-22T19:30:00'); d = démarrer(d, 'a', '2026-12-22T19:40:00')
  assert.equal(d.sessions.length, 3, 'redémarrer clôt la session en cours')
})

test('migration de l\'ancienne Planification, export .ics et bilan de semaine', () => {
  const d = migrerPlanification(compléterPlan({}), { tâches: [{ id: 'x', titre: 'Projet', minutes: 600, court: 1, moyen: 3, long: 3 }, { id: 'y', titre: 'Fait', minutes: 30, court: 3, fait: '2026-12-01' }] })
  assert.deepEqual(d.tâches.map(t => [t.horizon, t.valeur, t.statut]), [['moyen', 5, 'à faire'], ['court', 5, 'terminée']])
  assert.equal(migrerPlanification(d, { tâches: [{ id: 'x', titre: 'Projet' }] }).tâches.length, 2, 'migration idempotente')
  const v = valider(d, proposition(d, AUJ), AUJ)
  const ics = versIcs(v, AUJ)
  assert.match(ics, /BEGIN:VCALENDAR/); assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, v.placements.length)
  const b = bilanSemaine(faireSéance(v, v.placements[0].id, 60, AUJ), lundi(AUJ))
  assert.equal(b.fait, 60); assert.ok(b.prévu >= 60)
})

// ---------- tâches personnelles : priorité choisie, date de fin, manipulation ----------
// Une certification en retard (examen dans 20 jours, 40 h de travail à 1 h/jour) occupe tout le temps libre.
const certEnRetard = autres => {
  const o = nouvelObjectif({ id: 'cert', titre: 'Certif', type: 'certification', échéance: ajouter(AUJ, 20) })
  return compléterPlan({ objectifs: [o], tâches: [T('c', { objectifId: 'cert', estimation: 2400, ordre: 1 }), ...autres] })
}

test('priorité choisie : « en premier » passe avant une certification en retard, « auto » attend', () => {
  const auto = planifier(certEnRetard([T('cv', { estimation: 90, ordre: 2 })]), AUJ)
  assert.ok(premier(auto, 'cv') > ajouter(AUJ, 19), 'auto : la certification menacée passe d\'abord')
  const d = certEnRetard([T('cv', { estimation: 90, ordre: 2, priorité: 'premier' })])
  const r = planifier(d, AUJ)
  assert.deepEqual(placementsDe(r, 'cv').map(p => p.date), [AUJ, ajouter(AUJ, 1)], 'en premier : 1 h aujourd\'hui, 30 min demain')
  capacitéRespectée(d, r); rienNeDisparaît(d, r)
  const p = priorités(d, AUJ).find(x => x.t.id === 'cv')
  assert.ok(p.composantes.some(c => c.clé === 'choix' && c.points === 40), 'la raison est affichée')
})

test('priorité choisie : haute avant auto, basse après, quelle que soit la valeur calculée', () => {
  const d = plan([T('a', { valeur: 5, importance: 5, estimation: 60 }), T('b', { valeur: 1, importance: 1, estimation: 60, priorité: 'haute' }), T('z', { valeur: 5, importance: 5, estimation: 60, priorité: 'basse', ordre: 0 })])
  const r = planifier(d, AUJ)
  assert.deepEqual(['b', 'a', 'z'].map(id => premier(r, id)), [AUJ, ajouter(AUJ, 1), ajouter(AUJ, 2)])
  assert.equal(priorités(d, AUJ)[0].t.id, 'b')
  assert.equal(compléterPlan({ tâches: [{ id: 'x', titre: 'x', priorité: 'n\'importe quoi' }] }).tâches[0].priorité, 'auto', 'valeur inconnue → auto')
})

test('date de fin d\'une tâche : respectée si possible, sinon alerte avec arbitrages', () => {
  const ok = planifier(plan([T('cv', { estimation: 120, échéance: ajouter(AUJ, 5) })]), AUJ)
  assert.ok(dernier(ok, 'cv') <= ajouter(AUJ, 5)); assert.equal(ok.finLe.get('cv'), ajouter(AUJ, 1))
  assert.ok(!ok.alertes.some(a => a.type === 'date-de-fin'))
  // même face à une certification en retard, l'échéance la plus proche passe d'abord
  const face = planifier(certEnRetard([T('cv', { estimation: 120, échéance: ajouter(AUJ, 3), ordre: 2 })]), AUJ)
  assert.ok(dernier(face, 'cv') <= ajouter(AUJ, 3)); assert.ok(!face.alertes.some(a => a.type === 'date-de-fin'))
  // impossible : 5 h avant après-demain avec 1 h par jour
  let d = plan([T('cv', { estimation: 300, échéance: ajouter(AUJ, 2) })])
  const r = planifier(d, AUJ)
  const a = r.alertes.find(x => x.type === 'date-de-fin')
  assert.ok(a, 'la date de fin intenable est signalée'); assert.match(a.texte, /finirait le .* après sa date de fin/)
  assert.deepEqual(a.arbitrages.map(x => x.type), ['prioriser', 'décaler-tâche'])
  assert.equal(appliquerArbitrage(d, a.arbitrages[0]).tâches[0].priorité, 'premier')
  d = appliquerArbitrage(d, a.arbitrages[1])
  assert.equal(d.tâches[0].échéance, ajouter(AUJ, 4))
  assert.ok(!planifier(d, AUJ).alertes.some(x => x.type === 'date-de-fin'), 'date repoussée : plus d\'alerte')
})

test('repousser une date de fin : la nouvelle date tient, même si d\'autres tâches passent alors devant', () => {
  // le CV (haute, fin dans 3 j) et le projet (5 h pour demain) : repousser le projet le rend moins urgent que le CV
  const d = plan([T('cv', { estimation: 150, échéance: ajouter(AUJ, 3), priorité: 'haute', ordre: 1 }), T('projet', { estimation: 300, échéance: ajouter(AUJ, 1), ordre: 2 })])
  const a = planifier(d, AUJ).alertes.find(x => x.type === 'date-de-fin' && x.tâches[0] === 'projet')
  const arb = a.arbitrages.find(x => x.type === 'décaler-tâche')
  const d2 = appliquerArbitrage(d, arb)
  const r2 = planifier(d2, AUJ)
  assert.ok(!r2.alertes.some(x => x.type === 'date-de-fin'), `plus d'alerte après report au ${arb.date}`)
  assert.ok(r2.finLe.get('projet') <= arb.date && r2.finLe.get('cv') <= ajouter(AUJ, 3))
})

test('supprimer et dupliquer une tâche : ordre conservé, temps enregistré jamais perdu', () => {
  const d = plan([T('a'), T('b', { prérequis: ['a'] }), T('c', { prérequis: ['b'] })])
  const v = valider(d, proposition(d, AUJ), AUJ)
  const s = supprimerTâche(v, 'b')
  assert.ok(s.ok); assert.deepEqual(s.data.tâches.map(t => t.id), ['a', 'c'])
  assert.deepEqual(s.data.tâches.find(t => t.id === 'c').prérequis, ['a'], 'c hérite des prérequis de b')
  assert.ok(!s.data.placements.some(p => p.tâcheId === 'b'), 'ses séances prévues disparaissent')
  dépendancesRespectées(s.data, planifier(s.data, AUJ))
  const avecTemps = ajouterSession(v, 'b', 20, { date: AUJ })
  const refus = supprimerTâche(avecTemps, 'b')
  assert.equal(refus.ok, false); assert.match(refus.raison, /abandonne-la/); assert.equal(refus.data, avecTemps)
  const { data: dup, id } = dupliquerTâche(terminer(d, 'a', { auj: AUJ }).data, 'a')
  const copie = dup.tâches.find(t => t.id === id)
  assert.equal(copie.titre, 'a (copie)'); assert.equal(copie.statut, 'à faire'); assert.equal(copie.terminéeLe, undefined)
  assert.equal(dup.tâches.length, 4)
})

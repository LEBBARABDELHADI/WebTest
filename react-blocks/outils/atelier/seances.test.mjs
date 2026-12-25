// Séances de l'Atelier : durée voulue, répétition chaque semaine, décalage, remise à zéro.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { occurrences, débordements, poserSéances, suite, rangDans, décaler, décalerAu, régler, retirer, chevauche, réinitialiser, àEffacer, décrireSéances } from '../../src/lib/atelier/seances.js'
import { cocher, libre, resteÀPoser, météo } from '../../src/lib/atelier/calendrier.js'
import { compléterAtelier } from '../../src/lib/atelier/idees.js'
import { compléterPlan, nouvelObjectif, nouvelleTâche, planifier, proposition, valider, ajouter, jour } from '../../src/lib/plan/moteur.js'

const AUJ = '2026-12-25' // vendredi
const base = (tâches = [], champs = {}) => compléterPlan({ objectifs: [nouvelObjectif({ id: 'o', titre: 'Certif', échéance: '2027-02-28' })], tâches, ...champs })
const lab = () => nouvelleTâche({ id: 'lab', titre: 'Lab', objectifId: 'o', estimation: 60 })
const tâche = (p, id) => p.tâches.find(t => t.id === id)
const relu = p => compléterPlan(JSON.parse(JSON.stringify(p)))

test('répétition : jours choisis, chaque semaine ou une sur deux, bornes comprises', () => {
  assert.deepEqual(occurrences({ du: AUJ, jours: [1, 4], au: '2027-01-08' }), ['2026-12-28', '2026-12-31', '2027-01-04', '2027-01-07'])
  assert.deepEqual(occurrences({ du: AUJ, jours: [5], au: '2027-01-22', toutes: 2 }), ['2026-12-25', '2027-01-08', '2027-01-22'])
  assert.deepEqual(occurrences({ du: AUJ, jours: [0], au: '2026-12-27' }), ['2026-12-27'], 'le dimanche clôt la semaine')
  assert.deepEqual(occurrences({ du: AUJ, jours: [], au: '2027-01-08' }), []); assert.deepEqual(occurrences({ du: AUJ, jours: [1], au: '2026-12-01' }), [])
})

test('une tâche, la durée voulue : la tâche s\'agrandit, et reprend sa durée quand on retire', () => {
  const r = poserSéances(base([lab()]), { tâcheId: 'lab', minutes: 150, dates: ['2026-12-26'], heure: '09:00' })
  assert.deepEqual([r.plan.placements[0].minutes, r.plan.placements[0].heure, r.plan.placements[0].épinglé], [150, '09:00', true])
  assert.equal(tâche(r.plan, 'lab').estimation, 150); assert.equal(resteÀPoser(r.plan, tâche(r.plan, 'lab'), AUJ), 0)
  const v = retirer(relu(r.plan), r.ids[0]); assert.equal(tâche(v.plan, 'lab').estimation, 60); assert.equal(tâche(v.plan, 'lab').agrandie, undefined)
  const petite = poserSéances(base([lab()]), { tâcheId: 'lab', minutes: 20, dates: [AUJ] }); assert.equal(resteÀPoser(petite.plan, tâche(petite.plan, 'lab'), AUJ), 40, 'le reste est toujours à poser')
  // durée changée à la main entre-temps : on la respecte
  const m = { ...r.plan, tâches: r.plan.tâches.map(t => ({ ...t, estimation: 300 })) }; assert.equal(tâche(retirer(m, r.ids[0]).plan, 'lab').estimation, 300)
})

test('nouvelle tâche répétée : créée avec son objectif, tout est compté, Mon plan ne la redemande pas', () => {
  const dates = occurrences({ du: AUJ, jours: [1, 4], au: '2027-01-21' })
  const r = poserSéances(base(), { titre: ' Exam topics ', objectifId: 'o', minutes: 30, heure: '19:30', dates })
  const t = tâche(r.plan, r.tâcheId)
  assert.deepEqual([t.titre, t.objectifId, t.estimation, r.plan.placements.length], ['Exam topics', 'o', 240, 8])
  assert.equal(new Set(r.plan.placements.map(p => p.série)).size, 1); assert.deepEqual(rangDans(r.plan, r.plan.placements[2]), { rang: 3, sur: 8, suivantes: 6 })
  assert.equal(météo(r.plan, 'o', { auj: AUJ }).id, 'posé'); assert.equal(planifier(relu(r.plan), AUJ).placements.length, 0)
  assert.match(décrireSéances({ dates, minutes: 30, heure: '19:30', jours: [1, 4], toutes: 1 }), /^8 séances de 30 min, chaque lundi et jeudi à 19 h 30, du .* \(4 h en tout\)$/)
  let q = r.plan; for (const id of r.ids.slice(0, 2)) q = cocher(q, id, AUJ)
  assert.equal(tâche(q, r.tâcheId).statut, 'en cours'); for (const id of r.ids.slice(2)) q = cocher(q, id, AUJ)
  assert.equal(tâche(q, r.tâcheId).statut, 'terminée', 'finie quand la dernière est cochée')
})

test('jours pleins : signalés, on peut les sauter', () => {
  const p = poserSéances(base([lab()]), { tâcheId: 'lab', minutes: 45, dates: ['2026-12-28'] }).plan
  const dates = occurrences({ du: AUJ, jours: [1], au: '2027-01-11' })
  assert.deepEqual(débordements(p, dates, 30), ['2026-12-28']); assert.deepEqual(débordements(p, dates, 15), [])
})

test('décaler : dans la journée, dans la semaine, de semaine en semaine, seule ou avec les suivantes', () => {
  const dates = occurrences({ du: AUJ, jours: [1], au: '2027-01-18' }), r = poserSéances(base(), { titre: 'Lab', objectifId: 'o', minutes: 30, dates })
  const [a, b] = r.ids, dans = p => p.placements.map(x => x.date)
  assert.deepEqual(dans(décaler(r.plan, b, { jours: 2 }, 'une', AUJ).plan), ['2026-12-28', '2027-01-06', '2027-01-11', '2027-01-18'])
  const s = décaler(r.plan, b, { jours: 2 }, 'suite', AUJ); assert.equal(s.nombre, 3); assert.deepEqual(dans(s.plan), ['2026-12-28', '2027-01-06', '2027-01-13', '2027-01-20'])
  assert.deepEqual(dans(décaler(r.plan, a, { jours: 7 }, 'suite', AUJ).plan).at(-1), '2027-01-25')
  assert.deepEqual(dans(décalerAu(r.plan, a, '2026-12-31', 'suite', AUJ).plan).map(d => jour(d).getDay()), [4, 4, 4, 4], 'chaque lundi devient chaque jeudi')
  // l'heure : depuis celle par défaut (19 h 30), puis depuis la sienne
  const h = décaler(r.plan, a, { minutes: -30 }, 'une', AUJ).plan; assert.equal(h.placements[0].heure, '19:00'); assert.equal(h.placements[1].heure, undefined)
  assert.equal(décaler(h, a, { minutes: 90 }, 'une', AUJ).plan.placements[0].heure, '20:30')
  assert.match(décaler(r.plan, a, { jours: -7 }, 'une', AUJ).raison, /passé/); assert.match(décaler(r.plan, a, { minutes: 300 }, 'une', AUJ).raison, /journée/)
  assert.equal(décaler(r.plan, a, { jours: -7 }, 'une', AUJ).plan, r.plan, 'refusé : rien ne change')
  // une séance faite ne bouge plus
  const f = cocher(r.plan, a, AUJ); assert.equal(suite(f, a, 'suite').length, 3)
})

test('durée, retrait d\'une série, chevauchement', () => {
  const dates = occurrences({ du: AUJ, jours: [1], au: '2027-01-18' }), r = poserSéances(base([lab()]), { tâcheId: 'lab', minutes: 30, dates, heure: '18:00' })
  assert.equal(tâche(r.plan, 'lab').estimation, 120)
  const d = régler(r.plan, r.ids[1], { minutes: 60 }, 'suite'); assert.deepEqual(d.placements.map(p => p.minutes), [30, 60, 60, 60]); assert.equal(tâche(d, 'lab').estimation, 210)
  const v = retirer(d, r.ids[1], 'suite'); assert.equal(v.nombre, 3); assert.equal(v.plan.placements.length, 1); assert.equal(tâche(v.plan, 'lab').estimation, 60)
  const deux = poserSéances(r.plan, { titre: 'Appel', minutes: 30, dates: ['2026-12-28'], heure: '18:15' })
  assert.equal(chevauche(deux.plan, deux.plan.placements.at(-1)), 'Lab'); assert.equal(chevauche(deux.plan, { ...deux.plan.placements.at(-1), heure: '18:30' }), null)
})

test('tâche déjà prévue par Mon plan : la poser à la main remplace, sans doubler les heures', () => {
  let p = base([lab()]); p = valider(p, proposition(p, AUJ), AUJ); assert.equal(p.placements.length, 1)
  const r = poserSéances(p, { tâcheId: 'lab', minutes: 60, dates: ['2026-12-30'], auj: AUJ })
  assert.deepEqual(r.plan.placements.map(x => x.date), ['2026-12-30']); assert.equal(tâche(r.plan, 'lab').estimation, 60)
})

test('réinitialiser : le futur est effacé, le temps fait et les tâches restent', () => {
  let p = poserSéances(base([lab(), nouvelleTâche({ id: 'x', titre: 'X', objectifId: '', estimation: 30 })]), { tâcheId: 'lab', minutes: 30, dates: occurrences({ du: AUJ, jours: [5], au: '2027-01-22' }) }).plan
  p = poserSéances(p, { tâcheId: 'x', minutes: 30, dates: ['2026-12-27'] }).plan
  p = cocher(p, p.placements[0].id, AUJ); p = { ...p, placements: [...p.placements, { id: 'vieux', tâcheId: 'lab', date: '2026-12-21', minutes: 50, épinglé: false, fait: false, état: 'confirmé' }], dispo: { ...p.dispo, semaine: [0, 120, 120, 120, 120, 120, 0], exceptions: { '2026-12-28': 0, '2026-12-20': 30 } } }
  const a = compléterAtelier({ sujets: [{ id: 's', titre: 'S' }], jours: { '2026-12-25': { emoji: '⭐' } }, rythme: { 2: { nom: 'Labo' } } })
  assert.deepEqual(àEffacer(p, 'o', AUJ), { futures: 4, passées: 1, monPlan: 0, minutes: 120 }); assert.equal(àEffacer(p, '*', AUJ).futures, 5)
  const un = réinitialiser(p, a, { objectifId: 'o' }, AUJ)
  assert.deepEqual(un.plan.placements.map(q => [q.tâcheId, q.fait, q.état]), [['lab', true, 'fait'], ['x', false, 'confirmé'], ['lab', false, 'manqué']], 'l\'autre tâche ne bouge pas ; la séance passée est classée manquée')
  assert.equal(un.plan.sessions.length, 1); assert.equal(tâche(un.plan, 'lab').estimation, 60, 'la tâche reprend sa durée'); assert.equal(un.atelier, a); assert.deepEqual(un.plan.dispo, p.dispo)
  const tout = réinitialiser(p, a, { jours: true, rythme: true }, AUJ)
  assert.equal(tout.retirées, 5); assert.deepEqual(tout.plan.dispo.exceptions, { '2026-12-20': 30 }); assert.deepEqual(tout.plan.dispo.semaine, [60, 60, 60, 60, 60, 60, 60])
  assert.deepEqual([tout.atelier.jours, tout.atelier.rythme, tout.atelier.sujets.length], [{}, {}, 1]); assert.equal(tout.plan.tâches.length, 2); assert.equal(libre(tout.plan, ajouter(AUJ, 3)), 60)
})

// Séances de l'Atelier : durée voulue, répétition chaque semaine, décalage, remise à zéro.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cocher, poserIci, poserNouvelle, chevauche, réinitialiser, àEffacer, viderJours, enleverTâche, enleverObjectif } from '../../src/lib/atelier/seances.js'
import { occurrences, poserSéances, décaler } from './aides.mjs'
import { suite, décalerAu, régler, retirer } from '../../src/lib/atelier/series.js'
import { enRetard, libre, poser, répartir, resteÀPoser, météo } from '../../src/lib/atelier/calendrier.js'
import { compléterAtelier, lireIdée } from '../../src/lib/atelier/idees.js'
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
  const v = retirer(relu(r.plan), r.ids[0], 'une', AUJ); assert.equal(tâche(v.plan, 'lab').estimation, 60); assert.equal(tâche(v.plan, 'lab').agrandie, undefined)
  const petite = poserSéances(base([lab()]), { tâcheId: 'lab', minutes: 20, dates: [AUJ] }); assert.equal(resteÀPoser(petite.plan, tâche(petite.plan, 'lab'), AUJ), 40, 'le reste est toujours à poser')
  // durée changée à la main entre-temps : on la respecte
  const m = { ...r.plan, tâches: r.plan.tâches.map(t => ({ ...t, estimation: 300 })) }; assert.equal(tâche(retirer(m, r.ids[0], 'une', AUJ).plan, 'lab').estimation, 300)
})

test('nouvelle tâche répétée : créée avec son objectif, tout est compté, Mon plan ne la redemande pas', () => {
  const dates = occurrences({ du: AUJ, jours: [1, 4], au: '2027-01-21' })
  const r = poserSéances(base(), { titre: ' Exam topics ', objectifId: 'o', minutes: 30, heure: '19:30', dates })
  const t = tâche(r.plan, r.tâcheId)
  assert.deepEqual([t.titre, t.objectifId, t.estimation, r.plan.placements.length], ['Exam topics', 'o', 240, 8])
  assert.equal(new Set(r.plan.placements.map(p => p.série)).size, 1);
  assert.equal(météo(r.plan, 'o', { auj: AUJ }).id, 'posé'); assert.equal(planifier(relu(r.plan), AUJ).placements.length, 0)
  let q = r.plan; for (const id of r.ids.slice(0, 2)) q = cocher(q, id, AUJ)
  assert.equal(tâche(q, r.tâcheId).statut, 'en cours'); for (const id of r.ids.slice(2)) q = cocher(q, id, AUJ)
  assert.equal(tâche(q, r.tâcheId).statut, 'terminée', 'finie quand la dernière est cochée')
})

test('décaler : dans la semaine, de semaine en semaine, seule ou avec les suivantes', () => {
  const dates = occurrences({ du: AUJ, jours: [1], au: '2027-01-18' }), r = poserSéances(base(), { titre: 'Lab', objectifId: 'o', minutes: 30, dates })
  const [a, b] = r.ids, dans = p => p.placements.map(x => x.date)
  assert.deepEqual(dans(décaler(r.plan, b, { jours: 2 }, 'une', AUJ).plan), ['2026-12-28', '2027-01-06', '2027-01-11', '2027-01-18'])
  const s = décaler(r.plan, b, { jours: 2 }, 'suite', AUJ); assert.equal(s.nombre, 3); assert.deepEqual(dans(s.plan), ['2026-12-28', '2027-01-06', '2027-01-13', '2027-01-20'])
  assert.deepEqual(dans(décaler(r.plan, a, { jours: 7 }, 'suite', AUJ).plan).at(-1), '2027-01-25')
  assert.deepEqual(dans(décalerAu(r.plan, a, '2026-12-31', 'suite', AUJ).plan).map(d => jour(d).getDay()), [4, 4, 4, 4], 'chaque lundi devient chaque jeudi')
  assert.match(décaler(r.plan, a, { jours: -7 }, 'une', AUJ).raison, /passé/)
  assert.equal(décaler(r.plan, a, { jours: -7 }, 'une', AUJ).plan, r.plan, 'refusé : rien ne change')
  // une séance faite ne bouge plus
  const f = cocher(r.plan, a, AUJ); assert.equal(suite(f, a, 'suite', AUJ).length, 3)
})

test('durée, retrait d\'une série, chevauchement', () => {
  const dates = occurrences({ du: AUJ, jours: [1], au: '2027-01-18' }), r = poserSéances(base([lab()]), { tâcheId: 'lab', minutes: 30, dates, heure: '18:00' })
  assert.equal(tâche(r.plan, 'lab').estimation, 120)
  const d = régler(r.plan, r.ids[1], { minutes: 60 }, 'suite', AUJ).plan; assert.deepEqual(d.placements.map(p => p.minutes), [30, 60, 60, 60]); assert.equal(tâche(d, 'lab').estimation, 210)
  const v = retirer(d, r.ids[1], 'suite', AUJ); assert.equal(v.nombre, 3); assert.equal(v.plan.placements.length, 1); assert.equal(tâche(v.plan, 'lab').estimation, 60)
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

test('vider des jours : seulement ces jours, jamais le temps fait, et ce que Mon plan a calculé reste', () => {
  let p = poserSéances(base([lab(), nouvelleTâche({ id: 'x', titre: 'X', objectifId: '', estimation: 30 })]), { tâcheId: 'lab', minutes: 30, dates: occurrences({ du: AUJ, jours: [5, 1], au: '2027-01-11' }) }).plan
  p = poserSéances(p, { tâcheId: 'x', minutes: 30, dates: ['2026-12-28'] }).plan
  p = cocher(p, p.placements[0].id, AUJ)
  p = { ...p, placements: [...p.placements, { id: 'mp', tâcheId: 'x', date: '2026-12-28', minutes: 15, état: 'confirmé', épinglé: false, fait: false }] }
  const v = viderJours(p, ['2026-12-25', '2026-12-28', '2027-01-01'], AUJ)
  assert.deepEqual([v.nombre, v.restent], [3, 1]); assert.deepEqual(v.plan.placements.filter(q => q.date <= '2027-01-01').map(q => [q.id === 'mp' ? 'mp' : q.tâcheId, q.date]), [['lab', '2026-12-25'], ['mp', '2026-12-28']])
  assert.equal(viderJours(p, ['2026-12-30'], AUJ).nombre, 0)
})

test('supprimer une tâche ou un objectif : l\'historique reste', () => {
  let p = poserSéances(base([lab(), nouvelleTâche({ id: 'q', titre: 'Q', objectifId: 'o', prérequis: ['lab'] }), nouvelleTâche({ id: 'x', titre: 'X', objectifId: '' })]), { tâcheId: 'lab', minutes: 30, dates: ['2026-12-25', '2026-12-28'] }).plan
  const sans = enleverTâche(p, 'lab', AUJ); assert.equal(sans.gardée, false); assert.equal(sans.plan.placements.length, 0); assert.deepEqual(tâche(sans.plan, 'q').prérequis, [])
  p = cocher(p, p.placements[0].id, AUJ)
  const avec = enleverTâche(p, 'lab', AUJ); assert.equal(avec.gardée, true); assert.equal(tâche(avec.plan, 'lab').statut, 'abandonnée'); assert.deepEqual(avec.plan.placements.map(q => q.fait), [true]); assert.equal(avec.plan.sessions.length, 1)
  const a = compléterAtelier({ sujets: [{ id: 's', titre: 'S', objectifId: 'o' }], idées: [{ id: 'i', sujetId: 's', texte: 'Lab', tâcheId: 'lab' }], rythme: { 2: { nom: 'Labo', objectifId: 'o' }, 3: { objectifId: 'autre' } } })
  const o = enleverObjectif(p, a, 'o', AUJ); assert.deepEqual([o.tâches, o.gardées], [2, 1]); assert.equal(o.atelier.sujets[0].objectifId, null); assert.equal(o.atelier.idées[0].tâcheId, null, 'l\'idée peut redevenir une tâche'); assert.deepEqual(o.atelier.rythme, { 2: { nom: 'Labo', objectifId: '' }, 3: { objectifId: 'autre' } }); assert.deepEqual(o.plan.objectifs, []); assert.deepEqual(o.plan.tâches.map(t => [t.id, t.objectifId, t.statut]), [['lab', '', 'abandonnée'], ['x', '', 'à faire']]); assert.equal(o.plan.sessions.length, 1)
  assert.equal(planifier(relu(o.plan), AUJ).alertes.length, 0, 'Mon plan n\'y trouve rien à redire')
})

test('poser d\'un toucher : ce qui reste, coupé à la place libre ; un jour plein est dit, pas refusé', () => {
  const long = nouvelleTâche({ id: 'long', titre: 'Long', objectifId: 'o', estimation: 150 }), bloc = nouvelleTâche({ id: 'bloc', titre: 'Bloc', objectifId: 'o', estimation: 90, fractionnable: false })
  let p = base([lab(), long, bloc]) // une heure par jour
  const a = poserIci(p, 'long', AUJ, { auj: AUJ, heure: '19:00' }); assert.deepEqual([a.minutes, a.déborde, a.plan.placements[0].heure, a.plan.placements[0].épinglé], [60, 0, '19:00', true])
  const b = poserIci(a.plan, 'long', AUJ, { auj: AUJ }); assert.deepEqual([b.minutes, b.déborde], [60, 60]); assert.equal(poserIci(b.plan, 'lab', AUJ, { auj: AUJ }).déborde, 120, 'le débordement du jour entier'); assert.deepEqual([b.minutes, b.déborde], [60, 60], 'jour plein : une séance quand même, et on le dit')
  const c = poserIci(p, 'bloc', AUJ, { auj: AUJ }); assert.deepEqual([c.minutes, c.déborde], [90, 30], 'une tâche en un bloc n\'est jamais coupée')
  assert.match(poserIci(p, 'lab', '2026-12-24', { auj: AUJ }).raison, /passé/)
  // une séance de plus quand tout est posé, et rien de ce que Mon plan a prévu ne disparaît
  p = valider(p, proposition(p, AUJ), AUJ); const n = p.placements.length, d = poserIci(p, 'lab', '2027-01-20', { auj: AUJ }); assert.equal(d.plan.placements.length, n + 1); assert.equal(d.minutes, 60)
  const tout = poserSéances(base([lab()]), { tâcheId: 'lab', minutes: 30, dates: ['2026-12-26', '2026-12-28'] }).plan, e = poserIci(tout, 'lab', '2026-12-30', { auj: AUJ })
  assert.deepEqual([e.minutes, tâche(e.plan, 'lab').estimation, e.reste], [30, 90, 0], 'une séance de plus agrandit la tâche, sinon elle finirait trop tôt')
  assert.equal(poserIci(p, 'lab', '2027-01-20', { auj: AUJ, minutes: 25 }).minutes, 25)
})

test('écrit dans un jour du calendrier : « 19 h » est une heure, « 2 h » une durée', () => {
  const l = t => { const r = lireIdée(t, AUJ, { calendrier: true }); return [r.texte, r.minutes, r.heure, r.date] }
  assert.deepEqual(l('Réviser IAM 30 min 19 h'), ['Réviser IAM', 30, '19:00', null]); assert.deepEqual(l('Réviser IAM 30 min à 19h30'), ['Réviser IAM', 30, '19:30', null])
  assert.deepEqual(l('Lab 2h 9h30'), ['Lab', 120, '09:30', null]); assert.deepEqual(l('Lab 2h'), ['Lab', 120, null, null]); assert.deepEqual(l('Dentiste 14h'), ['Dentiste', null, '14:00', null])
  assert.deepEqual(l('Réviser de 18h à 20h'), ['Réviser', 120, '18:00', null]); assert.deepEqual(l('Cours entre 9h30 et 11h demain'), ['Cours', 90, '09:30', '2026-12-26']); assert.deepEqual(l('Réunion 14h-15h30'), ['Réunion', 90, '14:00', null]); assert.deepEqual(l('Lab 18h à 20h30'), ['Lab', 150, '18:00', null]); assert.equal(l('Réviser à 20h puis 18h')[1], null, 'jamais 18 heures de travail')
  assert.deepEqual(l('Lab lundi 9 h'), ['Lab', null, '09:00', '2026-12-28']); assert.deepEqual(l('Lab 1h30'), ['Lab', 90, null, null]); assert.equal(lireIdée('Projet 20h', AUJ).minutes, 1200, 'dans les idées, rien ne change')
  const lu = t => { const r = lireIdée(t, AUJ, { calendrier: true }); return [r.texte, r.heure, r.minutes] }
  for (const t of ['Réviser de 18h à 20h', 'Réviser de 18 à 20h', 'Réviser entre 18 et 20h', 'Réviser de 18:00 à 20:00', 'Réviser 18h-20h']) assert.deepEqual(lu(t), ['Réviser', '18:00', 120], t)
  assert.deepEqual(lu('Soirée de 22h à 1h'), ['Soirée', '22:00', 180]); assert.deepEqual(lu('Dormir 8 heures'), ['Dormir', null, 480]); assert.deepEqual(lu('Réviser pendant 2 h vers 18h30'), ['Réviser', '18:30', 120]); assert.deepEqual(lu('Lab de 1h à 14h'), ['Lab', '14:00', 60])
  for (const t of ['Lire de 10 à 20 pages', 'Questions 1 à 65', 'Lire le chapitre 3 à 5']) assert.deepEqual(lu(t), [t, null, null], t)
})

test('écrite dans un jour : la tâche est créée avec sa séance et porte sa marque', () => {
  const r = poserNouvelle(base(), { titre: ' Dentiste ', minutes: 90, heure: '14:00', date: '2026-12-28' }), t = r.plan.tâches.at(-1)
  assert.deepEqual([t.titre, t.objectifId, t.estimation, t.source.directe], ['Dentiste', '', 90, true]); assert.deepEqual([r.plan.placements[0].id, r.plan.placements[0].heure, r.déborde], [r.id, '14:00', 30])
  assert.equal(poserNouvelle(base(), { titre: 'X', objectifId: 'o', minutes: 30, date: AUJ }).plan.tâches.at(-1).objectifId, 'o'); assert.equal(planifier(relu(r.plan), AUJ).placements.length, 0, 'Mon plan ne la redemande pas')
})

test('séances en retard : deux semaines au plus, pas les faites, pas les manquées ; ramenées à aujourd\'hui', () => {
  const q = (id, date, champs = {}) => ({ id, tâcheId: 'lab', date, minutes: 30, état: 'confirmé', épinglé: false, fait: false, ...champs })
  const p = base([lab(), nouvelleTâche({ id: 'fini', titre: 'Fini', objectifId: 'o', statut: 'terminée' })], { placements: [q('a', '2026-12-21'), q('b', '2026-12-24'), q('vieux', '2026-12-01'), q('f', '2026-12-23', { fait: true, état: 'fait' }), q('m', '2026-12-22', { état: 'manqué' }), q('t', '2026-12-22', { tâcheId: 'fini' }), q('auj', AUJ), q('n', '2026-12-28')] })
  assert.deepEqual(enRetard(p, AUJ).map(x => x.id), ['b', 'a'])
  const r = décalerAu(p, 'a', AUJ, 'une', AUJ).plan; assert.deepEqual(enRetard(r, AUJ).map(x => x.id), ['b']); assert.equal(r.placements.find(x => x.id === 'a').épinglé, true, 'Mon plan ne la bougera plus')
  assert.deepEqual(enRetard(cocher(r, 'b', AUJ), AUJ), [])
})

test('écrite dans un jour puis raccourcie : la tâche dure ce que dure sa séance, et finit quand on la coche', () => {
  const r = poserNouvelle(base(), { titre: 'Sport', minutes: 60, date: AUJ }), id = r.plan.tâches.at(-1).id, court = régler(r.plan, r.id, { minutes: 30 }, 'une', AUJ).plan
  assert.equal(tâche(court, id).estimation, 30); assert.equal(resteÀPoser(court, tâche(court, id), AUJ), 0, 'plus rien « à poser »'); assert.equal(tâche(cocher(court, r.id, AUJ), id).statut, 'terminée')
  // changée à la main dans Mon plan : c'est cette durée qui compte
  const main = { ...court, tâches: court.tâches.map(t => (t.id === id ? { ...t, estimation: 200 } : t)) }; assert.equal(tâche(régler(main, r.id, { minutes: 45 }, 'une', AUJ).plan, id).estimation, 200)
  // calendrier réinitialisé : elle garde sa durée
  assert.equal(tâche(réinitialiser(court, compléterAtelier({}), {}, AUJ).plan, id).estimation, 30)
})

test('séance orpheline (tâche supprimée sur l\'autre appareil) : elle ne prend pas de place', () => {
  const p = base([lab()], { placements: [{ id: 'orpheline', tâcheId: 'partie', date: AUJ, minutes: 60, état: 'confirmé', épinglé: true, fait: false }] })
  assert.equal(libre(p, AUJ), 60); assert.equal(poserIci(p, 'lab', AUJ, { auj: AUJ }).déborde, 0)
})

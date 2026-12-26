import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as L from '../../src/lib/timer/lien.js'
import { nouvelleTâche, réaliséDe, démarrer, compléterPlan } from '../../src/lib/plan/moteur.js'
import { fusionner, réconcilier } from '../../src/lib/fusion.js'
import { minutesDuJour } from '../../src/lib/habitudes.js'
const AUJ = '2026-12-26', DEMAIN = '2026-12-27'
const plan = () => compléterPlan({
  tâches: [nouvelleTâche({ id: 'ans', titre: 'Learning Ansible', estimation: 120, ordre: 1 }), nouvelleTâche({ id: 'aws', titre: 'AWS CloudOps', estimation: 90, ordre: 2 }), nouvelleTâche({ id: 'liv', titre: 'Livret', estimation: 15, ordre: 3 }), nouvelleTâche({ id: 'fin', titre: 'Terminée', statut: 'terminée' })],
  sessions: [{ id: 's5', tâcheId: 'aws', minutes: 10, date: AUJ, origine: 'séance', placementId: 'p5' }], placements: [
    { id: 'p1', tâcheId: 'ans', date: AUJ, minutes: 25, heure: '19:00' }, { id: 'p2', tâcheId: 'aws', date: AUJ, minutes: 45, heure: '18:00' }, { id: 'p3', tâcheId: 'ans', date: AUJ, minutes: 30, heure: '20:00' },
    { id: 'p4', tâcheId: 'ans', date: DEMAIN, minutes: 25 }, { id: 'p5', tâcheId: 'aws', date: AUJ, minutes: 10, fait: true, heure: '08:00' }],
})
const args = o => ({ id: 'timer-1', tâcheId: 'ans', placementId: 'p1', jour: AUJ, minutes: 25, ...o }), compter = (p, o) => L.compterPlan(p, args(o)), J = x => JSON.parse(JSON.stringify(x))
// ce que fait l'app : l'écriture sur l'appareil, la même en ligne, puis une page qui réunit les deux copies
const réunir = (base, local, distant) => réconcilier({ local: J(local), distant: J(distant), base: JSON.stringify(base) }).données

test('séances du jour : à faire seulement, dans l\'ordre des heures, avec le temps qui reste', () => {
  assert.deepEqual(L.séancesDuJour(plan(), 'perso', AUJ).map(x => [x.placementId, x.titre, x.minutes]), [['p2', 'AWS CloudOps', 45], ['p1', 'Learning Ansible', 25], ['p3', 'Learning Ansible', 30]])
  assert.equal(L.séancesDuJour(compter(plan(), { tâcheId: 'aws', placementId: 'p2', minutes: 20 }), 'perso', AUJ).find(x => x.placementId === 'p2').minutes, 25)
  assert.deepEqual(L.séancesDuJour({}, 'perso', AUJ), []); assert.deepEqual(L.séancesDuJour(null, 'perso', AUJ), [])
})
test('le temps rejoint la tâche une seule fois ; refait, le plan revient tel quel', () => {
  const a = compter(plan()); assert.equal(réaliséDe(a, 'ans'), 25); assert.equal(compter(a), a)
  assert.equal(a.sessions.at(-1).origine, 'minuteur'); assert.equal(a.tâches.find(t => t.id === 'ans').statut, 'en cours')
})
test('séance remplie : cochée toute seule ; entamée : elle reste à faire ; plus long que prévu : tout est gardé', () => {
  assert.ok(L.séanceFaite(compter(plan()), 'p1')); assert.ok(!L.séanceFaite(compter(plan()), 'p3'))
  const moitié = compter(plan(), { minutes: 12 }); assert.ok(!L.séanceFaite(moitié, 'p1')); assert.equal(réaliséDe(moitié, 'ans'), 12)
  const suite = compter(moitié, { id: 'timer-2', minutes: 13 }); assert.ok(L.séanceFaite(suite, 'p1')); assert.equal(réaliséDe(suite, 'ans'), 25)
  assert.equal(réaliséDe(compter(plan(), { minutes: 40 }), 'ans'), 40)
})
test('deux séances de la même tâche : chacune son temps', () => {
  const a = compter(plan()), b = compter(a, { id: 'timer-2', placementId: 'p3', minutes: 30 }); assert.ok(L.séanceFaite(b, 'p1') && L.séanceFaite(b, 'p3')); assert.equal(réaliséDe(b, 'ans'), 55)
  assert.ok(!L.séanceFaite(compter(a, { id: 'timer-3', placementId: 'p3', minutes: 10 }), 'p3'))
})
test('« Séance faite » : les minutes manquantes ne comptent qu\'une fois, même après avoir réuni l\'appareil et la version en ligne', () => {
  const p = plan(), geste = x => L.cocherSéance(compter(x, { minutes: 12 }), { id: 'timer-1-cochée', placementId: 'p1', jour: AUJ }), local = geste(p), ligne = geste(J(p))
  assert.ok(L.séanceFaite(local, 'p1')); assert.equal(réaliséDe(local, 'ans'), 25)
  const r = réunir(p, local, ligne); assert.equal(réaliséDe(r, 'ans'), 25); assert.equal(L.cocherSéance(r, { id: 'x', placementId: 'p1', jour: AUJ }), r)
})
test('cochée à la main pendant que la bougie brûlait : 25 minutes, pas 50', () => {
  const main = L.cocherSéance(plan(), { id: 'main', placementId: 'p1', jour: AUJ }); assert.equal(réaliséDe(main, 'ans'), 25)
  assert.equal(L.resteÀCompter(main, { placementId: 'p1', jour: AUJ, minutes: 25 }), 0); assert.equal(compter(main), main)
  assert.equal(réaliséDe(compter(main, { minutes: 40 }), 'ans'), 40)
})
test('la bougie d\'hier soir comptée ce matin : pour hier, sans cocher ni gonfler la séance d\'aujourd\'hui', () => {
  const lien = L.àJour({ type: 'plan', tâcheId: 'ans', placementId: 'p4', jour: DEMAIN }, AUJ); assert.equal(lien.placementId, null)
  for (const placementId of [null, 'p4']) { const a = compter(plan(), { placementId }); assert.equal(réaliséDe(a, 'ans'), 25); assert.ok(!L.séanceFaite(a, 'p4')); assert.equal(a.sessions.at(-1).date, AUJ) }
  assert.equal(L.àJour({ placementId: 'p1', jour: AUJ }, AUJ).placementId, 'p1'); assert.equal(L.àJour(null, AUJ), null)
})
test('tâche supprimée ou inconnue ici : rien n\'est inventé, et on le sait', () => {
  const p = plan(); assert.equal(compter(p, { tâcheId: 'zzz' }), p); assert.ok(!L.cibleLà(p, { type: 'plan', args: { tâcheId: 'zzz' } })); assert.ok(L.cibleLà(p, { type: 'plan', args: { tâcheId: 'ans' } })); assert.ok(!L.cibleLà({}, { type: 'carte', args: { carteId: 'k' } }))
})
test('annuler : seulement ce que la séance a ajouté, même calculé sur une copie en retard', () => {
  const p = plan(), après = compter(p), r = L.retouche(p, après, { tâcheId: 'ans', placementId: 'p1' })
  // en ligne, un autre appareil a changé un titre, coché une séance et ajouté du temps
  const ligne = compter(J(après), { id: 'autre', tâcheId: 'aws', placementId: 'p2', minutes: 45 }); ligne.tâches = ligne.tâches.map(t => (t.id === 'ans' ? { ...t, titre: 'Ansible, étape 4' } : t))
  for (const d of [L.défairePlan(ligne, r), L.défairePlan(L.défairePlan(ligne, r), r)]) { assert.equal(réaliséDe(d, 'ans'), 0); assert.ok(!L.séanceFaite(d, 'p1')); assert.equal(d.tâches.find(t => t.id === 'ans').statut, 'à faire'); assert.equal(d.tâches.find(t => t.id === 'ans').titre, 'Ansible, étape 4'); assert.ok(L.séanceFaite(d, 'p2')); assert.equal(réaliséDe(d, 'aws'), 55) }
})
test('annuler après « Séance faite » : tout ce qui a été ajouté repart, la séance redevient à faire', () => {
  const p = plan(), a = compter(p, { minutes: 12 }), b = L.cocherSéance(a, { id: 'timer-1-cochée', placementId: 'p1', jour: AUJ }), o = { tâcheId: 'ans', placementId: 'p1' }
  const d = L.défairePlan(L.défairePlan(b, L.retouche(a, b, o)), L.retouche(p, a, o)); assert.equal(réaliséDe(d, 'ans'), 0); assert.ok(!L.séanceFaite(d, 'p1')); assert.deepEqual(d.sessions.map(s => s.id), ['s5'])
})
test('le chronomètre du plan s\'arrête et garde son temps, une fois', () => {
  const t0 = new Date(2026, 11, 26, 20, 0), p = J(démarrer(plan(), 'aws', t0.toISOString())), à = t0.getTime() + 12 * 60e3, r = réunir(p, L.libérerPlan(p, { à }), L.libérerPlan(J(p), { à }))
  assert.equal(r.enCours, null); assert.equal(réaliséDe(r, 'aws'), 22); assert.equal(L.libérerPlan(r, { à }), r)
})
test('autres tâches du plan : utiles, ouvertes, hors séances du jour', () => { assert.deepEqual(L.autresDuPlan(plan(), 'perso', AUJ).map(x => [x.tâcheId, x.minutes]), [['liv', 15]]) })

const programme = () => ({ colonnes: [{ id: 'a', titre: 'À faire' }, { id: 'j', titre: 'Aujourd\'hui' }, { id: 't', titre: 'Terminé' }], cartes: [{ id: '1', colonneId: 'a', texte: 'Loin' }, { id: '2', colonneId: 'a', texte: 'En retard\nnote', échéance: '2026-12-20' }, { id: '3', colonneId: 'j', texte: 'Du jour' }, { id: '4', colonneId: 't', texte: 'Finie' }, { id: '5', colonneId: 'a', texte: 'Archivée', archivé: true }, { id: '6', colonneId: 'a', texte: 'Cochée', fait: true }] })
test('Programme : cartes du jour puis les autres, ni finies ni archivées', () => {
  const p = L.duProgramme(programme(), 'perso', AUJ); assert.deepEqual(p.jour.map(x => x.titre), ['En retard', 'Du jour']); assert.deepEqual(p.autres.map(x => x.titre), ['Loin']); assert.deepEqual(L.duProgramme(null, 'perso', AUJ), { jour: [], autres: [] })
})
test('Programme : ordinateur 10 min et iPhone 25 min font 35, dans tous les ordres ; annuler n\'enlève que les siennes', () => {
  const base = programme(), un = { id: 'ordi', carteId: '3', minutes: 10 }, deux = { id: 'tél', carteId: '3', minutes: 25 }, c = d => L.tempsDeCarte(d.cartes.find(x => x.id === '3'))
  const ligne = L.compterCarte(L.compterCarte(J(base), un), deux), local = L.compterCarte(base, deux)
  const r = réunir(base, local, ligne); assert.equal(c(r), 35); assert.equal(L.compterCarte(r, deux), r); assert.equal(c(L.défaireCarte(r, deux)), 10); assert.equal(L.tempsDeCarte(L.défaireCarte(L.compterCarte(base, un), un).cartes[2]), 0)
  assert.equal(L.tempsDeCarte(base.cartes[0]), 0); assert.equal(L.compterCarte(base, { ...un, carteId: 'zz' }), base)
})
test('habitude : deux appareils s\'additionnent, et l\'ancien total reste', () => {
  const base = { habitudes: [{ id: 'lab' }, { id: 'sport' }], temps: { [AUJ]: { lab: 5 } }, coches: {} }, un = { id: 'ordi', habitudeId: 'lab', minutes: 10, jour: AUJ }, deux = { id: 'tél', habitudeId: 'lab', minutes: 25, jour: AUJ }
  const r = réunir(base, L.compterHabitude(base, deux), L.compterHabitude(L.compterHabitude(J(base), un), deux)); assert.equal(minutesDuJour(r, AUJ, 'lab'), 40); assert.equal(r.coches[AUJ].lab, true); assert.equal(L.compterHabitude(r, un), r); assert.equal(minutesDuJour(r, DEMAIN, 'lab'), 0); assert.equal(minutesDuJour(null, AUJ, 'lab'), 0)
})
test('annuler une habitude ne touche pas aux autres habitudes du jour, ni à ce qui a été coché à la main', () => {
  const a = { id: 'tél', habitudeId: 'lab', minutes: 25, jour: AUJ }, ligne = L.compterHabitude({ coches: { [AUJ]: { sport: true } }, temps: { [AUJ]: { sport: 30 } }, minuteur: { [AUJ]: { sport: { x: 5 } } } }, a)
  const d = L.défaireHabitude(ligne, a); assert.deepEqual(d.coches[AUJ], { sport: true }); assert.equal(minutesDuJour(d, AUJ, 'sport'), 35); assert.equal(minutesDuJour(d, AUJ, 'lab'), 0); assert.deepEqual(L.défaireHabitude(d, a), d)
  assert.equal(L.défaireHabitude(L.compterHabitude({ coches: { [AUJ]: { lab: true } } }, a), a).coches[AUJ].lab, true, 'cochée à la main avant : elle le reste')
  assert.equal(L.défaireHabitude(L.compterHabitude(ligne, { ...a, id: 'b', minutes: 5 }), a).coches[AUJ].lab, true, 'une autre séance ce jour-là : elle reste cochée')
})
test('réunir une copie avec elle-même ne change rien', () => { const p = compter(plan()); assert.deepEqual(fusionner(p, J(p), J(p)), p) })

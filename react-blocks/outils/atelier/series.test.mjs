// La répétition : créer, prolonger, raccourcir, changer les jours, déplacer, supprimer. Les séries d'avant marchent aussi.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { répéter, finirLe, prolonger, prolongerJusquà, poserSautés, raccourcir, changerRythme, règleDe, répétitionDe, séancesDe, suitesDe, décalerAu, ramener, régler, retirer, supprimerSéance, suite, estRépétée, voisine, rythmeEnMots } from '../../src/lib/atelier/series.js'
import { cocher, enleverTâche, poserIci, poserNouvelle, réinitialiser, viderJours } from '../../src/lib/atelier/seances.js'
import { enRetard, libre, météo, poser, répartir, resteÀPoser } from '../../src/lib/atelier/calendrier.js'
import { compléterAtelier } from '../../src/lib/atelier/idees.js'
import { poserSéances, occurrences, décaler } from './aides.mjs'
import { fusionner } from '../../src/lib/fusion.js'
import { compléterPlan, nouvelObjectif, nouvelleTâche, ajouterSession, planifier, déplacer, ajouter, jour } from '../../src/lib/plan/moteur.js'

const AUJ = '2026-12-25' // vendredi
const base = (tâches = [nouvelleTâche({ id: 'lab', titre: 'Lab', objectifId: 'o', estimation: 60 })], champs = {}) => compléterPlan({ objectifs: [nouvelObjectif({ id: 'o', titre: 'Certif', échéance: '2027-02-28' })], tâches, dispo: { semaine: Array(7).fill(120) }, ...champs })
const tâche = (p, id = 'lab') => p.tâches.find(t => t.id === id)
const dates = p => p.placements.filter(x => x.série).map(x => x.date).sort()
const jj = l => l.map(d => `${d.slice(8)}/${d.slice(5, 7)}`).join(' ')
// une séance le lundi 28, répétée
const une = (minutes = 30, date = '2026-12-28') => { const r = poserSéances(base(), { tâcheId: 'lab', minutes, dates: [date], heure: '19:00' }); return { plan: r.plan, id: r.ids[0] } }
const série = (opts = {}, date) => { const u = une(30, date), r = répéter(u.plan, u.id, opts, AUJ); return { plan: r.plan, s: r.série, id: u.id } }
const vieille = (jours, au, toutes = 1) => { const r = poserSéances(base(), { tâcheId: 'lab', minutes: 30, heure: '19:00', dates: occurrences({ du: AUJ, jours, au, toutes }) }); return { plan: r.plan, s: r.plan.placements[0].série } }

test('répéter une séance posée : quatre semaines par défaut, même heure, même durée', () => {
  const { plan, s, id } = série()
  assert.equal(jj(dates(plan)), '28/12 04/01 11/01 18/01'); assert.equal(plan.placements.find(p => p.id === id).série, s, 'la séance de départ en fait partie')
  assert.ok(plan.placements.every(p => p.heure === '19:00' && p.minutes === 30 && p.épinglé)); assert.equal(tâche(plan).estimation, 120); assert.deepEqual(règleDe(plan, s), { jours: [1], toutes: 1 })
  assert.equal(jj(dates(série({ jours: [1, 4], semaines: 2 }).plan)), '28/12 31/12 04/01 07/01'); assert.equal(jj(dates(série({ toutes: 2, semaines: 6 }).plan)), '28/12 11/01 25/01')
})

test('prolonger, raccourcir : semaine par semaine, et retour exact', () => {
  const { plan, s } = série({ jours: [1, 4] })
  const plus = prolonger(plan, s, {}, AUJ); assert.equal(jj(plus.ajoutées), '25/01 28/01'); assert.equal(tâche(plus.plan).estimation, 300)
  assert.equal(jj(prolonger(plan, s, { semaines: 4 }, AUJ).ajoutées), '25/01 28/01 01/02 04/02 08/02 11/02 15/02 18/02')
  const moins = raccourcir(plus.plan, s, {}, AUJ); assert.deepEqual(dates(moins.plan), dates(plan)); assert.equal(tâche(moins.plan).estimation, 240)
  let p = plan; for (let k = 0; k < 9; k++) p = raccourcir(p, s, {}, AUJ).plan
  assert.equal(jj(dates(p)), '28/12', 'il reste toujours une séance'); assert.match(raccourcir(p, s, {}, AUJ).raison, /qu'une séance/)
  assert.equal(jj(dates(prolonger(p, s, {}, AUJ).plan)), '28/12 31/12 04/01', 'réduite à une séance, elle garde son rythme')
})

test('le « + » du calendrier : où continuer, et prolonger jusqu\'au jour touché', () => {
  let { plan, s } = série({ jours: [1, 4] })
  assert.equal(jj(suitesDe(plan, s, '2027-02-04', AUJ)), '25/01 28/01 01/02 04/02'); assert.equal(jj(suitesDe(plan, s, '2027-01-21', AUJ)), '')
  assert.equal(jj(prolongerJusquà(plan, s, '2027-02-01', AUJ).ajoutées), '25/01 28/01 01/02')
  // un jour plein traversé est sauté ; celui qu'on touche soi-même est toujours posé
  plan = { ...plan, dispo: { ...plan.dispo, exceptions: { '2027-01-25': 0, '2027-02-01': 0 } } }
  const r = prolongerJusquà(plan, s, '2027-02-01', AUJ); assert.equal(jj(r.ajoutées), '28/01 01/02'); assert.equal(jj(r.sautés), '25/01')
})

test('une semaine sur deux : le bon rythme est gardé, même à cheval sur un dimanche', () => {
  const { plan, s } = série({ toutes: 2, semaines: 4 }, '2026-12-27')   // dimanche
  assert.equal(jj(dates(plan)), '27/12 10/01'); assert.equal(jj(prolonger(plan, s, { semaines: 4 }, AUJ).ajoutées), '24/01 07/02'); assert.equal(jj(prolonger(plan, s, { semaines: 2 }, AUJ).ajoutées), '24/01'); assert.equal(jj(raccourcir(plan, s, { semaines: 2 }, AUJ).retirées), '10/01')
  const v = vieille([1], '2027-02-01', 2); assert.deepEqual(règleDe(v.plan, v.s), { jours: [1], toutes: 2, ancre: '2027-02-01' }); assert.equal(jj(dates(v.plan)), '04/01 18/01 01/02'); assert.equal(jj(prolonger(v.plan, v.s, { semaines: 2 }, AUJ).ajoutées), '15/02')
  // une séance ajoutée hors rythme, la bonne semaine ou non, ne décale pas la suite
  const ailleurs = (p, id, d) => ({ ...p, placements: [...p.placements, { ...p.placements[0], id, date: d, créneau: undefined }] })
  assert.equal(jj(prolonger(ailleurs(plan, 'z', '2027-01-17'), s, { semaines: 2 }, AUJ).ajoutées), '24/01'); const w = série(); assert.equal(jj(prolonger(ailleurs(w.plan, 'z', '2027-04-14'), w.s, {}, AUJ).ajoutées), '25/01')
})

test('jours pleins : sautés et dits ; « + » va chercher plus loin plutôt que de ne rien faire', () => {
  let { plan, s } = série()
  plan = { ...plan, dispo: { ...plan.dispo, exceptions: { '2027-01-25': 0, '2027-02-01': 15 } } }
  const r = prolonger(plan, s, {}, AUJ); assert.equal(jj(r.ajoutées), '08/02'); assert.equal(jj(r.sautés), '25/01 01/02')
  assert.equal(jj(prolonger(plan, s, { déborder: true }, AUJ).ajoutées), '25/01')
  const q = poserSautés(r.plan, s, r.sautés, AUJ); assert.equal(jj(dates(q.plan)), '28/12 04/01 11/01 18/01 25/01 01/02 08/02', '« Poser quand même » : seulement les jours sautés')
  // dix semaines pleines : rien n'est posé au loin sans qu'on le voie
  const longtemps = { ...plan, dispo: { ...plan.dispo, exceptions: Object.fromEntries(Array.from({ length: 10 }, (_, k) => [ajouter('2027-01-25', 7 * k), 0])) } }; const z = prolonger(longtemps, s, {}, AUJ); assert.match(z.raison, /assez de temps/); assert.equal(z.plan, longtemps); assert.equal(jj(z.sautés), '25/01', '« Poser quand même » ne propose que la semaine demandée'); assert.equal(jj(prolonger(longtemps, s, { semaines: 4 }, AUJ).sautés), '25/01 01/02 08/02 15/02')
  assert.equal(jj(prolonger(r.plan, s, {}, AUJ).ajoutées), '15/02', 'le rythme ne se décale pas après un trou')
  const repos = { ...plan, dispo: { ...plan.dispo, semaine: [120, 0, 120, 120, 120, 120, 120] } }; assert.match(prolonger(repos, s, {}, AUJ).raison, /assez de temps/); assert.equal(prolonger(repos, s, {}, AUJ).plan, repos)
})

test('séance déplacée ou supprimée seule : le rythme ne change pas', () => {
  const { plan, s } = série({ jours: [1, 4] }), id = d => plan.placements.find(p => p.date === d).id
  const b = décalerAu(plan, id('2027-01-21'), '2027-01-19', 'une', AUJ).plan; assert.equal(b.placements.find(p => p.id === id('2027-01-21')).créneau, '2027-01-21')
  assert.equal(jj(prolonger(b, s, {}, AUJ).ajoutées), '25/01 28/01', 'pas de séance en double dans la dernière semaine')
  assert.equal(décalerAu(b, id('2027-01-21'), '2027-01-21', 'une', AUJ).plan.placements.find(p => p.id === id('2027-01-21')).créneau, undefined, 'revenue à sa place')
  const c = retirer(plan, id('2027-01-07'), 'une', AUJ).plan; assert.deepEqual(règleDe(c, s).jours, [1, 4]); assert.equal(jj(prolonger(c, s, {}, AUJ).ajoutées), '25/01 28/01'); assert.ok(!dates(prolonger(c, s, {}, AUJ).plan).includes('2027-01-07'), 'le trou reste un trou')
  let d = plan; for (const x of ['2026-12-31', '2027-01-07', '2027-01-14', '2027-01-21']) d = retirer(d, id(x), 'une', AUJ).plan
  assert.deepEqual(règleDe(d, s).jours, [1], 'tous les jeudis supprimés un par un : ils ne reviennent pas'); assert.equal(jj(prolonger(d, s, {}, AUJ).ajoutées), '25/01')
})

test('changer les jours : on ajoute et on retire sur toute la répétition, sans refaire ce qui a été corrigé à la main', () => {
  const { plan, s } = série()
  const j = changerRythme(plan, s, { jours: [1, 4] }, {}, AUJ); assert.equal(jj(dates(j.plan)), '28/12 31/12 04/01 07/01 11/01 14/01 18/01 21/01'); assert.ok(j.plan.placements.every(p => p.heure === '19:00'))
  assert.deepEqual(dates(changerRythme(j.plan, s, { jours: [1] }, {}, AUJ).plan), dates(plan)); assert.equal(tâche(changerRythme(j.plan, s, { jours: [1] }, {}, AUJ).plan).estimation, 120)
  assert.equal(jj(dates(changerRythme(plan, s, { jours: [3] }, {}, AUJ).plan)), '30/12 06/01 13/01 20/01', 'lundi remplacé par mercredi')
  assert.match(changerRythme(plan, s, { jours: [] }, {}, AUJ).raison, /au moins un jour/)
  const troué = retirer(plan, plan.placements.find(p => p.date === '2027-01-11').id, 'une', AUJ).plan
  assert.equal(jj(dates(changerRythme(troué, s, { jours: [1, 4] }, {}, AUJ).plan)), '28/12 31/12 04/01 07/01 14/01 18/01 21/01')
  const plein = { ...plan, dispo: { ...plan.dispo, semaine: [120, 120, 120, 0, 120, 120, 120] } }; assert.match(changerRythme(plein, s, { jours: [3] }, {}, AUJ).raison, /assez de temps/); assert.equal(changerRythme(plein, s, { jours: [3] }, {}, AUJ).plan, plein)
  const deux = changerRythme(j.plan, s, { toutes: 2 }, {}, AUJ); assert.equal(jj(dates(deux.plan)), '28/12 31/12 11/01 14/01'); assert.equal(jj(prolonger(deux.plan, s, {}, AUJ).ajoutées), '25/01 28/01')
  assert.equal(jj(dates(changerRythme(deux.plan, s, { toutes: 1 }, {}, AUJ).plan)), '28/12 31/12 04/01 07/01 11/01 14/01')
})

test('aucune place : la séance reste simple, et on peut poser quand même', () => {
  const { plan, id } = une(), repos = { ...plan, dispo: { ...plan.dispo, semaine: [120, 0, 120, 120, 120, 120, 120] } }
  const r = répéter(repos, id, {}, AUJ); assert.match(r.raison, /assez de temps/); assert.equal(r.plan, repos); assert.equal(jj(r.sautés), '04/01 11/01 18/01')
  assert.equal(jj(dates(répéter(repos, id, { déborder: true }, AUJ).plan)), '28/12 04/01 11/01 18/01')
})

test('deux appareils prolongent en même temps : pas de doublon', () => {
  const { plan, s } = série(), a = prolonger(plan, s, { semaines: 4 }, AUJ).plan, b = prolonger(plan, s, { semaines: 1 }, AUJ).plan
  assert.deepEqual(dates(fusionner(plan, a, b)), dates(a)); assert.equal(new Set(a.placements.map(p => p.id)).size, a.placements.length)
  // supprimée puis remise : l'identifiant resservira sans gêner
  const c = prolonger(raccourcir(a, s, { semaines: 4 }, AUJ).plan, s, { semaines: 4 }, AUJ).plan; assert.deepEqual(dates(c), dates(a))
})

test('déplacer avec les suivantes : tous mes jeudis passent au vendredi, les lundis ne bougent pas', () => {
  const { plan, s } = série({ jours: [1, 4] }), id = d => plan.placements.find(p => p.date === d).id
  const r = décalerAu(plan, id('2027-01-07'), '2027-01-08', 'suite', AUJ); assert.equal(r.nombre, 3, 'le nombre annoncé est celui des séances vraiment déplacées'); assert.equal(jj(dates(r.plan)), '28/12 31/12 04/01 08/01 11/01 15/01 18/01 22/01')
  assert.deepEqual(règleDe(r.plan, s).jours, [1, 5]); assert.equal(jj(prolonger(r.plan, s, {}, AUJ).ajoutées), '25/01 29/01')
  assert.match(décalerAu(plan, id('2027-01-07'), '2027-01-11', 'suite', AUJ).raison, /déjà une séance ce jour-là/)
  const sem = décaler(plan, id('2027-01-04'), { jours: 7 }, 'suite', AUJ); assert.equal(sem.nombre, 6); assert.equal(jj(dates(sem.plan)), '28/12 31/12 11/01 14/01 18/01 21/01 25/01 28/01')
  assert.match(décaler(plan, id('2026-12-28'), { jours: -7 }, 'suite', AUJ).raison, /passé/)
  assert.match(décalerAu(plan, id('2026-12-28'), '2026-12-31', 'une', AUJ).raison, /déjà une séance ce jour-là/, 'jamais deux fois la même le même jour')
  const h = régler(plan, id('2027-01-07'), { heure: '12:30' }, 'suite', AUJ); assert.equal(h.nombre, 5); assert.equal(h.plan.placements.filter(p => p.heure === '12:30').length, 5)
  // une semaine sur deux, tout décalé d'une semaine : la suite reste alignée
  const d = série({ toutes: 2, semaines: 6 }), g = décaler(d.plan, d.id, { jours: 7 }, 'suite', AUJ).plan; assert.equal(jj(dates(g)), '04/01 18/01 01/02'); assert.equal(jj(prolonger(g, d.s, { semaines: 2 }, AUJ).ajoutées), '15/02')
})

test('chaque jour garde son heure et sa durée quand on prolonge', () => {
  const { plan, s } = série({ jours: [1, 4] })
  const p = { ...plan, placements: plan.placements.map(x => (jour(x.date).getDay() === 4 ? { ...x, heure: '12:30', minutes: 45 } : x)) }
  assert.deepEqual(prolonger(p, s, {}, AUJ).plan.placements.slice(-2).map(x => [x.date, x.heure, x.minutes]), [['2027-01-25', '19:00', 30], ['2027-01-28', '12:30', 45]])
})

test('supprimer : cette séance, elle et les suivantes, ou toute la répétition depuis n\'importe laquelle', () => {
  let { plan, s } = série({ jours: [1, 4] }); const id = d => plan.placements.find(p => p.date === d).id
  assert.equal(retirer(plan, id('2027-01-07'), 'une', AUJ).nombre, 1); assert.equal(jj(dates(retirer(plan, id('2027-01-07'), 'suite', AUJ).plan)), '28/12 31/12 04/01')
  const tout = retirer(plan, id('2027-01-07'), 'toutes', AUJ); assert.equal(tout.nombre, 8); assert.equal(tout.plan.placements.length, 0); assert.equal(tâche(tout.plan).estimation, 60, 'la tâche reprend sa durée')
  // une séance passée non cochée quitte le calendrier, mais compte comme manquée dans les bilans
  assert.deepEqual(retirer(plan, id('2026-12-28'), 'une', '2026-12-30').plan.placements.filter(p => p.date === '2026-12-28').map(p => p.état), ['manqué'])
  // plus tard : une faite, une oubliée
  plan = cocher(plan, id('2026-12-28'), AUJ); const plusTard = '2027-01-02', r = retirer(plan, id('2027-01-14'), 'toutes', plusTard)
  assert.deepEqual(r.plan.placements.map(p => [p.date, p.état]), [['2026-12-28', 'fait'], ['2026-12-31', 'manqué']]); assert.equal(r.nombre, 6); assert.equal(r.plan.sessions.length, 1)
  assert.match(retirer(plan, id('2026-12-28'), 'une', AUJ).raison, /gardé/); assert.equal(suite(plan, id('2027-01-07'), 'suite', plusTard).length, 5); void s
})

test('répétition finie, ou tâche terminée : la prolonger la relance à partir d\'aujourd\'hui', () => {
  let { plan, s } = série({ semaines: 2 }); for (const p of plan.placements) plan = cocher(plan, p.id, p.date)
  assert.equal(tâche(plan).statut, 'terminée')
  const r = prolonger(plan, s, { semaines: 2 }, '2027-03-03'); assert.equal(jj(r.ajoutées), '08/03 15/03'); assert.equal(tâche(r.plan).statut, 'en cours'); assert.equal(tâche(r.plan).terminéeLe, undefined); assert.equal(tâche(r.plan).estimation, 120)
  assert.equal(répétitionDe(r.plan, s, '2027-03-03').futures.length, 2); assert.equal(répétitionDe(r.plan, s, '2027-03-03').faites, 2)
})

test('répétitions d\'avant, sans règle : jours et rythme retrouvés', () => {
  const v = vieille([1, 4], '2027-01-19'); assert.deepEqual(règleDe(v.plan, v.s), { jours: [1, 4], toutes: 1 })   // finit un lundi
  assert.equal(jj(prolonger(v.plan, v.s, {}, AUJ).ajoutées), '21/01 25/01')
  // l'ancienne version ne notait pas le jour d'origine : une séance déplacée ne devient pas un jour de la répétition
  const bougée = { ...v.plan, placements: v.plan.placements.map(p => (p.date === '2027-01-14' ? { ...p, date: '2027-01-15' } : p)) }; assert.deepEqual(règleDe(bougée, v.s).jours, [1, 4])
  // et l'ancienne version décalait lundis et jeudis ensemble : c'est le rythme le plus récent qui compte
  const w = vieille([1, 4], '2027-01-21'), glissée = { ...w.plan, placements: w.plan.placements.map(p => (p.date > '2027-01-08' ? { ...p, date: ajouter(p.date, 1) } : p)) }; assert.deepEqual(règleDe(glissée, w.s).jours, [2, 5])
  const seule = { ...v.plan, placements: v.plan.placements.slice(0, 1) }; assert.deepEqual(règleDe(seule, v.s), { jours: [1], toutes: 1 }); assert.equal(règleDe(v.plan, 'inconnue'), null); assert.equal(répétitionDe(v.plan, undefined, AUJ), null)
})

test('Mon plan garde les répétitions, et « Annuler » n\'écrase pas ce qui a changé ailleurs', () => {
  const { plan, s } = série({ jours: [1, 4] }), relu = compléterPlan(JSON.parse(JSON.stringify(plan)))
  assert.deepEqual(relu.placements, plan.placements); assert.equal(planifier(relu, AUJ).placements.length, 0); assert.deepEqual(règleDe(relu, s), règleDe(plan, s))
  const après = retirer(plan, plan.placements[2].id, 'toutes', AUJ).plan
  const ailleurs = { ...après, tâches: [...après.tâches, nouvelleTâche({ id: 'neuve', titre: 'Ajoutée sur l\'autre appareil' })], placements: [...après.placements, { id: 'z', tâcheId: 'neuve', date: AUJ, minutes: 15, état: 'confirmé', épinglé: true, fait: false }] }
  const rangée = cocher(plan, plan.placements[0].id, AUJ), sansTâche = enleverTâche(rangée, 'lab', AUJ).plan; assert.deepEqual(fusionner(sansTâche, rangée, sansTâche), rangée, 'tâche rangée puis annulée : tout revient')
  const défait = fusionner(après, plan, ailleurs)
  assert.deepEqual(dates(défait), dates(plan)); assert.equal(tâche(défait).estimation, 240); assert.ok(défait.placements.some(p => p.id === 'z')); assert.ok(tâche(défait, 'neuve')); assert.deepEqual(fusionner(après, plan, après), plan)
  assert.equal(ajouter(AUJ, 0), AUJ)
})

test('supprimer depuis l\'écran : une tâche tapée dans un jour part avec sa dernière séance, les autres reviennent « à poser »', () => {
  const directe = nouvelleTâche({ id: 'd', titre: 'Dentiste', objectifId: '', estimation: 30, source: { type: 'atelier', directe: true } })
  const p = poserSéances(base([directe, nouvelleTâche({ id: 'lab', titre: 'Lab', objectifId: 'o', estimation: 60 })]), { tâcheId: 'd', minutes: 30, dates: ['2026-12-28', '2026-12-30'] }).plan, [a, b] = p.placements.map(x => x.id)
  const un = supprimerSéance(p, a, 'une', AUJ); assert.equal(un.tâcheAussi, false); assert.ok(tâche(un.plan, 'd'))
  const deux = supprimerSéance(un.plan, b, 'une', AUJ); assert.equal(deux.tâcheAussi, true); assert.equal(tâche(deux.plan, 'd'), undefined); assert.ok(tâche(deux.plan))
  assert.equal(supprimerSéance(p, a, 'toutes', AUJ).tâcheAussi, true)
  // avec du temps fait, la tâche est finie : son temps reste compté dans l'objectif
  const fait = cocher(p, a, AUJ), c = supprimerSéance(fait, b, 'une', AUJ); assert.deepEqual([c.tâcheAussi, c.tâcheFinie], [false, true]); assert.deepEqual([tâche(c.plan, 'd').statut, tâche(c.plan, 'd').estimation, tâche(c.plan, 'd').terminéeLe], ['terminée', 30, AUJ]); assert.equal(c.plan.sessions.length, 1); assert.deepEqual(fusionner(c.plan, fait, c.plan), fait)
  const { plan, id } = une(); const l = supprimerSéance(plan, id, 'une', AUJ); assert.equal(l.tâcheAussi, false); assert.ok(tâche(l.plan)); assert.equal(supprimerSéance(plan, id, 'une', '2026-12-30').manquée, true)
})

test('petits outils de l\'écran : rythme en mots, séance voisine, répétition réduite à une séance', () => {
  assert.deepEqual([rythmeEnMots({ jours: [1], toutes: 1 }), rythmeEnMots({ jours: [1, 4], toutes: 1 }), rythmeEnMots({ jours: [1], toutes: 2 }), rythmeEnMots({ jours: [1, 4], toutes: 2 }), rythmeEnMots({ jours: [1, 2, 3, 4, 5, 6, 0], toutes: 1 })], ['chaque lundi', 'chaque lundi et jeudi', 'un lundi sur deux', 'lundi et jeudi, une semaine sur deux', 'chaque jour'])
  const { plan, s, id } = série(); assert.equal(voisine(plan, s, '2027-01-05', AUJ).date, '2027-01-11'); assert.equal(voisine(plan, s, '2027-03-01', AUJ).date, '2027-01-18'); assert.equal(voisine(plan, 'rien', AUJ, AUJ), null)
  const court = raccourcir(plan, s, { semaines: 4 }, AUJ).plan; assert.equal(dates(court).length, 1); assert.equal(estRépétée(court, court.placements.find(p => p.id === id)), true); assert.equal(estRépétée(une().plan, une().plan.placements[0]), false)
})

// ---------- défauts trouvés en relecture ----------
test('« les suivantes » sont celles d\'après dans le calendrier, même quand une séance a été déplacée', () => {
  const { plan } = série({ semaines: 5 }), id = (p, d) => p.placements.find(x => x.date === d).id
  const loin = décalerAu(plan, id(plan, '2027-01-04'), '2027-01-20', 'une', AUJ).plan
  assert.equal(jj(dates(retirer(loin, id(loin, '2027-01-20'), 'suite', AUJ).plan)), '28/12 11/01 18/01')
  const tôt = décalerAu(plan, id(plan, '2027-01-18'), '2026-12-30', 'une', AUJ).plan
  const coupée = retirer(tôt, id(tôt, '2027-01-11'), 'suite', AUJ).plan; assert.equal(jj(dates(coupée)), '28/12 30/12 04/01'); assert.equal(répétitionDe(coupée, coupée.placements[0].série, AUJ).fin, '2027-01-04', 'et la fin est juste')
})

test('séance cochée d\'avance : la nouvelle règle tient quand même', () => {
  const { plan, s } = série(), avance = cocher(plan, plan.placements.find(p => p.date === '2027-01-18').id, AUJ)
  const r = changerRythme(avance, s, { jours: [3] }, {}, AUJ).plan; assert.deepEqual(règleDe(r, s).jours, [3]); assert.equal(jj(prolonger(r, s, { semaines: 2 }, AUJ).ajoutées).split(' ').every(d => jour(`2027-${d.slice(3)}-${d.slice(0, 2)}`).getDay() === 3), true)
})

test('prolonger puis tout retirer rend la tâche comme avant : finie, ou d\'un seul bloc', () => {
  let { plan, s } = série(); for (const p of plan.placements) plan = cocher(plan, p.id, p.date)
  assert.deepEqual([tâche(plan).statut, tâche(plan).terminéeLe], ['terminée', '2027-01-18'])
  const plus = prolonger(plan, s, {}, '2027-01-19').plan; assert.equal(tâche(plus).statut, 'en cours')
  const moins = retirer(plus, plus.placements.find(p => !p.fait).id, 'une', '2027-01-19').plan; assert.deepEqual(tâche(moins), tâche(plan))
  const bloc = poserSéances(base([nouvelleTâche({ id: 'lab', titre: 'Lab', objectifId: 'o', estimation: 90, fractionnable: false })]), { tâcheId: 'lab', minutes: 90, dates: ['2026-12-28'] }), r = répéter(bloc.plan, bloc.ids[0], {}, AUJ).plan
  assert.equal(tâche(r).fractionnable, true); assert.deepEqual(tâche(retirer(r, bloc.ids[0], 'toutes', AUJ).plan), tâche(bloc.plan)); assert.deepEqual(compléterPlan(JSON.parse(JSON.stringify(r))).tâches, r.tâches)
})

test('une tâche n\'est finie que lorsque sa dernière séance est cochée', () => {
  const { plan } = série(), avance = { ...plan, sessions: [{ id: 'x', tâcheId: 'lab', date: AUJ, minutes: 30, origine: 'minuteur' }] }
  let p = avance; for (const x of plan.placements.slice(0, 3)) p = cocher(p, x.id, AUJ)
  assert.equal(tâche(p).statut, 'en cours', 'il reste une séance posée'); assert.equal(tâche(cocher(p, plan.placements[3].id, AUJ)).statut, 'terminée')
})

test('déplacée dans Mon plan : la répétition se prolonge toujours au bon rythme', () => {
  const { plan, s } = série(), d = déplacer(plan, plan.placements.find(p => p.date === '2027-01-18').id, '2027-01-20')
  assert.equal(jj(prolonger(d, s, {}, AUJ).ajoutées), '25/01'); assert.equal(déplacer(une().plan, une().plan.placements[0].id, '2026-12-30').placements[0].créneau, undefined)
})

test('plusieurs jours par semaine : pas de décalage de la suite qui change de semaine, sauf d\'une semaine entière', () => {
  const { plan } = série({ jours: [1, 4] }), id = plan.placements.find(p => p.date === '2026-12-31').id
  // déplacée en deux fois, puis « les suivantes aussi » : elles vont au même jour qu'elle
  const lundi = plan.placements.find(p => p.date === '2026-12-28').id, mardi = décalerAu(plan, lundi, '2026-12-29', 'une', AUJ).plan, r = décalerAu(mardi, lundi, '2026-12-30', 'suite', AUJ)
  assert.equal(jj(dates(r.plan)), '30/12 31/12 06/01 07/01 13/01 14/01 20/01 21/01'); assert.deepEqual(règleDe(r.plan, r.plan.placements[0].série).jours, [3, 4]); assert.ok(r.plan.placements.every(p => !p.créneau))
  assert.match(décalerAu(plan, id, '2027-01-05', 'suite', AUJ).raison, /même semaine/); assert.equal(décalerAu(plan, id, '2027-01-05', 'une', AUJ).raison, undefined); assert.equal(décalerAu(plan, id, '2027-01-07', 'suite', AUJ).nombre, 7)
})

test('répéter une séance passée repart d\'aujourd\'hui ; une semaine sur deux garde la semaine de la séance ouverte', () => {
  const { plan, id } = une(30, '2026-12-28'); assert.equal(jj(répéter(plan, id, {}, '2027-02-10').ajoutées), '15/02 22/02 01/03 08/03')
  const j = série({ jours: [4] }, '2026-12-31'), x = j.plan.placements.find(p => p.date === '2027-01-07').id, b = décalerAu(j.plan, x, '2027-01-11', 'une', AUJ).plan
  assert.ok(changerRythme(b, j.s, { toutes: 2 }, { garder: '2027-01-07' }, AUJ).plan.placements.some(p => p.id === x), 'la séance ouverte reste')
})

// ---------- second tour de relecture ----------
const id = (p, date) => p.placements.find(x => x.date === date && x.état !== 'manqué').id, restent = p => p.placements.filter(x => x.état !== 'manqué').map(x => x.date).sort()
const sport = (nb = 4, date = AUJ) => { const n = poserNouvelle(base([]), { titre: 'Sport', objectifId: 'o', minutes: 30, date }), r = répéter(n.plan, n.id, { semaines: nb }, date); return { plan: r.plan, t: r.plan.tâches[0].id, s: r.série } }

test('séance en retard ramenée, puis déplacée avec les suivantes : elle va où on l\'a mise, jamais dans le passé', () => {
  const v = vieille([2], '2027-01-12'), plan = { ...v.plan, placements: [{ ...v.plan.placements[0], id: 'tard', date: '2026-12-22' }, ...v.plan.placements] }
  const revenue = ramener(plan, 'tard', AUJ).plan, r = décalerAu(revenue, 'tard', '2026-12-27', 'suite', AUJ)
  assert.equal(r.nombre, 4); assert.equal(jj(dates(r.plan)), '27/12 03/01 10/01 17/01'); assert.deepEqual(règleDe(r.plan, v.s).jours, [0]); assert.equal(r.plan.placements.find(x => x.id === 'tard').créneau, undefined)
})

test('déjà déplacée, puis « 1 semaine → » avec les suivantes : toutes avancent d\'une semaine, pas de deux', () => {
  const { plan, s } = série({ semaines: 5 }), sans3 = supprimerSéance(plan, id(plan, '2027-01-11'), 'une', AUJ).plan, elle = id(sans3, '2027-01-04'), ici = décalerAu(sans3, elle, '2027-01-11', 'une', AUJ).plan
  assert.match(décalerAu(ici, elle, '2027-01-18', 'une', AUJ).raison, /déjà une séance/)
  const r = décalerAu(ici, elle, '2027-01-18', 'suite', AUJ); assert.equal(r.nombre, 3); assert.equal(jj(dates(r.plan)), '28/12 18/01 25/01 01/02'); assert.equal(jj(prolonger(r.plan, s, {}, AUJ).ajoutées), '08/02')
  // ramenée la semaine d'avant, puis remise à un autre jour : les autres lundis vont à ce jour-là, sans sauter de semaine
  const tôt = décalerAu(plan, id(plan, '2027-01-11'), '2027-01-07', 'une', AUJ).plan, j = décalerAu(tôt, id(tôt, '2027-01-07'), '2027-01-14', 'suite', AUJ); assert.equal(j.nombre, 3); assert.equal(jj(dates(j.plan)), '28/12 04/01 14/01 21/01 28/01')
  // une semaine sur deux : le rythme est gardé après la séance qu'on avait déplacée
  const d2 = série({ toutes: 2, semaines: 6 }).plan, m2 = décalerAu(d2, id(d2, '2026-12-28'), '2026-12-30', 'une', AUJ).plan; assert.equal(jj(dates(décalerAu(m2, id(m2, '2026-12-30'), '2027-01-06', 'suite', AUJ).plan)), '06/01 20/01 03/02')
  // d'un jour à l'autre, dans la même semaine
  const m = décalerAu(plan, id(plan, '2026-12-28'), '2026-12-30', 'suite', AUJ).plan; assert.equal(jj(dates(m)), '30/12 06/01 13/01 20/01 27/01')
})

test('ramener à aujourd\'hui n\'est jamais refusé : le jour de la répétition, la séance en sort et les deux restent', () => {
  const { plan, t, s } = sport(4, '2026-12-11'), revenue = ramener(plan, id(plan, '2026-12-18'), AUJ)
  assert.equal(revenue.raison, undefined); assert.equal(restent(revenue.plan).filter(d => d === AUJ).length, 2); assert.equal(séancesDe(revenue.plan, s).length, 3); assert.equal(tâche(revenue.plan, t).estimation, 120)
  const deux = ramener(revenue.plan, id(plan, '2026-12-11'), AUJ); assert.equal(restent(deux.plan).filter(d => d === AUJ).length, 3); assert.deepEqual(enRetard(deux.plan, AUJ), [])
  assert.deepEqual(fusionner(revenue.plan, plan, revenue.plan), plan, 'annulé : elle revient dans la répétition')
})

test('supprimer une séance laisse les autres en retard, et leur temps compte quand on les coche', () => {
  const n = poserNouvelle(base([]), { titre: 'Sport', objectifId: 'o', minutes: 30, date: '2026-12-22' }), t = n.plan.tâches[0].id, plan = [23, 24].reduce((p, j) => poserIci(p, t, `2026-12-${j}`, { minutes: 30, auj: '2026-12-22' }).plan, n.plan)
  assert.equal(enRetard(plan, AUJ).length, 3)
  const r = supprimerSéance(plan, id(plan, '2026-12-23'), 'une', AUJ); assert.equal(r.tâcheAussi, false); assert.equal(enRetard(r.plan, AUJ).length, 2); assert.equal(tâche(r.plan, t).estimation, 60)
  const un = cocher(r.plan, id(plan, '2026-12-24'), AUJ); assert.equal(tâche(un, t).statut, 'en cours'); assert.equal(enRetard(un, AUJ).length, 1); assert.equal(météo(un, 'o', { auj: AUJ }).fait, 30)
  const fini = cocher(un, id(plan, '2026-12-22'), AUJ); assert.equal(tâche(fini, t).statut, 'terminée'); assert.equal(météo(fini, 'o', { auj: AUJ }).fait, 60)
  // vider un jour à venir ne fait pas non plus disparaître les retards
  const suite = poserIci(plan, t, '2026-12-28', { minutes: 30, auj: AUJ }).plan; assert.equal(enRetard(viderJours(suite, ['2026-12-28'], AUJ).plan, AUJ).length, 3)
})

test('en retard : reposer son temps ailleurs la rattrape, sans agrandir la tâche', () => {
  const avant = '2026-12-24', { plan } = une(60, avant); let p = plan
  assert.equal(resteÀPoser(p, tâche(p), AUJ), 60); assert.equal(enRetard(p, AUJ).length, 1)
  const r = poserIci(p, 'lab', '2026-12-26', { auj: AUJ }); assert.deepEqual([r.minutes, r.reste, tâche(r.plan).estimation, enRetard(r.plan, AUJ).length], [60, 0, 60, 0])
  assert.deepEqual(fusionner(r.plan, p, r.plan), p, 'annulé : elle est de nouveau en retard')
  // en deux fois : elle reste en retard tant que tout n'est pas reposé
  const m = poserIci(p, 'lab', '2026-12-26', { minutes: 30, auj: AUJ }); assert.deepEqual([m.reste, tâche(m.plan).estimation, enRetard(m.plan, AUJ).length], [30, 60, 1])
  const n = poserIci(m.plan, 'lab', '2026-12-27', { auj: AUJ }); assert.deepEqual([n.minutes, n.reste, tâche(n.plan).estimation, enRetard(n.plan, AUJ).length], [30, 0, 60, 0])
  // remplir tout seul la rattrape aussi
  const l = répartir(p, 'o', { rythme: 'sprint', auj: AUJ }).séances; assert.equal(enRetard(poser(p, l, AUJ), AUJ).length, 0)
  // une séance de plus (rien à poser) n'y touche pas ; écrite dans un jour, même règle
  p = cocher(plan, plan.placements[0].id, AUJ); assert.equal(tâche(p).statut, 'terminée')
  const d = poserNouvelle(base([]), { titre: 'Sport', objectifId: 'o', minutes: 30, date: avant }), t = d.plan.tâches[0].id, q = poserIci(d.plan, t, '2026-12-28', { auj: AUJ }); assert.deepEqual([q.minutes, q.reste, tâche(q.plan, t).estimation, enRetard(q.plan, AUJ).length], [30, 0, 30, 0])
})

test('rythme changé puis tout coché : une vieille séance oubliée ne fait pas revenir l\'ancien', () => {
  const { plan, s } = série(), change = changerRythme(plan, s, { jours: [3] }, {}, '2026-12-30').plan; let p = change
  assert.deepEqual(règleDe(p, s).jours, [3])
  for (const x of p.placements.filter(x => x.série === s && x.date > '2026-12-28')) p = cocher(p, x.id, x.date)
  assert.deepEqual(règleDe(p, s).jours, [3]); assert.equal(jour(prolonger(p, s, {}, '2027-01-22').ajoutées[0]).getDay(), 3)
})

test('réinitialiser : une tâche écrite dans un jour reprend la durée d\'une séance ; déjà faite, elle est finie', () => {
  const { plan, t } = sport(4), rien = compléterAtelier({}); assert.equal(tâche(plan, t).estimation, 120)
  const r = réinitialiser(plan, rien, {}, AUJ).plan; assert.deepEqual([tâche(r, t).estimation, resteÀPoser(r, tâche(r, t), AUJ)], [30, 30])
  const f = réinitialiser(cocher(plan, id(plan, AUJ), AUJ), rien, {}, AUJ).plan; assert.deepEqual([tâche(f, t).statut, tâche(f, t).estimation, tâche(f, t).terminéeLe], ['terminée', 30, AUJ])
})

test('tâche d\'une idée : tout est fait, le reste supprimé, elle est finie et débloque la suite', () => {
  const { plan, s } = série({}, AUJ), fait = cocher(plan, id(plan, AUJ), AUJ), t60 = p => ({ ...p, tâches: p.tâches.map(t => ({ ...t, estimation: 30 })) })
  const r = supprimerSéance({ ...t60(fait) }, id(fait, '2027-01-01'), 'toutes', AUJ); assert.equal(r.tâcheFinie, true); assert.deepEqual([tâche(r.plan).statut, tâche(r.plan).terminéeLe], ['terminée', AUJ]); assert.ok(s)
  // il reste du temps à faire : elle reste ouverte, « à poser »
  const o = supprimerSéance(fait, id(fait, '2027-01-01'), 'toutes', AUJ); assert.equal(o.tâcheFinie, false); assert.equal(resteÀPoser(o.plan, tâche(o.plan), AUJ), 30)
})

test('finie, prolongée, puis travaillée : retirer la fin ne rend pas l\'ancienne date', () => {
  const { plan, t, s } = sport(2), un = cocher(plan, id(plan, AUJ), AUJ), fini = cocher(un, id(plan, '2027-01-01'), '2027-01-01'); assert.equal(tâche(fini, t).statut, 'terminée')
  const p = prolonger(fini, s, { semaines: 2 }, '2027-01-02').plan, ref = supprimerSéance(p, id(p, '2027-01-08'), 'toutes', '2027-01-02').plan; assert.deepEqual([tâche(ref, t).statut, tâche(ref, t).terminéeLe], ['terminée', '2027-01-01'], 'rien fait depuis : comme avant')
  const r = supprimerSéance(cocher(p, id(p, '2027-01-08'), '2027-01-08'), id(p, '2027-01-15'), 'une', '2027-01-08').plan; assert.deepEqual([tâche(r, t).statut, tâche(r, t).terminéeLe, tâche(r, t).estimation], ['terminée', '2027-01-08', 90])
})

test('une semaine sur deux, tout est plein : les jours sautés sont dits, pour pouvoir les poser quand même', () => {
  const { plan, s } = série({ toutes: 2 }), plein = { ...plan, dispo: { ...plan.dispo, semaine: Array(7).fill(0) } }, r = prolonger(plein, s, { semaines: 1 }, AUJ)
  assert.ok(r.raison); assert.equal(r.sautés.length, 1); assert.equal(libre(plein, r.sautés[0]), 0)
})

test('séance oubliée d\'une tâche finie : la remettre au calendrier rouvre la tâche, la retirer la referme', () => {
  const { plan } = une(30, '2026-12-24'), deux = poserIci(plan, 'lab', AUJ, { minutes: 60, auj: '2026-12-24' }).plan, finie = { ...cocher(deux, id(deux, AUJ), AUJ) }
  assert.equal(tâche(finie).statut, 'en cours', 'une séance est encore attendue')
  const close = { ...finie, tâches: finie.tâches.map(t => ({ ...t, statut: 'terminée', terminéeLe: AUJ })) }, r = décalerAu(close, id(close, '2026-12-24'), '2026-12-28', 'une', AUJ).plan
  assert.equal(tâche(r).statut, 'en cours'); assert.equal(tâche(r).terminéeLe, undefined); assert.equal(resteÀPoser(r, tâche(r), AUJ), 0)
  const v = supprimerSéance(r, id(r, '2026-12-28'), 'une', AUJ).plan; assert.deepEqual([tâche(v).statut, tâche(v).terminéeLe, tâche(v).avant], ['terminée', AUJ, undefined])
})

test('cochée en retard : son temps compte le jour prévu ; en avance, aujourd\'hui', () => {
  const { plan } = une(30, '2026-12-22'), tard = cocher(plan, plan.placements[0].id, AUJ); assert.equal(tard.sessions[0].date, '2026-12-22')
  const tôt = une(60, '2026-12-28').plan, t = cocher(tôt, tôt.placements[0].id, AUJ); assert.equal(t.sessions[0].date, AUJ); assert.deepEqual([tâche(t).statut, tâche(t).terminéeLe], ['terminée', AUJ])
})

test('écrite dans un jour, puis supprimée des semaines après : rangée, et ses vieilles séances quittent le calendrier', () => {
  const { plan, t } = sport(4, '2026-12-01'), r = supprimerSéance(plan, id(plan, '2026-12-22'), 'une', '2027-01-20'); assert.equal(r.tâcheAussi, true)
  assert.equal(tâche(r.plan, t).statut, 'abandonnée'); assert.ok(r.plan.placements.every(x => x.état === 'manqué'))
})

test('dernière séance reculée d\'une semaine : prolonger ne pose pas deux fois le même jour', () => {
  const { plan, s } = série(), loin = décalerAu(plan, id(plan, '2027-01-18'), '2027-01-25', 'une', AUJ).plan, r = prolonger(loin, s, {}, AUJ)
  assert.equal(jj(r.ajoutées), '01/02'); assert.equal(new Set(dates(r.plan)).size, dates(r.plan).length)
  assert.deepEqual(suitesDe(loin, s, '2027-02-10', AUJ), ['2027-02-01', '2027-02-08'], 'pas de « + » sur un jour déjà pris')
})

test('chaque jour jusqu\'à une date choisie : toutes les séances, ce jour compris', () => {
  const { plan, id: i } = une(60), tous = [0, 1, 2, 3, 4, 5, 6], r = répéter(plan, i, { jours: tous, jusquau: '2027-01-03' }, AUJ)
  assert.equal(jj(dates(r.plan)), '28/12 29/12 30/12 31/12 01/01 02/01 03/01'); assert.equal(rythmeEnMots(règleDe(r.plan, r.série)), 'chaque jour'); assert.equal(tâche(r.plan).estimation, 420)
  assert.match(répéter(plan, i, { jours: tous, jusquau: '2026-12-28' }, AUJ).raison, /après/); assert.match(répéter(plan, i, { jours: tous, jusquau: '' }, AUJ).raison, /après/); assert.match(répéter(plan, i, { jours: tous, jusquau: '2030-01-01' }, AUJ).raison, /un an/)
  const plein = { ...plan, dispo: { ...plan.dispo, exceptions: { '2026-12-30': 0 } } }, q = répéter(plein, i, { jours: tous, jusquau: '2027-01-01' }, AUJ); assert.deepEqual(q.sautés, ['2026-12-30']); assert.equal(jj(dates(q.plan)), '28/12 29/12 31/12 01/01')
})

test('changer la date de fin : prolonge ou raccourcit, et garde toujours une séance', () => {
  const { plan, id: i } = une(60), r = répéter(plan, i, { jours: [0, 1, 2, 3, 4, 5, 6], jusquau: '2027-01-03' }, AUJ), s = r.série
  const plus = finirLe(r.plan, s, '2027-01-06', AUJ); assert.equal(jj(plus.ajoutées), '04/01 05/01 06/01')
  const moins = finirLe(plus.plan, s, '2026-12-30', AUJ); assert.equal(jj(dates(moins.plan)), '28/12 29/12 30/12'); assert.equal(tâche(moins.plan).estimation, 180); assert.equal(répétitionDe(moins.plan, s, AUJ).fin, '2026-12-30')
  assert.equal(dates(finirLe(r.plan, s, '2026-12-28', AUJ).plan).length, 1); assert.match(finirLe(r.plan, s, '2026-12-27', AUJ).raison, /après/)
  const h = série(); assert.equal(jj(finirLe(h.plan, h.s, '2027-02-03', AUJ).ajoutées), '25/01 01/02'); const nul = finirLe(h.plan, h.s, '2027-01-20', AUJ); assert.match(nul.raison, /Rien à ajouter/); assert.equal(nul.plan, h.plan)
})

test('minuteur puis séance cochée : le temps n\'est pas compté deux fois', () => {
  const { plan } = une(60, AUJ), chrono = m => ajouterSession(plan, 'lab', m, { date: AUJ, origine: 'minuteur' }), total = p => p.sessions.reduce((n, s) => n + s.minutes, 0)
  assert.equal(total(cocher(chrono(45), plan.placements[0].id, AUJ)), 60); assert.equal(tâche(cocher(chrono(45), plan.placements[0].id, AUJ)).statut, 'terminée')
  const trop = cocher(chrono(75), plan.placements[0].id, AUJ); assert.equal(total(trop), 75); assert.equal(trop.placements[0].fait, true)
  // deux séances le même jour : 45 min chronométrées ne servent qu'une fois
  const deux = poserIci(chrono(45), 'lab', AUJ, { minutes: 60, auj: AUJ }).plan, [a, b] = deux.placements.map(x => x.id); assert.equal(total(cocher(cocher(deux, a, AUJ), b, AUJ)), 120)
  // le chrono d'un autre jour ne compte pas
  assert.equal(total(cocher(ajouterSession(plan, 'lab', 45, { date: '2026-12-24' }), plan.placements[0].id, AUJ)), 105)
})

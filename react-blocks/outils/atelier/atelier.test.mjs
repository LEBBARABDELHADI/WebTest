// Atelier : lire une idée tapée d'un trait, la trier, en faire un objectif du plan, répartir les séances au calendrier.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  compléterAtelier, nouveauSujet, nouvelleIdée, lireIdée, découper, minutesDe, xDe, impactDe, yDe, placer, zoneDe, réglerDurée, ordreConseillé, désempiler, créerObjectif, DURÉES, DÉCLICS,
} from '../../src/lib/atelier/idees.js'
import {
  répartir, poser, poserDevant, prix, météo, libre, occupé, resteÀPoser, fileDe, réglerJour, posableLe, décrire,
} from '../../src/lib/atelier/calendrier.js'
import { cocher } from '../../src/lib/atelier/seances.js'
import { régler } from '../../src/lib/atelier/series.js'
import { compléterPlan, nouvelObjectif, nouvelleTâche, planifier, proposition, valider, versIcs, ajouter, écart, jour } from '../../src/lib/plan/moteur.js'
const réglée = (p, id, champs) => régler(p, id, champs, 'une', AUJ).plan

const AUJ = '2026-12-25' // vendredi
const T = (id, champs = {}) => nouvelleTâche({ id, titre: id, objectifId: 'o', estimation: 60, ordre: id.charCodeAt(0), ...champs })
const O = (champs = {}) => nouvelObjectif({ id: 'o', titre: 'Objectif', type: 'projet', échéance: ajouter(AUJ, 20), ...champs })
const plan = (tâches, champs = {}) => compléterPlan({ objectifs: [O()], tâches, ...champs })
const total = l => l.reduce((n, s) => n + s.minutes, 0)
const parJour = l => l.reduce((m, s) => m.set(s.date, (m.get(s.date) || 0) + s.minutes), new Map())

// Invariants de toute répartition : capacité, période, durée exacte, ordre des prérequis, blocs entiers.
function valide(p, r, { devant = false } = {}) {
  for (const [d, m] of parJour(r.séances)) {
    assert.ok(m <= libre(p, d, { devant }), `${d} : ${m} min pour ${libre(p, d, { devant })} libres`)
    assert.ok(d >= AUJ && (!r.limite || d <= r.limite), `${d} hors période`)
  }
  const file = fileDe(p, 'o')
  for (const t of file) {
    const s = r.séances.filter(x => x.tâcheId === t.id)
    if (!r.nonPosées.includes(t.id)) assert.equal(total(s), resteÀPoser(p, t, AUJ), `${t.id} : durée posée`)
    if (!t.fractionnable && s.length) assert.equal(s.length, 1, `${t.id} découpée`)
    for (const x of s) assert.ok(x.minutes >= Math.min(15, t.estimation), `${t.id} : miette de ${x.minutes} min`)
    for (const q of t.prérequis) {
      const fin = r.séances.filter(x => x.tâcheId === q).map(x => r.séances.indexOf(x)).at(-1)
      if (fin != null && s.length) assert.ok(r.séances.indexOf(s[0]) > fin, `${t.id} avant son prérequis ${q}`)
    }
  }
  assert.equal(total(r.séances) + r.manque, r.total, 'rien ne disparaît')
}

test('lire une idée : durée, date, heure, impact sont reconnus et retirés du texte', () => {
  const cas = [
    ['Appeler le notaire 30 min vendredi !!', { texte: 'Appeler le notaire', minutes: 30, date: '2027-01-01', impact: 5, heure: null }],
    ['Refaire mon CV 2h30 avant le 15 janvier', { texte: 'Refaire mon CV', minutes: 150, date: '2027-01-15', impact: null, heure: null }],
    ['Lab VPC 1,5h demain', { texte: 'Lab VPC', minutes: 90, date: '2026-12-26', impact: null, heure: null }],
    ['Dentiste à 18h30 le 28/12', { texte: 'Dentiste', minutes: null, date: '2026-12-28', impact: null, heure: '18:30' }],
    ['Réunion 14h lundi', { texte: 'Réunion', minutes: null, date: '2026-12-28', impact: null, heure: '14:00' }],
    ['Relancer Karim dans 2 semaines', { texte: 'Relancer Karim', minutes: null, date: '2027-01-08', impact: null, heure: null }],
    ['Publier le portfolio 3 h pour le 1er février !', { texte: 'Publier le portfolio', minutes: 180, date: '2027-02-01', impact: 4, heure: null }],
    ['Repasser un diplôme 20h', { texte: 'Repasser un diplôme', minutes: 1200, date: null, impact: null, heure: null }],
    ['Dîner demain 19h30', { texte: 'Dîner', minutes: null, date: '2026-12-26', impact: null, heure: '19:30' }],
    ['Acheter 3 livres', { texte: 'Acheter 3 livres', minutes: null, date: null, impact: null, heure: null }],
    ['Relire le chapitre 12', { texte: 'Relire le chapitre 12', minutes: null, date: null, impact: null, heure: null }],
    ['Préparer le marché du mardi', { texte: 'Préparer le marché du mardi', minutes: null, date: null, impact: null, heure: null }],
    ['Trier les photos du 14 juillet 1h', { texte: 'Trier les photos du 14 juillet', minutes: 60, date: null, impact: null, heure: null }],
  ]
  for (const [brut, attendu] of cas) assert.deepEqual(lireIdée(brut, AUJ), attendu, brut)
  assert.deepEqual(lireIdée('demain', AUJ).texte, 'demain', 'une idée n\'est jamais vidée')
  assert.equal(lireIdée('Payer le 31/02', AUJ).date, null, 'date impossible ignorée')
  assert.match(lireIdée('Payer le 31/02', AUJ).texte, /31\/02/)
})

test('coller une liste : une idée par ligne, puces et numéros retirés', () => {
  assert.deepEqual(découper('- Réviser VPC\n\n* 2 livres\n1. Un\n  2) Deux\n[ ] Case\nSans puce'), ['Réviser VPC', '2 livres', 'Un', 'Deux', 'Case', 'Sans puce'])
})

test('carte effort × impact : la position règle la durée et l\'impact, dans les deux sens', () => {
  for (const d of DURÉES) assert.equal(minutesDe(xDe(d)), d)
  for (let n = 1; n <= 5; n++) assert.equal(impactDe(yDe(n)), n)
  assert.ok(xDe(100) > xDe(90) && xDe(100) < xDe(120))
  const i = placer({ id: 'a' }, 0.1, 0.9)
  assert.deepEqual([i.minutes, i.impact, zoneDe(i)], [30, 5, 'pépite'])
  assert.equal(zoneDe(placer({}, 0.9, 0.9)), 'chantier'); assert.equal(zoneDe(placer({}, 0.1, 0.1)), 'bonus'); assert.equal(zoneDe(placer({}, 0.9, 0.1)), 'trou')
  assert.equal(zoneDe({ x: null, y: null }), null)
  const tapée = nouvelleIdée('Lab 2h !!', 's', AUJ)
  assert.deepEqual([tapée.minutes, tapée.impact, zoneDe(tapée)], [120, 5, 'pépite'], 'une durée tapée place déjà l\'idée')
  const o = ordreConseillé([réglerDurée({ id: 'long', impact: 5, y: 1 }, 600), réglerDurée({ id: 'court', impact: 5, y: 1 }, 30), { id: 'daté', date: '2026-12-26', minutes: 600, impact: 1 }])
  assert.deepEqual(o.map(x => x.id), ['daté', 'court', 'long'])
})

test('carte : les étiquettes ne se recouvrent plus et restent dans le cadre', () => {
  const b = Array.from({ length: 14 }, (_, k) => ({ id: `i${k}`, x: 0.3 + (k % 3) * 0.02, y: 0.5 }))
  const p = [...désempiler(b, 340, 420).values()]
  for (const q of p) assert.ok(q.cx >= 52 && q.cx <= 288 && q.cy >= 15 && q.cy <= 405)
  let n = 0
  for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (Math.abs(p[i].cx - p[j].cx) < 90 && Math.abs(p[i].cy - p[j].cy) < 22) n++
  assert.equal(n, 0, `${n} recouvrements`)
})

test('d\'un sujet à un objectif : tâches reliées, relancer ne crée aucun doublon', () => {
  const s = nouveauSujet('Portfolio', AUJ), i = ['Maquette 1h !!', 'Écrire 3 cas 4h', 'Mise en ligne 30 min'].map(t => nouvelleIdée(t, s.id, AUJ))
  const r = créerObjectif(compléterPlan({}), s, i.slice(0, 2), { échéance: '2027-01-20', enchaîner: true }, AUJ)
  assert.equal(r.créées, 2); assert.equal(r.plan.objectifs[0].horizon, 'court')
  const [a, b] = r.plan.tâches
  assert.deepEqual([a.titre, a.estimation, a.valeur, a.source.idéeId], ['Maquette', 60, 5, i[0].id])
  assert.deepEqual(b.prérequis, [a.id])
  const liées = i.map(x => ({ ...x, tâcheId: r.liens[x.id] || null })), s2 = { ...s, objectifId: r.objectifId }
  const encore = créerObjectif(r.plan, s2, liées, { titre: 'Portfolio v2', échéance: '2027-01-25', enchaîner: true }, AUJ)
  assert.equal(encore.créées, 1); assert.equal(encore.plan.objectifs.length, 1); assert.equal(encore.plan.tâches.length, 3)
  assert.equal(encore.plan.objectifs[0].titre, 'Portfolio v2')
  assert.deepEqual(encore.plan.tâches[2].prérequis, [b.id], 'la nouvelle suit la dernière')
  assert.equal(encore.plan.tâches[2].fractionnable, false, '30 min ne se découpent pas')
  assert.deepEqual(compléterPlan(JSON.parse(JSON.stringify(encore.plan))).tâches, encore.plan.tâches, 'relu à l\'identique')
})

test('trois rythmes : tout est posé, dans la période, sans dépasser un seul jour', () => {
  const p = plan([T('a', { estimation: 90 }), T('b', { estimation: 45, fractionnable: false }), T('c', { estimation: 200, prérequis: ['a'] }), T('d', { estimation: 60, prérequis: ['c'] })])
  const r = Object.fromEntries(['sprint', 'régulier', 'rebours'].map(x => [x, répartir(p, 'o', { rythme: x, auj: AUJ })]))
  for (const x of Object.values(r)) { valide(p, x); assert.equal(x.manque, 0) }
  assert.equal(r.sprint.séances[0].date, AUJ)
  assert.ok(r.sprint.fin < r.régulier.fin, 'le sprint finit avant le régulier')
  assert.ok(r.rebours.séances[0].date > r.régulier.séances[0].date, 'à rebours commence plus tard')
  assert.ok(r.rebours.marge >= 1 && r.rebours.fin <= ajouter(r.rebours.limite, -r.rebours.marge), 'à rebours garde une marge')
  assert.ok(r.régulier.espacement >= 2, `régulier espacé d'un jour sur ${r.régulier.espacement}`)
  assert.match(décrire(r.sprint), /séances sur \d+ jours/)
})

test('une tâche d\'une heure n\'est pas coupée en miettes, sauf si c\'est le seul moyen de tenir', () => {
  const p = plan([T('a', { estimation: 30, fractionnable: false }), T('b', { estimation: 15, fractionnable: false }), T('c'), T('d'), T('e', { estimation: 240 })])
  for (const rythme of ['sprint', 'régulier', 'rebours']) {
    const r = répartir(p, 'o', { rythme, auj: AUJ }); valide(p, r)
    for (const id of ['c', 'd']) assert.equal(r.séances.filter(s => s.tâcheId === id).length, 1, `${rythme} : ${id} en un morceau`)
    assert.ok(r.séances.filter(s => s.tâcheId === 'e').every(s => s.minutes >= 30), `${rythme} : séances d'au moins 30 min`)
  }
  const court = plan([T('a', { estimation: 40 }), T('b', { estimation: 40 }), T('c', { estimation: 40 })], { objectifs: [O({ échéance: ajouter(AUJ, 1) })] })
  assert.equal(répartir(court, 'o', { rythme: 'sprint', auj: AUJ }).manque, 0, 'coupée quand il le faut')
})

test('impossible : ce qui manque est dit, le reste est quand même proposé', () => {
  const p = plan([T('a', { estimation: 1500 }), T('b', { estimation: 180, fractionnable: false })], { objectifs: [O({ échéance: ajouter(AUJ, 9) })] })
  for (const rythme of ['sprint', 'régulier', 'rebours']) {
    const r = répartir(p, 'o', { rythme, auj: AUJ })
    valide(p, r); assert.ok(r.manque > 0 && r.séances.length > 0, rythme)
  }
  assert.equal(météo(p, 'o', { auj: AUJ }).id, 'orage')
  const passé = plan([T('a')], { objectifs: [O({ échéance: ajouter(AUJ, -1) })] })
  assert.equal(répartir(passé, 'o', { rythme: 'sprint', auj: AUJ }).séances.length, 0)
  assert.equal(météo(passé, 'o', { auj: AUJ }).id, 'dépassé')
})

test('mon rythme : les jours réservés à l\'objectif d\'abord, ceux d\'un autre objectif jamais', () => {
  const p = plan([T('a', { estimation: 120 })], { objectifs: [O(), O({ id: 'autre' })] })
  const r = répartir(p, 'o', { rythme: 'sprint', auj: AUJ, semaine: { 2: { objectifId: 'o' }, 5: { objectifId: 'autre' } } })
  valide(p, r); assert.ok(r.séances.every(s => jour(s.date).getDay() === 2), 'que des mardis')
  const serré = répartir(plan([T('a', { estimation: 600 })], { objectifs: [O(), O({ id: 'autre' })] }), 'o', { rythme: 'sprint', auj: AUJ, semaine: { 2: { objectifId: 'o' }, 5: { objectifId: 'autre' } } })
  assert.equal(serré.manque, 0); assert.ok(serré.séances.every(s => jour(s.date).getDay() !== 5), 'jamais le jour de l\'autre')
  assert.ok(serré.séances.some(s => jour(s.date).getDay() !== 2), 'déborde sur les jours non réservés quand il le faut')
})

test('jour de repos et journée longue : le calendrier personnalisé commande', () => {
  let p = plan([T('a', { estimation: 180, fractionnable: false })])
  assert.equal(répartir(p, 'o', { rythme: 'sprint', auj: AUJ }).manque, 180, '3 h d\'un bloc ne tiennent pas dans 1 h par jour')
  p = réglerJour(p, ajouter(AUJ, 3), 180)
  assert.deepEqual(répartir(p, 'o', { rythme: 'sprint', auj: AUJ }).séances.map(s => s.date), [ajouter(AUJ, 3)])
  p = réglerJour(p, AUJ, 0); assert.equal(libre(p, AUJ), 0)
  assert.equal(libre(réglerJour(p, AUJ, null), AUJ), 60, 'retour au temps habituel')
})

test('passer devant : le temps pris par une certification validée est récupéré, le prix est annoncé', () => {
  const cert = nouvelObjectif({ id: 'cert', titre: 'Certif', type: 'certification', échéance: ajouter(AUJ, 40) })
  let p = compléterPlan({ objectifs: [cert, O({ échéance: ajouter(AUJ, 10) })], tâches: [T('c', { objectifId: 'cert', estimation: 2400 })] })
  p = valider(p, proposition(p, AUJ), AUJ)
  p = { ...p, tâches: [...p.tâches, T('a', { estimation: 120 })] }
  assert.equal(occupé(p, AUJ), 60)
  const sans = répartir(p, 'o', { rythme: 'sprint', auj: AUJ })
  assert.equal(sans.séances.length, 0); assert.equal(sans.manque, 120); assert.equal(météo(p, 'o', { auj: AUJ }).id, 'orage')
  const r = répartir(p, 'o', { rythme: 'sprint', auj: AUJ, devant: true })
  valide(p, r, { devant: true }); assert.equal(r.manque, 0)
  const cher = prix(p, r.séances, 'o', AUJ)
  assert.deepEqual(cher.map(x => [x.id, x.jours]), [['cert', 2]], 'la certification finit deux jours plus tard')
  const après = poserDevant(p, r.séances, AUJ)
  for (let d = AUJ; d <= ajouter(AUJ, 45); d = ajouter(d, 1)) assert.ok(occupé(après, d) <= 60, `${d} déborde`)
  assert.equal(total(après.placements.filter(x => x.tâcheId === 'c')), 2400, 'la certification garde toutes ses heures')
  assert.equal(proposition(après, AUJ).àJour, true, '« Mon plan » n\'a plus rien à proposer')
})

test('séances posées : Mon plan s\'organise autour, aucune fausse alerte de conflit', () => {
  const p = plan([T('a', { estimation: 30, fractionnable: false }), T('b', { estimation: 30, fractionnable: false, prérequis: ['a'] })])
  const r = répartir(p, 'o', { rythme: 'sprint', auj: AUJ })
  assert.deepEqual(r.séances.map(s => s.date), [AUJ, AUJ], 'les deux tiennent le même jour')
  const q = poser(p, r.séances, AUJ)
  assert.deepEqual(planifier(q, AUJ).alertes, [])
  const inversé = réglée(réglée(q, q.placements[0].id, { heure: '20:00' }), q.placements[1].id, { heure: '18:00' })
  assert.ok(planifier(inversé, AUJ).alertes.some(a => a.type === 'conflit'), 'dans le mauvais ordre, l\'alerte est là')
  assert.match(posableLe(p, p.tâches[1], AUJ, AUJ), /« a » doit être finie avant/); assert.equal(posableLe(p, p.tâches[0], AUJ, AUJ), '')
})

test('météo, séance cochée, heure dans l\'export agenda', () => {
  let p = plan([T('a', { estimation: 60 }), T('b', { estimation: 60 })])
  assert.equal(météo(p, 'o', { auj: AUJ }).id, 'soleil')
  p = poser(p, répartir(p, 'o', { rythme: 'sprint', auj: AUJ }).séances, AUJ)
  assert.equal(météo(p, 'o', { auj: AUJ }).id, 'posé')
  p = réglée(p, p.placements[0].id, { heure: '07:15' })
  assert.match(versIcs(p, AUJ), /DTSTART:20261225T071500\r\nDTEND:20261225T081500/)
  p = cocher(p, p.placements[0].id, AUJ)
  assert.equal(p.sessions.length, 1); assert.equal(p.tâches[0].statut, 'terminée'); assert.equal(cocher(p, p.placements[0].id, AUJ), p, 'cocher deux fois ne compte pas double')
  const m = météo(p, 'o', { auj: AUJ }); assert.deepEqual([m.fait, m.posé, m.àPoser], [60, 60, 0])
  p = cocher(p, p.placements[1].id, AUJ); assert.equal(météo(p, 'o', { auj: AUJ }).id, 'fini')
})

test('données : tolérantes aux fichiers vides ou abîmés, déclics variés', () => {
  assert.deepEqual(compléterAtelier(null), { version: 1, sujets: [], idées: [], tempêtes: [], rythme: {}, jours: {} })
  const d = compléterAtelier({ sujets: [{ id: 's', titre: 'S' }, null, { id: 'x' }], idées: [{ id: 'i', sujetId: 's', texte: 'T', x: 7, y: 'z', état: '?' }, { id: 'j' }], rythme: [] })
  assert.equal(d.sujets.length, 1); assert.deepEqual([d.idées.length, d.idées[0].x, d.idées[0].y, d.idées[0].état], [1, 1, null, 'active'])
  assert.deepEqual(compléterAtelier(d), d, 'stable (pas de boucle de synchronisation)')
  assert.equal(new Set(DÉCLICS).size, DÉCLICS.length)
  assert.ok(écart(AUJ, ajouter(AUJ, 3)) === 3)
})

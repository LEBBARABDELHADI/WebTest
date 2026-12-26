import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bilan, dateTient, fourchette, parDomaine, àRéviser } from '../../src/lib/pret.js'
import { POIDS } from '../../src/lib/examenBlanc.js'
const AUJ = '2026-12-26', D = Object.keys(POIDS)
// 20 questions par domaine ; `taux(d)` = nombre de bonnes sur `n` faites
const Qs = D.flatMap((d, i) => Array.from({ length: 20 }, (_, k) => ({ n: i * 100 + k, domaine: d })))
const P = (n, bonnes) => Object.fromEntries(D.flatMap((d, i) => Array.from({ length: n }, (_, k) => [i * 100 + k, { choix: ['A'], juste: k < (typeof bonnes === 'function' ? bonnes(d) : bonnes) }])))
const calc = (progrès, mém, q = Qs) => parDomaine(q, progrès, mém, AUJ)

test('fourchette : large avec peu de réponses, étroite avec beaucoup, toujours entre 0 et 1', () => {
  const l = n => { const f = fourchette(0.7, n); return f.haut - f.bas }; assert.ok(l(5) > l(20) && l(20) > l(200)); assert.deepEqual(fourchette(0, 0), { bas: 0, haut: 1 })
  const f = fourchette(1, 6); assert.ok(f.haut <= 1 && f.bas > 0.6 && f.bas < 1)
})
test('trop peu de réponses : pas de pourcentage inventé', () => {
  assert.deepEqual(bilan(calc({})), { état: 'inconnu', réponses: 0, àFaire: 40 }); const b = bilan(calc(P(5, 5))); assert.equal(b.état, 'inconnu'); assert.equal(b.niveau, undefined); assert.equal(b.àFaire, 15)
})
test('verdict selon la fourchette', () => {
  assert.equal(bilan(calc(P(20, 19))).état, 'prêt'); assert.equal(bilan(calc(P(20, 15))).état, 'proche'); assert.equal(bilan(calc(P(20, 14))).état, 'presque'); assert.equal(bilan(calc(P(20, 8))).état, 'pas encore')
  const b = bilan(calc(P(20, 15))); assert.equal(b.niveau, 75); assert.ok(b.bas < 75 && b.haut > 75)
})
test('les questions discutées ne comptent pas', () => {
  const q = Qs.map(x => (x.n % 100 < 10 ? { ...x, doute: true } : x)), d = calc(P(20, 10), null, q)[0]; assert.equal(d.faites, 10); assert.equal(d.niveau, 0)
})
test('les cartes ajustent peu, et seulement celles déjà révisées', () => {
  const mém = (niveau, n = 40) => ({ paquets: [{ id: 'zz', modèle: 'aws-reseau' }], cartes: Array.from({ length: n }, (_, i) => ({ id: i, paquetId: 'zz', niveau, prochaineRevision: AUJ, fautesConsécutives: niveau ? 0 : 1 })) })
  const r = m => calc(P(10, 5), m).find(d => d.id === 'reseau'); assert.equal(r(null).niveau, 50); assert.equal(r(mém(2)).niveau, 69); assert.equal(r(mém(0)).niveau, 31); assert.equal(r(mém(2)).dues, 40)
  const neuves = { paquets: [{ id: 'zz', modèle: 'aws-reseau' }], cartes: [{ id: 1, paquetId: 'zz', niveau: 0, prochaineRevision: AUJ }] }; assert.equal(r(neuves).niveau, 50); assert.equal(r(neuves).vues, 0)
  assert.equal(calc({}, mém(3)).find(d => d.id === 'reseau').mesuré, false, 'des cartes seules ne suffisent pas')
})
test('priorité : le domaine qui rapporte le plus de points', () => {
  assert.equal(àRéviser(calc(P(20, d => (d === 'fiabilite' ? 8 : 15))))[0].id, 'fiabilite'); assert.equal(àRéviser(calc(P(20, 20))).length, 0)
  // à niveau égal, le plus lourd à l'examen passe devant
  assert.equal(àRéviser(calc(P(20, 10))).at(-1).id, 'securite')
})
test('la date tient-elle ?', () => {
  const o = { id: 'c', échéance: '2027-02-13' }, tâches = [{ id: 't', objectifId: 'c', estimation: 4200 }], x = (s, plus = {}) => dateTient({ objectif: o, tâches, sessions: s, restantDe: () => 4200, auj: AUJ, ...plus }), S = m => [{ tâcheId: 't', date: '2026-12-20', minutes: m }, { tâcheId: 'autre', date: '2026-12-20', minutes: 9999 }]
  assert.equal(x([]).parSemaine, 600); assert.equal(x([]).état, 'possible'); assert.equal(x(S(1200)).état, 'tient'); assert.equal(x(S(1200)).réel, 600); assert.equal(x(S(300)).état, 'accélérer'); assert.equal(x(S(1200), { manque: 60 }).état, 'trop court')
  assert.equal(x([], { restantDe: () => 0 }).état, 'fini'); assert.equal(x([], { objectif: { ...o, échéance: '2026-12-01' } }).état, 'passée'); assert.equal(x([], { objectif: { id: 'c' } }).état, 'sans date'); assert.equal(x([], { objectif: undefined }).état, 'sans plan')
})

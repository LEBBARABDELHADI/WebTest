import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ajouterErreurs, corriger, idCarte, mêmeRéponse, POIDS, quotas, tirer } from '../../src/lib/examenBlanc.js'

const D = Object.keys(POIDS), Q = (n, x = {}) => ({ n, domaine: D[n % 5], question: `Q${n}`, choix: ['A', 'B', 'C'].map(l => ({ l, t: `t${l}` })), réponse: ['B'], aRetenir: 'Tip', ...x })
const set = Array.from({ length: 197 }, (_, i) => Q(i + 1)), graine = () => { let g = 7; return () => { g = (g * 16807) % 2147483647; return g / 2147483647 } }

test('quotas : 65 questions réparties selon le guide officiel, jamais plus que ce qui existe', () => {
  assert.deepEqual(quotas(65, { surveillance: 99, fiabilite: 99, deploiement: 99, securite: 99, reseau: 99 }), { surveillance: 14, fiabilite: 14, deploiement: 14, securite: 11, reseau: 12 })
  const q = quotas(20, { surveillance: 1, fiabilite: 99, deploiement: 99, securite: 99, reseau: 99 }); assert.equal(q.surveillance, 1); assert.equal(Object.values(q).reduce((a, b) => a + b), 20)
  assert.equal(Object.values(quotas(65, { surveillance: 3, reseau: 2 })).reduce((a, b) => a + b), 5)
})
test('tirage : sans doublon, les jamais faites d\'abord, les réponses discutées en dernier', () => {
  const l = tirer(set, {}, 65, graine()); assert.equal(new Set(l).size, 65)
  const faites = Object.fromEntries(set.slice(0, 100).map(x => [x.n, { choix: ['B'], juste: true }])); assert.ok(tirer(set, faites, 65, graine()).every(n => n > 100))
  const doute = set.map(x => (x.n <= 50 ? { ...x, doute: 'débattue' } : x)); assert.ok(tirer(doute, {}, 65, graine()).every(n => n > 50))
  assert.equal(tirer(set.slice(0, 3), {}, 65, graine()).length, 3)
})
test('correction : sans réponse = faux, plusieurs réponses dans n\'importe quel ordre', () => {
  const r = corriger([Q(1), Q(2), Q(5, { réponse: ['A', 'C'] })], { 1: ['B'], 5: ['C', 'A'] }); assert.deepEqual([r.total, r.justes, r.pourcent, r.ratées], [3, 2, 67, [2]])
  assert.equal(r.domaines[D[2]].justes, 0); assert.equal(mêmeRéponse(['A'], ['A', 'C']), false); assert.equal(mêmeRéponse(undefined, ['A']), false)
})
test('erreurs : une carte par question, jamais en double, et les autres cartes intactes', () => {
  const d = { paquets: [{ id: 'p' }], cartes: [{ id: 'c', paquetId: 'p' }], activité: { x: 1 } }, un = ajouterErreurs(d, [Q(3), Q(4)], '2026-12-26')
  assert.equal(un.cartes.length, 3); assert.equal(un.paquets.length, 2); assert.deepEqual(un.activité, d.activité); assert.match(un.cartes[1].verso, /B\. tB/); assert.match(un.cartes[1].recto, /Q3[\s\S]*A\. tA/)
  const su = { ...un, cartes: un.cartes.map(c => ({ ...c, niveau: 4, prochaineRevision: '2027-03-01' })) }, deux = ajouterErreurs(su, [Q(3)], '2026-12-30')
  assert.equal(deux.cartes.length, 3); assert.equal(deux.cartes.find(c => c.id === idCarte(3)).niveau, 0); assert.equal(deux.cartes.find(c => c.id === idCarte(4)).niveau, 4)
  assert.equal(ajouterErreurs({}, [Q(1)], '2026-12-26').cartes.length, 1)
})

// La copie de l'appareil et sa version de référence (lib/fusion.js) : ce qui protège les données en ligne.
import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { copieDe, ranger, réconcilier, lireBase } from '../../src/lib/fusion.js'
const st = new Map(), K = 'outil', J = JSON.stringify, lu = () => JSON.parse(st.get(K)), réf = () => JSON.parse(lireBase(K))
globalThis.localStorage = { getItem: k => st.get(k) ?? null, setItem: (k, v) => st.set(k, String(v)), removeItem: k => st.delete(k) }
beforeEach(() => st.clear())
const D = (...ids) => ({ l: ids.map(id => ({ id })) }), poser = (données, base) => { st.set(K, J(données)); if (base) st.set(`${K}:base`, J(base)) }
const envoyer = (copie, local, distant) => réconcilier({ local, distant, base: copie.base }).données

test('page ouverte sans réseau avec une vieille copie : ce qui a été fait ailleurs reste', () => {
  poser(D('a'), D('a')); const c = copieDe(K, D('a')); assert.deepEqual(envoyer(c, D('a'), D('a', 'ordi')), D('a', 'ordi')); assert.deepEqual(envoyer(c, D('a', 'tél'), D('a', 'ordi')), D('a', 'tél', 'ordi'))
})
test('outil jamais ouvert ici, ou vieille copie sans référence : rien n\'est pris pour une suppression, et ce qu\'on ajoute est gardé', () => {
  const neuf = copieDe(K, D()); assert.ok(!neuf.là); assert.deepEqual(envoyer(neuf, D(), D('ordi')), D('ordi')); assert.deepEqual(envoyer(neuf, D('tél'), D('ordi')).l.map(x => x.id).sort(), ['ordi', 'tél'])
  poser(D('a')); const vieille = copieDe(K, D('a')); assert.ok(vieille.là); assert.deepEqual(envoyer(vieille, D('a'), D('ordi')), D('ordi'))
  st.clear(); st.set(`${K}:base`, J(D('a', 'b'))); assert.deepEqual(envoyer(copieDe(K, D()), D(), D('a', 'b')), D('a', 'b'), 'une référence sans sa copie ne compte pas')
})
test('deux onglets : quitter le vieux n\'écrase pas ce que l\'autre a fait', () => {
  poser(D('a'), D('a')); const vieux = copieDe(K, D('a')), autre = copieDe(K, D('a')); autre.garder(D('a', 'b'), J(D('a', 'b'))); vieux.garder(D('a'), J(D('a')))
  assert.deepEqual(lu(), D('a', 'b')); assert.deepEqual(réf(), D('a', 'b')); vieux.garder(D('a'), J(D('a', 'x')), true); assert.deepEqual(réf(), D('a', 'b'), 'elle n\'est plus à lui')
  vieux.garder(D('a', 'c'), J(D('a'))); assert.deepEqual([lu(), réf()], [D('a', 'c'), D('a')], 'la copie et sa référence, toujours ensemble')
})
test('ranger : la version en ligne devient la copie, avec ce qui n\'était pas encore parti', () => {
  poser(D('a', 'tél'), D('a')); assert.deepEqual(ranger(K, D('a', 'ordi')).l.map(x => x.id).sort(), ['a', 'ordi', 'tél']); assert.deepEqual(réf(), D('a', 'ordi'))
  st.clear(); ranger(K, D('a')); assert.deepEqual([lu(), réf()], [D('a'), D('a')])
})
test('stockage plein : l\'ancienne copie reste entière', () => {
  poser(D('a'), D('a')); const c = copieDe(K, D('a')), avant = localStorage.setItem; localStorage.setItem = () => { throw new Error('plein') }
  try { c.garder(D('a', 'b'), J(D('a', 'b'))) } finally { localStorage.setItem = avant } assert.deepEqual([lu(), réf()], [D('a'), D('a')])
})

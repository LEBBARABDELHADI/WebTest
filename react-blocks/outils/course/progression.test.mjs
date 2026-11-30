import test from 'node:test'
import assert from 'node:assert/strict'
import { CLÉ, lire, écrire, appliquerBilan } from '../../src/lib/course/progression.js'

const stockage = (init = {}) => { const m = new Map(Object.entries(init)); return { m, getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)) } } }
const bilan = (o = {}) => ({ meilleurTour: 90.5, voiture: 'aster', difficulté: 'normal', date: '2026-01-02', position: 1, tours: 3, ...o })

test('lecture : sauvegarde absente, valide, ancienne ou abîmée', () => {
  assert.deepEqual(lire(stockage()).stats, { courses: 0, victoires: 0, podiums: 0, tours: 0 })
  const ok = stockage({ [CLÉ]: JSON.stringify({ version: 1, réglages: { voiture: 'orion' }, meilleurs: { orion: { temps: 80 } }, stats: { courses: 4 } }) })
  const p = lire(ok); assert.equal(p.réglages.voiture, 'orion'); assert.equal(p.meilleurs.orion.temps, 80); assert.equal(p.stats.courses, 4); assert.equal(p.stats.victoires, 0)
  const abîmé = stockage({ [CLÉ]: '{pas du json' }), q = lire(abîmé)
  assert.ok(q.avertissement); assert.equal(abîmé.m.get(CLÉ + '.sauvegarde'), '{pas du json', 'copie de sécurité conservée')
  assert.ok(lire(stockage({ [CLÉ]: '[1,2]' })).avertissement, 'un tableau n\'est pas une sauvegarde')
  assert.deepEqual(lire(null).meilleurs, {}, 'pas de stockage : valeurs neuves')
  assert.doesNotThrow(() => écrire({ a: 1 }, { setItem() { throw new Error('plein') } }))
})

test('bilan : meilleur tour conservé seulement s\'il est meilleur, statistiques cumulées', () => {
  let p = lire(stockage())
  p = appliquerBilan(p, bilan()); assert.equal(p.meilleurs.aster.temps, 90.5); assert.deepEqual(p.stats, { courses: 1, victoires: 1, podiums: 1, tours: 3 })
  p = appliquerBilan(p, bilan({ meilleurTour: 95, position: 4 })); assert.equal(p.meilleurs.aster.temps, 90.5, 'un moins bon temps ne remplace pas le record'); assert.deepEqual(p.stats, { courses: 2, victoires: 1, podiums: 1, tours: 6 })
  p = appliquerBilan(p, bilan({ meilleurTour: 88.2, position: 3, difficulté: 'difficile' })); assert.equal(p.meilleurs.aster.temps, 88.2); assert.equal(p.meilleurs.aster.difficulté, 'difficile'); assert.equal(p.stats.podiums, 2)
  p = appliquerBilan(p, bilan({ meilleurTour: null, position: 5, voiture: 'vega' })); assert.equal(p.meilleurs.vega, undefined, 'pas de tour terminé : pas de record'); assert.equal(p.stats.courses, 4)
  p = appliquerBilan(p, bilan({ meilleurTour: Infinity, voiture: 'vega' })); assert.equal(p.meilleurs.vega, undefined)
})

test('bilan : écriture puis relecture identiques, sans modifier l\'objet d\'origine', () => {
  const s = stockage(), p0 = lire(s), p1 = appliquerBilan(p0, bilan({ voiture: 'orion' }))
  assert.equal(p0.stats.courses, 0, 'l\'ancien profil n\'est pas modifié'); écrire(p1, s)
  const p2 = lire(s); assert.deepEqual(p2.meilleurs, p1.meilleurs); assert.deepEqual(p2.stats, p1.stats)
})

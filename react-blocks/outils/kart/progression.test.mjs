import test from 'node:test'
import assert from 'node:assert/strict'
import { CLÉ, lire, écrire, appliquerBilan, donnerTrophée } from '../../src/lib/kart/progression.js'
const st = (init = {}) => { const m = new Map(Object.entries(init)); return { m, getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)) } } }

test('sauvegarde du kart : lecture robuste, records, statistiques, trophées', () => {
  assert.equal(lire(st()).stats.courses, 0)
  const abîmé = st({ [CLÉ]: '{x' }); assert.ok(lire(abîmé).avertissement); assert.equal(abîmé.m.get(CLÉ + '.sauvegarde'), '{x')
  let p = lire(st())
  p = appliquerBilan(p, { circuitId: 'plage', meilleurTour: 50, position: 1, date: 'd' }); assert.equal(p.records.plage.temps, 50); assert.deepEqual(p.stats, { courses: 1, victoires: 1, podiums: 1 })
  p = appliquerBilan(p, { circuitId: 'plage', meilleurTour: 55, position: 5, date: 'd' }); assert.equal(p.records.plage.temps, 50); assert.equal(p.stats.courses, 2)
  p = appliquerBilan(p, { circuitId: 'plage', meilleurTour: null, position: 2, date: 'd' }); assert.equal(p.records.plage.temps, 50)
  p = donnerTrophée(donnerTrophée(donnerTrophée(p, 1), 3), 6); assert.deepEqual(p.trophées, { or: 1, argent: 0, bronze: 1 })
  const s = st(); écrire(p, s); assert.deepEqual(lire(s).trophées, p.trophées)
})

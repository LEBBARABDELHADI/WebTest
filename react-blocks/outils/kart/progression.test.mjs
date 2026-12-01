import test from 'node:test'
import assert from 'node:assert/strict'
import { CLÉ, lire, écrire, appliquerBilan, donnerTrophée, circuitOuvert, bossOuvert } from '../../src/lib/kart/progression.js'
const st = (init = {}) => { const m = new Map(Object.entries(init)); return { m, getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)) } } }

test('sauvegarde du kart : lecture robuste, records, statistiques, trophées de coupe', () => {
  assert.equal(lire(st()).stats.courses, 0)
  const abîmé = st({ [CLÉ]: '{x' }); assert.ok(lire(abîmé).avertissement); assert.equal(abîmé.m.get(CLÉ + '.sauvegarde'), '{x')
  const ancienne = st({ [CLÉ]: JSON.stringify({ version: 1, records: { plage: { temps: 40 } }, stats: { courses: 3 } }) }); const pa = lire(ancienne)
  assert.equal(pa.records.plage.temps, 40); assert.deepEqual(pa.aventure, { trophées: {}, boss: false }); assert.equal(pa.stats.courses, 3)
  let p = lire(st())
  p = appliquerBilan(p, { circuitId: 'plage', meilleurTour: 50, position: 1, date: 'd', mode: 'rapide' }); assert.equal(p.records.plage.temps, 50); assert.deepEqual(p.stats, { courses: 1, victoires: 1, podiums: 1 })
  p = appliquerBilan(p, { circuitId: 'plage', meilleurTour: 55, position: 5, date: 'd', mode: 'rapide' }); assert.equal(p.records.plage.temps, 50); assert.equal(p.stats.courses, 2)
  p = donnerTrophée(donnerTrophée(donnerTrophée(p, 1), 3), 6); assert.deepEqual(p.trophées, { or: 1, argent: 0, bronze: 1 })
  const s = st(); écrire(p, s); assert.deepEqual(lire(s).trophées, p.trophées)
})

test('mode Aventure : trophées par circuit, déblocage dans l\'ordre, boss ; contre-la-montre', () => {
  const ids = ['plage', 'canyon', 'temple', 'lave']; let p = lire(st())
  assert.ok(circuitOuvert(p, ids, 0) && !circuitOuvert(p, ids, 1) && !bossOuvert(p, ids))
  p = appliquerBilan(p, { circuitId: 'plage', position: 2, mode: 'aventure', date: 'd' }); assert.ok(!p.aventure.trophées.plage, 'il faut finir premier')
  for (const id of ids) p = appliquerBilan(p, { circuitId: id, position: 1, mode: 'aventure', date: 'd' })
  assert.ok(circuitOuvert(p, ids, 3) && bossOuvert(p, ids))
  p = appliquerBilan(p, { circuitId: 'lave', position: 1, mode: 'boss', date: 'd' }); assert.ok(p.aventure.boss)
  const c0 = p.stats.courses
  p = appliquerBilan(p, { circuitId: 'canyon', position: 1, mode: 'clm', temps: 120, meilleurTour: 39, date: 'd' }); assert.equal(p.recordsClm.canyon.temps, 120); assert.equal(p.stats.courses, c0, 'le contre-la-montre ne compte pas comme une course')
  p = appliquerBilan(p, { circuitId: 'canyon', position: 1, mode: 'clm', temps: 130, date: 'd' }); assert.equal(p.recordsClm.canyon.temps, 120)
})

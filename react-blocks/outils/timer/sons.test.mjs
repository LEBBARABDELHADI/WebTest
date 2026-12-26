import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { SONNERIES, enWav, entiers, fabriquerSonnerie } from '../../src/lib/timer/sonneries.js'
import { FRÉQUENCE, blanc, filtre, hasard, passeBas } from '../../src/lib/timer/dsp.js'

test('sonneries : audibles, sans saturer, et la boucle ne claque pas', () => {
  assert.deepEqual(SONNERIES, ['gong', 'cloche', 'oiseaux', 'bip'])
  for (const nom of [...SONNERIES, 'inconnue']) {
    const c = fabriquerSonnerie(nom), n = c[0].length; let s = 0, m = 0
    for (const x of c) for (const v of x) { assert.ok(Number.isFinite(v)); s += v * v; m = Math.max(m, Math.abs(v)) }
    assert.equal(c.length, 2); assert.ok(n / FRÉQUENCE >= 1 && n / FRÉQUENCE <= 6, `${nom} dure ${n / FRÉQUENCE} s`)
    assert.ok(m > .4 && m <= .95, `${nom} : crête ${m}`); assert.ok(Math.sqrt(s / 2 / n) > .15, `${nom} : assez fort`)
    for (const x of c) { assert.ok(Math.abs(x[0]) < .06, `${nom} commence doucement`); assert.ok(Math.abs(x[n - 1]) < .06, `${nom} finit doucement`) }
  }
})
test('fichier WAV : en-tête, volume mis dans le son, fondu aux deux bouts', () => {
  const s = entiers([new Float32Array(FRÉQUENCE).fill(.5), new Float32Array(FRÉQUENCE).fill(-2)]), lire = o => { const b = enWav(s, o), d = new DataView(b); return { b, d, v: i => d.getInt16(44 + i * 2, true) } }
  const { b, d, v } = lire(); assert.equal(b.byteLength, 44 + FRÉQUENCE * 4); assert.equal(String.fromCharCode(...new Uint8Array(b, 0, 4)), 'RIFF'); assert.equal(d.getUint32(24, true), FRÉQUENCE); assert.equal(d.getUint16(22, true), 2)
  assert.equal(v(0), 16384); assert.equal(v(1), -32767) // hors limites : borné
  assert.equal(lire({ volume: .5 }).v(0), 8192); assert.equal(lire({ volume: 0 }).v(100), 0)
  const f = lire({ fondu: .1 }); assert.equal(f.v(0), 0); assert.equal(f.v(FRÉQUENCE), 16384); assert.ok(Math.abs(f.v(2 * FRÉQUENCE - 2)) < 20)
  // au croisement, deux copies ensemble gardent la même puissance
  const a = f.v(2 * 1600) / 16384, z = f.v(2 * (FRÉQUENCE - 1 - 1600)) / 16384; assert.ok(Math.abs(a * a + z * z - 1) < .02)
})
test('les filtres bouclent sans couture', () => {
  const y = filtre(blanc(FRÉQUENCE, hasard(1)), passeBas(200)), sauts = []; for (let i = 1; i < y.length; i++) sauts.push(Math.abs(y[i] - y[i - 1]))
  assert.ok(Math.abs(y[0] - y.at(-1)) <= Math.max(...sauts))
})
test('les cinq ambiances sont là, légères', () => {
  for (const n of ['pluie', 'cafe', 'vagues', 'feu', 'foret']) { const t = fs.statSync(new URL(`../../public/sons/${n}.mp3`, import.meta.url)).size; assert.ok(t > 3e5 && t < 8e5, `${n} : ${t} octets`) }
})

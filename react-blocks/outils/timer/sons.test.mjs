import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { SONNERIES, enWav, entiers, fabriquerSonnerie } from '../../src/lib/timer/sonneries.js'
import { FRÉQUENCE, blanc, filtre, hasard, passeBas } from '../../src/lib/timer/dsp.js'
import { AMBIANCES, FINS, MUSIQUES, PHRASES, RÉGLAGES, fichierVoix, lireRéglages, pistesDe, sonsChoisis } from '../../src/lib/timer/catalogue.js'
import { atténuer, cransPour, estMp3, trames } from '../../src/lib/timer/volumeMp3.js'
const dossier = new URL('../../public/sons/', import.meta.url), lire = f => new Uint8Array(fs.readFileSync(new URL(`${f}.mp3`, dossier)))

test('sonneries calculées : audibles, sans saturer, et la boucle ne claque pas', () => {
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
})
test('les filtres bouclent sans couture', () => {
  const y = filtre(blanc(FRÉQUENCE, hasard(1)), passeBas(200)), sauts = []; for (let i = 1; i < y.length; i++) sauts.push(Math.abs(y[i] - y[i - 1]))
  assert.ok(Math.abs(y[0] - y.at(-1)) <= Math.max(...sauts))
})
test('chaque son proposé a son fichier, d\'un poids raisonnable ; et rien ne traîne', () => {
  const attendus = [...MUSIQUES.flatMap(m => pistesDe(m.id)), ...AMBIANCES.filter(a => a.id !== 'silence').map(a => `ambiances/${a.id}`), ...FINS.filter(f => f.phrase).map(f => `fins/${f.id}`), ...Object.keys(PHRASES).flatMap(q => PHRASES[q].map((_, n) => fichierVoix(q, n)))]
  for (const f of attendus) { const o = lire(f); assert.ok(estMp3(o), f); assert.ok(o.length < 5.2e6, `${f} : ${o.length} octets`) }
  const là = ['musiques', 'ambiances', 'fins', 'voix'].flatMap(d => fs.readdirSync(new URL(`${d}/`, dossier)).map(f => `${d}/${f.replace('.mp3', '')}`))
  assert.deepEqual(là.sort(), [...new Set(attendus)].sort())
  for (const f of FINS.filter(f => !f.phrase)) assert.ok(SONNERIES.includes(f.id), f.id)
})
test('« Tous les pianos » joue chaque morceau de piano une fois', () => {
  const tous = pistesDe('pianos'), séparés = ['piano', 'classique', 'satie', 'celebre'].flatMap(pistesDe)
  assert.equal(tous.length, 16); assert.deepEqual([...tous].sort(), séparés.sort())
})
test('volume d\'un MP3 : seuls les gains changent, dans toutes les trames, et le fichier garde sa taille', () => {
  const gains = o => { const l = []; trames(o, (i, { mono }) => { for (let k = 0; k < (mono ? 2 : 4); k++) { const b = (i + 4) * 8 + (mono ? 18 : 20) + k * 59 + 21; let v = 0; for (let q = 0; q < 8; q++) v = v << 1 | (o[(b + q) >> 3] >> (7 - ((b + q) & 7)) & 1); l.push(v) } }); return l }
  for (const f of ['ambiances/pluie', 'fins/piano', 'voix/cinq-1']) {
    const o = lire(f), b = atténuer(o, 4), n = trames(o), a = gains(o), c = gains(b); assert.equal(b.length, o.length); assert.equal(trames(b), n); assert.ok(n > 60, `${f} : ${n} trames`)
    assert.ok(a.every((v, i) => c[i] === Math.max(0, v - 4)), f); assert.ok(a.filter(v => v > 100).length > a.length * .8, `${f} : les gains sont bien lus`)
    let différents = 0; for (let i = 0; i < o.length; i++) if (o[i] !== b[i]) différents++; assert.ok(différents <= a.length * 2)
    assert.deepEqual(atténuer(o, 0), o)
  }
  assert.ok(!estMp3(new TextEncoder().encode('<!doctype html><html lang="fr"><head><meta charset="utf-8">'.repeat(4))), 'une page web n\'est pas un son')
  assert.equal(cransPour(1), 0); assert.equal(cransPour(.5), 6); assert.ok(cransPour(.05) > 25); assert.equal(cransPour(0), 255)
})
test('réglages : anciens choix repris, inconnus ignorés', () => {
  assert.deepEqual(lireRéglages(null), RÉGLAGES); assert.deepEqual(lireRéglages('{'), RÉGLAGES)
  const v = lireRéglages('{"ambiance":"feu","volume":0.8,"cinq":false,"moitié":true,"sonnerie":"gong"}'); assert.deepEqual([v.ambiance, v.volume, v.cinq, v.moitié, v.début, v.sonnerie, v.musique], ['cheminee', .8, false, true, true, 'piano', 'aucune'])
  assert.equal(lireRéglages('{"sonnerie":"cloche"}').sonnerie, 'cloche'); assert.equal(lireRéglages(JSON.stringify({ ...RÉGLAGES, sonnerie: 'gong' })).sonnerie, 'gong')
  assert.equal(lireRéglages('{"version":2,"musique":"zzz","volumeMusique":9}').musique, 'aucune')
  assert.deepEqual(sonsChoisis({ musique: 'piano', ambiance: 'cheminee' }), ['Piano doux', 'Cheminée']); assert.deepEqual(sonsChoisis(RÉGLAGES), [])
})

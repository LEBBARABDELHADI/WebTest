// « LE PALAIS DE LA MÉMOIRE », le troisième film : deux parties valides et légères, sous-titres, chapitres et dates calés, crédits complets, reprise de lecture.
import test from 'node:test'
import assert from 'node:assert/strict'
import { openSync, readSync, closeSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { FILM3, CHAPITRES3, chapitreÀ3, tempsTotal3, datesParSalle, repriseUtile3, lireReprise3, garderReprise3 } from '../../src/lib/livret2026/salle/film3.js'

const lire = f => JSON.parse(readFileSync(new URL(`../../src/lib/livret2026/salle/${f}`, import.meta.url)))
const dossier = new URL('../../public/film3/', import.meta.url), CRÉDITS = lire('credits3.json'), DATES = lire('dates3.json')
// Boîtes de premier niveau d'un MP4, et le contenu de « moov ».
function lireMp4(nom) {
  const u = new URL(nom, dossier), taille = statSync(u).size, f = openSync(u), b = Buffer.alloc(16), boîtes = []
  let p = 0, moov
  while (p < taille) {
    readSync(f, b, 0, 16, p); let n = b.readUInt32BE(0); const type = b.toString('latin1', 4, 8); if (n === 1) n = Number(b.readBigUInt64BE(8)); if (!n) n = taille - p
    boîtes.push(type); if (type === 'moov') { moov = Buffer.alloc(n); readSync(f, moov, 0, n, p) } p += n
  }
  closeSync(f)
  const i = moov.indexOf('mvhd') + 4, v1 = moov[i] === 1, échelle = moov.readUInt32BE(i + (v1 ? 20 : 12)), d = v1 ? Number(moov.readBigUInt64BE(i + 24)) : moov.readUInt32BE(i + 16)
  return { taille, boîtes, moov, secondes: d / échelle }
}
const secondes = t => { const [h, m, x] = t.split(':').map(Number); return h * 3600 + m * 60 + x }
const sousTitres = partie => {
  const texte = readFileSync(new URL(partie.sousTitres, dossier), 'utf8'); assert.ok(texte.startsWith('WEBVTT\n\n'))
  return [...texte.matchAll(/(\d\d:\d\d:\d\d\.\d{3}) --> (\d\d:\d\d:\d\d\.\d{3})[^\n]*\n((?:[^\n]+\n?)+)/g)].map(m => ({ a: secondes(m[1]), b: secondes(m[2]), x: m[3].trim() }))
}

for (const partie of FILM3.parties) for (const [i, image, son] of [[0, 'hvc1', 'mp4a'], [1, 'av01', 'Opus']]) test(`${partie.fichiers[i].nom} : lisible tout de suite, complet, sous la limite de GitHub`, () => {
  const m = lireMp4(partie.fichiers[i].nom)
  assert.ok(m.taille < 99e6 && m.taille > 15e6, `${(m.taille / 1e6).toFixed(1)} Mo`)
  assert.ok(m.boîtes.indexOf('moov') < m.boîtes.indexOf('mdat'), 'l\'index doit être au début, sinon la lecture attend tout le fichier')
  assert.ok(m.moov.includes(image), image); assert.ok(m.moov.includes(son), 'piste son')
  assert.ok(Math.abs(m.secondes - partie.secondes) < .6, `${m.secondes} s`)
  assert.equal(partie.fichiers[i].taille, `${Math.round(m.taille / 1e6)} Mo`)
})
test('le site publié reste sous 1 Go, la limite de GitHub Pages', () => {
  const poids = d => readdirSync(d, { withFileTypes: true }).reduce((s, f) => s + (f.isDirectory() ? poids(new URL(`${f.name}/`, d)) : statSync(new URL(f.name, d)).size), 0)
  const p = poids(new URL('../../public/', import.meta.url)); assert.ok(p < 980e6, `${(p / 1e6).toFixed(0)} Mo dans public, sans compter l'application`)
})
test('affiche et vignettes : une par chapitre', () => {
  for (const f of ['affiche.jpg', ...CHAPITRES3.map((_, i) => `ch${String(i).padStart(2, '0')}.jpg`)]) { const b = readFileSync(new URL(f, dossier)); assert.equal(b.readUInt16BE(0), 0xffd8, f); assert.ok(b.length > 1500 && b.length < 400e3, `${f} : ${b.length}`) }
})
const PAROLES = () => FILM3.parties.map(sousTitres)
test('sous-titres : dans l\'ordre, sans chevauchement, lisibles', () => {
  PAROLES().forEach((C, p) => {
    assert.ok(C.length > 100, `${C.length}`)
    C.forEach((c, i) => { assert.ok(c.b - c.a > .6, c.x); assert.ok(!i || c.a >= C[i - 1].b, c.x); assert.ok(c.x.split('\n').length <= 2 && c.x.split('\n').every(l => l.length <= 50), c.x); assert.ok(c.x.replace(/\s/g, ' ').length / (c.b - c.a) < 26, `trop rapide : ${c.x}`) })
    assert.ok(C.at(-1).b < (p ? CHAPITRES3.at(-1).t + .5 : FILM3.parties[0].secondes), 'aucune parole pendant le générique')
  })
})
test('les dates : plus de cent, dans l\'ordre, et chacune racontée à l\'instant indiqué', () => {
  assert.ok(DATES.length >= 100, `${DATES.length}`); assert.equal(new Set(DATES.map(d => d.d + d.q)).size, DATES.length)
  const C = PAROLES()
  for (const d of DATES) {
    assert.ok(d.p === 0 || d.p === 1); assert.ok(d.t >= 0 && d.t < FILM3.parties[d.p].secondes); assert.ok(d.q && d.page >= 3 && d.page <= 83, d.d)
    assert.ok(C[d.p].some(c => c.b > d.t + .9 && c.a < d.t + 2), `silence à ${d.d}`)
    const dits = C[d.p].filter(c => c.b > d.t - 12 && c.a < d.t + 9).map(c => c.x.replace(/\s/g, ' ')).join(' ')
    // la date affichée est bien celle qu'on entend : l'année, ou le jour et le mois
    const morceaux = [...d.d.matchAll(/\d{3,4}/g)].map(m => m[0]), jour = d.d.replace(/\s*\d{4}$/, '').toLowerCase(); if (!/\d{4}/.test(jour)) morceaux.push(jour)
    assert.ok(/18 000|^Depuis|^1903 et|^1945$/.test(d.d) || morceaux.some(m => m && dits.toLowerCase().includes(m)), `${d.d} : « ${dits} »`)
  }
  const S = datesParSalle(DATES); assert.equal(S.length, 10, 'dix salles'); assert.equal(S.reduce((n, s) => n + s.dates.length, 0), DATES.length, 'aucune date perdue')
  for (const mot of ['476', '1492', '14 juillet 1789', '1848', '18 juin 1940', '4 octobre 1958', '9 mai 1950', '10 octobre 2025']) assert.ok(DATES.some(d => d.d === mot), mot)
})
test('chapitres : dix salles dans l\'ordre', () => {
  CHAPITRES3.forEach((c, i) => { const a = CHAPITRES3[i - 1]; assert.ok(!a || c.p > a.p || c.t > a.t + 5, c.titre); assert.ok(c.t < FILM3.parties[c.p].secondes, c.titre) })
  assert.deepEqual(CHAPITRES3.filter(c => c.num).map(c => c.num), ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']); for (const c of CHAPITRES3) if (c.num) assert.ok(c.sous, c.titre)
  for (const p of [0, 1]) assert.equal(CHAPITRES3.find(c => c.p === p).t, 0)
  CHAPITRES3.forEach((c, i) => assert.equal(chapitreÀ3(c.p, c.t), i, c.titre)); assert.equal(chapitreÀ3(1, 9999), CHAPITRES3.length - 1)
  assert.equal(tempsTotal3(1, 10), FILM3.parties[0].secondes + 10)
  const s = Math.floor(tempsTotal3(2, 0)); assert.equal(FILM3.durée, `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')}`)
})
test('crédits : chaque œuvre, scène, film et musique, et les précisions sur le livret', () => {
  assert.ok(CRÉDITS.precisions.length >= 4); for (const f of CRÉDITS.precisions) { assert.ok(f.quoi); assert.equal(!!f.lien, !!f.source); if (f.lien) assert.match(f.lien, /^https:\/\//) }
  assert.ok(CRÉDITS.oeuvres.length >= 150 && CRÉDITS.muets.length >= 5 && CRÉDITS.films.length >= 6)
  for (const o of CRÉDITS.oeuvres) { assert.ok(o.titre, JSON.stringify(o)); assert.match(o.source, /domaine public|CC0|CC BY|aucune restriction connue/, o.titre); assert.match(o.lien, /^https?:\/\//, o.titre) }
  for (const f of [...CRÉDITS.muets, ...CRÉDITS.films]) { assert.match(f.lien, /^https:\/\//, f.titre); assert.match(f.source, /domaine public/, f.titre) }
  assert.equal(new Set(CRÉDITS.musiques).size, CRÉDITS.musiques.length); for (const d of CRÉDITS.donnees) assert.ok(d.quoi && d.source)
})
test('reprise : la bonne partie, ni les premières secondes, ni la toute fin, ni le générique', () => {
  const générique = CHAPITRES3.at(-1).t
  assert.equal(repriseUtile3(0, 5), null); assert.deepEqual(repriseUtile3(0, 300.8), { p: 0, t: 300 }); assert.deepEqual(repriseUtile3(0, FILM3.parties[0].secondes - 2), { p: 1, t: 0 }); assert.equal(repriseUtile3(1, générique + 1), null); assert.equal(repriseUtile3(2, 40), null); assert.equal(repriseUtile3(0, NaN), null)
  assert.equal(lireReprise3(), null, 'rien ne casse sans stockage')
  const S = new Map(); globalThis.localStorage = { getItem: k => S.get(k) ?? null, setItem: (k, v) => S.set(k, v), removeItem: k => S.delete(k) }
  garderReprise3(0, 300.8); assert.deepEqual(lireReprise3(), { p: 0, t: 300 }); garderReprise3(0, 3); assert.deepEqual(lireReprise3(), { p: 0, t: 300 }, 'rouvrir le film ne perd pas la place'); garderReprise3(1, 120.2); assert.deepEqual(lireReprise3(), { p: 1, t: 120 })
  garderReprise3(1, générique + 1); assert.equal(lireReprise3(), null); S.set('film-palais-memoire-reprise', '{cassé'); assert.equal(lireReprise3(), null); delete globalThis.localStorage
})
test('les deux premiers films n\'ont pas bougé', () => { for (const f of ['film/france-h265.mp4', 'film/france-h264.mp4', 'film2/partie1-h265.mp4', 'film2/partie1-h264.mp4', 'film2/partie2-h265.mp4', 'film2/partie2-h264.mp4']) assert.ok(statSync(new URL(`../${f}`, dossier)).size > 80e6, f) })

// « FRANCE », le film : fichiers vidéo valides et assez légers pour GitHub, sous-titres et chapitres calés, crédits complets, reprise de lecture.
import test from 'node:test'
import assert from 'node:assert/strict'
import { openSync, readSync, readFileSync, statSync } from 'node:fs'
import { FILM, CHAPITRES, chapitreÀ, horloge, repriseUtile, lireReprise, garderReprise } from '../../src/lib/livret2026/salle/film.js'

const dossier = new URL('../../public/film/', import.meta.url)
const CRÉDITS = JSON.parse(readFileSync(new URL('../../src/lib/livret2026/salle/credits.json', import.meta.url)))
// Boîtes de premier niveau d'un MP4, et le contenu de « moov ».
function lireMp4(nom) {
  const u = new URL(nom, dossier), taille = statSync(u).size, f = openSync(u), b = Buffer.alloc(16), boîtes = []
  let p = 0, moov
  while (p < taille) {
    readSync(f, b, 0, 16, p); let n = b.readUInt32BE(0); const type = b.toString('latin1', 4, 8); if (n === 1) n = Number(b.readBigUInt64BE(8)); if (!n) n = taille - p
    boîtes.push(type); if (type === 'moov') { moov = Buffer.alloc(n); readSync(f, moov, 0, n, p) } p += n
  }
  const i = moov.indexOf('mvhd') + 4, v1 = moov[i] === 1, échelle = moov.readUInt32BE(i + (v1 ? 20 : 12)), d = v1 ? Number(moov.readBigUInt64BE(i + 24)) : moov.readUInt32BE(i + 16)
  return { taille, boîtes, moov, secondes: d / échelle }
}
for (const [i, marque] of [[0, 'hvc1'], [1, 'avc1']]) test(`${FILM.fichiers[i].nom} : lisible tout de suite, complet, sous la limite de GitHub`, () => {
  const m = lireMp4(FILM.fichiers[i].nom)
  assert.ok(m.taille < 95e6 && m.taille > 30e6, `${(m.taille / 1e6).toFixed(1)} Mo`)
  assert.ok(m.boîtes.indexOf('moov') < m.boîtes.indexOf('mdat'), 'l\'index doit être au début, sinon la lecture attend tout le fichier')
  assert.ok(m.moov.includes(marque), marque); assert.ok(m.moov.includes('mp4a'), 'piste son')
  assert.ok(Math.abs(m.secondes - FILM.secondes) < .6, `${m.secondes} s`)
  assert.equal(FILM.fichiers[i].taille, `${Math.round(m.taille / 1e6)} Mo`)
})
test('affiche et vignettes : une par chapitre', () => {
  for (const f of ['affiche.jpg', ...CHAPITRES.map((_, i) => `ch${String(i).padStart(2, '0')}.jpg`)]) { const b = readFileSync(new URL(f, dossier)); assert.equal(b.readUInt16BE(0), 0xffd8, f); assert.ok(b.length > 1500 && b.length < 400e3, `${f} : ${b.length}`) }
})
test('sous-titres : dans l\'ordre, sans chevauchement, lisibles', () => {
  const s = t => { const [h, m, x] = t.split(':').map(Number); return h * 3600 + m * 60 + x }
  const texte = readFileSync(new URL('france.vtt', dossier), 'utf8'); assert.ok(texte.startsWith('WEBVTT\n\n'))
  const C = [...texte.matchAll(/(\d\d:\d\d:\d\d\.\d{3}) --> (\d\d:\d\d:\d\d\.\d{3})[^\n]*\n((?:[^\n]+\n?)+)/g)].map(m => ({ a: s(m[1]), b: s(m[2]), x: m[3].trim() }))
  assert.ok(C.length > 120, `${C.length}`)
  C.forEach((c, i) => { assert.ok(c.b - c.a > .6, c.x); assert.ok(!i || c.a >= C[i - 1].b, c.x); assert.ok(c.x.split('\n').length <= 2 && c.x.split('\n').every(l => l.length <= 50), c.x); assert.ok(c.x.replace(/\s/g, ' ').length / (c.b - c.a) < 26, `trop rapide : ${c.x}`) })
  assert.ok(C.at(-1).b < CHAPITRES.at(-1).t, 'aucune parole pendant le générique')
  for (const mot of ['476', '1598', '14 juillet 1789', '18 juin 1940', 'Liberté. Égalité. Fraternité.']) assert.ok(C.some(c => c.x.replace(/\n/g, ' ').includes(mot)) || texte.replace(/\n/g, ' ').includes(mot), mot)
})
test('chapitres et horloge', () => {
  assert.equal(CHAPITRES[0].t, 0); CHAPITRES.forEach((c, i) => assert.ok(!i || c.t > CHAPITRES[i - 1].t + 10)); assert.ok(CHAPITRES.at(-1).t < FILM.secondes)
  assert.equal(chapitreÀ(0), 0); assert.equal(chapitreÀ(32.4), 1); assert.equal(chapitreÀ(300), 6); assert.equal(chapitreÀ(9999), CHAPITRES.length - 1); assert.equal(horloge(692), '11:32'); assert.equal(horloge(65.9), '1:05')
  assert.equal(FILM.durée, horloge(FILM.secondes + .1).replace(':', ' min '))
})
test('crédits : chaque œuvre, film et musique est nommé, avec sa source', () => {
  assert.ok(CRÉDITS.oeuvres.length >= 55 && CRÉDITS.films.length >= 10); assert.equal(new Set(CRÉDITS.musiques).size, 18); assert.match(CRÉDITS.marseillaise, /1904/)
  for (const o of CRÉDITS.oeuvres) { assert.ok(o.titre && o.auteur, JSON.stringify(o)); assert.match(o.source, /domaine public|CC0|aucune restriction connue/) }
  for (const f of CRÉDITS.films) { assert.match(f.lien, /^https:\/\/archive\.org\/details\//); assert.match(f.source, /domaine public/) }
  assert.ok(CRÉDITS.donnees.some(d => /Sentinel-2 cloudless.*EOX.*2016 & 2017.*CC BY 4\.0/.test(d.source)))
})
test('reprise : ni les premières secondes, ni le générique ; rien ne casse sans stockage', () => {
  assert.equal(repriseUtile(5), 0); assert.equal(repriseUtile(252.8), 252); assert.equal(repriseUtile(650), 0); assert.equal(repriseUtile(NaN), 0); assert.equal(lireReprise(), 0)
  const S = new Map(); globalThis.localStorage = { getItem: k => S.get(k) ?? null, setItem: (k, v) => S.set(k, v), removeItem: k => S.delete(k) }
  garderReprise(252.8, 692); assert.equal(lireReprise(), 252); garderReprise(4, 692); assert.equal(lireReprise(), 252, 'rouvrir le film ne perd pas la place'); garderReprise(NaN, NaN); assert.equal(lireReprise(), 252)
  garderReprise(640, 692); assert.equal(lireReprise(), 0); delete globalThis.localStorage
})

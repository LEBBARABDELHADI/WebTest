// « QUINZE SIÈCLES », le second film : deux parties valides et assez légères pour GitHub, sous-titres et chapitres calés, sources et crédits complets, reprise de lecture.
import test from 'node:test'
import assert from 'node:assert/strict'
import { openSync, readSync, closeSync, readFileSync, statSync } from 'node:fs'
import { FILM2, CHAPITRES2, chapitreÀ2, tempsTotal, repriseUtile2, lireReprise2, garderReprise2 } from '../../src/lib/livret2026/salle/film2.js'

const dossier = new URL('../../public/film2/', import.meta.url)
const CRÉDITS = JSON.parse(readFileSync(new URL('../../src/lib/livret2026/salle/credits2.json', import.meta.url)))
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

for (const partie of FILM2.parties) for (const [i, marque] of [[0, 'hvc1'], [1, 'avc1']]) test(`${partie.fichiers[i].nom} : lisible tout de suite, complet, sous la limite de GitHub`, () => {
  const m = lireMp4(partie.fichiers[i].nom)
  assert.ok(m.taille < 99e6 && m.taille > 30e6, `${(m.taille / 1e6).toFixed(1)} Mo`)
  assert.ok(m.boîtes.indexOf('moov') < m.boîtes.indexOf('mdat'), 'l\'index doit être au début, sinon la lecture attend tout le fichier')
  assert.ok(m.moov.includes(marque), marque); assert.ok(m.moov.includes('mp4a'), 'piste son')
  assert.ok(Math.abs(m.secondes - partie.secondes) < .6, `${m.secondes} s`)
  assert.equal(partie.fichiers[i].taille, `${Math.round(m.taille / 1e6)} Mo`)
})
test('affiche et vignettes : une par chapitre', () => {
  for (const f of ['affiche.jpg', ...CHAPITRES2.map((_, i) => `ch${String(i).padStart(2, '0')}.jpg`)]) { const b = readFileSync(new URL(f, dossier)); assert.equal(b.readUInt16BE(0), 0xffd8, f); assert.ok(b.length > 1500 && b.length < 400e3, `${f} : ${b.length}`) }
})
test('sous-titres : dans l\'ordre, sans chevauchement, lisibles, et les grandes dates y sont', () => {
  const TOUT = FILM2.parties.map((partie, p) => {
    const C = sousTitres(partie); assert.ok(C.length > 100, `${C.length}`)
    C.forEach((c, i) => { assert.ok(c.b - c.a > .6, c.x); assert.ok(!i || c.a >= C[i - 1].b, c.x); assert.ok(c.x.split('\n').length <= 2 && c.x.split('\n').every(l => l.length <= 50), c.x); assert.ok(c.x.replace(/\s/g, ' ').length / (c.b - c.a) < 26, `trop rapide : ${c.x}`) })
    assert.ok(C.at(-1).b < CHAPITRES2.findLast(c => c.p === p).t + .5, 'aucune parole pendant l\'entracte ni le générique')
    return C.map(c => c.x.replace(/\s/g, ' ')).join(' ')
  })
  for (const [p, mots] of [[0, ['Clovis', 'Charlemagne', 'à Verdun', '987', '1214', 'Azincourt', 'Jeanne']], [1, ['1789', 'Waterloo', '1848', 'Verdun', '1944', '1958']]]) for (const mot of mots) assert.ok(TOUT[p].includes(mot), `${mot} (partie ${p + 1})`)
})
test('chapitres : quinze époques dans l\'ordre, avec leurs dates', () => {
  CHAPITRES2.forEach((c, i) => { const a = CHAPITRES2[i - 1]; assert.ok(!a || c.p > a.p || c.t > a.t + 5, c.titre); assert.ok(c.t < FILM2.parties[c.p].secondes, c.titre) })
  const N = CHAPITRES2.filter(c => c.num); assert.equal(N.length, 15); for (const c of N) assert.ok(c.sous, c.titre)
  for (const p of [0, 1]) assert.equal(CHAPITRES2.find(c => c.p === p).t, 0)
  CHAPITRES2.forEach((c, i) => assert.equal(chapitreÀ2(c.p, c.t), i, c.titre)); assert.equal(chapitreÀ2(1, 9999), CHAPITRES2.length - 1)
  assert.equal(tempsTotal(1, 10), FILM2.parties[0].secondes + 10)
  const s = Math.floor(tempsTotal(2, 0)); assert.equal(FILM2.durée, `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')}`)
})
test('crédits : les sources des faits, et chaque œuvre, scène, film et musique', () => {
  assert.ok(CRÉDITS.faits.length >= 30); assert.equal(new Set(CRÉDITS.faits.map(f => f.lien)).size, CRÉDITS.faits.length)
  for (const f of CRÉDITS.faits) { assert.ok(f.quoi); assert.match(f.lien, /^https:\/\//) }
  assert.ok(CRÉDITS.oeuvres.length >= 80 && CRÉDITS.muets.length >= 10 && CRÉDITS.films.length >= 8 && CRÉDITS.gravures.titres.length >= 30)
  for (const o of CRÉDITS.oeuvres) { assert.ok(o.titre && o.auteur, JSON.stringify(o)); assert.match(o.source, /domaine public|CC0|CC BY|aucune restriction connue/, o.titre) }
  for (const f of [...CRÉDITS.muets, ...CRÉDITS.films]) { assert.match(f.lien, /^https:\/\/archive\.org\/details\//, f.titre); assert.match(f.source, /domaine public/, f.titre) }
  assert.match(CRÉDITS.gravures.source, /domaine public/); assert.equal(new Set(CRÉDITS.musiques).size, CRÉDITS.musiques.length)
  assert.ok(CRÉDITS.donnees.some(d => /Sentinel-2 cloudless.*EOX.*CC BY 4\.0/.test(d.source)))
})
test('reprise : la bonne partie, ni les premières secondes, ni l\'entracte, ni le générique', () => {
  const entracte = CHAPITRES2.findLast(c => c.p === 0).t, générique = CHAPITRES2.at(-1).t
  assert.equal(repriseUtile2(0, 5), null); assert.deepEqual(repriseUtile2(0, 300.8), { p: 0, t: 300 }); assert.deepEqual(repriseUtile2(0, entracte + 2), { p: 1, t: 0 }); assert.deepEqual(repriseUtile2(1, 0), { p: 1, t: 0 }); assert.equal(repriseUtile2(1, générique + 3), null); assert.equal(repriseUtile2(0, NaN), null); assert.equal(repriseUtile2(7, 100), null)
  assert.equal(lireReprise2(), null, 'rien ne casse sans stockage')
  const S = new Map(); globalThis.localStorage = { getItem: k => S.get(k) ?? null, setItem: (k, v) => S.set(k, v), removeItem: k => S.delete(k) }
  garderReprise2(0, 300.8); assert.deepEqual(lireReprise2(), { p: 0, t: 300 }); garderReprise2(0, 3); assert.deepEqual(lireReprise2(), { p: 0, t: 300 }, 'rouvrir le film ne perd pas la place'); garderReprise2(1, 120.2); assert.deepEqual(lireReprise2(), { p: 1, t: 120 })
  garderReprise2(1, générique + 1); assert.equal(lireReprise2(), null); S.set('film-quinze-siecles-reprise', '{cassé'); assert.equal(lireReprise2(), null); delete globalThis.localStorage
})
test('le premier film n\'a pas bougé', () => { for (const [f, n] of [['france-h265.mp4', 'hvc1'], ['france-h264.mp4', 'avc1']]) assert.ok(statSync(new URL(`../film/${f}`, dossier)).size > 80e6, n) })

// Le son des films du Livret : chaque réplique de l'Immersion a sa voix, à un volume égal, et l'iPhone en mode silencieux ne la coupe pas.
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, statSync } from 'node:fs'
import { toutesLesLignes } from '../../src/lib/livret2026/immersion/scenario.js'
import { VOIX_IMMERSION } from '../../src/lib/livret2026/immersion/voixImmersion.js'
import { garderÉveillé, sonnerCommeUneVidéo, wavMuet } from '../../src/lib/sonTelephone.js'

const dossier = new URL(`../../public/${VOIX_IMMERSION.base}`, import.meta.url)
test('Immersion : une voix enregistrée pour chaque réplique, aucun fichier perdu', () => {
  const V = VOIX_IMMERSION.lignes, clés = toutesLesLignes().map(l => l.clé)
  assert.deepEqual(clés.filter(k => !V[k]), [], 'répliques sans voix')
  assert.deepEqual(Object.keys(V).filter(k => !clés.includes(k)), [], 'voix sans réplique')
  for (const v of Object.values(V)) { const f = new URL(v.f, dossier); assert.ok(existsSync(f) && statSync(f).size > 2000, v.f); assert.ok(v.d > .4 && v.v >= .8 && v.v <= 2.2, `${v.f} : durée ${v.d}, volume ${v.v}`) }
  const connus = new Set(Object.values(V).map(v => v.f)); assert.deepEqual(readdirSync(dossier).filter(f => !connus.has(f)), [], 'fichiers inutiles')
})

// Un téléphone de papier : ce que la page lui demande, dans l'ordre. (Le lecteur muet est gardé d'un essai à l'autre, comme dans l'app.)
let journal = []
function téléphone({ userAgent = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X)', session = true } = {}) {
  const J = journal = [], écoutes = {}, poser = (n, v) => Object.defineProperty(globalThis, n, { value: v, configurable: true, writable: true })
  let type = 'auto'
  poser('navigator', { userAgent, platform: 'iPhone', maxTouchPoints: 5, ...(session ? { audioSession: { get type() { return type }, set type(v) { type = v; J.push(`session ${v}`) } } } : {}) })
  poser('document', { hidden: false, addEventListener: (n, f) => (écoutes[n] ||= new Set()).add(f), removeEventListener: (n, f) => écoutes[n]?.delete(f) })
  poser('Audio', class { setAttribute() {} play() { journal.push('muet joue'); return Promise.resolve() } pause() { journal.push('muet en pause') } })
  return { J, émettre: n => écoutes[n]?.forEach(f => f()), nombre: () => Object.values(écoutes).reduce((n, s) => n + s.size, 0) }
}
test('le film se déclare comme une vidéo, puis rend le téléphone comme il était', () => {
  const t = téléphone(), a = sonnerCommeUneVidéo(), b = sonnerCommeUneVidéo()
  assert.equal(t.J[0], 'session playback'); assert.ok(t.J.includes('muet joue'))
  a(); a(); assert.ok(!t.J.includes('session auto'), 'un autre film joue encore')
  b(); assert.deepEqual(t.J.slice(-2), ['muet en pause', 'session auto'])
})
test('ancien iPhone sans audioSession : le lecteur muet suffit, et s\'arrête quand on quitte la page', () => {
  const t = téléphone({ session: false }), rendre = sonnerCommeUneVidéo()
  assert.ok(t.J.includes('muet joue')); rendre(); assert.equal(t.J.at(-1), 'muet en pause')
})
test('ailleurs que sur iPhone : aucun lecteur en plus', () => {
  const t = téléphone({ userAgent: 'Mozilla/5.0 (Linux; Android 16)', session: false }); sonnerCommeUneVidéo()(); assert.ok(!t.J.includes('muet joue'))
})
test('son endormi par un appel : il repart au retour, seulement si le film tourne', () => {
  const t = téléphone(); let actif = true, reprises = 0
  const ctx = { state: 'interrupted', resume() { reprises++; return Promise.resolve() }, addEventListener() {}, removeEventListener() {} }, arrêter = garderÉveillé(ctx, () => actif)
  t.émettre('visibilitychange'); assert.equal(reprises, 1); t.émettre('touchend'); assert.equal(reprises, 2)
  actif = false; t.émettre('click'); assert.equal(reprises, 2)
  actif = true; document.hidden = true; t.émettre('visibilitychange'); assert.equal(reprises, 2)
  arrêter(); assert.equal(t.nombre(), 0)
})
test('le silence est un WAV valide', () => {
  const o = wavMuet(), v = new DataView(o.buffer); assert.equal(String.fromCharCode(...o.slice(0, 4)), 'RIFF'); assert.equal(v.getUint32(4, true), o.length - 8); assert.equal(v.getUint32(40, true), o.length - 44); assert.ok(o.slice(44).every(x => x === 128))
})

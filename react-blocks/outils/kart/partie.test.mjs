import test from 'node:test'
import assert from 'node:assert/strict'
import { CIRCUITS, créerCircuit } from '../../src/lib/kart/pistes.js'
import { PERSOS, nouveauKart, avancerKart } from '../../src/lib/kart/kart.js'
import { créerPartie, avancerPartie, résultats } from '../../src/lib/kart/partie.js'

const participants = n => Array.from({ length: n }, (_, i) => ({ id: 'k' + i, nom: 'K' + i, perso: PERSOS[i % 6].id, humain: i === n - 1 }))
const course = (id, tours, n = 8, diff = 'normal', graine = 3) => { const P = créerPartie({ circuit: créerCircuit(id), participants: participants(n), tours, difficulté: diff, graine, rangJoueur: 3 }); P.joueur.auto = true; P.joueur.ia = { off: 0, phase: 1, délai: 0, vitesse: 0.97 }; return P }
const ok = P => P.karts.every(k => ['x', 'z', 'y', 'cap', 'u', 'w'].every(c => Number.isFinite(k[c])))

test('les trois circuits sont fermés, avec des éléments posés sur la piste', () => {
  for (const c of CIRCUITS) {
    const C = créerCircuit(c.id); assert.ok(C.L > 900 && C.L < 2200, `${c.id} ${C.L}`)
    assert.ok(C.boîtes.length === 12 && C.turbos.length === 4 && C.fruits.length >= 20)
    for (const b of C.boîtes) { const p = C.piste.projeter(b.x, b.z); assert.ok(Math.abs(p.d) < p.hw, 'boîte sur la route') }
  }
})

test('course complète sur chaque circuit : tout le monde finit, objets utilisés, aucune valeur aberrante', () => {
  for (const c of CIRCUITS) {
    const P = course(c.id, 2); let touchés = 0, objets = 0, boom = 0, i = 0
    for (; i < 60 * 600 && !P.fini; i++) { avancerPartie(P); for (const e of P.événements.splice(0)) { if (e.type === 'touché') touchés++; if (e.type === 'objet') objets++; if (e.type === 'explosion') boom++ } if (i % 600 === 0) assert.ok(ok(P)) }
    assert.ok(P.fini, `${c.id} non terminée`); assert.ok(ok(P))
    const r = résultats(P), temps = P.tCourse / 2
    assert.ok(temps > 25 && temps < 120, `${c.id} : ${temps.toFixed(1)} s par tour`)
    assert.ok(objets > 3, `${c.id} : ${objets} objets utilisés`); assert.ok(r.length === 8 && new Set(r.map(x => x.position)).size === 8)
    console.log(c.id, 'tour', temps.toFixed(1), 's, objets', objets, 'explosions', boom, 'touchés', touchés, 'position joueur', P.joueur.position)
  }
})

test('départ : feux, départ parfait avec le turbo, moteur noyé si on accélère trop tôt', () => {
  const P1 = course('plage', 1); P1.joueur.auto = false
  for (let i = 0; i < 60 * 3.7; i++) avancerPartie(P1, { gaz: 0 }); for (let i = 0; i < 60 * 0.8; i++) avancerPartie(P1, { gaz: 1 })
  assert.ok(P1.feux === 0 && P1.phase === 'course'); assert.ok(P1.joueur.turbo > 0 || P1.joueur.u > 0)
  const P2 = course('plage', 1); P2.joueur.auto = false
  for (let i = 0; i < 60 * 4.1; i++) avancerPartie(P2, { gaz: 1 }); assert.ok(P2.joueur.noyé > 0 || P2.joueur.u < 5, 'moteur noyé')
})

test('dérapage : charge un turbo, qui accélère au relâchement', () => {
  const plat = { projeter: (x, z) => ({ i: 0, s: x, d: 0, hw: 500, y: 0, nx: 0, nz: 1, tx: 1, tz: 0, cap: 0 }) }
  const k = nouveauKart(PERSOS[0], { x: 0, y: 0, z: 0, cap: 0 })
  for (let i = 0; i < 60 * 6; i++) avancerKart(k, { gaz: 1, volant: 0 }, plat); assert.ok(k.u > 30, 'vitesse ' + k.u)
  for (let i = 0; i < 60 * 2.4; i++) avancerKart(k, { gaz: 1, volant: 0.8, dérive: true }, plat); assert.ok(k.dérive !== 0 && k.charge > 1.3, 'charge ' + k.charge)
  const cap0 = k.cap; assert.ok(Math.abs(cap0) > 1, 'le kart a tourné')
  avancerKart(k, { gaz: 1, volant: 0, dérive: false }, plat); assert.ok(k.turbo > 0.5, 'turbo ' + k.turbo)
  const u0 = k.u; for (let i = 0; i < 30; i++) avancerKart(k, { gaz: 1, volant: 0 }, plat); assert.ok(Number.isFinite(k.u) && k.u >= u0 - 1)
})

test('objets : bouclier absorbe, bombe et caisse font un tête-à-queue', () => {
  const P = course('plage', 2); P.phase = 'course'; const [a, b] = P.karts
  a.bouclier = 5; b.x = a.x; b.z = a.z
  P.pièges.push({ type: 'caisse', x: a.x, z: a.z, y: 0, id: 'x', armé: 0 }); avancerPartie(P)
  assert.equal(a.bouclier, 0); assert.equal(a.spin, 0, 'le bouclier a protégé')
  P.pièges.push({ type: 'caisse', x: a.x, z: a.z, y: 0, id: 'x', armé: 0 }); a.invul = 0; b.invul = 5; avancerPartie(P); assert.ok(a.spin > 1, 'touché')
})

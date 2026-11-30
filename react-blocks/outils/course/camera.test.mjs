import test from 'node:test'
import assert from 'node:assert/strict'
import { suivreCap } from '../../src/lib/course/camera.js'
import { normaliserAngle } from '../../src/lib/course/piste.js'

test('caméra de poursuite : converge vers le cap de la voiture, sans retournement au passage de ±π', () => {
  for (const cap of [0, 1, -2.5, 3.1, -3.1, Math.PI, -Math.PI + 0.001]) {
    let vue = cap + 0.3
    for (let i = 0; i < 200; i++) vue = suivreCap(vue, cap, cap, 0.1)
    assert.ok(Math.abs(normaliserAngle(vue - cap)) < 1e-6, `cap ${cap} : vue ${vue}`)
  }
})

test('caméra de poursuite : voiture qui dérape, la vue reste du côté de la voiture (écart ≤ 40 % de l\'angle de dérapage)', () => {
  for (const cap of [3.0, -3.0, 3.14, -3.14, 0.2]) {
    const visée = cap + 0.5          // la vitesse est tournée de 0,5 rad par rapport au cap
    let vue = cap
    for (let i = 0; i < 300; i++) vue = suivreCap(vue, cap, visée, 0.1)
    assert.ok(Math.abs(normaliserAngle(vue - cap) - 0.2) < 1e-6, `cap ${cap} : écart ${normaliserAngle(vue - cap)}`)
  }
})

test('caméra de poursuite : pas de saut d\'une image à l\'autre en tournant à travers ±π', () => {
  let vue = 3.0, plusGrandPas = 0
  for (let a = 3.0; a < 3.0 + 6.4; a += 0.01) {
    const cap = normaliserAngle(a), n = suivreCap(vue, cap, normaliserAngle(a + 0.1), 0.15)
    plusGrandPas = Math.max(plusGrandPas, Math.abs(normaliserAngle(n - vue))); vue = n
  }
  assert.ok(plusGrandPas < 0.1, `plus grand pas ${plusGrandPas}`)
})

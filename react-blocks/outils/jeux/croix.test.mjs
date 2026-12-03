import test from 'node:test'
import assert from 'node:assert/strict'
import { créerCroix, SEUILS } from '../../src/lib/jeux/croix.js'
import { créerEntrées } from '../../src/lib/jeux/entrees.js'

const R = 50

test('croix flottante : zone morte, marche, course à fond, hystérésis', () => {
  const c = créerCroix({ rayon: R })
  assert.equal(c.début(300, 200).dir, 0)
  assert.equal(c.bouger(300 + R * 0.1, 200).dir, 0, 'petit tremblement ignoré')
  assert.equal(c.bouger(300 + R * 0.4, 200).dir, 1)
  assert.equal(c.bouger(300 + R * 0.4, 200).course, false, 'marche, pas course')
  assert.equal(c.bouger(300 + R * 0.2, 200).dir, 1, 'hystérésis : reste en marche entre les deux seuils')
  assert.equal(c.bouger(300 + R * 0.1, 200).dir, 0, 'revient au neutre sous le seuil bas')
  assert.equal(c.bouger(300 + R * 0.9, 200).course, true, 'à fond : course')
  assert.equal(c.bouger(300 + R * 0.75, 200).course, true, 'hystérésis de la course')
  assert.equal(c.bouger(300 + R * 0.6, 200).course, false)
  const f = c.fin(); assert.deepEqual([f.actif, f.dir, f.course], [false, 0, false])
})

test('croix flottante : l\'ancre suit le doigt, changer de sens demande un petit geste', () => {
  const c = créerCroix({ rayon: R })
  c.début(100, 100); c.bouger(100 + R * 3, 100)                        // doigt très loin à droite
  const loin = c.bouger(100 + R * 3, 100)
  assert.ok(Math.abs(loin.dx - 1) < 1e-9 && loin.ax > 100, 'l\'ancre a suivi')
  assert.equal(c.bouger(100 + R * 3 - R * 0.5, 100).dir, 1, 'recul de la moitié du rayon : toujours à droite')
  assert.equal(c.bouger(100 + R * 3 - R * 1.4, 100).dir, -1, 'à peine plus d\'un rayon de recul : gauche')
})

test('croix flottante : course automatique désactivable, mouvement vertical sans effet sur la direction', () => {
  const c = créerCroix({ rayon: R, courseAuto: false }); c.début(0, 0)
  const s = c.bouger(R, 3 * R); assert.equal(s.dir, 1); assert.equal(s.course, false); assert.equal(s.dy, 1)
  c.régler({ courseAuto: true }); assert.equal(c.bouger(R, 0).course, true)
  assert.ok(SEUILS.arrêt < SEUILS.marche && SEUILS.finCourse < SEUILS.course)
})

test('entrées tactiles : la course de la croix s\'ajoute au bouton B sans l\'annuler', () => {
  const e = créerEntrées({ appareil: 'tactile' })
  assert.equal(e.lire().appareil, 'tactile')
  e.toucherTactile('droite', true); e.toucherTactile('courseCroix', true)
  assert.deepEqual([e.lire().droite, e.lire().course], [true, true])
  e.toucherTactile('course', true); e.toucherTactile('course', false)
  assert.equal(e.lire().course, true, 'relâcher B ne coupe pas la course de la croix')
  e.toucherTactile('courseCroix', false); assert.equal(e.lire().course, false)
  e.toucherTactile('courseCroix', true); e.vider(); assert.equal(e.lire().course, false)
})

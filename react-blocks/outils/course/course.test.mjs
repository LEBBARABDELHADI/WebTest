import test from 'node:test'
import assert from 'node:assert/strict'
import { créerPiste, ligneDeCourse } from '../../src/lib/course/piste.js'
import { VOITURES } from '../../src/lib/course/voiture.js'
import { créerCourse, avancerCourse, résultats, formaterTemps } from '../../src/lib/course/course.js'

const piste = créerPiste(), ligne = ligneDeCourse(piste)
function courir(opts, maxSecondes = 600, surPas) {
  const course = créerCourse({ piste, ligne, ...opts })
  const dt = 1 / 120; let n = 0
  while (!course.fini && course.t < maxSecondes) { avancerCourse(course, {}, dt); if (surPas && ++n % 120 === 0) surPas(course) }
  return course
}
const tousDeLaMêmeVoiture = (spec, k = 6) => Array.from({ length: k }, (_, i) => ({ id: `ia${i}`, nom: `IA ${i + 1}`, spec }))

test('un seul pilote IA : plusieurs tours sans jamais sortir de la piste ni toucher le mur, temps réguliers', () => {
  for (const spec of VOITURES) {
    let pireD = 0, murs = 0
    const course = courir({ participants: [{ id: 'solo', spec }], tours: 3, difficulté: 'normal', graine: 3 }, 600, c => {
      const q = c.pilotes[0]; pireD = Math.max(pireD, Math.abs(q.p.d) - q.p.hw)
      murs += c.événements.filter(e => e.type === 'impact').length; c.événements.length = 0
    })
    const q = course.pilotes[0]
    assert.ok(course.fini && q.arrivé, `${spec.id} : n'a pas fini (distance ${q.dist.toFixed(0)} m en ${course.t.toFixed(0)} s)`)
    assert.equal(q.tours.length, 3); assert.equal(q.replacé, 0, `${spec.id} : remis en piste ${q.replacé} fois`)
    assert.ok(pireD < 1, `${spec.id} : s'éloigne de ${pireD.toFixed(1)} m du bord`); assert.equal(murs, 0, `${spec.id} : ${murs} chocs`)
    const t = q.tours; const moy = t.reduce((a, b) => a + b, 0) / t.length
    assert.ok(moy > 75 && moy < 125, `${spec.id} : tour moyen ${formaterTemps(moy)}`)
    assert.ok(Math.max(...t) - Math.min(...t) < 4, `${spec.id} : tours irréguliers ${t.map(x => x.toFixed(1))}`)
    console.log(`  ${spec.nom.padEnd(11)} tour moyen ${formaterTemps(moy)}  meilleur ${formaterTemps(q.meilleur)}`)
  }
})

test('course complète à 8 : tous finissent, classement cohérent, aucune valeur aberrante', () => {
  const participants = VOITURES.flatMap((spec, i) => [{ id: `${spec.id}-a`, spec }, { id: `${spec.id}-b`, spec }])
  const course = courir({ participants, tours: 3, difficulté: 'normal', graine: 11 }, 500)
  assert.ok(course.fini); const res = résultats(course)
  assert.equal(res.length, 8); assert.ok(res.every(r => r.arrivé), 'tous ont fini')
  for (let i = 1; i < res.length; i++) assert.ok(res[i].temps >= res[i - 1].temps, 'classement croissant')
  assert.deepEqual(res.map(r => r.position), [1, 2, 3, 4, 5, 6, 7, 8])
  for (const q of course.pilotes) { const c = q.voiture; assert.ok(['x', 'z', 'cap', 'u', 'v', 'r'].every(k => Number.isFinite(c[k])), q.id); assert.ok(q.replacé <= 3, `${q.id} remis en piste ${q.replacé} fois`) }
  console.log('  classement :', res.map(r => `${r.position}.${r.id}`).join(' '), ' vainqueur', formaterTemps(res[0].temps), ' dernier', formaterTemps(res[7].temps))
})

test('même graine, même course (déterminisme) ; autre graine, autre déroulement', () => {
  const participants = VOITURES.map(spec => ({ id: spec.id, spec }))
  const a = courir({ participants, tours: 2, graine: 5 }, 300), b = courir({ participants, tours: 2, graine: 5 }, 300), c = courir({ participants, tours: 2, graine: 6 }, 300)
  assert.deepEqual(résultats(a).map(r => [r.id, r.temps]), résultats(b).map(r => [r.id, r.temps]))
  assert.notDeepEqual(résultats(a).map(r => r.id + r.temps), résultats(c).map(r => r.id + r.temps))
})

test('les feux : 5 feux puis départ, personne ne bouge avant, les tours démarrent à la ligne', () => {
  const course = créerCourse({ piste, ligne, participants: VOITURES.map(spec => ({ id: spec.id, spec })), tours: 1, graine: 2 })
  let feux = []
  for (let i = 0; i < 120 * 5.9; i++) { avancerCourse(course); for (const e of course.événements.splice(0)) if (e.type === 'feu') feux.push(e.n) }
  assert.deepEqual(feux, [1, 2, 3, 4, 5]); assert.equal(course.phase, 'grille'); assert.ok(course.pilotes.every(q => Math.abs(q.voiture.u) < 0.01), 'immobiles avant le départ')
  let départ = false; for (let i = 0; i < 120 * 0.3; i++) { avancerCourse(course); if (course.événements.splice(0).some(e => e.type === 'départ')) départ = true }
  assert.ok(départ && course.phase === 'course')
  assert.ok(course.pilotes.every(q => q.dist < 0), 'les voitures sont encore avant la ligne')
})

test('collisions : deux voitures qui se touchent ne se traversent pas et ne partent pas à l\'infini', () => {
  const participants = VOITURES.map(spec => ({ id: spec.id, spec }))
  const course = créerCourse({ piste, ligne, participants, tours: 1, graine: 4 })
  // on place deux voitures l'une contre l'autre, la première lancée sur la seconde
  const [A, B] = course.pilotes; const g = piste.grille(0)
  A.voiture.x = g.x; A.voiture.z = g.z; A.voiture.cap = g.cap; A.voiture.u = 30
  B.voiture.x = g.x + Math.cos(g.cap) * 4.2; B.voiture.z = g.z - Math.sin(g.cap) * 4.2; B.voiture.cap = g.cap; B.voiture.u = 5
  course.phase = 'course'; let chocs = 0
  for (let i = 0; i < 120 * 2; i++) { avancerCourse(course); chocs += course.événements.splice(0).filter(e => e.type === 'impact').length }
  assert.ok(chocs > 0, 'il y a eu un choc')
  for (const q of [A, B]) assert.ok(Math.abs(q.voiture.u) < 80 && Number.isFinite(q.voiture.x), 'pas d\'explosion')
  assert.ok(Math.hypot(A.voiture.x - B.voiture.x, A.voiture.z - B.voiture.z) > 2, 'plus de recouvrement complet')
})

test('niveaux de difficulté : le difficile est plus rapide que le facile', () => {
  const spec = VOITURES[0], t = {}
  for (const d of ['facile', 'normal', 'difficile']) { const c = courir({ participants: [{ id: 'x', spec }], tours: 2, difficulté: d, graine: 3 }, 300); t[d] = c.pilotes[0].tempsArrivée }
  assert.ok(t.facile > t.normal && t.normal > t.difficile, JSON.stringify(t))
})

test('remise en piste : une voiture immobile hors piste est replacée, le joueur peut la demander', () => {
  const course = créerCourse({ piste, ligne, participants: [{ id: 'h', spec: VOITURES[0], humain: true }], tours: 1, graine: 1 })
  course.phase = 'course'
  const q = course.pilotes[0]; q.voiture.x += 3; for (let i = 0; i < 60; i++) avancerCourse(course, { replacer: false })
  avancerCourse(course, { replacer: true }); assert.equal(q.replacé, 1); assert.ok(Math.abs(q.p.d) < 0.5, 'au milieu de la piste')
  for (let i = 0; i < 120 * 6; i++) avancerCourse(course, {}); assert.ok(q.replacé >= 2, 'immobile trop longtemps : replacée')
})

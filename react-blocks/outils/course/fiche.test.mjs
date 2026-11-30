import test from 'node:test'
import assert from 'node:assert/strict'
import { VOITURES } from '../../src/lib/course/voiture.js'
import { fiche, barres } from '../../src/lib/course/fiche.js'

test('fiche technique : valeurs mesurées crédibles pour les quatre voitures', () => {
  for (const v of VOITURES) {
    const f = fiche(v)
    assert.ok(f.vitesseMax > 240 && f.vitesseMax < 350, `${v.id} vitesse de pointe ${f.vitesseMax}`)
    assert.ok(f.t0100 > 2.6 && f.t0100 < 6, `${v.id} 0-100 en ${f.t0100}`)
    assert.ok(f.t0200 > f.t0100 && f.t0200 < 22, `${v.id} 0-200 en ${f.t0200}`)
    assert.ok(f.freinage100 > 25 && f.freinage100 < 46, `${v.id} freinage ${f.freinage100}`)
    assert.ok(f.puissanceCh > 250 && f.puissanceCh < 700 && f.couple > 300, `${v.id} puissance ${f.puissanceCh} ch`)
    assert.ok(f.tenue100 > 0.9 && f.tenue200 >= f.tenue100 - 1e-9, `${v.id} tenue de route`)
  }
})

test('fiche technique : la supercar domine, la fiche est mémorisée', () => {
  const o = fiche(VOITURES.find(v => v.id === 'orion')), t = fiche(VOITURES.find(v => v.id === 'taurus')), a = fiche(VOITURES.find(v => v.id === 'aster'))
  assert.ok(o.t0100 < t.t0100 && o.t0100 < a.t0100 && o.vitesseMax > a.vitesseMax && o.freinage100 < t.freinage100)
  assert.ok(o.tenue200 > a.tenue200 + 0.3, 'l\'appui aérodynamique augmente la tenue à haute vitesse')
  assert.equal(fiche(VOITURES[0]), fiche(VOITURES[0]), 'même objet renvoyé')
})

test('barres : quatre barres entre 0 et 1, classées dans le bon sens', () => {
  for (const v of VOITURES) {
    const b = barres(fiche(v)); assert.equal(b.length, 4)
    for (const x of b) { assert.ok(x.valeur >= 0.04 && x.valeur <= 1, `${v.id} ${x.id} ${x.valeur}`); assert.ok(typeof x.texte === 'string' && x.texte.length > 3) }
  }
  const bo = barres(fiche(VOITURES.find(v => v.id === 'orion'))), bt = barres(fiche(VOITURES.find(v => v.id === 'taurus')))
  for (let i = 0; i < 4; i++) assert.ok(bo[i].valeur >= bt[i].valeur, `Orion ≥ Taurus pour ${bo[i].id}`)
})

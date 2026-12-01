import test from 'node:test'
import assert from 'node:assert/strict'
import { MORCEAUX, compiler, accord, midi } from '../../src/lib/kart/musique.js'
import { PERSOS, BOSS } from '../../src/lib/kart/kart.js'
import { CIRCUITS } from '../../src/lib/kart/pistes.js'

test('musiques : un morceau par circuit et pour le boss, mesures complètes, notes et accords valides', () => {
  for (const c of CIRCUITS) assert.ok(MORCEAUX[c.id], 'morceau pour ' + c.id)
  assert.ok(MORCEAUX.boss && MORCEAUX.boss.tempo > MORCEAUX.lave.tempo)
  for (const [nom, S] of Object.entries(MORCEAUX)) {
    assert.ok(S.tempo >= 120 && S.tempo <= 190, nom)
    for (const [inst, motif] of Object.entries(S.batterie)) assert.equal(motif.length, 16, `${nom} : batterie ${inst}`)
    assert.equal(S.motifBasse.length, 16, nom + ' basse'); assert.equal(S.motifAccomp.length, 16, nom + ' accompagnement')
    for (const n of S.ordre) assert.ok(S.sections[n], `${nom} : section ${n}`)
    for (const [sn, sec] of Object.entries(S.sections)) {
      for (const a of sec.accords) assert.doesNotThrow(() => accord(a), `${nom}/${sn} : accord ${a}`)
      const mel = compiler(sec.mélodie)
      if (mel) { assert.equal(mel.mesures, sec.accords.length, `${nom}/${sn} : autant de mesures de mélodie que d'accords`); for (const n of mel.notes.filter(Boolean)) assert.ok(n.m >= midi('C4') && n.m <= midi('C7') && n.d >= 2, `${nom}/${sn} : note ${n.m}`) }
    }
  }
})

test('pilotes 3D : chaque personnage se construit et prend toutes ses expressions', async () => {
  const { créerPilote3D, expressionKart } = await import('../../src/lib/kart/persos3d.js')
  for (const p of [...PERSOS, BOSS]) {
    const pil = créerPilote3D(p); let n = 0; pil.groupe.traverse(o => { if (o.isMesh) n++ })
    assert.ok(n >= 6, `${p.id} : ${n} maillages`); assert.equal(pil.bras.length, 2)
    for (const expression of ['normal', 'turbo', 'peur', 'saut', 'joie', 'triste']) { pil.animer({ t: 1.3, volant: 0.6, dérive: 1, expression }); assert.ok(Number.isFinite(pil.tête.rotation.y) && Number.isFinite(pil.bouche.scale.y)) }
  }
  assert.equal(expressionKart({ arrivé: true, position: 2 }), 'joie'); assert.equal(expressionKart({ arrivé: true, position: 5 }), 'triste')
  assert.equal(expressionKart({ spin: 1 }), 'peur'); assert.equal(expressionKart({ spin: 0, tnt: 0, réserve: 1 }), 'turbo')
})

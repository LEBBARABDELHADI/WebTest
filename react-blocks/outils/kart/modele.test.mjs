import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { animationParDéfaut, créerPilotePerso } from '../../src/lib/kart/modele.js'

// personnage « à squelette » comme beaucoup d'exports : maillage en centimètres sous une armature tournée et mise à l'échelle 0,01,
// une marche qui fait avancer le bassin (mouvement de racine) et une attente
function personnage() {
  const scène = new THREE.Group(), armature = new THREE.Group(); armature.name = 'Armature'; armature.scale.setScalar(0.01); armature.rotation.x = Math.PI / 2
  const bassin = new THREE.Bone(); bassin.name = 'bassin'; bassin.position.z = -90                          // armature tournée : -z local = haut de la scène
  const dos = new THREE.Bone(); dos.name = 'dos'; dos.position.z = -60; bassin.add(dos)
  const géo = new THREE.CylinderGeometry(20, 20, 180, 8, 6); géo.translate(0, 90, 0); géo.rotateX(-Math.PI / 2)  // de z = 0 à z = -180 (local)
  const pos = géo.attributes.position, idx = [], poids = []
  for (let i = 0; i < pos.count; i++) { idx.push(-pos.getZ(i) < 120 ? 0 : 1, 0, 0, 0); poids.push(1, 0, 0, 0) }
  géo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(idx, 4)); géo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(poids, 4))
  const peau = new THREE.SkinnedMesh(géo, new THREE.MeshStandardMaterial()); peau.name = 'peau'
  armature.add(bassin, peau); scène.add(armature); scène.updateMatrixWorld(true); peau.bind(new THREE.Skeleton([bassin, dos]))
  const marche = new THREE.AnimationClip('Walk', 1, [new THREE.VectorKeyframeTrack('bassin.position', [0, 0.5, 1], [0, 0, -90, 0, 125, -95, 0, 250, -90])])
  const attente = new THREE.AnimationClip('Idle', 2, [new THREE.QuaternionKeyframeTrack('dos.quaternion', [0, 2], [0, 0, 0, 1, 0, 0, 0, 1])])
  return { scène, animations: [marche, attente], triangles: 0 }
}
// boîte des sommets réellement affichés (os appliqués)
function boîte(objet) {
  objet.updateMatrixWorld(true); const b = new THREE.Box3(), v = new THREE.Vector3()
  objet.traverse(o => { if (o.isMesh) for (let i = 0; i < o.geometry.attributes.position.count; i++) b.expandByPoint(o.getVertexPosition(i, v).applyMatrix4(o.matrixWorld)) })
  return b
}

test('modèle personnel : animation par défaut assise ou d\'attente, jamais une marche si autre chose existe', () => {
  const a = noms => noms.map(name => ({ name }))
  assert.equal(animationParDéfaut(a(['Walk', 'Run', 'Idle'])), 'Idle')
  assert.equal(animationParDéfaut(a(['Idle', 'Sitting_Idle'])), 'Sitting_Idle')
  assert.equal(animationParDéfaut(a(['mixamo.com|Walking', 'Wave'])), 'Wave')
  assert.equal(animationParDéfaut(a(['Transition', 'Position'])), 'Transition')   // « sit » dans un mot ne compte pas
  assert.equal(animationParDéfaut(a(['Run'])), 'Run')
  assert.equal(animationParDéfaut([]), '')
})

test('modèle personnel à squelette : taille normalisée, pilote sur place même avec une marche, animation au choix ou aucune', () => {
  const modèle = personnage()
  for (const taille of [1, 0.5]) {
    const pil = créerPilotePerso(modèle, { taille }), b = boîte(pil.groupe)
    assert.ok(Math.abs(b.max.y - b.min.y - 1.85 * taille) < 0.02, `hauteur ${(b.max.y - b.min.y).toFixed(3)} pour la taille ${taille}`)
    assert.ok(Math.abs(b.min.y + 0.5) < 0.02, 'les pieds au niveau prévu sous le siège')
  }
  // marche choisie : le bassin ne quitte pas le kart (déplacement horizontal figé), le mouvement vertical est gardé
  const pil = créerPilotePerso(modèle, { animation: 'Walk' }), départ = boîte(pil.groupe).getCenter(new THREE.Vector3())
  let maxHorizontal = 0, maxVertical = 0
  for (let t = 0.05; t <= 0.95; t += 0.05) {
    pil.animer({ t }); const c = boîte(pil.groupe).getCenter(new THREE.Vector3())
    maxHorizontal = Math.max(maxHorizontal, Math.hypot(c.x - départ.x, c.z - départ.z)); maxVertical = Math.max(maxVertical, Math.abs(c.y - départ.y))
  }
  assert.ok(maxHorizontal < 0.01, `déplacement horizontal ${maxHorizontal.toFixed(3)} m`)
  assert.ok(maxVertical > 0.02, 'le balancement vertical de la marche est conservé')
  // le clip d'origine n'est pas modifié (il sert à l'aperçu et à la course)
  assert.equal(modèle.animations[0].tracks[0].values[4], 125)
  // aucune animation : le personnage ne bouge pas
  const fixe = créerPilotePerso(modèle, { animation: '' }), avant = boîte(fixe.groupe).getCenter(new THREE.Vector3()); fixe.animer({ t: 0.5 })
  assert.ok(boîte(fixe.groupe).getCenter(new THREE.Vector3()).distanceTo(avant) < 1e-6)
})

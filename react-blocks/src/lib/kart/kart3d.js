// Karts et pilotes en 3D, dessinés par code : châssis arrondi, grosses roues, moteur apparent, pilote aux formes simples selon l'espèce. Repère : x vers l'avant, y vers le haut.
import { THREE } from '../course/geo3d.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const lisse = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.15, ...o })

export function créerKart3D(perso) {
  const racine = new THREE.Group(), caisse = new THREE.Group(); racine.add(caisse)
  const mK = lisse(perso.kart, { roughness: 0.3, metalness: 0.25 }), mC = lisse(perso.corps, { roughness: 0.65 }), mN = lisse(0x15161a, { roughness: 0.8 }), mM = lisse(0xc8ccd2, { metalness: 0.9, roughness: 0.25 })
  const ajoute = (g, m, x, y, z, parent = caisse) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o }
  // châssis : plancher, capot avant arrondi, bavettes, aileron arrière
  ajoute(new RoundedBoxGeometry(2.7, 0.35, 1.5, 3, 0.12), mK, 0, 0.45, 0)
  ajoute(new RoundedBoxGeometry(1.1, 0.4, 1.2, 3, 0.15), mK, 1.1, 0.7, 0)
  const nez = ajoute(new THREE.ConeGeometry(0.55, 0.9, 12), mK, 1.75, 0.55, 0); nez.rotation.z = -Math.PI / 2
  ajoute(new RoundedBoxGeometry(0.7, 0.9, 1.3, 3, 0.1), mN, -1.15, 0.95, 0)
  for (const z of [-0.45, 0.45]) { const t = ajoute(new THREE.CylinderGeometry(0.1, 0.12, 0.7, 10), mM, -1.6, 0.8, z); t.rotation.z = Math.PI / 2 }
  ajoute(new RoundedBoxGeometry(0.25, 0.1, 1.9, 2, 0.04), mK, -1.45, 1.55, 0)
  for (const z of [-0.8, 0.8]) ajoute(new THREE.BoxGeometry(0.2, 0.55, 0.08), mK, -1.45, 1.3, z)
  ajoute(new RoundedBoxGeometry(0.7, 0.2, 0.9, 2, 0.08), mN, -0.25, 0.7, 0)       // assise
  // roues : pneu, jante
  const roues = []
  for (const [x, z, av] of [[1.2, 0.95, true], [1.2, -0.95, true], [-1.15, 1.0, false], [-1.15, -1.0, false]]) {
    const r = av ? 0.42 : 0.52, piv = new THREE.Group(); piv.position.set(x, r, z); caisse.add(piv)
    const tourne = new THREE.Group(); piv.add(tourne)
    const pneu = new THREE.Mesh(new THREE.CylinderGeometry(r, r, av ? 0.5 : 0.7, 20), mN); pneu.rotation.x = Math.PI / 2; pneu.castShadow = true; tourne.add(pneu)
    const jante = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, av ? 0.52 : 0.72, 12), mM); jante.rotation.x = Math.PI / 2; tourne.add(jante)
    const rayon = new THREE.Mesh(new THREE.BoxGeometry(r * 0.9, 0.06, 0.8), mN); tourne.add(rayon)
    roues.push({ piv, tourne, avant: av })
  }
  // pilote selon l'espèce
  const pilote = new THREE.Group(); pilote.position.set(-0.25, 1.0, 0); caisse.add(pilote)
  ajoute(new THREE.SphereGeometry(0.5, 16, 12), mC, 0, 0.3, 0, pilote).scale.set(0.95, 1.1, 1)
  const tête = new THREE.Group(); tête.position.set(0.05, 1.05, 0); pilote.add(tête)
  ajoute(new THREE.SphereGeometry(0.5, 18, 14), mC, 0, 0, 0, tête)
  for (const z of [-0.2, 0.2]) { ajoute(new THREE.SphereGeometry(0.15, 10, 8), lisse(0xffffff, { roughness: 0.2 }), 0.42, 0.1, z, tête); ajoute(new THREE.SphereGeometry(0.07, 8, 6), mN, 0.55, 0.1, z, tête) }
  const bec = (c, l = 0.35) => { const b = ajoute(new THREE.ConeGeometry(0.15, l, 8), lisse(c), 0.62, -0.08, 0, tête); b.rotation.z = -Math.PI / 2 }
  const oreille = (x, z, r, c = perso.corps) => ajoute(new THREE.SphereGeometry(r, 8, 6), lisse(c), x, 0.5, z, tête)
  switch (perso.espèce) {
    case 'lézard': for (let i = 0; i < 4; i++) { const c = ajoute(new THREE.ConeGeometry(0.12, 0.3, 4), lisse(0xf2c84a), -0.2 - i * 0.12, 0.5 - i * 0.05, 0, tête); c.rotation.z = 0.3 } bec(0x2f9a4a, 0.25); break
    case 'pingouin': bec(0xff9a2a, 0.3); ajoute(new THREE.SphereGeometry(0.35, 12, 10), lisse(0xf4f4f4), 0.22, -0.05, 0, tête).scale.set(0.7, 0.9, 1.1); break
    case 'robot': { ajoute(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 6), mM, 0, 0.7, 0, tête); ajoute(new THREE.SphereGeometry(0.09, 8, 6), lisse(0xff3a3a, { emissive: 0xaa1010 }), 0, 0.98, 0, tête); ajoute(new THREE.BoxGeometry(0.9, 0.8, 0.9), mC, 0, 0, 0, tête).scale.set(1, 1, 1); break }
    case 'chouette': bec(0xffb02a, 0.22); oreille(-0.05, -0.32, 0.14); oreille(-0.05, 0.32, 0.14); break
    case 'ours': oreille(0, -0.38, 0.2); oreille(0, 0.38, 0.2); ajoute(new THREE.SphereGeometry(0.22, 10, 8), lisse(0xd8b88a), 0.4, -0.15, 0, tête); break
    case 'grenouille': ajoute(new THREE.SphereGeometry(0.2, 8, 6), mC, 0.2, 0.5, -0.28, tête); ajoute(new THREE.SphereGeometry(0.2, 8, 6), mC, 0.2, 0.5, 0.28, tête); break
    default: break
  }
  // casque et volant
  const cas = ajoute(new THREE.SphereGeometry(0.53, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.45), lisse(perso.kart, { roughness: 0.25 }), 0, 0.05, 0, tête); cas.rotation.x = 0.1
  const volant = ajoute(new THREE.TorusGeometry(0.28, 0.05, 6, 14), mN, 0.75, 1.15, 0); volant.rotation.y = Math.PI / 2; volant.rotation.x = 0.4
  // effets : flammes de turbo, bulle de bouclier, ombre
  const flammeMat = new THREE.MeshBasicMaterial({ color: 0xffa02a, transparent: true, opacity: 0.9 })
  const flammes = [-0.45, 0.45].map(z => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.3, 2.4, 8), flammeMat); f.rotation.z = Math.PI / 2; f.position.set(-2.9, 0.8, z); f.visible = false; caisse.add(f); return f })
  const bulle = new THREE.Mesh(new THREE.SphereGeometry(2.3, 20, 14), new THREE.MeshBasicMaterial({ color: 0x66e0ff, transparent: true, opacity: 0.28, depthWrite: false })); bulle.position.y = 1.1; bulle.visible = false; racine.add(bulle)
  const ombre = new THREE.Mesh(new THREE.CircleGeometry(1.9, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); ombre.rotation.x = -Math.PI / 2; ombre.position.y = 0.04; racine.add(ombre)
  racine.scale.setScalar(0.95)
  return { groupe: racine, caisse, roues, tête, flammes, flammeMat, bulle, volant }
}

// place le kart : position, cap, assiette de la route, roulis de dérapage, saut, tête-à-queue, roues
export function animerKart3D(o, k, t) {
  const g = o.groupe; g.position.set(k.x, k.y, k.z); g.rotation.order = 'YZX'
  const pente = k.pente || 0
  g.rotation.set(0, k.cap + k.giration, 0); g.rotation.z = pente
  o.caisse.rotation.x = -(k.dérive ? 0.16 * k.dérive : 0) + (k.spin > 0 ? 0.1 * Math.sin(t * 20) : 0)
  o.caisse.rotation.y = k.dérive ? 0.3 * k.dérive : 0
  o.caisse.position.y = k.saut > 0 ? Math.sin((k.saut / 0.22) * Math.PI) * 0.5 : 0
  const rot = k.u * t * 0.9
  for (const r of o.roues) { r.tourne.rotation.z = -rot; if (r.avant) r.piv.rotation.y = k.volant * 0.45 }
  o.tête.rotation.y = -k.volant * 0.35
  const tb = k.turbo > 0
  for (const f of o.flammes) { f.visible = tb; if (tb) { f.scale.set(1 + Math.random() * 0.6, 1 + Math.random() * 0.3, 1); } }
  o.flammeMat.color.setHex(k.puissance > 1.45 ? 0xff3a1a : 0xffa02a)
  o.bulle.visible = k.bouclier > 0; o.bulle.rotation.y = t
  g.visible = true
}

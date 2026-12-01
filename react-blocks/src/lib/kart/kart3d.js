// Karts et pilotes en 3D, dessinés par code dans le style des jeux de kart des années 1990 : châssis bas, grosses roues arrière,
// moteur et pots d'échappement apparents, pilote à grosse tête (six animaux originaux et le boss). Repère : x vers l'avant, y vers le haut.
// Les pièces fixes sont fusionnées en quelques maillages colorés par sommets (peu d'appels de dessin, même avec 8 karts).
import { THREE, texture, mergeGeometries } from '../course/geo3d.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

let communs = null
function matériaux() {
  if (communs) return communs
  communs = {
    peint: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.18 }),
    mat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.05 }),
    flamme: new THREE.MeshBasicMaterial({ color: 0xff8a1a, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }),
    flammeCœur: new THREE.MeshBasicMaterial({ color: 0xfff2a0, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }),
    bulle: new THREE.MeshBasicMaterial({ color: 0x5ad8ff, transparent: true, opacity: 0.26, depthWrite: false, blending: THREE.AdditiveBlending }),
    ombre: new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    tnt: new THREE.MeshStandardMaterial({ map: texture(128, 128, (g, l, h) => { g.fillStyle = '#d8281a'; g.fillRect(0, 0, l, h); g.fillStyle = '#ffd040'; g.fillRect(0, 0, l, 14); g.fillRect(0, h - 14, l, 14); g.fillStyle = '#ffe6a0'; g.font = 'bold 50px "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TNT', l / 2, h / 2 + 3); g.strokeStyle = '#6a1008'; g.lineWidth = 6; g.strokeRect(3, 3, l - 6, h - 6) }), roughness: 0.6 }),
    nitro: new THREE.MeshStandardMaterial({ map: texture(128, 128, (g, l, h) => { g.fillStyle = '#2ab83a'; g.fillRect(0, 0, l, h); g.strokeStyle = '#0a4a10'; g.lineWidth = 8; g.strokeRect(4, 4, l - 8, h - 8); g.beginPath(); g.moveTo(10, 10); g.lineTo(l - 10, h - 10); g.moveTo(l - 10, 10); g.lineTo(10, h - 10); g.stroke(); g.fillStyle = '#d8ffd0'; g.font = 'bold 34px "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NITRO', l / 2, h / 2) }), emissive: 0x1a8a20, emissiveIntensity: 0.4, roughness: 0.6 }),
  }
  return communs
}

// Lot de pièces colorées par sommets → une seule géométrie
function créerLot() {
  const géos = []
  return {
    ajouter(g, couleur, x = 0, y = 0, z = 0, { rx = 0, ry = 0, rz = 0, s = null } = {}) {
      const q = (g.index ? g.toNonIndexed() : g.clone())
      for (const n of Object.keys(q.attributes)) if (!['position', 'normal'].includes(n)) q.deleteAttribute(n)
      const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'XYZ')), s ? new THREE.Vector3(...s) : new THREE.Vector3(1, 1, 1))
      q.applyMatrix4(m)
      const c = new THREE.Color(couleur), nb = q.attributes.position.count, a = new Float32Array(nb * 3)
      for (let i = 0; i < nb; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b }
      q.setAttribute('color', new THREE.BufferAttribute(a, 3)); géos.push(q)
    },
    géométrie() { return mergeGeometries(géos, false) },
  }
}

// Tête du pilote selon l'espèce (le visage regarde vers +x)
function tête(lot, p) {
  const c = p.corps, blanc = 0xffffff, noir = 0x111114
  const yeux = (x, y, z, r = 0.2, iris = noir) => { for (const s of [-1, 1]) { lot.ajouter(new THREE.SphereGeometry(r, 14, 10), blanc, x, y, s * z); lot.ajouter(new THREE.SphereGeometry(r * 0.5, 10, 8), iris, x + r * 0.62, y + 0.02, s * z) } }
  switch (p.espèce) {
    case 'lézard':
      lot.ajouter(new THREE.SphereGeometry(0.58, 18, 14), c, 0, 0, 0, { s: [1.25, 0.95, 1] }); lot.ajouter(new THREE.SphereGeometry(0.34, 14, 10), c, 0.55, -0.18, 0, { s: [1.2, 0.75, 1.1] })
      for (let i = 0; i < 5; i++) lot.ajouter(new THREE.ConeGeometry(0.11, 0.38, 5), 0xffc83a, 0.25 - i * 0.2, 0.55 - i * 0.04, 0, { rz: 0.35 })
      yeux(0.38, 0.22, 0.26, 0.2); lot.ajouter(new THREE.BoxGeometry(0.4, 0.05, 0.5), 0x8a1a1a, 0.78, -0.3, 0); break
    case 'pingouin':
      lot.ajouter(new THREE.SphereGeometry(0.6, 18, 14), c, 0, 0, 0); lot.ajouter(new THREE.SphereGeometry(0.47, 16, 12), blanc, 0.22, -0.06, 0, { s: [0.75, 0.95, 1.1] })
      lot.ajouter(new THREE.ConeGeometry(0.16, 0.45, 8), 0xff9a2a, 0.75, -0.08, 0, { rz: -Math.PI / 2 }); yeux(0.45, 0.16, 0.22, 0.15); break
    case 'robot':
      lot.ajouter(new RoundedBoxGeometry(1.0, 0.9, 1.0, 3, 0.12), c, 0, 0, 0); lot.ajouter(new THREE.BoxGeometry(0.12, 0.3, 0.8), 0x2a2a30, 0.5, 0.1, 0)
      for (const s of [-1, 1]) lot.ajouter(new THREE.SphereGeometry(0.14, 10, 8), 0x7affea, 0.52, 0.12, s * 0.22)
      lot.ajouter(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 6), 0xaaaaaa, 0, 0.7, 0); lot.ajouter(new THREE.SphereGeometry(0.1, 8, 6), 0xff3a3a, 0, 0.98, 0)
      for (const s of [-1, 1]) lot.ajouter(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 10), 0x8a8a90, 0, 0, s * 0.55, { rx: Math.PI / 2 }); break
    case 'chouette':
      lot.ajouter(new THREE.SphereGeometry(0.62, 18, 14), c, 0, 0, 0); for (const s of [-1, 1]) lot.ajouter(new THREE.ConeGeometry(0.16, 0.42, 5), c, -0.05, 0.62, s * 0.32, { rx: s * -0.3 })
      for (const s of [-1, 1]) lot.ajouter(new THREE.SphereGeometry(0.27, 14, 10), 0xf8e6a0, 0.38, 0.12, s * 0.24)
      yeux(0.5, 0.12, 0.24, 0.18, 0x1a1004); lot.ajouter(new THREE.ConeGeometry(0.1, 0.25, 6), 0xffb02a, 0.64, -0.12, 0, { rz: -Math.PI / 2 - 0.4 }); break
    case 'ours':
      lot.ajouter(new THREE.SphereGeometry(0.6, 18, 14), c, 0, 0, 0); for (const s of [-1, 1]) lot.ajouter(new THREE.SphereGeometry(0.2, 10, 8), c, -0.05, 0.5, s * 0.4)
      lot.ajouter(new THREE.SphereGeometry(0.28, 14, 10), 0xe0c090, 0.48, -0.15, 0, { s: [1, 0.8, 1.1] }); lot.ajouter(new THREE.SphereGeometry(0.1, 8, 6), noir, 0.75, -0.08, 0); yeux(0.45, 0.18, 0.22, 0.13); break
    case 'grenouille':
      lot.ajouter(new THREE.SphereGeometry(0.6, 18, 14), c, 0, -0.05, 0, { s: [1.05, 0.85, 1.2] }); for (const s of [-1, 1]) lot.ajouter(new THREE.SphereGeometry(0.24, 12, 10), c, 0.18, 0.42, s * 0.3)
      yeux(0.32, 0.45, 0.3, 0.17); lot.ajouter(new THREE.TorusGeometry(0.32, 0.04, 6, 16, Math.PI), 0x6a1030, 0.5, -0.15, 0, { ry: Math.PI / 2, rx: Math.PI }); break
    case 'vautour':
      lot.ajouter(new THREE.SphereGeometry(0.55, 18, 14), 0xd8a0a0, 0, 0.05, 0, { s: [1.1, 1, 0.95] }); lot.ajouter(new THREE.TorusGeometry(0.5, 0.2, 8, 16), 0x2a1a3a, -0.05, -0.45, 0, { rx: Math.PI / 2 })
      lot.ajouter(new THREE.ConeGeometry(0.18, 0.6, 8), 0xffd040, 0.72, -0.05, 0, { rz: -Math.PI / 2 - 0.5 }); yeux(0.4, 0.2, 0.22, 0.15, 0xc01010)
      for (const s of [-1, 1]) lot.ajouter(new THREE.BoxGeometry(0.34, 0.07, 0.2), 0x2a1a1a, 0.48, 0.38, s * 0.22, { rx: s * 0.35 }); break
    default: lot.ajouter(new THREE.SphereGeometry(0.6, 16, 12), c, 0, 0, 0); yeux(0.45, 0.15, 0.22)
  }
}

// Masque protecteur (objet « masque ») : visage de bois sculpté, plumes, yeux lumineux — modèle original
function masque() {
  const lot = créerLot()
  lot.ajouter(new RoundedBoxGeometry(0.3, 1.3, 0.9, 3, 0.12), 0x8a4a1a, 0, 0, 0); lot.ajouter(new THREE.BoxGeometry(0.32, 0.18, 0.95), 0xd8a030, 0.04, 0.35, 0)
  for (const s of [-1, 1]) lot.ajouter(new THREE.SphereGeometry(0.13, 10, 8), 0xfff2a0, 0.16, 0.15, s * 0.22)
  lot.ajouter(new THREE.BoxGeometry(0.1, 0.12, 0.55), 0xffffff, 0.16, -0.3, 0); lot.ajouter(new THREE.ConeGeometry(0.1, 0.35, 6), 0x6a3a10, 0.25, -0.02, 0, { rz: -Math.PI / 2 })
  for (let i = 0; i < 5; i++) lot.ajouter(new THREE.ConeGeometry(0.1, 0.9, 5), [0xff3a3a, 0xffd23a, 0x3aff8a, 0x3a8aff, 0xff3aff][i], -0.05, 0.95, (i - 2) * 0.2, { rx: (i - 2) * 0.25 })
  const m = new THREE.Mesh(lot.géométrie(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, emissive: 0x3a2000, emissiveIntensity: 0.4 }))
  return m
}

export function créerKart3D(perso) {
  const M = matériaux(), racine = new THREE.Group(), caisse = new THREE.Group(); racine.add(caisse)
  const k = perso.kart, sombre = 0x1a1b20, métal = 0xb8bec8
  // ----- châssis (une géométrie) -----
  const ch = créerLot()
  ch.ajouter(new RoundedBoxGeometry(2.5, 0.26, 1.32, 3, 0.1), k, 0, 0.36, 0)
  ch.ajouter(new RoundedBoxGeometry(1.15, 0.36, 1.08, 3, 0.14), k, 0.92, 0.58, 0)
  ch.ajouter(new THREE.ConeGeometry(0.5, 0.7, 4), k, 1.62, 0.5, 0, { rz: -Math.PI / 2, rx: Math.PI / 4, s: [1, 1, 1.35] })
  ch.ajouter(new RoundedBoxGeometry(0.28, 0.22, 1.9, 2, 0.08), sombre, 1.78, 0.32, 0)                                  // pare-chocs avant
  for (const s of [-1, 1]) ch.ajouter(new RoundedBoxGeometry(1.35, 0.34, 0.34, 3, 0.12), k, -0.08, 0.5, s * 0.78)        // pontons
  ch.ajouter(new RoundedBoxGeometry(0.34, 0.9, 1.0, 3, 0.12), sombre, -0.62, 0.92, 0)                                     // dossier
  ch.ajouter(new RoundedBoxGeometry(0.8, 0.5, 0.86, 3, 0.1), 0x3a3c44, -1.05, 0.72, 0)                                    // moteur
  for (let i = 0; i < 4; i++) ch.ajouter(new THREE.BoxGeometry(0.06, 0.12, 0.9), métal, -0.8 - i * 0.16, 1.0, 0)          // ailettes
  for (const s of [-1, 1]) {
    ch.ajouter(new THREE.CylinderGeometry(0.12, 0.1, 0.75, 12), métal, -1.42, 1.0, s * 0.3, { rz: Math.PI / 2 + 0.5 })    // pots d'échappement
    ch.ajouter(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 10), 0x050505, -1.75, 1.18, s * 0.3, { rz: Math.PI / 2 + 0.5 })
  }
  ch.ajouter(new RoundedBoxGeometry(0.2, 0.2, 1.8, 2, 0.08), sombre, -1.62, 0.42, 0)                                     // pare-chocs arrière
  ch.ajouter(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 16), 0xffffff, -1.73, 0.62, 0, { rz: Math.PI / 2 })               // plaque ronde
  ch.ajouter(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 16), k, -1.74, 0.62, 0, { rz: Math.PI / 2 })
  ch.ajouter(new THREE.TorusGeometry(0.26, 0.045, 6, 18), sombre, 0.42, 1.15, 0, { ry: Math.PI / 2, rz: 0.45 })           // volant
  // pilote : buste, bras, mains
  ch.ajouter(new THREE.SphereGeometry(0.42, 14, 12), k, -0.3, 1.12, 0, { s: [0.9, 1.05, 1.05] })
  for (const s of [-1, 1]) { ch.ajouter(new THREE.CylinderGeometry(0.1, 0.1, 0.65, 8), perso.corps, 0.05, 1.12, s * 0.34, { rz: Math.PI / 2 + 0.25, rx: s * 0.35 }); ch.ajouter(new THREE.SphereGeometry(0.12, 8, 6), perso.corps, 0.38, 1.12, s * 0.22) }
  const corps = new THREE.Mesh(ch.géométrie(), M.peint); corps.castShadow = true; caisse.add(corps)
  // ----- tête (tourne avec le volant) -----
  const tl = créerLot(); tête(tl, perso)
  const têteG = new THREE.Group(); têteG.position.set(-0.22, 1.85, 0); caisse.add(têteG)
  const têteM = new THREE.Mesh(tl.géométrie(), M.mat); têteM.castShadow = true; têteG.add(têteM)
  // ----- roues (pneu + jante dans une géométrie) -----
  const roues = []
  for (const [x, z, av] of [[1.12, 0.86, true], [1.12, -0.86, true], [-1.02, 0.92, false], [-1.02, -0.92, false]]) {
    const r = av ? 0.38 : 0.5, l = av ? 0.36 : 0.56, w = créerLot()
    w.ajouter(new THREE.CylinderGeometry(r, r, l, 20), 0x16161a, 0, 0, 0, { rx: Math.PI / 2 })
    for (const s of [-1, 1]) w.ajouter(new THREE.TorusGeometry(r - 0.04, 0.05, 6, 20), 0x2a2a30, 0, 0, s * l / 2)
    w.ajouter(new THREE.CylinderGeometry(r * 0.58, r * 0.58, l + 0.02, 14), z > 0 ? k : k, 0, 0, 0, { rx: Math.PI / 2 })
    w.ajouter(new THREE.CylinderGeometry(r * 0.22, r * 0.22, l + 0.06, 10), métal, 0, 0, 0, { rx: Math.PI / 2 })
    for (let i = 0; i < 6; i++) w.ajouter(new THREE.BoxGeometry(r * 0.08, r * 0.3, l + 0.04), 0x0a0a0c, Math.cos(i) * r * 0.95, Math.sin(i) * r * 0.95, 0, { rz: i })
    const piv = new THREE.Group(); piv.position.set(x, r, z); caisse.add(piv)
    const tourne = new THREE.Mesh(w.géométrie(), M.mat); tourne.castShadow = true; piv.add(tourne)
    roues.push({ piv, tourne, avant: av })
  }
  // ----- effets : flammes des pots, bulle, masque, caisse sur la tête, ombre -----
  const flammes = [-0.3, 0.3].map(z => {
    const g = new THREE.Group(); g.position.set(-1.78, 1.2, z); g.rotation.z = Math.PI / 2 - 0.5
    const ext = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.1, 10), M.flamme); ext.position.y = -0.55; ext.rotation.x = Math.PI
    const cœur = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.6, 8), M.flammeCœur); cœur.position.y = -0.3; cœur.rotation.x = Math.PI
    g.add(ext, cœur); g.visible = false; caisse.add(g); return g
  })
  const bulle = new THREE.Mesh(new THREE.SphereGeometry(2.3, 22, 16), M.bulle.clone()); bulle.position.y = 1.1; bulle.visible = false; racine.add(bulle)
  const mq = masque(); mq.position.set(2.2, 1.6, 0); mq.visible = false; racine.add(mq)
  const caisseTnt = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 1.05), M.tnt); caisseTnt.position.set(-0.2, 2.85, 0); caisseTnt.visible = false; caisse.add(caisseTnt)
  const ombre = new THREE.Mesh(new THREE.CircleGeometry(1.9, 20), M.ombre); ombre.rotation.x = -Math.PI / 2; ombre.position.y = 0.04; ombre.scale.set(1.25, 0.85, 1); racine.add(ombre)
  return { groupe: racine, caisse, roues, tête: têteG, flammes, bulle, masque: mq, caisseTnt, ombre }
}

// place le kart : position, cap, pente, glissade, saut, tête-à-queue, roues, effets
export function animerKart3D(o, k, t, { pente = 0 } = {}) {
  const g = o.groupe
  g.position.set(k.x, k.y - k.h, k.z); g.rotation.order = 'YZX'
  g.rotation.set(0, k.cap + k.giration, 0); g.rotation.z = pente
  const dér = k.dérive || 0
  o.caisse.rotation.y = dér * 0.38
  o.caisse.rotation.x = -dér * 0.1 + (k.spin > 0 ? 0.12 * Math.sin(t * 20) : 0)
  o.caisse.rotation.z = k.enLair ? Math.max(-0.35, Math.min(0.25, -k.vh * 0.03)) : 0
  o.caisse.position.y = k.h + (k.réserve > 0 ? Math.sin(t * 40) * 0.015 : 0)
  o.ombre.scale.set(1.25 / (1 + k.h * 0.15), 0.85 / (1 + k.h * 0.15), 1); o.ombre.material.opacity = 0.38
  const rot = (k.dist || 0) * 2.1
  for (const r of o.roues) { r.tourne.rotation.z = -rot; if (r.avant) r.piv.rotation.y = (k.volant || 0) * 0.42 }
  o.tête.rotation.y = (k.volant || 0) * 0.32 + dér * 0.25
  o.tête.rotation.z = Math.sin(t * 9) * 0.02
  const turbo = k.réserve > 0 || k.masque > 0
  for (const f of o.flammes) { f.visible = turbo; if (turbo) { const s = (k.puissance > 1.3 ? 1.35 : 1) * (0.85 + Math.random() * 0.35); f.scale.set(1, s, 1) } }
  o.bulle.visible = k.bouclier > 0; if (o.bulle.visible) { o.bulle.rotation.y = t; o.bulle.material.color.setHex(k.fruits >= 10 ? 0xff6a5a : 0x5ad8ff) }
  o.masque.visible = k.masque > 0; if (o.masque.visible) { o.masque.position.y = 1.6 + Math.sin(t * 5) * 0.15; o.masque.rotation.y = Math.sin(t * 3) * 0.2 }
  o.caisseTnt.visible = k.tnt > 0; if (o.caisseTnt.visible) { o.caisseTnt.position.y = 2.85 + Math.abs(Math.sin(t * 8)) * 0.15; o.caisseTnt.rotation.y = Math.sin(t * 6) * 0.2 }
}

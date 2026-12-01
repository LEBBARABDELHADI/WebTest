// Décor 3D d'un circuit de kart, tout en couleurs franches : route, bords, murs de roche, herbe, mer, palmiers ou cactus, portique, boîtes à objets, fruits, plaques turbo.
import { THREE, texture, alea } from '../course/geo3d.js'
import { MUR } from './kart.js'

// mur vertical (falaise) à un décalage donné, du bas (y − bas) jusqu'à y + haut
function mur(piste, sens, bas, haut, pasU = 30) {
  const n = piste.n, pos = [], uv = [], idx = []
  for (let i = 0; i <= n; i++) {
    const j = i % n, d = sens * (piste.LARG[j] + MUR)
    for (const h of [-bas, haut]) pos.push(piste.X[j] + piste.NX[j] * d, piste.Y[j] + h, piste.Z[j] + piste.NZ[j] * d)
    uv.push((i * piste.pas) / pasU, 0, (i * piste.pas) / pasU, 1)
    if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals()
  return g
}

export function construireDécor(circuit, { qualité = 'moyenne', graine = 5 } = {}) {
  const { piste, def, L, boîtes, turbos, fruits } = circuit, D = def.déco, R = alea(graine), groupe = new THREE.Group(), jetables = []
  const mat = (o) => { const m = new THREE.MeshStandardMaterial(o); jetables.push(m); return m }
  const tex = (t) => { jetables.push(t); return t }
  // route : sable tassé, bords peints, pointillé central
  const tRoute = tex(texture(256, 256, (g, l, h) => {
    g.fillStyle = D.route; g.fillRect(0, 0, l, h); const r = alea(2)
    for (let i = 0; i < 1500; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.07)'; g.beginPath(); g.arc(r() * l, r() * h, 1 + r() * 3, 0, 6.3); g.fill() }
    g.fillStyle = D.bord; g.fillRect(0, 0, l * 0.04, h); g.fillRect(l * 0.96, 0, l * 0.04, h)
    g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(l * 0.485, h * 0.1, l * 0.03, h * 0.35)
  }, { répéter: true }))
  const route = (() => { const n = piste.n, pos = [], uv = [], idx = []; for (let i = 0; i <= n; i++) { const j = i % n, hw = piste.LARG[j]; for (const s of [1, -1]) pos.push(piste.X[j] + piste.NX[j] * hw * s, piste.Y[j] + 0.02, piste.Z[j] + piste.NZ[j] * hw * s); uv.push(0, (i * piste.pas) / 14, 1, (i * piste.pas) / 14); if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g })()
  const mr = new THREE.Mesh(route, mat({ map: tRoute, roughness: 0.95 })); mr.receiveShadow = true; groupe.add(mr)
  // épaulements d'herbe jusqu'aux murs
  const tHerbe = tex(texture(128, 128, (g, l, h) => { g.fillStyle = '#' + D.sol.toString(16).padStart(6, '0'); g.fillRect(0, 0, l, h); const r = alea(4); for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.1)'; g.fillRect(r() * l, r() * h, 2, 4) } }, { répéter: true }))
  for (const sens of [1, -1]) {
    const n = piste.n, pos = [], uv = [], idx = []
    for (let i = 0; i <= n; i++) { const j = i % n, hw = piste.LARG[j]; for (const d of [hw, hw + MUR]) pos.push(piste.X[j] + piste.NX[j] * d * sens, piste.Y[j] + 0.01, piste.Z[j] + piste.NZ[j] * d * sens); uv.push(0, (i * piste.pas) / 10, 1, (i * piste.pas) / 10); if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals()
    const m = new THREE.Mesh(g, mat({ map: tHerbe, roughness: 1 })); m.receiveShadow = true; groupe.add(m)
  }
  // murs de roche aux strates colorées
  const tMur = tex(texture(64, 256, (g, l, h) => { const c = D.mur; for (let y = 0; y < h; y += 16) { g.fillStyle = c[(y / 16) % 2]; g.fillRect(0, y, l, 16) } const r = alea(8); for (let i = 0; i < 300; i++) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(r() * l, r() * h, 3 + r() * 10, 1 + r() * 2) } }, { répéter: true }))
  for (const sens of [1, -1]) {
    const m = new THREE.Mesh(mur(piste, sens, 60, 6), mat({ map: tMur, roughness: 1, side: THREE.DoubleSide })); m.castShadow = false; groupe.add(m)
    // arête herbeuse au sommet
    const arête = new THREE.Mesh(mur(piste, sens, -5.6, 6.6), mat({ color: D.sol, roughness: 1, side: THREE.DoubleSide })); groupe.add(arête)
  }
  // mer tout autour
  let ymin = Infinity; for (let i = 0; i < piste.n; i++) ymin = Math.min(ymin, piste.Y[i])
  const mer = new THREE.Mesh(new THREE.CircleGeometry(4000, 48), mat({ color: D.eau, roughness: 0.25, metalness: 0.1 })); mer.rotation.x = -Math.PI / 2; mer.position.y = ymin - 18; groupe.add(mer)
  // arbres sur les crêtes des murs (instanciés)
  const feuillage = mat({ color: 0x2f9a3a, roughness: 0.8, side: THREE.DoubleSide }), tronc = mat({ color: 0x8a5a2e, roughness: 0.9 })
  const nbA = Math.round((L / 16) * (qualité === 'basse' ? 0.5 : 1) * D.densité)
  const mkPalmier = () => { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 7, 6), tronc); t.position.y = 3.5; g.add(t); for (let i = 0; i < 7; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.9, 5, 4), feuillage); f.rotation.z = Math.PI / 2 + 0.5; f.position.set(0, 7, 0); const a = (i / 7) * Math.PI * 2; const w = new THREE.Group(); w.add(f); f.position.x = 2.2; w.rotation.y = a; w.position.y = 0; g.add(w) } return g }
  const mkCactus = () => { const g = new THREE.Group(), m = mat({ color: 0x3f8a4a }); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 6, 8), m); t.position.y = 3; g.add(t); for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 2.4, 6), m); b.position.set(s * 1.1, 3.8 + (s > 0 ? 0.6 : 0), 0); g.add(b); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.2, 6), m); c.position.set(s * 1.1, 2.6, 0); c.rotation.z = Math.PI / 2; c.scale.set(1, 1, 1); g.add(c) } return g }
  const mCris = new THREE.MeshStandardMaterial({ color: 0x30ff80, emissive: 0x20d060, emissiveIntensity: 1.2, roughness: 0.3 }); jetables.push(mCris)
  const mkCristal = () => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.5 + Math.random() * 0.4, 3 + Math.random() * 5, 5), mCris); c.position.set((Math.random() - 0.5) * 3, 1.5 + Math.random(), (Math.random() - 0.5) * 3); c.rotation.set((Math.random() - 0.5) * 0.5, 0, (Math.random() - 0.5) * 0.5); g.add(c) } const f = new THREE.Mesh(new THREE.SphereGeometry(0.6, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff9a2a })); f.position.y = 2; g.add(f); return g }
  for (let i = 0; i < nbA; i++) {
    const s = (i / nbA) * L + R() * 8, q = piste.point(s % L, 0), hw = piste.LARG[Math.floor((s % L) / piste.pas) % piste.n], sens = i % 2 ? 1 : -1, d = sens * (hw + MUR + 2 + R() * 10)
    const p = piste.point(s % L, d), arbre = D.arbres === 'cactus' ? mkCactus() : D.arbres === 'cristal' ? mkCristal() : mkPalmier(); arbre.position.set(p.x, q.y + 6 + R() * 2, p.z); arbre.rotation.y = R() * 6; arbre.scale.setScalar(0.8 + R() * 0.7); groupe.add(arbre)
  }
  // ligne de départ et portique
  const dam = tex(texture(128, 32, (g, l, h) => { for (let x = 0; x < l; x += 16) for (let y = 0; y < h; y += 16) { g.fillStyle = (x / 16 + y / 16) % 2 ? '#fff' : '#111'; g.fillRect(x, y, 16, 16) } }, { répéter: true }))
  const p0 = piste.point(0, 0), hw0 = piste.LARG[0]
  const ligne = new THREE.Mesh(new THREE.PlaneGeometry(hw0 * 2, 3), mat({ map: dam })); ligne.rotation.x = -Math.PI / 2; ligne.rotation.z = p0.cap; ligne.position.set(p0.x, p0.y + 0.06, p0.z); groupe.add(ligne)
  const feuxMat = [0, 1, 2].map(() => mat({ color: 0x300808, emissive: 0x000000 }))
  const portique = new THREE.Group()
  for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.2, 10, 1.2), mat({ color: 0x2a2f3a })); m.position.set(0, 5, s * (hw0 + 2.5)); portique.add(m) }
  const poutre = new THREE.Mesh(new THREE.BoxGeometry(2, 2.4, (hw0 + 2.5) * 2), mat({ map: dam })); poutre.position.y = 10.5; portique.add(poutre)
  feuxMat.forEach((m, i) => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 12), m); l.position.set(-1.5, 9.1, (i - 1) * 3.2); portique.add(l) })
  portique.position.set(p0.x, p0.y, p0.z); portique.rotation.y = p0.cap; groupe.add(portique)
  // objets de jeu : boîtes (cubes translucides), fruits, plaques turbo
  const tPoint = tex(texture(64, 64, (g, l, h) => { g.fillStyle = '#ff8a1f'; g.fillRect(0, 0, l, h); g.strokeStyle = '#a84a00'; g.lineWidth = 6; g.strokeRect(3, 3, l - 6, h - 6); g.fillStyle = '#fff'; g.font = 'bold 46px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', l / 2, h / 2 + 3) }))
  const mBoîte = mat({ map: tPoint, transparent: true, opacity: 0.92, emissive: 0xc85a00, emissiveIntensity: 0.55 }), gBoîte = new THREE.BoxGeometry(2.6, 2.6, 2.6)
  const mFruit = mat({ color: 0xffa31a, emissive: 0xc86a00, emissiveIntensity: 0.4, roughness: 0.4 }), gFruit = new THREE.SphereGeometry(0.5, 12, 10)
  const objBoîtes = boîtes.map(b => { const m = new THREE.Mesh(gBoîte, mBoîte); m.position.set(b.x, b.y + 2.2, b.z); groupe.add(m); return m })
  const objFruits = fruits.map(f => { const m = new THREE.Mesh(gFruit, mFruit); m.position.set(f.x, f.y + 0.9, f.z); groupe.add(m); return m })
  const tFlèche = tex(texture(128, 128, (g, l, h) => { g.fillStyle = '#16324a'; g.fillRect(0, 0, l, h); g.strokeStyle = '#ffe34a'; g.lineWidth = 14; g.lineCap = 'round'; for (const y of [30, 70]) { g.beginPath(); g.moveTo(24, y + 28); g.lineTo(64, y); g.lineTo(104, y + 28); g.stroke() } }))
  const mPlaque = mat({ map: tFlèche, emissive: 0xffd21a, emissiveIntensity: 0.35, roughness: 0.5 })
  for (const t of turbos) { const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), mPlaque); m.rotation.x = -Math.PI / 2; m.rotation.z = t.cap; m.position.set(t.x, t.y + 0.09, t.z); groupe.add(m) }
  return {
    groupe, objBoîtes, objFruits,
    allumerFeux(n) { feuxMat.forEach((m, i) => { const vert = n >= 4; m.color.setHex(vert ? 0x30ff50 : i < n ? 0xff2a1a : 0x300808); m.emissive.setHex(vert ? 0x10aa30 : i < n ? 0xff1a0a : 0x000000) }) },
    animer(t, P) { objBoîtes.forEach((m, i) => { m.visible = P.boîtes[i].retour <= 0; m.rotation.y = t * 1.6 + i; m.position.y = boîtes[i].y + 2.3 + Math.sin(t * 2.4 + i) * 0.2 }); objFruits.forEach((m, i) => { m.visible = P.fruits[i].retour <= 0; m.rotation.y = t * 3 }) },
    détruire() { groupe.traverse(o => { if (o.geometry) o.geometry.dispose() }); for (const m of jetables) m.dispose() },
  }
}

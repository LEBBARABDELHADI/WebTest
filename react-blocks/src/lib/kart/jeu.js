// Jeu de kart 3D : relie la simulation (partie.js) au rendu (décor, karts, objets, effets), gère la caméra et l'état affiché. Sans React.
import { THREE } from '../course/geo3d.js'
import { créerScène } from '../course/scene3d.js'
import { suivreCap } from '../course/camera.js'
import { créerCircuit } from './pistes.js'
import { PERSOS, PAS, persoPar } from './kart.js'
import { créerPartie, avancerPartie, résultats } from './partie.js'
import { construireDécor } from './decor.js'
import { créerKart3D, animerKart3D } from './kart3d.js'

export const NOMS_OBJETS = { fusée: 'Fusée', bombe: 'Bombe', caisse: 'Caisse piégée', turbo: 'Turbo', bouclier: 'Bouclier' }
const COULEUR_DÉRIVE = [0xffffff, 0x66ccff, 0xffa030, 0xff4ad0]

function créerParticules(scène, capacité = 360) {
  const pos = new Float32Array(capacité * 3), col = new Float32Array(capacité * 3), vit = new Float32Array(capacité * 3), âge = new Float32Array(capacité).fill(9), vie = new Float32Array(capacité).fill(1)
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  const m = new THREE.PointsMaterial({ size: 1.7, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 3; scène.add(pts)
  let k = 0, c = new THREE.Color()
  return {
    émettre(x, y, z, vx, vy, vz, hex, durée = 0.5) { const i = k; k = (k + 1) % capacité; pos.set([x, y, z], i * 3); vit.set([vx, vy, vz], i * 3); c.setHex(hex); col.set([c.r, c.g, c.b], i * 3); âge[i] = 0; vie[i] = durée },
    maj(dt) {
      for (let i = 0; i < capacité; i++) {
        if (âge[i] >= vie[i]) { pos[i * 3 + 1] = -999; continue }
        âge[i] += dt; vit[i * 3 + 1] -= 9 * dt
        pos[i * 3] += vit[i * 3] * dt; pos[i * 3 + 1] += vit[i * 3 + 1] * dt; pos[i * 3 + 2] += vit[i * 3 + 2] * dt
        const f = 1 - âge[i] / vie[i]; col[i * 3] *= 1 - 0.02 * f; if (f < 0.3) { col[i * 3] *= 0.9; col[i * 3 + 1] *= 0.9; col[i * 3 + 2] *= 0.9 }
      }
      g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true
    },
    détruire() { scène.remove(pts); g.dispose(); m.dispose() },
  }
}

export function créerJeuKart(canvas, opts = {}) {
  const { circuitId = 'plage', persoId = 'zephyr', adversaires = 5, tours = 3, difficulté = 'normal', qualité = 'moyenne', graine = 1, son = null, auto = false } = opts
  const circuit = créerCircuit(circuitId), D = circuit.def.déco
  const participants = [{ id: 'joueur', nom: 'Toi', humain: true, perso: persoId }]
  const autres = PERSOS.filter(p => p.id !== persoId); for (let i = 0; i < adversaires; i++) { const p = autres[i % autres.length]; participants.push({ id: 'ia' + i, nom: p.nom + (i >= autres.length ? ' II' : ''), perso: p.id }) }
  const P = créerPartie({ circuit, participants, tours, difficulté, graine, rangJoueur: Math.min(adversaires, Math.max(1, Math.floor(adversaires * 0.7))) })
  const joueur = P.joueur
  if (auto) { joueur.auto = true; joueur.ia = { off: 0, phase: 1, délai: 0, vitesse: 1 } }
  const sc = créerScène(canvas, { qualité, soleil: D.ciel }); sc.couleurHorizon.setHex(D.brume); sc.scène.fog.near = D.fog ? D.fog[0] : 200; sc.scène.fog.far = D.fog ? D.fog[1] : 1700
  const décor = construireDécor(circuit, { qualité }); sc.scène.add(décor.groupe)
  const karts3D = P.karts.map(k => { const o = créerKart3D(persoPar(k.perso.id)); sc.scène.add(o.groupe); return { o, k } })
  const part = créerParticules(sc.scène)
  const etat = { capVue: joueur.cap, posCam: new THREE.Vector3(), init: false, acc: 0, t: 0, messages: [], pause: false, ratio: sc.qualité.ratio, moyenne: 16.7, images: 0, orbite: 0, tem: 0, rpm: 0 }
  const message = (texte, ton = 'info', durée = 1.8) => { etat.messages = etat.messages.filter(m => m.texte !== texte); etat.messages.push({ texte, ton, jusqu: etat.t + durée }) }
  const projMesh = new Map(), explosions = []
  const mkProj = p => {
    const g = new THREE.Group()
    if (p.type === 'fusée') { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 2, 10), new THREE.MeshStandardMaterial({ color: 0xf2f2f2 })); c.rotation.z = Math.PI / 2; const n = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.7, 10), new THREE.MeshStandardMaterial({ color: 0xe02a2a })); n.rotation.z = -Math.PI / 2; n.position.x = 1.3; g.add(c, n) }
    else if (p.type === 'bombe') { g.add(new THREE.Mesh(new THREE.SphereGeometry(0.8, 14, 12), new THREE.MeshStandardMaterial({ color: 0x1a1a22, roughness: 0.4 }))); const m = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffa020 })); m.position.y = 1; g.add(m) }
    else { g.add(new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.5, 1.7), new THREE.MeshStandardMaterial({ color: 0xb8803a, roughness: 0.8 }))); const x = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.3, 0.3), new THREE.MeshBasicMaterial({ color: 0xff3030 })); x.position.y = 0.2; g.add(x) }
    sc.scène.add(g); return g
  }
  const sphère = new THREE.SphereGeometry(1, 16, 12)
  function boom(x, y, z, rayon) {
    const m = new THREE.Mesh(sphère, new THREE.MeshBasicMaterial({ color: 0xffb02a, transparent: true, opacity: 0.9 })); m.position.set(x, y + 1, z); sc.scène.add(m); explosions.push({ m, t: 0, rayon })
    for (let i = 0; i < 26; i++) { const a = Math.random() * 6.3, v = 6 + Math.random() * 12; part.émettre(x, y + 1, z, Math.cos(a) * v, 4 + Math.random() * 9, Math.sin(a) * v, i % 2 ? 0xffd04a : 0xff5a1a, 0.7) }
  }
  function traiter() {
    for (const e of P.événements.splice(0)) {
      if (e.type === 'feu') son?.bip(false)
      else if (e.type === 'départ') { son?.bip(true); message('PARTEZ !', 'bien', 1.4) }
      else if (e.type === 'départ-parfait') message('DÉPART TURBO !', 'bien', 1.6)
      else if (e.type === 'moteur-noyé') message('Moteur noyé…', 'mal', 1.6)
      else if (e.type === 'boîte' && e.id === 'joueur') son?.passage()
      else if (e.type.startsWith('turbo') && e.type.length === 6) { son?.passage(); message(['', 'TURBO', 'SUPER TURBO', 'MEGA TURBO'][+e.type[5]] + ' !', 'bien', 1.2) }
      else if (e.type === 'plaque' && e.id === 'joueur') son?.passage()
      else if (e.type === 'fruit') { son?.passage(); if (e.n === 10) message('10 fruits : vitesse max !', 'bien', 1.6) }
      else if (e.type === 'explosion') { const d = Math.hypot(e.x - joueur.x, e.z - joueur.z); const q = circuit.piste.projeter(e.x, e.z); boom(e.x, q.y, e.z, 5); if (d < 60) son?.choc(Math.max(0.3, 0.9 - d / 70)) }
      else if (e.type === 'touché' && e.id === 'joueur') { message('Touché !', 'mal', 1.2); try { if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(120) } catch { /* ignoré */ } }
      else if (e.type === 'bouclier') message('Bouclier brisé', 'info', 1)
      else if (e.type === 'tour') message(e.tour === tours ? 'DERNIER TOUR !' : `Tour ${e.tour}`, e.tour === tours ? 'dernier' : 'bien', e.tour === tours ? 2.6 : 1.6)
      else if (e.type === 'arrivée' && e.id === 'joueur') message(joueur.position === 1 ? 'VICTOIRE !' : `${joueur.position}ᵉ place`, 'bien', 6)
      else if (e.type === 'choc') son?.choc(e.force)
      else if (e.type === 'mur') son?.choc(0.3)
    }
  }
  function sync(dt) {
    for (const { o, k } of karts3D) { k.pente = Math.atan(circuit.piste.PENTE[k.p.i]); k.volant = k.volant ?? 0; animerKart3D(o, k, etat.t) }
    // objets
    const vus = new Set()
    for (const p of [...P.projectiles, ...P.pièges]) { vus.add(p); let m = projMesh.get(p); if (!m) { m = mkProj(p); projMesh.set(p, m) } m.position.set(p.x, p.y + 0.9, p.z); if (p.type === 'fusée') { m.rotation.y = p.cap; part.émettre(p.x, p.y + 0.9, p.z, 0, 1, 0, 0xffa040, 0.35) } else if (p.type === 'bombe') m.scale.setScalar(1 + 0.08 * Math.sin(etat.t * 20)) }
    for (const [p, m] of projMesh) if (!vus.has(p)) { sc.scène.remove(m); projMesh.delete(p) }
    for (let i = explosions.length - 1; i >= 0; i--) { const e = explosions[i]; e.t += dt; const f = e.t / 0.6; e.m.scale.setScalar(1 + f * e.rayon); e.m.material.opacity = Math.max(0, 0.9 * (1 - f)); if (f >= 1) { sc.scène.remove(e.m); e.m.material.dispose(); explosions.splice(i, 1) } }
    décor.animer(etat.t, P)
    // étincelles de dérapage, fumée turbo, poussière
    for (const { k } of karts3D) {
      const co = Math.cos(k.cap), si = Math.sin(k.cap), proche = Math.hypot(k.x - joueur.x, k.z - joueur.z) < 90
      if (!proche) continue
      if (k.dérive) { const niv = k.charge > 2.1 ? 3 : k.charge > 1.3 ? 2 : k.charge > 0.55 ? 1 : 0; for (const lat of [-0.9, 0.9]) part.émettre(k.x - co * 1.4 - si * lat, k.y + 0.3, k.z + si * 1.4 - co * lat, (Math.random() - 0.5) * 5, 2 + Math.random() * 3, (Math.random() - 0.5) * 5, COULEUR_DÉRIVE[niv], 0.35) }
      if (k.turbo > 0) for (let q = 0; q < 2; q++) part.émettre(k.x - co * 2.3, k.y + 0.8, k.z + si * 2.3, -co * 6 + (Math.random() - 0.5) * 2, 1, si * 6 + (Math.random() - 0.5) * 2, k.puissance > 1.45 ? 0xff7a2a : 0x7adcff, 0.3)
      if (k.surface === 'herbe' && Math.abs(k.u) > 5) part.émettre(k.x - co * 1.4, k.y + 0.3, k.z + si * 1.4, (Math.random() - 0.5) * 3, 2, (Math.random() - 0.5) * 3, 0x8a7a4a, 0.5)
    }
    part.maj(dt)
  }
  const dir = new THREE.Vector3(), cible = new THREE.Vector3()
  function caméra(dt) {
    const k = joueur, cam = sc.caméra, vit = Math.abs(k.u)
    const visée = vit > 4 ? Math.atan2(-k.vz, k.vx) : k.cap
    etat.capVue = suivreCap(etat.capVue, k.cap, visée, dt * 4.5)
    if (P.fini) { etat.orbite += dt * 0.4; const a = etat.orbite + 0.5; cam.position.set(k.x + Math.cos(a) * 11, k.y + 4, k.z + Math.sin(a) * 11); cam.lookAt(k.x, k.y + 1.2, k.z); cam.fov = 55; cam.updateProjectionMatrix(); return }
    const dx = Math.cos(etat.capVue), dz = -Math.sin(etat.capVue), dist = 8.2 + Math.min(1.8, vit * 0.04) + (k.turbo > 0 ? 1.2 : 0)
    dir.set(k.x - dx * dist, k.y + 3.6, k.z - dz * dist)
    if (!etat.init) { etat.posCam.copy(dir); etat.init = true } else etat.posCam.lerp(dir, 1 - Math.exp(-dt * 11))
    cam.position.copy(etat.posCam)
    if (vit > 25) { const s = Math.min(1, (vit - 25) / 30) * 0.05 * (k.turbo > 0 ? 3 : 1); cam.position.x += (Math.random() - 0.5) * s; cam.position.y += (Math.random() - 0.5) * s }
    cible.set(k.x + dx * 6, k.y + 1.6, k.z + dz * 6); cam.lookAt(cible)
    const fov = 66 + Math.min(14, vit * 0.28) + (k.turbo > 0 ? 10 : 0); cam.fov += (fov - cam.fov) * Math.min(1, dt * 6); cam.updateProjectionMatrix()
  }
  function sonMoteur() {
    const k = joueur, rap = Math.min(1, Math.abs(k.u) / Math.max(10, k.vitesseMaxEff)), pos = Math.floor(rap * 4), loc = rap * 4 - pos
    son?.maj({ rpm: 2400 + 4600 * (0.35 * loc + 0.65 * rap) + (k.turbo > 0 ? 600 : 0), gaz: Math.abs(k.u) > 1 || P.phase === 'grille' ? 0.8 : 0.3, vitesse: Math.abs(k.u), dérapage: k.dérive ? 0.7 : 0, rugueux: k.surface === 'herbe' ? 0.8 : 0, cylindres: 4, actif: !etat.pause })
  }
  let dernierFeu = -1
  const jeu = {
    P, circuit, joueur, scène: sc, décor, état: etat,
    image(dtMs, entrée) {
      const dt = Math.min(0.1, dtMs / 1000)
      if (!etat.pause) { etat.acc += dt; let n = 0, ent = entrée; while (etat.acc >= PAS && n < 6) { avancerPartie(P, ent, PAS); ent = { ...ent, objet: false }; etat.acc -= PAS; etat.t += PAS; n++ } if (n === 6) etat.acc = 0; joueur.volant = entrée.volant || 0 }
      traiter(); if (P.feux !== dernierFeu) { dernierFeu = P.feux; décor.allumerFeux(P.phase === 'grille' ? P.feux : 4) }
      sync(dt); caméra(dt); sonMoteur(); sc.suivreOmbres(joueur.x, joueur.y, joueur.z)
      etat.messages = etat.messages.filter(m => m.jusqu > etat.t)
      etat.moyenne = etat.moyenne * 0.94 + Math.min(100, dtMs) * 0.06
      if (++etat.images % 40 === 0 && !etat.pause) { const max = sc.qualité.ratio; if (etat.moyenne > 22 && etat.ratio > 0.55) { etat.ratio = Math.max(0.55, etat.ratio * 0.85); sc.taille(sc.surface.largeur, sc.surface.hauteur, etat.ratio) } else if (etat.moyenne < 16.5 && etat.ratio < max) { etat.ratio = Math.min(max, etat.ratio * 1.1); sc.taille(sc.surface.largeur, sc.surface.hauteur, etat.ratio) } }
      sc.dessiner()
    },
    avancerSecondes(s, entrée = {}) { const n = Math.round(s / PAS); for (let i = 0; i < n; i++) { avancerPartie(P, entrée, PAS); etat.t += PAS } traiter(); etat.init = false; etat.capVue = joueur.cap },
    taille(l, h) { sc.taille(l, h, etat.ratio) },
    pause(v) { etat.pause = v; if (v) son?.silence() },
    automatique(v = true) { joueur.auto = !!v; joueur.ia = v ? { off: 0, phase: 1, délai: 0, vitesse: 1 } : null },
    instantané() {
      const k = joueur, cl = P.classement, tour = Math.max(1, Math.min(tours, Math.floor(k.dist / P.L) + 1))
      return {
        phase: P.phase, feux: P.feux, position: k.position, total: cl.length, tour, tours, vitesse: Math.abs(k.u) * 3.6 * 1.25, objet: k.objet, fruits: k.fruits, chrono: P.phase === 'grille' ? 0 : Math.max(0, P.tCourse - (k.débutTour ?? 0)),
        meilleur: Number.isFinite(k.meilleur) ? k.meilleur : null, charge: k.dérive ? k.charge : 0, turbo: k.turbo > 0, bouclier: k.bouclier > 0, fini: P.fini, arrivé: k.arrivé,
        classement: cl.map(q => ({ id: q.id, nom: q.nom, position: q.position, humain: q.humain, couleur: q.perso.kart })), messages: etat.messages.map(m => ({ texte: m.texte, ton: m.ton })),
        position2D: P.karts.map(q => ({ id: q.id, humain: q.humain, x: q.x, z: q.z, couleur: q.perso.kart })),
      }
    },
    résultats: () => résultats(P),
    détruire() { part.détruire(); décor.détruire(); for (const m of projMesh.values()) sc.scène.remove(m); for (const { o } of karts3D) o.groupe.traverse(x => { if (x.geometry) x.geometry.dispose() }); sc.détruire() },
  }
  jeu.taille(canvas.clientWidth || 800, canvas.clientHeight || 450); sync(0.016); caméra(0.016)
  return jeu
}

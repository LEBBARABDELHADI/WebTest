// Une course de kart : départ (3 feux), tours, fruits, boîtes à objets (fusée, bombe, caisse piégée, turbo, bouclier), turbos au sol, adversaires, classement.
import { PAS, nouveauKart, avancerKart, toucher, persoPar } from './kart.js'
import { normaliserAngle } from '../course/piste.js'

export const DURÉE_FEUX = 4
export const POINTS = [10, 8, 6, 5, 4, 3, 2, 1]
const borner = (x, a, b) => (x < a ? a : x > b ? b : x)
export const NIVEAUX = { facile: { vitesse: 0.9, objets: 0.4 }, normal: { vitesse: 0.96, objets: 0.7 }, difficile: { vitesse: 1.02, objets: 1 } }
// poids de tirage des objets selon le rang (du premier au dernier quart du classement) : les derniers reçoivent les meilleurs objets
const POIDS = { fusée: [0, 1, 3, 4], bombe: [3, 3, 2, 1], caisse: [4, 3, 2, 1], turbo: [1, 2, 3, 4], bouclier: [3, 2, 1, 1] }

export function créerPartie({ circuit, participants, tours = 3, difficulté = 'normal', graine = 1, rangJoueur = null }) {
  const { piste, L } = circuit
  let a = graine >>> 0 || 1; const rnd = () => { a = (Math.imul(a, 1664525) + 1013904223) >>> 0; return a / 4294967296 }
  const ordre = participants.filter(p => !p.humain), hum = participants.filter(p => p.humain)
  for (let i = ordre.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ordre[i], ordre[j]] = [ordre[j], ordre[i]] }
  for (const h of hum) ordre.splice(rangJoueur === null ? ordre.length : Math.min(ordre.length, rangJoueur), 0, h)
  const niv = NIVEAUX[difficulté] || NIVEAUX.normal
  const karts = ordre.map((def, rang) => {
    const g = piste.grille(rang), k = nouveauKart(persoPar(def.perso), { x: g.x, y: g.y, z: g.z, cap: g.cap })
    k.id = def.id; k.nom = def.nom; k.humain = !!def.humain; k.rang0 = rang; k.p = piste.projeter(g.x, g.z); k.sPrec = k.p.s; k.dist = k.p.s - L; k.cr = -1; k.tours = []; k.arrivé = false; k.tempsArrivée = null
    k.meilleur = Infinity; k.débutTour = null; k.position = rang + 1; k.gazDepuis = 0; k.auto = false
    k.ia = k.humain ? null : { off: (rnd() - 0.5) * 14, phase: rnd() * 6, délai: 0, vitesse: niv.vitesse * (0.985 + rnd() * 0.03) }
    return k
  })
  return {
    circuit, piste, L, tours, difficulté, niv, karts, joueur: karts.find(k => k.humain) || null, phase: 'grille', t: 0, tCourse: 0, feux: 0, événements: [], fini: false, rnd,
    boîtes: circuit.boîtes.map(b => ({ ...b, retour: 0 })), fruits: circuit.fruits.map(f => ({ ...f, retour: 0 })), turbos: circuit.turbos, projectiles: [], pièges: [], classement: karts.slice(),
  }
}

const dsBoucle = (L, s1, s0) => { let d = s1 - s0; if (d < -L / 2) d += L; if (d > L / 2) d -= L; return d }

function tirerObjet(P, k) {
  const rang = P.classement.indexOf(k), tier = Math.min(3, Math.floor((rang / Math.max(1, P.karts.length)) * 4))
  let total = 0; for (const o in POIDS) total += POIDS[o][tier]
  let r = P.rnd() * total; for (const o in POIDS) { r -= POIDS[o][tier]; if (r <= 0) return o }
  return 'turbo'
}
const explosion = (P, x, z, rayon, par) => {
  P.événements.push({ type: 'explosion', x, z })
  for (const k of P.karts) if (Math.hypot(k.x - x, k.z - z) < rayon && k !== par?.protégé) { if (toucher(k)) P.événements.push({ type: 'touché', id: k.id, par: par?.id }) }
}

// Utilise l'objet du kart ; derrière = lâché derrière (frein tenu), sinon lancé devant
export function utiliserObjet(P, k, derrière = false) {
  const o = k.objet; if (!o || k.spin > 0) return false
  k.objet = null; P.événements.push({ type: 'objet', id: k.id, objet: o })
  const fx = Math.cos(k.cap), fz = -Math.sin(k.cap)
  if (o === 'turbo') { k.turbo = Math.max(k.turbo, 1.5); k.puissance = 1.45 }
  else if (o === 'bouclier') k.bouclier = 8
  else if (o === 'caisse') P.pièges.push({ type: 'caisse', x: k.x - fx * 3, z: k.z - fz * 3, y: k.y, id: k.id, armé: 0.5 })
  else if (o === 'bombe') {
    if (derrière) P.projectiles.push({ type: 'bombe', x: k.x - fx * 3, z: k.z - fz * 3, y: k.y, vx: 0, vz: 0, mèche: 3, id: k.id, armé: 0.4 })
    else P.projectiles.push({ type: 'bombe', x: k.x + fx * 3, z: k.z + fz * 3, y: k.y, vx: k.vx + fx * 34, vz: k.vz + fz * 34, mèche: 2.4, id: k.id, armé: 0.3 })
  } else if (o === 'fusée') {
    let cible = null, dmin = Infinity
    for (const q of P.karts) { if (q === k) continue; const ds = q.dist - k.dist; if (ds > 0 && ds < dmin) { dmin = ds; cible = q } }
    P.projectiles.push({ type: 'fusée', x: k.x + fx * 3, z: k.z + fz * 3, y: k.y, cap: k.cap, vit: Math.max(50, k.u + 22), cible: derrière ? null : cible, ttl: 7, id: k.id, armé: 0.2 })
  }
  return true
}

function commandesIA(P, k) {
  const { piste, L } = P, ia = k.ia, v = Math.abs(k.u)
  let off = ia.off
  for (const q of P.karts) { if (q === k) continue; const ds = dsBoucle(L, q.p.s, k.p.s); if (ds > 0 && ds < 10 && Math.abs(q.p.d - k.p.d) < 3) off = borner(k.p.d + (k.p.d > q.p.d ? 5 : -5), -9, 9) }
  const cible = piste.point((k.p.s + 9 + 0.4 * v) % L, off)
  const err = normaliserAngle(Math.atan2(-(cible.z - k.z), cible.x - k.x) - k.cap)
  const dv = k.p.d, ctrl = { volant: borner(err * 2.2, -1, 1), gaz: 1, frein: 0, dérive: false }
  if (k.p.hw && Math.abs(dv) > k.p.hw + 1) ctrl.volant = borner(-dv * 0.4 + err, -1, 1)
  // dérapage sur les grandes courbes (les adversaires aussi chargent des turbos)
  const prochain = Math.abs(normaliserAngle(piste.CAP[Math.floor(((k.p.s + 35) % L) / piste.pas) % piste.n] - k.cap))
  if (v > 22 && prochain > 0.55 && Math.abs(err) > 0.12 && P.niv.objets > 0.5) { ctrl.dérive = true; ctrl.volant = borner(Math.sign(err) * 0.8 + err, -1, 1) }
  // objets
  if (k.objet) {
    ia.délai += PAS
    const devant = P.karts.some(q => q !== k && dsBoucle(L, q.p.s, k.p.s) > 3 && dsBoucle(L, q.p.s, k.p.s) < 45 && Math.abs(q.p.d - k.p.d) < 7)
    const derr = P.karts.some(q => q !== k && dsBoucle(L, q.p.s, k.p.s) < -3 && dsBoucle(L, q.p.s, k.p.s) > -25 && Math.abs(q.p.d - k.p.d) < 6)
    if (ia.délai > 1.2 + ia.phase * 0.3) {
      const o = k.objet
      if (o === 'turbo' || (o === 'bouclier' && derr) || ((o === 'fusée' || o === 'bombe') && devant) || ((o === 'caisse' || (o === 'bombe' && !devant)) && derr)) { utiliserObjet(P, k, (o === 'caisse' || o === 'bombe') && !devant); ia.délai = 0 }
      else if (ia.délai > 9) { utiliserObjet(P, k, true); ia.délai = 0 }
    }
  }
  return ctrl
}

export function avancerPartie(P, entrée = {}, dt = PAS) {
  const { piste, L, karts } = P
  P.t += dt
  if (P.phase === 'grille') {
    const f = Math.min(3, Math.floor(P.t)); if (f !== P.feux) { P.feux = f; if (f > 0) P.événements.push({ type: 'feu', n: f }) }
    if (entrée.gaz) { for (const k of karts) if (k.humain && !k.gazDepuis) k.gazDepuis = P.t }
    if (P.t >= DURÉE_FEUX) {
      P.phase = 'course'; P.tCourse = 0; P.feux = 0; P.événements.push({ type: 'départ' })
      for (const k of karts) if (k.humain) {
        const tg = k.gazDepuis ? P.t - k.gazDepuis : 0
        if (k.gazDepuis && tg < 0.45) { k.turbo = 1.0; k.puissance = 1.4; P.événements.push({ type: 'départ-parfait', id: k.id }) }
        else if (k.gazDepuis && tg > 1.6) { k.noyé = 0.9; P.événements.push({ type: 'moteur-noyé', id: k.id }) }
      } else if (P.rnd() < P.niv.objets * 0.5) { k.turbo = 0.8 }
    }
  } else P.tCourse += dt
  const enCourse = P.phase !== 'grille'
  const hum = P.joueur
  for (const k of karts) {
    let cmd
    if (!enCourse) cmd = { volant: 0, gaz: 0, frein: 1, dérive: false }
    else if (k.humain && !k.auto) { cmd = { volant: entrée.volant || 0, gaz: entrée.gaz || 0, frein: entrée.frein || 0, dérive: !!entrée.dérive }; if (entrée.objet) utiliserObjet(P, k, (entrée.frein || 0) > 0.4) }
    else {
      cmd = commandesIA(P, k)
      let f = k.ia ? k.ia.vitesse : 0.96
      if (hum && !hum.arrivé && k.ia) { const delta = k.dist - hum.dist; f *= delta > 60 ? 1 - 0.06 * borner((delta - 60) / 150, 0, 1) : delta < -40 ? 1 + 0.05 * borner((-delta - 40) / 150, 0, 1) : 1 }
      k.perso = { ...k.perso, vitesse: persoPar(k.perso.id).vitesse * f }
    }
    avancerKart(k, cmd, piste, dt)
  }
  // collisions kart contre kart
  for (let i = 0; i < karts.length; i++) for (let j = i + 1; j < karts.length; j++) {
    const A = karts[i], B = karts[j], dx = B.x - A.x, dz = B.z - A.z, d = Math.hypot(dx, dz)
    if (d < 2.3 && d > 1e-4) {
      const nx = dx / d, nz = dz / d, rec = (2.3 - d), mA = A.perso.poids, mB = B.perso.poids, tot = mA + mB
      A.x -= nx * rec * (mB / tot); A.z -= nz * rec * (mB / tot); B.x += nx * rec * (mA / tot); B.z += nz * rec * (mA / tot)
      const vr = (B.vx - A.vx) * nx + (B.vz - A.vz) * nz
      if (vr < 0) { const imp = -vr * 0.9; A.vx -= nx * imp * (mB / tot); A.vz -= nz * imp * (mB / tot); B.vx += nx * imp * (mA / tot); B.vz += nz * imp * (mA / tot); if (imp > 3 && (A.humain || B.humain)) P.événements.push({ type: 'choc', force: Math.min(1, imp / 12) }) }
    }
  }
  // fruits, boîtes, turbos
  for (const k of karts) {
    for (const f of P.fruits) { if (f.retour > 0) continue; if (Math.abs(f.x - k.x) < 2.2 && Math.abs(f.z - k.z) < 2.2) { if (k.fruits < 10) k.fruits++; f.retour = 8; if (k.humain) P.événements.push({ type: 'fruit', n: k.fruits }) } }
    for (const b of P.boîtes) { if (b.retour > 0 || k.objet) continue; if (Math.hypot(b.x - k.x, b.z - k.z) < 3) { b.retour = 4; k.objet = tirerObjet(P, k); P.événements.push({ type: 'boîte', id: k.id, objet: k.objet }) } }
    for (const t of P.turbos) { if (Math.abs(dsBoucle(L, k.p.s, t.s)) < 3 && Math.abs(k.p.d - t.d) < 5 && k.turbo < 0.7) { k.turbo = 1.0; k.puissance = 1.4; P.événements.push({ type: 'plaque', id: k.id }) } }
    for (const s of k.signaux.splice(0)) if (k.humain) P.événements.push({ type: s })
  }
  for (const f of P.fruits) if (f.retour > 0) f.retour -= dt
  for (const b of P.boîtes) if (b.retour > 0) b.retour -= dt
  // projectiles et pièges
  for (const pr of P.projectiles) {
    pr.armé -= dt
    if (pr.type === 'bombe') {
      pr.x += pr.vx * dt; pr.z += pr.vz * dt; pr.vx *= Math.exp(-1.2 * dt); pr.vz *= Math.exp(-1.2 * dt); pr.mèche -= dt
      const q = piste.projeter(pr.x, pr.z); pr.y = q.y
      let boum = pr.mèche <= 0; if (pr.armé <= 0) for (const k of karts) if (Math.hypot(k.x - pr.x, k.z - pr.z) < 1.8) boum = true
      if (boum) { pr.mort = true; explosion(P, pr.x, pr.z, 6.5, { id: pr.id }) }
    } else {
      pr.ttl -= dt
      let ang
      if (pr.cible) ang = Math.atan2(-(pr.cible.z - pr.z), pr.cible.x - pr.x)
      else { const q = piste.projeter(pr.x, pr.z), c = piste.point((q.s + 14) % L, 0); ang = Math.atan2(-(c.z - pr.z), c.x - pr.x) }
      pr.cap += borner(normaliserAngle(ang - pr.cap), -3.2 * dt, 3.2 * dt)
      pr.x += Math.cos(pr.cap) * pr.vit * dt; pr.z += -Math.sin(pr.cap) * pr.vit * dt; pr.y = piste.projeter(pr.x, pr.z).y
      let boum = pr.ttl <= 0; if (pr.armé <= 0) for (const k of karts) if (k.id !== pr.id && Math.hypot(k.x - pr.x, k.z - pr.z) < 2) boum = true
      if (boum) { pr.mort = true; explosion(P, pr.x, pr.z, 4, { id: pr.id }) }
    }
  }
  for (const c of P.pièges) {
    c.armé -= dt
    if (c.armé <= 0) for (const k of karts) if (Math.hypot(k.x - c.x, k.z - c.z) < 2) { c.mort = true; explosion(P, c.x, c.z, 5, { id: c.id }); break }
  }
  P.projectiles = P.projectiles.filter(x => !x.mort); P.pièges = P.pièges.filter(x => !x.mort)
  // progression, tours
  for (const k of karts) {
    const ds = dsBoucle(L, k.p.s, k.sPrec); k.sPrec = k.p.s; k.dist += ds
    const c = Math.floor(k.dist / L)
    if (enCourse && !k.arrivé && c > k.cr) {
      k.cr = c
      if (c >= 1) { const t = P.tCourse - k.débutTour; k.tours.push(t); if (t < k.meilleur) k.meilleur = t; if (k.humain && c < P.tours) P.événements.push({ type: 'tour', tour: c + 1, meilleur: t <= k.meilleur }) }
      k.débutTour = P.tCourse
    }
    if (enCourse && !k.arrivé && k.dist >= P.tours * L) { k.arrivé = true; k.tempsArrivée = P.tCourse; P.événements.push({ type: 'arrivée', id: k.id }); if (k.humain) { k.auto = true; k.ia = { off: 0, phase: 0, délai: 0, vitesse: 0.92 } } }
  }
  P.classement = karts.slice().sort((a, b) => (a.arrivé && b.arrivé ? a.tempsArrivée - b.tempsArrivée : a.arrivé ? -1 : b.arrivé ? 1 : b.dist - a.dist))
  P.classement.forEach((k, i) => { k.position = i + 1 })
  if (!P.fini && enCourse && (hum ? hum.arrivé : karts.every(k => k.arrivé))) { P.fini = true; P.phase = 'fini'; P.événements.push({ type: 'fin' }) }
  return P
}

export function résultats(P) {
  return P.classement.map(k => ({ id: k.id, nom: k.nom, humain: k.humain, perso: k.perso.id, position: k.position, arrivé: k.arrivé, temps: k.tempsArrivée, meilleur: Number.isFinite(k.meilleur) ? k.meilleur : null, points: POINTS[k.position - 1] || 0 }))
}

// Kart « arcade » : accélération, dérapage contrôlé qui charge un turbo, sortie de piste, murs, tête-à-queue. Module pur (pas de DOM), pas fixe de 1/60 s.
import { normaliserAngle } from '../course/piste.js'

export const PAS = 1 / 60
export const MUR = 9                 // largeur de l'herbe avant le mur de roche
const borner = (x, a, b) => (x < a ? a : x > b ? b : x)

// Six personnages originaux : les statistiques changent la façon de conduire
export const PERSOS = [
  { id: 'zephyr', nom: 'Zéphyr', espèce: 'lézard', corps: 0x45c46a, kart: 0x2f7de1, vitesse: 1, accél: 1, adhérence: 1, poids: 1, desc: 'Équilibré : un bon choix pour débuter.' },
  { id: 'bulle', nom: 'Bulle', espèce: 'pingouin', corps: 0x2b3a55, kart: 0xf2f2f2, vitesse: 0.96, accél: 1.18, adhérence: 1.15, poids: 0.85, desc: 'Léger et nerveux : accélère fort et tourne court.' },
  { id: 'rouille', nom: 'Rouille', espèce: 'robot', corps: 0xb86a3a, kart: 0xd23a2a, vitesse: 1.06, accél: 0.88, adhérence: 0.9, poids: 1.2, desc: 'Costaud : la plus grande vitesse de pointe.' },
  { id: 'nova', nom: 'Nova', espèce: 'chouette', corps: 0x8a5ad0, kart: 0xffc83a, vitesse: 1.0, accél: 1.05, adhérence: 1.05, poids: 0.95, desc: 'Précise : excellente dans les enchaînements.' },
  { id: 'gus', nom: 'Gus', espèce: 'ours', corps: 0x8a5a36, kart: 0x2fa38a, vitesse: 1.03, accél: 0.95, adhérence: 0.95, poids: 1.3, desc: 'Lourd : pousse les adversaires sans reculer.' },
  { id: 'mirza', nom: 'Mirza', espèce: 'grenouille', corps: 0xe0508a, kart: 0x7a3ad0, vitesse: 0.94, accél: 1.22, adhérence: 1.2, poids: 0.8, desc: 'Agile : démarre vite et dérape facilement.' },
]
export const persoPar = id => PERSOS.find(p => p.id === id) || PERSOS[0]

export function nouveauKart(perso, { x, y, z, cap }) {
  return {
    perso, x, y, z, cap, vx: 0, vz: 0, u: 0, w: 0, giration: 0, spin: 0, noyé: 0, invul: 0, bouclier: 0, turbo: 0, puissance: 1.4, dérive: 0, charge: 0, saut: 0, fruits: 0, objet: null,
    surface: 'asphalte', p: null, signaux: [], vitesseMaxEff: 34,
  }
}

// cmd : { volant (−1 droite … +1 gauche), gaz 0..1, frein 0..1, dérive (bool) }
export function avancerKart(k, cmd, piste, dt = PAS) {
  const pr = k.perso, vb = 34 * pr.vitesse
  for (const c of ['turbo', 'invul', 'bouclier', 'spin', 'noyé', 'saut']) if (k[c] > 0) k[c] = Math.max(0, k[c] - dt)
  const libre = k.spin <= 0 && k.noyé <= 0
  const volant = libre ? borner(cmd.volant || 0, -1, 1) : 0, gaz = libre ? cmd.gaz || 0 : 0, frein = libre ? cmd.frein || 0 : 0
  const hors = k.surface !== 'asphalte'
  // 1. lacet (le cap tourne ; la vitesse, elle, garde sa direction : c'est ce qui fait glisser le kart)
  let u = k.vx * Math.cos(k.cap) + k.vz * -Math.sin(k.cap)
  const sens = u < -0.5 ? -1 : 1, rapport = Math.min(1, Math.abs(u) / 8)
  let lacet = 0
  if (k.dérive === 0 && libre && cmd.dérive && u > 0.55 * vb && Math.abs(volant) > 0.25) { k.dérive = Math.sign(volant); k.charge = 0; k.saut = 0.22; k.signaux.push('saut') }
  if (k.dérive !== 0) {
    if (!cmd.dérive || u < 0.35 * vb || !libre) {
      const n = k.charge > 2.1 ? 3 : k.charge > 1.3 ? 2 : k.charge > 0.55 ? 1 : 0
      if (n) { k.turbo = [0, 0.6, 1.1, 1.7][n]; k.puissance = [1, 1.32, 1.4, 1.5][n]; k.signaux.push('turbo' + n) }
      k.dérive = 0; k.charge = 0
    } else { lacet = k.dérive * (0.95 + 0.55 * volant * k.dérive) * 1.35 * pr.adhérence; k.charge += dt * (0.8 + 0.6 * Math.abs(volant)) }
  } else lacet = volant * (2.1 - 0.85 * Math.min(1, Math.abs(u) / vb)) * pr.adhérence * rapport * sens
  if (k.spin > 0) k.giration += 13 * dt; else k.giration = 0
  k.cap = normaliserAngle(k.cap + lacet * dt)
  // 2. vitesse avant / latérale par rapport au nouveau cap
  const fx = Math.cos(k.cap), fz = -Math.sin(k.cap), lx = -Math.sin(k.cap), lz = -Math.cos(k.cap)
  u = k.vx * fx + k.vz * fz; let w = k.vx * lx + k.vz * lz
  let vmax = vb * (1 + 0.012 * k.fruits) * (hors ? 0.5 : 1)
  if (k.turbo > 0) vmax = Math.max(vmax, vb * k.puissance)
  k.vitesseMaxEff = vmax
  if (gaz > 0) u += (vmax - u) * 0.95 * pr.accél * gaz * dt * (u < vmax ? 1 : 3)
  else u -= u * 0.35 * dt
  if (k.turbo > 0) u += (vmax - u) * 4 * dt
  if (u > vmax) u -= (u - vmax) * 1.4 * dt
  if (frein > 0) { if (u > 0.5) u -= 40 * frein * dt; else u = Math.max(-9, u - 15 * frein * dt) }
  if (k.dérive === 0) u -= Math.abs(volant) * Math.max(0, u) * 0.1 * dt        // les virages serrés font perdre de la vitesse
  const grip = (k.dérive ? 1.5 : 7.5) * pr.adhérence * (hors ? 0.7 : 1)
  w *= Math.exp(-grip * dt)
  if (k.spin > 0) { u *= Math.exp(-3 * dt); w *= Math.exp(-3 * dt) }
  k.u = u; k.w = w
  k.vx = fx * u + lx * w; k.vz = fz * u + lz * w
  k.x += k.vx * dt; k.z += k.vz * dt
  // 3. piste : surface, mur de roche
  const p = piste.projeter(k.x, k.z, k.p ? k.p.i : -1), d = p.d, ad = Math.abs(d)
  k.surface = ad <= p.hw ? 'asphalte' : 'herbe'
  if (ad > p.hw + MUR) {
    const sg = Math.sign(d), nx = p.nx * sg, nz = p.nz * sg, exc = ad - (p.hw + MUR)
    k.x -= nx * exc; k.z -= nz * exc
    const vn = k.vx * nx + k.vz * nz
    if (vn > 0) { k.vx -= 1.7 * vn * nx; k.vz -= 1.7 * vn * nz; k.vx *= 0.88; k.vz *= 0.88; if (vn > 5) k.signaux.push('mur') }
  }
  k.p = piste.projeter(k.x, k.z, p.i); k.y = k.p.y
}

// Tête-à-queue (explosion, missile) : le bouclier absorbe le coup ; renvoie vrai si le kart est touché
export function toucher(k, durée = 1.3) {
  if (k.invul > 0) return false
  if (k.bouclier > 0) { k.bouclier = 0; k.invul = 0.8; k.signaux.push('bouclier'); return false }
  k.spin = durée; k.invul = durée + 1.6; k.dérive = 0; k.charge = 0; k.turbo = 0
  const perdus = Math.min(k.fruits, 2); k.fruits -= perdus
  k.signaux.push('touché'); return true
}

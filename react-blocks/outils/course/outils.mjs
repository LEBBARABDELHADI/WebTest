// Aides communes aux tests de la course : simulation sur piste plate, mesures de performance
import { VOITURES, nouvelleVoiture, avancer, PAS_PHYSIQUE } from '../../src/lib/course/voiture.js'
export const PLAT = { adhAV: 1, adhAR: 1, roul: 0, penteAvant: 0, penteGauche: 0, aides: { abs: true, antipatinage: true, stabilité: true } }
export const sans_aides = { ...PLAT, aides: { abs: false, antipatinage: false, stabilité: false } }
export function simuler(spec, commandes, durée, { ctx = PLAT, u0 = 0, pas = PAS_PHYSIQUE, surPas } = {}) {
  const c = nouvelleVoiture(spec, { x: 0, z: 0, cap: 0 }); c.u = u0
  if (u0 > 0) { c.rapport = 1; for (let g = 1; g <= spec.boîte.rapports.length; g++) { const r = (u0 / spec.rayonRoue) * spec.boîte.rapports[g - 1] * spec.boîte.finale * 30 / Math.PI; if (r < spec.moteur.rouge * 0.85) c.rapport = g } }
  const n = Math.round(durée / pas)
  for (let i = 0; i < n; i++) { const t = i * pas; avancer(c, typeof commandes === 'function' ? commandes(t, c) : commandes, ctx, pas); if (surPas) surPas(c, t) }
  return c
}
export { VOITURES }

export function pilotageCercle(spec, R, vit) {
  return (t, c0) => {
    const X = c0.x, Y = -c0.z, rx = X, ry = Y - R, theta = Math.atan2(ry, rx), e = Math.hypot(rx, ry) - R
    let herr = theta + Math.PI / 2 - c0.cap; herr = Math.atan2(Math.sin(herr), Math.cos(herr))
    const dmax = spec.direction.braquageMax / (1 + (Math.abs(c0.u) / spec.direction.vitesseRéduction) ** 2)
    const volant = Math.max(-1, Math.min(1, Math.atan(spec.empattement / R) / dmax + 0.1 * e + 1.6 * herr))
    return { gaz: c0.u < vit ? 1 : 0, frein: c0.u > vit + 0.5 ? 0.3 : 0, volant }
  }
}

// Circuits du jeu de kart : boucles fermées générées par une formule (donc sans croisement), avec leur décor, leurs boîtes à objets, tremplins turbo et fruits.
import { créerPiste } from '../course/piste.js'

function boucle({ N = 30, R, a, b, c = 0, phi, psi = 0, haut, fh = 2, largeur }) {
  const pts = []
  for (let k = 0; k < N; k++) {
    const t = (k / N) * Math.PI * 2, r = R * (1 + a * Math.cos(2 * t + phi) + b * Math.sin(3 * t + psi) + c * Math.cos(5 * t))
    pts.push([r * Math.cos(t), r * Math.sin(t), haut * Math.sin(fh * t + 0.7) + haut, largeur, 0])
  }
  return pts
}

export const CIRCUITS = [
  { id: 'plage', nom: 'Plage du Couchant', description: 'Sable doré, vagues et palmiers : un circuit rapide pour apprendre à déraper.', échelle: 1, points: boucle({ R: 205, a: 0.2, b: 0.12, c: 0.03, phi: 0.4, haut: 2.5, largeur: 26 }),
    déco: { sol: 0x5e9a3a, route: '#d9b57a', bord: '#fff4d6', ciel: { élévation: 7, azimut: 250 }, brume: 0xf6c9a6, mur: ['#b98a5a', '#e0b27c'], eau: 0x2fa7d4, arbres: 'palmier', densité: 1 } },
  { id: 'canyon', nom: 'Canyon des Falaises', description: 'Roche rouge, virages serrés et relief : le moindre écart se paie.', échelle: 1, points: boucle({ R: 215, a: 0.26, b: 0.16, c: 0.05, phi: 1.3, psi: 0.8, haut: 8, fh: 3, largeur: 24 }),
    déco: { sol: 0x9c6b3e, route: '#c98f5b', bord: '#ffe2b8', ciel: { élévation: 14, azimut: 200 }, brume: 0xf2b88a, mur: ['#a4522f', '#d98a52'], eau: 0x3a8fb0, arbres: 'cactus', densité: 0.7 } },
  { id: 'ile', nom: 'Île des Cocotiers', description: 'Jungle luxuriante, route étroite et pente raide : réservée aux pilotes habiles.', échelle: 1, points: boucle({ R: 195, a: 0.24, b: 0.2, c: 0.06, phi: 2.1, psi: 1.7, haut: 5, fh: 2, largeur: 23 }),
    déco: { sol: 0x2f7d3a, route: '#9a8a6a', bord: '#f5f0d0', ciel: { élévation: 22, azimut: 140 }, brume: 0xb8d8c8, mur: ['#6b5a3a', '#9a8458'], eau: 0x2b86a8, arbres: 'palmier', densité: 1.6 } },
  { id: 'caverne', nom: 'Caverne Lumineuse', description: 'Galeries sombres éclairées de cristaux verts et de torches : brouillard épais et virages à l\'aveugle.', échelle: 1, points: boucle({ R: 200, a: 0.3, b: 0.22, c: 0.07, phi: 0.9, psi: 2.6, haut: 6, fh: 3, largeur: 23 }),
    déco: { sol: 0x1c4a48, route: '#566a72', bord: '#9fe8d0', ciel: { élévation: 3, azimut: 90 }, brume: 0x123a3c, mur: ['#34464a', '#5a7468'], eau: 0x0f6a5a, arbres: 'cristal', densité: 1.5, fog: [40, 520] } },
]

// Éléments posés sur la piste, en abscisse curviligne s et décalage latéral d (gauche positif)
export function créerCircuit(id) {
  const def = CIRCUITS.find(c => c.id === id) || CIRCUITS[0], piste = créerPiste(def, { pas: 3 }), L = piste.longueur
  const sur = (s, d) => { const q = piste.point(((s % L) + L) % L, d); return { s: ((s % L) + L) % L, d, x: q.x, y: q.y, z: q.z, cap: q.cap } }
  const boîtes = [], turbos = [], fruits = []
  for (const f of [0.1, 0.35, 0.6, 0.85]) for (const d of [-8, 0, 8]) boîtes.push(sur(f * L, d))
  for (const f of [0.22, 0.47, 0.72, 0.95]) turbos.push(sur(f * L, ((f * 17) % 1 - 0.5) * 12))
  for (const f of [0.03, 0.16, 0.29, 0.42, 0.53, 0.66, 0.78, 0.9]) for (let i = 0; i < 4; i++) fruits.push(sur(f * L + i * 5, Math.sin(f * 40) * 6))
  return { def, piste, L, boîtes, turbos, fruits, sur }
}

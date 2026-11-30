import test from 'node:test'
import assert from 'node:assert/strict'
import { VOITURES, vitesseMax, forceMotrice, accélérationMax, freinageMax, adhérenceLatérale, vitesseKmh, nouvelleVoiture, avancer, PAS_PHYSIQUE, G } from '../../src/lib/course/voiture.js'
import { PLAT, sans_aides, simuler, pilotageCercle } from './outils.mjs'

const fini = c => ['x', 'z', 'cap', 'u', 'v', 'r', 'rpm', 'braquage'].every(k => Number.isFinite(c[k]))

test('les quatre voitures sont complètes et crédibles', () => {
  assert.equal(VOITURES.length, 4); assert.equal(new Set(VOITURES.map(v => v.id)).size, 4)
  for (const v of VOITURES) {
    assert.ok(v.masse > 1000 && v.masse < 2200, v.id + ' masse'); assert.ok(v.empattement > 2.4 && v.empattement < 3.1)
    assert.ok(v.longueur > v.empattement && v.largeur > v.voie && v.hauteur > 1 && v.hauteur < 1.6)
    assert.ok(v.répAvant > 0.38 && v.répAvant < 0.65 && v.hauteurCG > 0.4 && v.hauteurCG < 0.7)
    const pts = v.moteur.courbe; for (let i = 1; i < pts.length; i++) assert.ok(pts[i][0] > pts[i - 1][0], v.id + ' régimes croissants')
    assert.ok(pts[pts.length - 1][0] >= v.moteur.rouge, 'la courbe couvre la zone rouge')
    assert.ok(['AR', 'AV', 'INT'].includes(v.transmission)); assert.ok(v.boîte.rapports.every((r, i, t) => !i || r < t[i - 1]), 'rapports décroissants')
    const vmax = vitesseMax(v) * 3.6; assert.ok(vmax > 240 && vmax < 350, `${v.id} : ${vmax.toFixed(0)} km/h`)
    const pic = Math.max(...pts.map(p => p[1] * p[0] * Math.PI / 30)) / 1000; assert.ok(pic > 200 && pic < 520, `${v.id} : ${pic.toFixed(0)} kW`)
  }
})

test('accélération : 0 à 100 km/h dans la fourchette réelle, la plus puissante la plus rapide', () => {
  const temps = {}
  for (const v of VOITURES) {
    let t100 = null, t200 = null
    simuler(v, { gaz: 1, frein: 0, volant: 0 }, 30, { surPas: (c, t) => { if (t100 === null && c.u >= 100 / 3.6) t100 = t; if (t200 === null && c.u >= 200 / 3.6) t200 = t } })
    temps[v.id] = [t100, t200]
  }
  for (const [id, [a, b]] of Object.entries(temps)) { assert.ok(a > 2.6 && a < 6, `${id} 0-100 : ${a}`); assert.ok(b > 8 && b < 22, `${id} 0-200 : ${b}`) }
  assert.ok(temps.orion[0] < temps.aster[0] && temps.orion[0] < temps.taurus[0], 'la supercar est la plus rapide')
  assert.ok(temps.orion[1] < temps.vega[1], 'à 200, la supercar devance la compacte')
})

test('vitesse de pointe atteinte et stable, régime sous la zone rouge', () => {
  for (const v of VOITURES) {
    const c = simuler(v, { gaz: 1, frein: 0, volant: 0 }, 90); const kmh = vitesseKmh(c), vm = vitesseMax(v) * 3.6
    assert.ok(Math.abs(kmh - vm) < 12, `${v.id} : ${kmh.toFixed(0)} km/h pour ${vm.toFixed(0)} théoriques`)
    assert.ok(c.rpm <= v.moteur.rouge + 250 && c.rapport === v.boîte.rapports.length, `${v.id} régime ${c.rpm.toFixed(0)}, rapport ${c.rapport}`)
  }
})

test('freinage : 100 → 0 km/h en 30 à 45 m, ABS efficace, la voiture reste droite', () => {
  for (const v of VOITURES) {
    let x0 = null, dist = null
    const c = simuler(v, (t, c0) => ({ gaz: 0, frein: 1, volant: 0 }), 6, { u0: 100 / 3.6, surPas: (c, t) => { if (x0 === null) x0 = c.x; if (dist === null && c.u < 0.3) dist = c.x - x0 } })
    assert.ok(dist > 25 && dist < 46, `${v.id} : ${dist?.toFixed(1)} m`); assert.ok(Math.abs(c.cap) < 0.02 && Math.abs(c.z) < 0.5, `${v.id} dévie en freinant`)
    const d2 = (100 / 3.6) ** 2 / (2 * freinageMax(v, 0)); assert.ok(Math.abs(dist - d2) / d2 < 0.35, `${v.id} : ${dist.toFixed(1)} m mesurés, ${d2.toFixed(1)} m prévus par l'IA`)
  }
})

test('à l\'arrêt, sans pédale, la voiture ne bouge pas', () => {
  for (const v of VOITURES) { const c = simuler(v, { gaz: 0, frein: 0, volant: 0 }, 20); assert.ok(Math.hypot(c.x, c.z) < 0.01 && Math.abs(c.u) < 0.01 && Math.abs(c.r) < 1e-3, v.id) }
})

// Pilote automatique sur un cercle de rayon R (centre à gauche de la voiture au départ) à vitesse constante : renvoie la commande
test('adhérence latérale : cercle à rayon constant, de 0,85 à 1,8 g, plus de g à grande vitesse avec l\'appui', () => {
  const R = 80, gMax = {}
  for (const v of VOITURES) {
    let tenue = 0
    for (let kmh = 50; kmh <= 300; kmh += 5) {
      const vit = kmh / 3.6
      let somme = 0, n = 0, pire = 0
      const c = simuler(v, pilotageCercle(v, R, vit), 30, { u0: vit * 0.9, surPas: (c0, t) => { if (t > 22) { somme += c0.u; n++; pire = Math.max(pire, Math.abs(Math.hypot(c0.x, -c0.z - R) - R)) } } })
      if (fini(c) && pire < 5 && somme / n > vit * 0.95) tenue = vit; else if (kmh > 50) break
    }
    gMax[v.id] = tenue * tenue / R / G
  }
  for (const [id, g] of Object.entries(gMax)) assert.ok(g > 0.85 && g < 1.8, `${id} : ${g.toFixed(2)} g`)
  assert.ok(gMax.orion > gMax.taurus, 'pneus collants et appui : l\'Orion tient plus que la Taurus')
})

test('stabilité numérique : 2 minutes de commandes aléatoires brutales sans aucune valeur aberrante', () => {
  let graine = 12345; const alea = () => { graine = (graine * 1664525 + 1013904223) >>> 0; return graine / 4294967296 }
  for (const v of VOITURES) for (const ctx of [PLAT, sans_aides]) {
    let cmd = { gaz: 0, frein: 0, volant: 0, freinMain: 0 }, pire = 0
    const c = simuler(v, (t) => { if (alea() < 0.02) cmd = { gaz: alea() < 0.7 ? 1 : 0, frein: alea() < 0.25 ? 1 : 0, volant: alea() < 0.3 ? 0 : alea() * 2 - 1, freinMain: alea() < 0.1 ? 1 : 0 }; return cmd }, 120, { ctx, surPas: c0 => { pire = Math.max(pire, Math.abs(c0.u), Math.abs(c0.v) * 0.3, Math.abs(c0.r) * 3) } })
    assert.ok(fini(c), v.id); assert.ok(pire < 140, `${v.id} : valeur extrême ${pire.toFixed(0)}`)
  }
})

test('marche arrière : frein maintenu à l\'arrêt, la voiture recule puis repart vers l\'avant', () => {
  for (const v of VOITURES) {
    const c = simuler(v, (t) => (t < 4 ? { gaz: 0, frein: 1, volant: 0 } : { gaz: 1, frein: 0, volant: 0 }), 4)
    assert.ok(c.arrière && c.u < -2, `${v.id} : u = ${c.u.toFixed(2)}`)
    const c2 = simuler(v, (t) => (t < 4 ? { gaz: 0, frein: 1, volant: 0 } : { gaz: 1, frein: 0, volant: 0 }), 9)
    assert.ok(!c2.arrière && c2.u > 3, `${v.id} : repart vers l'avant, u = ${c2.u.toFixed(2)}`)
  }
})

test('le survirage existe sans aides (frein à main en courbe) et l\'aide de stabilité le réduit', () => {
  for (const v of VOITURES.filter(q => q.transmission === 'AR')) {
    const essai = ctx => { let rMax = 0; const c = simuler(v, (t) => ({ gaz: t < 1 ? 1 : 0.4, frein: 0, volant: 0.6, freinMain: t > 1.5 && t < 2.2 ? 1 : 0 }), 5, { ctx, u0: 25, surPas: c0 => { rMax = Math.max(rMax, Math.abs(c0.v) / Math.max(5, Math.abs(c0.u))) } }); return rMax }
    const sans = essai(sans_aides), avec = essai(PLAT)
    assert.ok(sans > 0.15, `${v.id} : dérive max sans aides ${sans.toFixed(2)}`); assert.ok(avec <= sans + 1e-9, `${v.id} : avec aides ${avec.toFixed(2)} pour ${sans.toFixed(2)} sans`)
  }
})

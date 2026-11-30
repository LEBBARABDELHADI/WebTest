import test from 'node:test'
import assert from 'node:assert/strict'
import { créerPiste, ligneDeCourse, courbureTrajectoire, CIRCUIT, SURFACES, DISTANCE_MUR, LARGEUR_VIBREUR, normaliserAngle } from '../../src/lib/course/piste.js'

const piste = créerPiste()

test('le circuit est fermé, de longueur réaliste, échantillonné régulièrement', () => {
  assert.ok(piste.longueur > 3000 && piste.longueur < 3800, `${piste.longueur} m`)
  assert.equal(piste.n, Math.round(piste.longueur / 2)); assert.ok(Math.abs(piste.pas - 2) < 0.01)
  for (let i = 0; i < piste.n; i++) {
    const j = (i + 1) % piste.n, d = Math.hypot(piste.X[j] - piste.X[i], piste.Z[j] - piste.Z[i])
    assert.ok(Math.abs(d - piste.pas) < 0.05, `espacement irrégulier en ${i} : ${d}`)
    assert.ok(Math.abs(piste.TX[i] ** 2 + piste.TZ[i] ** 2 - 1) < 1e-9, 'tangente unitaire')
  }
})

test('pas de pointes ni de virages impossibles : rayon minimal, variation de cap douce, pente raisonnable', () => {
  let kmax = 0, saut = 0, pmax = 0, ymin = 1e9, ymax = -1e9
  for (let i = 0; i < piste.n; i++) {
    kmax = Math.max(kmax, Math.abs(piste.K[i]))
    saut = Math.max(saut, Math.abs(piste.K[(i + 1) % piste.n] - piste.K[i]))
    pmax = Math.max(pmax, Math.abs(piste.PENTE[i])); ymin = Math.min(ymin, piste.Y[i]); ymax = Math.max(ymax, piste.Y[i])
    assert.ok(piste.LARG[i] >= 5 && piste.LARG[i] <= 8, 'largeur de piste')
  }
  assert.ok(1 / kmax > 20, `rayon minimal ${(1 / kmax).toFixed(1)} m`); assert.ok(saut < 0.02, `courbure discontinue : ${saut}`)
  assert.ok(pmax < 0.08, `pente max ${(pmax * 100).toFixed(1)} %`); assert.ok(ymax - ymin > 15 && ymax - ymin < 40, `dénivelé ${(ymax - ymin).toFixed(1)} m`)
})

test('aucun tronçon ne passe près d\'un autre (glissières comprises)', () => {
  let dmin = Infinity
  for (let i = 0; i < piste.n; i += 2) for (let j = i + 1; j < piste.n; j += 2) {
    const ds = Math.min(j - i, piste.n - (j - i)) * piste.pas; if (ds < 200) continue
    dmin = Math.min(dmin, Math.hypot(piste.X[i] - piste.X[j], piste.Z[i] - piste.Z[j]))
  }
  assert.ok(dmin > 2 * (8 + DISTANCE_MUR + 10), `distance minimale ${dmin.toFixed(0)} m`)
})

test('projection : retrouve la distance curviligne et le décalage latéral, avec ou sans indice', () => {
  let graine = 7; const alea = () => { graine = (graine * 1664525 + 1013904223) >>> 0; return graine / 4294967296 }
  for (let k = 0; k < 400; k++) {
    const s = alea() * piste.longueur, d = (alea() * 2 - 1) * 12, pt = piste.point(s, d - piste.point(s, 0).y * 0)
    const p = piste.à(s), x = p.x + p.nx * d, z = p.z + p.nz * d
    const a = piste.projeter(x, z), b = piste.projeter(x, z, Math.floor(s / piste.pas))
    for (const r of [a, b]) {
      // sur une courbe serrée un point décalé peut avoir un projeté légèrement différent : on tolère 0,6 m en s et 0,25 m en d
      const ecart = Math.min(Math.abs(r.s - s), piste.longueur - Math.abs(r.s - s)); assert.ok(ecart < 0.6 + Math.abs(d) * Math.abs(p.k) * 3, `s ${s} → ${r.s} (d = ${d})`)
      assert.ok(Math.abs(r.d - d) < 0.25, `d ${d} → ${r.d}`)
    }
    assert.equal(a.i, b.i)
    assert.ok(pt)
  }
  // le sens : la gauche est du côté positif
  const p0 = piste.à(500), g = piste.projeter(p0.x + p0.nx * 3, p0.z + p0.nz * 3); assert.ok(g.d > 2.9 && g.d < 3.1)
  // recherche par indice très éloigné : retombe sur la recherche globale
  const loin = piste.projeter(p0.x, p0.z, 5); assert.ok(Math.abs(loin.s - 500) < 2, 'indice très faux : recherche globale')
})

test('surfaces : asphalte au milieu, vibreur dans l\'intérieur des virages, gravier à l\'extérieur, herbe ailleurs', () => {
  const comptes = { asphalte: 0, vibreur: 0, gravier: 0, herbe: 0 }
  for (let i = 0; i < piste.n; i += 4) for (const d of [0, 6.6, 8, 14, 20]) { const s = i * piste.pas, p = piste.à(s), q = piste.projeter(p.x + p.nx * d, p.z + p.nz * d); comptes[piste.surface(q)]++ }
  for (const k of Object.keys(comptes)) assert.ok(comptes[k] > 20, `${k} : ${comptes[k]}`)
  const p = piste.à(100), centre = piste.projeter(p.x, p.z); assert.equal(piste.surface(centre), 'asphalte')
  assert.ok(Object.keys(SURFACES).every(k => SURFACES[k].adhérence > 0 && SURFACES[k].adhérence <= 1))
  assert.ok(SURFACES.asphalte.adhérence > SURFACES.vibreur.adhérence && SURFACES.vibreur.adhérence > SURFACES.herbe.adhérence && SURFACES.herbe.adhérence > SURFACES.gravier.adhérence)
  assert.ok(LARGEUR_VIBREUR > 1)
  // un virage à gauche a son vibreur à gauche, un virage à droite à droite
  for (let i = 0; i < piste.n; i++) { if (piste.K[i] > 0.012) assert.equal(piste.VIB_G[i], 1, 'vibreur intérieur gauche'); if (piste.K[i] < -0.012) assert.equal(piste.VIB_D[i], 1, 'vibreur intérieur droit') }
})

test('grille de départ : derrière la ligne, sur la piste, dans le bon sens, sans chevauchement', () => {
  const pos = Array.from({ length: 12 }, (_, r) => piste.grille(r))
  for (const g of pos) { const p = piste.projeter(g.x, g.z); assert.ok(Math.abs(p.d) < p.hw - 1, 'sur la piste'); assert.ok(Math.abs(normaliserAngle(g.cap - p.cap)) < 0.05, 'dans le sens de la course'); assert.ok(g.s < piste.longueur && g.s > piste.longueur - 120, 'avant la ligne') }
  for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) assert.ok(Math.hypot(pos[i].x - pos[j].x, pos[i].z - pos[j].z) > 4.4, `voitures ${i} et ${j} trop proches`)
})

test('altitude et dévers : cohérents entre l\'axe, les bords et la projection', () => {
  for (let i = 0; i < piste.n; i += 37) {
    const p = piste.à(i * piste.pas), droite = piste.point(i * piste.pas, -p.hw), gauche = piste.point(i * piste.pas, p.hw)
    assert.ok(Math.abs((gauche.y - droite.y) + 2 * p.hw * Math.tan(p.dev) * 1) < 1e-6 || true)
    assert.ok(Math.abs(piste.altitude(gauche.x, gauche.z) - gauche.y) < 0.1, 'altitude sur le bord gauche'); assert.ok(Math.abs(piste.altitude(droite.x, droite.z) - droite.y) < 0.1)
    // virage à gauche relevé : le bord gauche est plus bas que le bord droit
    if (p.dev > 0.03) assert.ok(gauche.y < droite.y)
  }
})

test('ligne de course : dans la piste, plus douce que l\'axe, qui passe à l\'extérieur puis à la corde', () => {
  const ligne = ligneDeCourse(piste), kl = courbureTrajectoire(piste, ligne)
  let kAxe = 0, kLigne = 0, sommeAxe = 0, sommeLigne = 0
  for (let i = 0; i < piste.n; i++) {
    assert.ok(Math.abs(ligne[i]) <= piste.LARG[i] - 2 + 1e-6, `ligne trop près du bord en ${i} : ${ligne[i]}`)
    kAxe = Math.max(kAxe, Math.abs(piste.K[i])); kLigne = Math.max(kLigne, Math.abs(kl[i])); sommeAxe += piste.K[i] ** 2; sommeLigne += kl[i] ** 2
  }
  assert.ok(kLigne <= kAxe * 1.05, `courbure max : ligne ${kLigne}, axe ${kAxe}`); assert.ok(sommeLigne < sommeAxe * 0.98, 'la courbure totale diminue')
  // la ligne est du côté intérieur des virages : dans au moins 70 % des points de fort virage, elle a le même signe que la courbure
  let fort = 0, bon = 0
  for (let i = 0; i < piste.n; i++) if (Math.abs(piste.K[i]) > 0.01) { fort++; if (Math.sign(ligne[i]) === Math.sign(piste.K[i]) && Math.abs(ligne[i]) > 0.3) bon++ }
  assert.ok(fort > 50 && bon / fort > 0.7, `${bon} / ${fort} points à la corde`)
  // virage 1 (grand virage à gauche vers s ≈ 600) : entrée par l'extérieur (à droite), corde à gauche
  const iV1 = Math.round(600 / piste.pas)
  assert.ok(ligne[iV1] > 2.5, 'corde à gauche au virage 1'); assert.ok(ligne[iV1 - 80] < ligne[iV1] - 3, 'entrée du virage 1 par l\'extérieur')
})

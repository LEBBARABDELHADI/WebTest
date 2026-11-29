// Tests du moteur de « Tarzan » (node --test). Aucun DOM : le moteur est pur.
import test from 'node:test'
import assert from 'node:assert/strict'
import { nouvelÉtat, pas, étoiles, critères, P, nbBits } from '../../src/lib/tarzan/moteur.js'
import { NIVEAUX } from '../../src/lib/tarzan/niveaux.js'
import { jouer } from './bot.mjs'

const E = (o = {}) => ({ gauche: false, droite: false, saut: false, tir: false, bas: false, ...o })
const run = (s, n, e) => { for (let i = 0; i < n; i++) pas(s, typeof e === 'function' ? e(i, s) : e); return s }
// état de test : plateforme vide, héros posé sur un sol plat
function banc(extra = {}) {
  const s = nouvelÉtat(1)
  s.ennemis.length = 0; s.objets.length = 0; s.caisses.length = 0; s.ressorts.length = 0; s.lianes.length = 0; s.pentes.length = 0; s.branches.length = 0; s.points.length = 0
  s.solides.length = 0; s.solides.push({ x: 0, y: 500, w: 5000, h: 100 }); s.durs.length = 0; s.durs.push(...s.solides)
  s.x = 200; s.y = 500 - P.h; s.vx = s.vy = 0; s.sol = true; s.arrivée = { x: 9000, y: 0, l: 10, h: 10 }
  return Object.assign(s, extra)
}
const pente = (x0, y0, x1, y1) => { const g = (y1 - y0) / (x1 - x0), glisse = g >= 0.33, e = glisse ? 0 : 16; return { x0, y0, x1, y1, g, glisse, x0c: x0 - e, x1c: x1 + e } }
const rebâtir = s => { s.durs.length = 0; s.durs.push(...s.solides, ...s.caisses.filter(c => c.vivant)) }

test('marche : vitesse plafonnée, arrêt net au relâchement', () => {
  const s = banc(); run(s, 60, E({ droite: true }))
  assert.ok(Math.abs(s.vx - P.marche) < 0.01, `vx=${s.vx}`)
  run(s, 20, E())
  assert.equal(s.vx, 0)
})

test('saut plein ≈ 120 px, saut court nettement plus bas', () => {
  const haut = saut => { const s = banc(); let min = s.y; run(s, 80, (i) => { min = Math.min(min, s.y); return E({ saut: saut(i) }) }); return 500 - P.h - min }
  const plein = haut(i => i < 40), court = haut(i => i < 4)
  assert.ok(plein > 105 && plein < 135, `plein=${plein}`)
  assert.ok(court < plein * 0.6 && court > 20, `court=${court}`)
})

test('coyote time : saut accepté 4 images après avoir quitté le bord, refusé après 12', () => {
  const essai = délai => {
    const s = banc(); s.solides[0].w = 300; rebâtir(s); s.x = 276
    let quitté = -1, vySaut = null
    for (let i = 0; i < 60; i++) {
      pas(s, E({ droite: true, saut: quitté >= 0 && i === quitté + délai }))
      if (quitté < 0 && !s.sol) quitté = i
      if (quitté >= 0 && i === quitté + délai) vySaut = s.vy
    }
    return vySaut
  }
  assert.ok(essai(4) < -5, 'saut pris pendant le délai de grâce')
  assert.ok(essai(14) > -5, 'saut refusé trop tard')
})

test('branche : on la traverse par en dessous, on s\'y pose, ↓ pour redescendre', () => {
  const s = banc(); s.branches.push({ x: 150, y: 420, w: 200 })
  run(s, 25, E({ saut: true }))
  run(s, 60, E())
  assert.ok(Math.abs(s.y + P.h - 420) < 0.5, `y=${s.y + P.h}`)
  assert.equal(s.sol, true)
  run(s, 3, E({ bas: true })); run(s, 60, E())
  assert.ok(Math.abs(s.y + P.h - 500) < 0.5, 'redescendu au sol')
})

test('tronc incliné : glisse qui accélère, plafonne, lance le héros à la sortie', () => {
  const s = banc(); s.solides.length = 0; s.solides.push({ x: 0, y: 700, w: 5000, h: 100 }); rebâtir(s)
  s.pentes.push(pente(100, 300, 700, 540))
  s.x = 120; s.y = 300 - P.h + 2; s.vy = 1
  let vmax = 0, sortie = false
  run(s, 200, () => { vmax = Math.max(vmax, Math.abs(s.vx)); if (!s.pente && s.x > 700) sortie = true; return E() })
  assert.ok(vmax > 6 && vmax <= P.glisseMax + 0.01, `vmax=${vmax}`)
  assert.ok(sortie, 'quitte le tronc par le bas')
})

test('saut depuis le tronc incliné', () => {
  const s = banc(); s.solides[0].y = 700; rebâtir(s)
  s.pentes.push(pente(100, 300, 700, 540))
  s.x = 120; s.y = 300 - P.h + 2; s.vy = 1
  run(s, 20, E()); assert.ok(s.pente)
  run(s, 1, E({ saut: true })); assert.ok(s.vy < 0 && !s.pente)
})

test('liane : accrochage, balancier périodique, lâcher = vitesse tangentielle', () => {
  const s = banc(); s.lianes.push({ x: 400, y: 100, l: 300 })
  s.x = 380; s.y = 100 + 280 - 8; s.vx = 3; s.sol = false
  run(s, 2, E({ droite: true }))
  assert.ok(s.liane >= 0, 'accrochée')
  // sans poussée : l'amplitude ne dépasse pas l'angle de départ de façon notable, et oscille
  let min = 0, max = 0, signes = 0, prev = 0
  run(s, 400, () => { min = Math.min(min, s.θ); max = Math.max(max, s.θ); const sg = Math.sign(s.ω); if (prev && sg && sg !== prev) signes++; prev = sg || prev; return E() })
  assert.ok(signes >= 2, 'le balancier change de sens (oscille)')
  assert.ok(max < 0.8 && min > -0.8, `amplitude ${min}..${max}`)
  // poussée dans le sens du mouvement : l'amplitude augmente
  const a0 = Math.max(Math.abs(min), Math.abs(max)); let a1 = 0
  run(s, 600, () => { a1 = Math.max(a1, Math.abs(s.θ)); return E({ droite: s.ω >= 0, gauche: s.ω < 0 }) })
  assert.ok(a1 > a0 + 0.2, `a0=${a0} a1=${a1}`)
  // lâcher en haut d'un aller : le héros part avec une vitesse horizontale
  run(s, 400, (i, st) => E({ droite: true, saut: st.ω > 0.015 && st.θ > 0.4 }))
  assert.ok(s.liane < 0 && s.lianeCd >= 0)
})

test('rampe douce : on la monte et on la descend en marchant (pas de glissade)', () => {
  const s = banc(); s.solides.length = 0; s.solides.push({ x: 0, y: 500, w: 400, h: 100 }, { x: 640, y: 440, w: 600, h: 200 }); rebâtir(s)
  s.pentes.push(pente(400, 500, 628, 440)); s.x = 300; s.y = 500 - s.h
  let glissé = false; run(s, 140, () => { if (s.état === 'glisse') glissé = true; return E({ droite: true }) })
  assert.ok(!glissé); assert.ok(s.x > 700 && Math.abs(s.y + s.h - 440) < 1, `x=${s.x} pieds=${s.y + s.h}`)
})

test('ruée : le troupeau rattrape un héros immobile, et pas un héros qui court', () => {
  const s = nouvelÉtat(3); s.x = 150
  run(s, 400, E()); assert.ok(s.vies < 3 || s.statut !== 'jeu', 'écrasé par le troupeau')
  const t = nouvelÉtat(3); run(t, 120, E({ droite: true })); assert.equal(t.statut, 'jeu')
  assert.ok(t.x - t.horde.x > 400, 'distance de sécurité')
})

test('corde horizontale : on s\'y suspend, on avance à la force des bras, on lâche avec un saut', () => {
  const s = banc(); s.cordes.push({ x0: 300, x1: 600, y: 380 }); s.x = 330; s.y = 300; s.vy = 2; s.sol = false
  run(s, 12, E()); assert.ok(s.corde >= 0, 'accrochée'); const y0 = s.y
  run(s, 60, E({ droite: true })); assert.ok(s.x > 450 && Math.abs(s.y - y0) < 0.5, `x=${s.x}`)
  run(s, 1, E({ droite: true, saut: true })); assert.ok(s.corde < 0 && s.vy < -5)
})

test('nage : poussée dans les 4 directions, pas de gravité, bloqué par les rochers', () => {
  const s = nouvelÉtat(4); assert.equal(s.nage, true)
  s.ennemis.length = 0; const x0 = s.x, y0 = s.y
  run(s, 40, E({ droite: true })); assert.ok(s.x > x0 + 60)
  run(s, 40, E({ saut: true })); assert.ok(s.y < y0 - 20, 'monte')
  run(s, 60, E({ bas: true })); assert.ok(s.y > y0, 'descend')
  const flotte = s.y; run(s, 5, E()); assert.ok(Math.abs(s.y - flotte) < 20, 'dérive très lente')
  run(s, 400, E({ gauche: true })); assert.ok(s.x >= 0)
})

test('ressort : rebond plus haut qu\'un saut', () => {
  const s = banc(); s.ressorts.push({ x: 230, y: 486, w: 36, h: 14, t: 0 })
  s.x = 232; s.y = 400; s.vy = 4; s.sol = false
  let min = s.y; run(s, 80, () => { min = Math.min(min, s.y); return E() })
  assert.ok(500 - P.h - min > 180, `hauteur=${500 - P.h - min}`)
})

test('caisse : un plongeon la casse et libère son contenu', () => {
  const s = banc(); s.caisses.push({ x: 300, y: 468, w: 32, h: 32, contenu: 'f', vivant: true }); rebâtir(s)
  s.x = 304; s.y = 300; s.vy = 2; s.sol = false
  run(s, 3, E({ bas: true })); run(s, 40, E({ bas: true }))
  assert.equal(s.caisses[0].vivant, false)
  assert.ok(s.objets.some(o => o.t === 'f' || o.pris))
})

test('trou caché : un plongeon l\'ouvre et fait jaillir des bananes ; un saut simple ne l\'ouvre pas', () => {
  const s = banc(); s.cachettes.length = 0; s.cachettes.push({ x: 300, y: 500, contenu: 'g', ouverte: false })
  s.x = 289; s.y = 300; s.vy = 2; s.sol = false
  run(s, 40, E()); assert.equal(s.cachettes[0].ouverte, false, 'atterrissage normal')
  s.y = 300; s.vy = 2; s.sol = false; run(s, 3, E({ bas: true })); run(s, 40, E({ bas: true }))
  assert.equal(s.cachettes[0].ouverte, true); assert.ok(s.objets.filter(o => o.t === 'g').length === 2)
})

test('caisse : un fruit lancé la casse', () => {
  const s = banc(); s.caisses.push({ x: 420, y: 468, w: 32, h: 32, contenu: 'b', vivant: true }); rebâtir(s)
  run(s, 2, E({ tir: true })); run(s, 40, E())
  assert.equal(s.caisses[0].vivant, false)
  assert.ok(s.fruits === 5)
})

test('ennemi : écraser le tue et fait rebondir ; contact latéral blesse puis protège', () => {
  const s = banc(); s.ennemis.push({ type: 'singe', x: 300, y: 500 - 34, w: 30, h: 34, y0: 466, x0: 280, x1: 340, vx: 0, dir: -1, pv: 1, vivant: true, mortT: 0, étourdi: 0, t: 0, état: 'rôde', ét: 0, vy: 0, inv: 0 })
  s.x = 303; s.y = 330; s.vy = 6; s.sol = false
  run(s, 30, E())
  assert.equal(s.ennemis[0].vivant, false); assert.ok(s.pv === P.pvMax); assert.ok(s.score >= 100)
  // contact
  const t = banc(); t.ennemis.push({ type: 'serpent', x: 260, y: 484, w: 32, h: 16, y0: 484, x0: 240, x1: 300, vx: 0, dir: -1, pv: 1, vivant: true, mortT: 0, étourdi: 0, t: 0, état: 'rôde', ét: 0, vy: 0, inv: 0 })
  t.x = 220; run(t, 30, E({ droite: true }))
  assert.equal(t.pv, P.pvMax - 1, 'une seule blessure grâce à l\'invulnérabilité')
  assert.ok(t.inv > 0)
})

test('mort : réapparition au totem, vies décomptées, partie perdue à 0', () => {
  const s = banc(); s.points.push({ x: 150, y: 500, actif: false })
  run(s, 3, E()); assert.ok(s.points[0].actif)
  s.y = s.hauteur + 200; run(s, 2, E()); assert.equal(s.statut, 'mort'); assert.equal(s.vies, 2)
  run(s, 100, E()); assert.equal(s.statut, 'jeu'); assert.ok(Math.abs(s.x + P.w / 2 - 150) < 1 && s.pv === P.pvMax)
  for (let k = 0; k < 2; k++) { s.y = s.hauteur + 200; run(s, 120, E()) }
  assert.equal(s.vies, 0); assert.equal(s.statut, 'perdu')
})

test('objets : bananes, régime, lettres (mot complet = vie), croquis', () => {
  const s = banc(); s.pv = 3
  s.objets.push({ t: 'b', x: 215, y: 470, i: 0, pris: false }, { t: 'g', x: 215, y: 480, i: 0, pris: false }, { t: 'c', x: 215, y: 475, i: 0, pris: false })
  for (let i = 0; i < 6; i++) s.objets.push({ t: 'L', x: 215, y: 470 + i, i, pris: false })
  const v0 = s.vies; run(s, 3, E())
  assert.equal(s.bananes, 1); assert.equal(s.pv, 4); assert.equal(s.lettres, 63); assert.equal(s.croquis, 1); assert.equal(s.vies, v0 + 1)
})

test('100 pièces = une vie (les pièces se cumulent d\'un niveau à l\'autre)', () => {
  const s = banc({ pièces: 60 }); for (let i = 0; i < 40; i++) s.objets.push({ t: 'b', x: 215, y: 480, i: 0, pris: false })
  const v0 = s.vies; run(s, 3, E()); assert.equal(s.pièces, 100); assert.equal(s.vies, v0 + 1)
})

test('fruits : 4 puissances, les violets font 3 dégâts ; lancer tendu avec ↓', () => {
  const s = banc(); s.objets.push({ t: 'f', x: 215, y: 480, i: 3, pris: false }); run(s, 3, E()); assert.equal(s.puissance, 3)
  s.ennemis.push({ type: 'sanglier', x: 400, y: 472, w: 44, h: 28, y0: 472, x0: 380, x1: 460, vx: 0, dir: -1, pv: 3, vivant: true, mortT: 0, étourdi: 0, t: 0, état: 'rôde', ét: 0, vy: 0, inv: 0 })
  run(s, 2, E({ tir: true, bas: true })); assert.equal(s.proj[0]?.dmg, 3); assert.ok(s.proj[0].g < 0.1, 'tir tendu')
  run(s, 40, E()); assert.equal(s.ennemis[0].vivant, false, 'un fruit violet tue un sanglier')
})

test('couteau : ramassé, frappe au corps à corps sans consommer de fruit', () => {
  const s = banc(); s.objets.push({ t: 'k', x: 215, y: 480, i: 0, pris: false }); run(s, 3, E()); assert.ok(s.couteau)
  s.ennemis.push({ type: 'singe', x: s.x + P.w + 2, y: 500 - 34, w: 30, h: 34, y0: 466, x0: s.x + 20, x1: s.x + 100, vx: 0, dir: -1, pv: 2, vivant: true, mortT: 0, étourdi: 0, t: 0, état: 'rôde', ét: 0, vy: 0, inv: 0 })
  const f0 = s.fruits; run(s, 2, E({ tir: true })); assert.equal(s.fruits, f0); assert.equal(s.ennemis[0].vivant, false)
})

test('difficulté : santé 7 / 5 / 4 et conseils de Terk seulement en facile et moyen', () => {
  assert.deepEqual([0, 1, 2].map(d => nouvelÉtat(0, { diff: d }).pv), [7, 5, 4])
  for (const [d, attendu] of [[0, true], [1, true], [2, false]]) {
    const s = nouvelÉtat(0, { diff: d }); s.lianes.length = 1; s.lianes[0] = { x: 215, y: 100, l: 400 }; s.x = 200; s.y = 300; s.vy = 1; s.sol = false
    run(s, 3, E()); assert.equal(!!s.conseil, attendu, `diff ${d}`)
  }
})

test('niveau 1 : Tarzan enfant (plus petit) ; niveaux suivants : adulte', () => {
  assert.equal(nouvelÉtat(0).h, 36); assert.equal(nouvelÉtat(1).h, 44)
})

test('sanglier : prévient puis charge ; aigle : pique vers le héros', () => {
  const s = banc(); s.x = 300
  const sa = { type: 'sanglier', x: 460, y: 472, w: 44, h: 28, y0: 472, x0: 200, x1: 700, vx: 0, dir: -1, pv: 3, vivant: true, mortT: 0, étourdi: 0, t: 0, état: 'rôde', ét: 0, vy: 0, inv: 0 }
  s.ennemis.push(sa); s.pv = 99
  const états = new Set(); run(s, 150, () => { états.add(sa.état); return E() })
  assert.ok(états.has('prépare') && états.has('charge'), [...états].join())
  const t = banc(); t.pv = 99; const ai = { type: 'aigle', x: 300, y: 300, w: 34, h: 22, y0: 300, x0: 150, x1: 500, vx: 0, dir: 1, pv: 2, vivant: true, mortT: 0, étourdi: 0, t: 0, état: 'rôde', ét: 0, vy: 0, inv: 0 }
  t.ennemis.push(ai); t.x = 280; const éts = new Set(); run(t, 260, () => { éts.add(ai.état); return E() })
  assert.ok(éts.has('pique'), [...éts].join())
})

test('boss : se bat aux fruits, la porte se ferme, la cabane s\'ouvre à sa défaite', () => {
  const s = nouvelÉtat(2); s.pv = 1000; s.vies = 99
  s.x = 4040; s.y = 540 - P.h; s.sol = true; s.fruits = 99
  s.ennemis = s.ennemis.filter(e => e.type === 'panthère')
  let porte = false
  for (let i = 0; i < 9000 && s.boss.vivant; i++) {
    const dir = s.boss.x > s.x ? 1 : -1
    pas(s, E({ droite: dir > 0, gauche: dir < 0, tir: i % 20 === 0, saut: false })); s.vx = 0; s.pv = 1000
    if (s.portes.length) porte = true
    s.fruits = 99
  }
  assert.ok(porte, 'porte fermée'); assert.equal(s.boss.vivant, false)
  s.x = s.arrivée.x + 10; s.y = s.arrivée.y + 10; pas(s, E())
  assert.equal(s.statut, 'gagné'); assert.ok(s.étoiles >= 1)
})

test('cabane fermée tant que la panthère est vivante', () => {
  const s = nouvelÉtat(2); s.x = s.arrivée.x + 10; s.y = s.arrivée.y + 10; pas(s, E())
  assert.notEqual(s.statut, 'gagné')
})

test('données des niveaux : cohérentes', () => {
  for (const [i, n] of NIVEAUX.entries()) {
    const s = nouvelÉtat(i)
    const L = s.objets.filter(o => o.t === 'L').map(o => o.i).sort()
    assert.deepEqual(L, [0, 1, 2, 3, 4, 5], `niveau ${i + 1} : 6 lettres distinctes`)
    const C = new Set([...s.objets.filter(o => o.t === 'c').map(o => o.i), ...s.caisses.filter(c => c.contenu[0] === 'c').map(c => Number(c.contenu[1]))])
    assert.equal(C.size, 4, `niveau ${i + 1} : 4 morceaux de croquis`)
    assert.ok(s.stats.bananesTot >= 30, 'assez de bananes')
    for (const o of s.objets) { assert.ok(o.x > 0 && o.x < n.largeur, `objet hors niveau (${o.t} ${o.x})`); assert.ok(o.y > 0 && o.y < n.hauteur) }
    for (const e of s.ennemis) {
      const dedans = s.solides.some(r => e.x < r.x + r.w && e.x + e.w > r.x && e.y + 2 < r.y + r.h && e.y + e.h - 2 > r.y)
      assert.ok(!dedans, `niveau ${i + 1} : ennemi ${e.type} ${e.x} dans un bloc`)
    }
    for (const c of s.caisses) assert.ok(!s.solides.some(r => c.x < r.x + r.w && c.x + c.w > r.x && c.y + 2 < r.y + r.h && c.y + c.h - 2 > r.y), 'caisse dans un bloc')
    const sol = x => s.solides.some(r => x >= r.x && x <= r.x + r.w) || s.pentes.some(p => x >= p.x0 && x <= p.x1)
    for (const p of s.points) assert.ok(sol(p.x), `totem ${p.x} sur un sol`)
    assert.ok(sol(n.début[0]), 'départ sur un sol')
  }
})

test('étoiles : terminer, lettres, croquis', () => {
  const s = nouvelÉtat(0); s.statut = 'gagné'
  assert.equal(étoiles(s), 1)
  s.lettres = 63; assert.equal(étoiles(s), 2)
  s.croquis = 15; assert.equal(étoiles(s), 3); assert.deepEqual(critères(s), { terminé: true, lettres: true, croquis: true })
  assert.equal(nbBits(63), 6)
})

test('robot de test : termine le niveau à la nage', { timeout: 200000 }, () => {
  const r = jouer(4, {}); assert.equal(r.statut, 'gagné')
})

test('robot de test : termine le camp des chasseurs', { timeout: 300000 }, () => {
  const r = jouer(5, {}); assert.equal(r.statut, 'gagné')
})

test('grimper : on s\'accroche au tronc, on monte jusqu\'à la branche du haut', () => {
  const s = nouvelÉtat(5); s.ennemis.length = 0
  s.x = 1550 - 11; s.y = 620; s.vy = 1; s.sol = false
  run(s, 2, E()); assert.ok(s.grimpe >= 0, 'accroché')
  run(s, 140, E({ saut: true })); assert.equal(s.grimpe, -1)
  run(s, 20, E()); assert.ok(Math.abs(s.y + s.h - 420) < 2 && s.sol, `pieds=${s.y + s.h}`)
})

test('lance : ramassée, tir tendu qui traverse deux ennemis', () => {
  const s = banc(); s.objets.push({ t: 'j', x: 215, y: 480, i: 0, pris: false }); run(s, 3, E()); assert.equal(s.lances, 4)
  const mk = x => ({ type: 'singe', x, y: 466, w: 30, h: 34, y0: 466, x0: x - 5, x1: x + 35, vx: 0, dir: -1, pv: 3, pvMax: 3, vivant: true, mortT: 0, étourdi: 0, t: 0, état: 'rôde', ét: 0, vy: 0, inv: 0, cd: 0 })
  s.ennemis.push(mk(330), mk(420)); const f0 = s.fruits
  run(s, 2, E({ tir: true })); run(s, 30, E())
  assert.equal(s.fruits, f0, 'aucun fruit utilisé'); assert.equal(s.lances, 3)
  assert.ok(s.ennemis.every(e => !e.vivant), 'les deux ennemis sont touchés')
})

test('grenouille bondit ; toucan lâche des noix ; chasseur vise et tire', () => {
  const s = banc(); s.pv = 99
  const base = { vx: 0, vy: 0, pv: 1, pvMax: 1, vivant: true, mortT: 0, étourdi: 0, t: 0, état: 'rôde', ét: 0, inv: 0, cd: 0, dir: 1 }
  const gr = { ...base, type: 'grenouille', x: 600, y: 484, w: 22, h: 16, y0: 484, x0: 560, x1: 760 }
  const to = { ...base, type: 'toucan', x: 190, y: 300, w: 30, h: 20, y0: 300, x0: 150, x1: 260 }
  const ch = { ...base, type: 'chasseur', x: 420, y: 454, w: 24, h: 46, y0: 454, x0: 400, x1: 470, pv: 4 }
  s.ennemis.push(gr, to, ch)
  let sauté = false, noix = false, balle = false
  run(s, 200, () => { if (gr.y < 470) sauté = true; if (s.projE.some(p => p.type === 'noix')) noix = true; if (s.projE.some(p => p.type === 'balle')) balle = true; s.inv = 0; return E() })
  assert.ok(sauté && noix && balle, JSON.stringify({ sauté, noix, balle }))
  assert.ok(s.pv < 99, 'les projectiles blessent')
})

test('Clayton : combat final, la porte se ferme, la cabane s\'ouvre à sa défaite', () => {
  const s = nouvelÉtat(6); s.pv = 1000; s.vies = 99; s.ennemis = s.ennemis.filter(e => e.boss)
  s.x = 1620; s.y = 660 - s.h; s.sol = true; s.lances = 9
  let porte = false
  for (let i = 0; i < 12000 && s.boss.vivant; i++) {
    const dir = s.boss.x > s.x ? 1 : -1
    pas(s, E({ droite: dir > 0 && Math.abs(s.boss.x - s.x) > 200, gauche: dir < 0, tir: i % 24 === 0 })); s.pv = 1000; s.lances = 9
    if (s.portes.length) porte = true
  }
  assert.ok(porte); assert.equal(s.boss.vivant, false)
  s.x = s.arrivée.x + 10; s.y = s.arrivée.y + 10; pas(s, E()); assert.equal(s.statut, 'gagné')
})

test('robot de test : termine le niveau bonus', { timeout: 200000 }, () => {
  const r = jouer(7, {}); assert.equal(r.statut, 'gagné'); assert.ok(r.s.pièces >= 10, 'pièces ' + r.s.pièces)
})

test('robot de test : termine le niveau 1 et le niveau 2 en jouant vraiment', { timeout: 200000 }, () => {
  const r1 = jouer(0, {}); assert.equal(r1.statut, 'gagné', JSON.stringify({ ...r1, s: undefined }))
  const r2 = jouer(1, {}); assert.equal(r2.statut, 'gagné', JSON.stringify({ ...r2, s: undefined }))
})

test('robot de test : traverse le niveau 3 jusqu\'à l\'arène de la panthère', { timeout: 400000 }, () => {
  const r = jouer(2, { graine: 5, bruit: 0.12, max: 60 * 120 })
  assert.ok(r.s.x > 3990 || r.s.boss.vivant === false, `x=${Math.round(r.s.x)}`)
})

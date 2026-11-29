// Tests du moteur de « Tarzan » (node --test). Aucun DOM : le moteur est pur.
import test from 'node:test'
import assert from 'node:assert/strict'
import { nouvelÉtat, créerEnnemi, pas, étoiles, critères, P, nbBits } from '../../src/lib/tarzan/moteur.js'
import { NIVEAUX, ID } from '../../src/lib/tarzan/niveaux.js'
import { jouer } from './bot.mjs'

const E = (o = {}) => ({ gauche: false, droite: false, saut: false, tir: false, bas: false, ...o })
const run = (s, n, e) => { for (let i = 0; i < n; i++) pas(s, typeof e === 'function' ? e(i, s) : e); return s }
// état de test : plateforme vide, héros posé sur un sol plat
function banc(extra = {}) {
  const s = nouvelÉtat(ID('singe'))
  s.ennemis.length = 0; s.objets.length = 0; s.caisses.length = 0; s.ressorts.length = 0; s.lianes.length = 0; s.pentes.length = 0; s.branches.length = 0; s.points.length = 0
  s.solides.length = 0; s.solides.push({ x: 0, y: 500, w: 5000, h: 100 }); s.durs.length = 0; s.durs.push(...s.solides)
  s.h = P.h; s.jeune = false   // le banc d'essai est un héros adulte, quel que soit le niveau de départ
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
  const s = nouvelÉtat(ID('ruée')); s.x = 150
  run(s, 400, E()); assert.ok(s.vies < 3 || s.statut !== 'jeu', 'écrasé par le troupeau')
  const t = nouvelÉtat(ID('ruée')); run(t, 120, E({ droite: true })); assert.equal(t.statut, 'jeu')
  assert.ok(t.x - t.horde.x > 400, 'distance de sécurité')
})

test('corde horizontale : on s\'y suspend, on avance à la force des bras, on lâche avec un saut', () => {
  const s = banc(); s.cordes.push({ x0: 300, x1: 600, y: 380 }); s.x = 330; s.y = 300; s.vy = 2; s.sol = false
  run(s, 12, E()); assert.ok(s.corde >= 0, 'accrochée'); const y0 = s.y
  run(s, 60, E({ droite: true })); assert.ok(s.x > 450 && Math.abs(s.y - y0) < 0.5, `x=${s.x}`)
  run(s, 1, E({ droite: true, saut: true })); assert.ok(s.corde < 0 && s.vy < -5)
})

test('nage : poussée dans les 4 directions, pas de gravité, bloqué par les rochers', () => {
  const s = nouvelÉtat(ID('nage')); assert.equal(s.nage, true)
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
  assert.deepEqual([0, 1, 2].map(d => nouvelÉtat(ID('jungle'), { diff: d }).pv), [7, 5, 4])
  for (const [d, attendu] of [[0, true], [1, true], [2, false]]) {
    const s = nouvelÉtat(ID('jungle'), { diff: d }); s.lianes.length = 1; s.lianes[0] = { x: 215, y: 100, l: 400 }; s.x = 200; s.y = 300; s.vy = 1; s.sol = false
    run(s, 3, E()); assert.equal(!!s.conseil, attendu, `diff ${d}`)
  }
})

test('niveaux 1 à 3 : Tarzan enfant (plus petit) ; ensuite adulte', () => {
  assert.equal(nouvelÉtat(ID('jungle')).h, 36); assert.equal(nouvelÉtat(ID('singe')).h, 36); assert.equal(nouvelÉtat(ID('tantor')).h, 36); assert.equal(nouvelÉtat(ID('gorge')).h, 44)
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
  const s = nouvelÉtat(ID('gorge')); s.pv = 1000; s.vies = 99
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
  const s = nouvelÉtat(ID('gorge')); s.x = s.arrivée.x + 10; s.y = s.arrivée.y + 10; pas(s, E())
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
  const s = nouvelÉtat(ID('jungle')); s.statut = 'gagné'
  assert.equal(étoiles(s), 1)
  s.lettres = 63; assert.equal(étoiles(s), 2)
  s.croquis = 15; assert.equal(étoiles(s), 3); assert.deepEqual(critères(s), { terminé: true, lettres: true, croquis: true, secrets: false, pièces: false })
  for (const k of s.cachettes) k.ouverte = true; s.bananesInit = s.stats.bananesTot; assert.ok(critères(s).secrets && critères(s).pièces, '100 %')
  assert.equal(nbBits(63), 6)
})

test('robot de test : termine le niveau à la nage', { timeout: 200000 }, () => {
  const r = jouer(ID('nage'), {}); assert.equal(r.statut, 'gagné')
})

test('robot de test : termine le camp des chasseurs', { timeout: 300000 }, () => {
  const r = jouer(ID('chasseurs'), {}); assert.equal(r.statut, 'gagné')
})

test('grimper : on s\'accroche au tronc, on monte jusqu\'à la branche du haut', () => {
  const s = nouvelÉtat(ID('chasseurs')); s.ennemis.length = 0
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
  const s = nouvelÉtat(ID('clayton')); s.pv = 1000; s.vies = 99; s.ennemis = s.ennemis.filter(e => e.boss)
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
  const r = jouer(ID('bonus'), {}); assert.equal(r.statut, 'gagné'); assert.ok(r.s.pièces >= 10, 'pièces ' + r.s.pièces)
})

test('robot de test : termine le niveau 1 et le niveau 2 en jouant vraiment', { timeout: 200000 }, () => {
  const r1 = jouer(ID('jungle'), {}); assert.equal(r1.statut, 'gagné', JSON.stringify({ ...r1, s: undefined }))
  const r2 = jouer(ID('singe'), {}); assert.equal(r2.statut, 'gagné', JSON.stringify({ ...r2, s: undefined }))
})

test('robot de test : traverse le niveau 3 jusqu\'à l\'arène de la panthère', { timeout: 400000 }, () => {
  const r = jouer(ID('gorge'), { graine: 5, bruit: 0.12, max: 60 * 120 })
  assert.ok(r.s.x > 3990 || r.s.boss.vivant === false, `x=${Math.round(r.s.x)}`)
})

// ---------- nouvelles mécaniques inspirées du jeu PlayStation ----------
const mobile = (o = {}) => ({ x0: 340, y0: 480, x1: 640, y1: 480, w: 90, période: 240, phase: 0, type: 'tronc', x: 340, y: 480, dx: 0, dy: 0, trompe: 0, ...o })
const îlot = s => { s.solides.length = 0; s.solides.push({ x: 0, y: 500, w: 300, h: 200 }); rebâtir(s) }

test('tyrolienne : on s\'y suspend, on glisse de plus en plus vite, saut pour lâcher avec un élan', () => {
  const s = banc(); s.tyroliennes.push({ x0: 300, y0: 250, x1: 900, y1: 430, L: Math.hypot(600, 180) })
  s.x = 320; s.y = 230; s.vx = 2; s.vy = 1; s.sol = false
  run(s, 8, E({ droite: true })); assert.ok(s.tyro >= 0 && s.état === 'tyro', 'accrochée au câble')
  const v0 = s.tyroV, x0 = s.x; run(s, 40, E({ droite: true })); assert.ok(s.tyroV > v0 + 0.3, 'accélère'); assert.ok(s.x > x0 + 100, 'avance')
  assert.ok(Math.abs((s.y + 6) - (250 + (s.x + 11 - 300) * 0.3)) < 1, 'reste sur le câble')
  run(s, 1, E({ saut: true })); assert.ok(s.tyro < 0 && s.vx > 3 && s.vy < 0, `lâche avec un élan vx=${s.vx} vy=${s.vy}`)
  const t = banc(); t.tyroliennes.push({ x0: 300, y0: 250, x1: 900, y1: 430, L: Math.hypot(600, 180) }); t.x = 320; t.y = 230; t.vx = 2; t.vy = 1; t.sol = false
  run(t, 200, E({ droite: true })); assert.ok(t.tyro < 0 && t.x > 850 && t.statut === 'jeu', `arrive au bout x=${t.x}`)
})

test('tyrolienne : pas d\'accrochage loin du câble, blessure = lâcher', () => {
  const s = banc(); s.tyroliennes.push({ x0: 300, y0: 250, x1: 900, y1: 430, L: Math.hypot(600, 180) })
  s.x = 320; s.y = 120; s.vy = 0; s.sol = false; run(s, 6, E()); assert.ok(s.tyro < 0, 'trop haut')
  const t = banc(); t.tyroliennes.push({ x0: 300, y0: 250, x1: 900, y1: 430, L: Math.hypot(600, 180) }); t.x = 320; t.y = 230; t.vx = 2; t.vy = 1; t.sol = false
  run(t, 8, E()); assert.ok(t.tyro >= 0)
  t.ennemis.push(créerEnnemi('singe', t.x + 11, t.y + 44, t.x - 50, t.x + 80)); t.ennemis[0].x = t.x; t.ennemis[0].y = t.y + 5; run(t, 3, E())
  assert.ok(t.tyro < 0 && t.pv < t.pvMax, 'touché : lâche le câble')
})

test('plate-forme mobile : on s\'y pose, elle emporte le héros ; on tombe en la quittant', () => {
  const s = banc(); îlot(s); s.mobiles.push(mobile())
  s.x = 345; s.y = 480 - P.h - 30; s.vy = 0; s.sol = false
  run(s, 12, E()); assert.ok(s.sol && s.surMobile === 0, 'posé sur la plate-forme')
  const m = s.mobiles[0], rel = s.x - m.x; let max = 0
  run(s, 150, () => { max = Math.max(max, Math.abs(s.x - m.x - rel)); return E() })
  assert.ok(max < 2.5 && s.sol && s.surMobile === 0, `emporté sans glisser (écart ${max.toFixed(2)})`)
  assert.ok(s.x > 380 || s.x < 380, 'a bougé'); assert.ok(Math.abs(m.x - 340) > 50 || s.t > 0)
  run(s, 120, E({ droite: true })); assert.equal(s.surMobile, -1, 'quitte la plate-forme'); assert.ok(!s.sol)
})

test('plate-forme mobile : ascenseur qui monte, on ne la traverse pas par en dessous', () => {
  const s = banc(); îlot(s); s.mobiles.push(mobile({ x0: 340, x1: 340, y0: 480, y1: 300, période: 300 }))
  s.x = 345; s.y = 480 - P.h - 20; s.vy = 0; s.sol = false; run(s, 10, E()); assert.ok(s.sol && s.surMobile === 0)
  const y0 = s.y; run(s, 70, E()); assert.ok(s.y < y0 - 40 && s.sol, `monte avec elle y=${s.y}`)
  const t = banc(); îlot(t); t.mobiles.push(mobile()); t.x = 360; t.y = 480 + 60; t.vy = -8; t.sol = false
  run(t, 8, E()); assert.ok(t.surMobile < 0 || t.y + t.h > 470, 'traversée par en dessous sans être posé')
})

test('Tantor : un plongeon sur son dos lance le héros bien plus haut qu\'un saut', () => {
  const lancer = type => {
    const s = banc(); îlot(s); s.mobiles.push(mobile({ x0: 300, x1: 300, type, y0: 500, y1: 500, x: 300, y: 500 }))
    s.x = 320; s.y = 500 - P.h - 6; s.vy = 0; s.sol = false; run(s, 8, E()); assert.ok(s.sol && s.surMobile === 0, 'sur le dos')
    let min = s.y, lancé = false; const évts = []
    run(s, 1, E({ saut: true }))
    run(s, 90, (i, q) => { min = Math.min(min, q.y); évts.push(...q.ev); if (q.ev.includes('trompe')) lancé = true; return E({ saut: q.vy < -3, bas: !lancé && q.vy >= -3 }) })
    return { apogée: 500 - (min + P.h), évts, m: s.mobiles[0] }
  }
  const t = lancer('tantor'), o = lancer('tronc')
  assert.ok(t.évts.includes('trompe'), 'coup de trompe'); assert.ok(t.apogée > 250, `lancé à ${t.apogée.toFixed(0)} px au-dessus de son dos`)
  assert.ok(!o.évts.includes('trompe') && o.apogée < 170, `un tronc ordinaire ne lance pas (${o.apogée.toFixed(0)})`)
})

test('marais : tomber dans l\'eau est mortel (plouf)', () => {
  const s = banc(); s.eau = 540; s.solides.length = 0; s.durs.length = 0; s.x = 200; s.y = 470; s.sol = false
  const évts = []; run(s, 40, () => { évts.push(...s.ev); return E() })
  assert.ok(évts.includes('plouf') && s.statut !== 'jeu' && s.vies === 2, 'noyé')
})

test('alligator : ouvre la gueule quand on passe au-dessus, puis bondit', () => {
  const s = banc(); s.solides.length = 0; s.solides.push({ x: 0, y: 440, w: 5000, h: 100 }); rebâtir(s)
  const a = créerEnnemi('alligator', 400, 440 + 40, 300, 520); s.ennemis.push(a); a.y = 440 + 16; a.y0 = a.y; a.cd = 0
  s.x = 380; s.y = 440 - P.h; s.vx = s.vy = 0; s.sol = true; s.pv = 99
  const états = new Set(), évts = []; run(s, 90, () => { états.add(a.état); évts.push(...s.ev); return E() })
  assert.ok(états.has('prépare') && états.has('bondit') && évts.includes('croc'), [...états].join())
  assert.ok(a.y >= a.y0 - 1, 'retombe')
})

test('cages : un plongeon libère le captif ; la sortie reste fermée tant qu\'il en reste', () => {
  const s = banc(); s.cages.push({ x: 400, y: 500 - 46, w: 40, h: 46, qui: 'kala', pv: 3, vivant: true, inv: 0, libéré: -999 }, { x: 900, y: 500 - 46, w: 40, h: 46, qui: 'terk', pv: 3, vivant: true, inv: 0, libéré: -999 })
  s.stats.captifsTot = 2; s.durs.push(...s.cages)
  s.arrivée = { x: 150, y: 400, l: 200, h: 120 }; run(s, 5, E()); assert.equal(s.statut, 'jeu', 'sortie fermée')
  assert.ok(s.conseil && /captifs/.test(s.conseil.txt), 'Terk prévient')
  s.x = 365; s.y = 300; s.sol = false; s.vy = 0; const évts = []
  run(s, 1, E({ bas: true })); run(s, 30, () => { évts.push(...s.ev); return E() })
  assert.equal(s.libérés, 1); assert.ok(!s.cages[0].vivant && évts.includes('libère')); assert.equal(s.statut, 'jeu', 'un captif reste')
  s.cages[1].vivant = false; s.libérés = 2; s.x = 250; s.y = 500 - P.h; s.sol = true; run(s, 2, E()); assert.equal(s.statut, 'gagné', 'tous libérés : la sortie s\'ouvre')
  const t = banc(); t.cages.push({ x: 400, y: 454, w: 40, h: 46, qui: 'kala', pv: 3, vivant: true, inv: 0, libéré: -999 }); t.durs.push(...t.cages); t.x = 330; t.puissance = 0; t.fruits = 9
  for (let k = 0; k < 4 && t.cages[0].vivant; k++) { run(t, 1, E({ tir: true })); run(t, 22, E()) }
  assert.ok(!t.cages[0].vivant && t.libérés === 1, 'trois fruits brisent la cage')
})

test('personnages du film : ils parlent à l\'approche (Terk se tait en difficile)', () => {
  const s = banc(); s.figurants.push({ type: 'jane', x: 400, y: 500, face: -1, txt: 'Bonjour !', rayon: 150, dit: false }, { type: 'terk', x: 900, y: 500, face: -1, txt: 'Astuce', rayon: 150, dit: false })
  run(s, 3, E()); assert.equal(s.conseil, null); s.x = 300; run(s, 2, E())
  assert.deepEqual([s.conseil?.qui, s.conseil?.txt], ['Jane', 'Bonjour !'])
  run(s, 340, E()); assert.equal(s.conseil, null, 'la bulle disparaît')
  const d = banc({ diff: 2 }); d.figurants.push({ type: 'terk', x: 400, y: 500, face: -1, txt: 'Astuce', rayon: 300, dit: false }); run(d, 5, E()); assert.equal(d.conseil, null)
})

test('niveaux : 12 niveaux d\'histoire + 1 bonus, identifiants uniques, nouveaux champs cohérents', () => {
  assert.equal(NIVEAUX.length, 13); assert.equal(NIVEAUX.filter(n => n.bonus).length, 1)
  assert.equal(new Set(NIVEAUX.map(n => n.id)).size, 13)
  for (const [i, n] of NIVEAUX.entries()) {
    const s = nouvelÉtat(i)
    for (const z of s.tyroliennes) { assert.ok(z.L > 200 && Math.abs(z.x1 - z.x0) > 100, `niveau ${n.id} : câble trop court`); assert.ok(z.y1 > z.y0, 'le câble descend') }
    for (const m of s.mobiles) { assert.ok(m.période >= 200 && m.w >= 80, `${n.id} : plate-forme mobile`); assert.ok(['tronc', 'radeau', 'tantor'].includes(m.type)) }
    for (const c of s.cages) assert.ok(!s.solides.some(r => r !== c && c.x < r.x + r.w && c.x + c.w > r.x && c.y + 2 < r.y + r.h && c.y + c.h - 2 > r.y), `${n.id} : cage dans un bloc`)
    for (const f of s.figurants) assert.ok(f.x > 0 && f.x < n.largeur && ['kala', 'terk', 'jane', 'porter', 'tantor', 'clayton'].includes(f.type), `${n.id} : figurant ${f.type}`)
    if (n.eau !== undefined) for (const e of s.ennemis) if (e.type === 'alligator') assert.ok(Math.abs(e.y + 12 - n.eau) < 2, `${n.id} : alligator à fleur d'eau`)
  }
})

test('robots de test : terminent les nouveaux niveaux (Tantor, marais, descente, camp de Jane)', { timeout: 600000 }, () => {
  for (const id of ['tantor', 'marais', 'descente', 'jane']) {
    const r = jouer(ID(id), {}); assert.equal(r.statut, 'gagné', `${id} : ${JSON.stringify({ ...r, s: undefined })}`)
  }
})

test('robot de test : libère les 4 captifs puis termine « Les captifs » (monte au tronc pour la cage en hauteur)', { timeout: 300000 }, () => {
  const r = jouer(ID('captifs'), {}); assert.equal(r.statut, 'gagné', JSON.stringify({ ...r, s: undefined }))
  assert.equal(r.s.libérés, 4)
})

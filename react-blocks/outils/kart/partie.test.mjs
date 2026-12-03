import test from 'node:test'
import assert from 'node:assert/strict'
import { CIRCUITS, créerCircuit } from '../../src/lib/kart/pistes.js'
import { PERSOS, BOSS, nouveauKart, avancerKart, FENÊTRE, SAUTS_TNT } from '../../src/lib/kart/kart.js'
import { créerPartie, avancerPartie, résultats, utiliserObjet } from '../../src/lib/kart/partie.js'

const participants = (n, boss = false) => Array.from({ length: n }, (_, i) => (boss && i === 0 ? { id: 'boss', nom: BOSS.nom, perso: BOSS.id, boss: true } : { id: 'k' + i, nom: 'K' + i, perso: PERSOS[i % 6].id, humain: i === n - 1 }))
const course = (id, tours, n = 8, diff = 'normal', graine = 3, opts = {}) => { const P = créerPartie({ circuit: créerCircuit(id), participants: participants(n, opts.boss), tours, difficulté: diff, graine, rangJoueur: 3, ...opts }); P.joueur.auto = true; P.joueur.ia = { off: 0, phase: 1, délai: 0, vitesse: 0.97, adresse: 0.6, prochainSaut: 0, piège: 99 }; return P }
const ok = P => P.karts.every(k => ['x', 'z', 'y', 'cap', 'u', 'w', 'h'].every(c => Number.isFinite(k[c])))
const plat = { mur: 500, projeter: x => ({ i: 0, s: x, d: 0, hw: 500, y: 0, nx: 0, nz: 1, tx: 1, tz: 0, cap: 0 }) }

test('les quatre circuits : fermés, sans portions qui se touchent, éléments posés sur la route', () => {
  for (const c of CIRCUITS) {
    const C = créerCircuit(c.id), p = C.piste; assert.ok(C.L > 800 && C.L < 2000, `${c.id} ${C.L}`)
    assert.ok(C.boîtes.length === 16 && C.turbos.length === 4 && C.fruits.length >= 30 && C.tremplins.length >= 1)
    for (const b of [...C.boîtes, ...C.turbos, ...C.tremplins]) { const q = p.projeter(b.x, b.z); assert.ok(Math.abs(q.d) < q.hw, `${c.id} : élément hors de la route`) }
    let pire = Infinity
    for (let i = 0; i < p.n; i += 2) for (let j = i + 2; j < p.n; j += 2) { const ds = Math.min(Math.abs(i - j), p.n - Math.abs(i - j)) * p.pas; if (ds < 70) continue; pire = Math.min(pire, Math.hypot(p.X[i] - p.X[j], p.Z[i] - p.Z[j]) - (p.LARG[i] + p.LARG[j] + 2 * p.mur)) }
    assert.ok(pire > 15, `${c.id} : deux portions de route trop proches (${pire.toFixed(1)} m)`)
  }
})

test('course complète sur chaque circuit : tout le monde finit, objets utilisés, aucune valeur aberrante', () => {
  for (const c of CIRCUITS) {
    const P = course(c.id, 2); const n = {}
    for (let i = 0; i < 60 * 600 && !P.fini; i++) { avancerPartie(P); for (const e of P.événements.splice(0)) n[e.type] = (n[e.type] || 0) + 1; if (i % 600 === 0) assert.ok(ok(P)) }
    assert.ok(P.fini, `${c.id} non terminée`); assert.ok(ok(P))
    const r = résultats(P), temps = P.tCourse / 2
    assert.ok(temps > 22 && temps < 110, `${c.id} : ${temps.toFixed(1)} s par tour`)
    assert.ok((n.objet || 0) > 5, `${c.id} : ${n.objet} objets utilisés`); assert.ok(r.length === 8 && new Set(r.map(x => x.position)).size === 8)
    console.log(c.id, 'tour', temps.toFixed(1), 's · objets', n.objet, '· explosions', n.explosion || 0, '· touchés', n.touché || 0, '· tremplins', n.tremplin || 0, '· caisses sur la tête', n['tnt-posée'] || 0)
  }
})

test('départ : turbo si on accélère au dernier moment, moteur noyé si on accélère trop tôt', () => {
  const P1 = course('plage', 1); P1.joueur.auto = false
  for (let i = 0; i < 60 * 3.7; i++) avancerPartie(P1, { gaz: 0 }); for (let i = 0; i < 60 * 0.4; i++) avancerPartie(P1, { gaz: 1 })
  assert.equal(P1.phase, 'course'); assert.ok(P1.joueur.réserve > 0, 'départ turbo')
  const P2 = course('plage', 1); P2.joueur.auto = false
  for (let i = 0; i < 60 * 4.1; i++) avancerPartie(P2, { gaz: 1 }); assert.ok(P2.joueur.noyé > 0, 'moteur noyé')
})

test('glissade : la jauge se remplit, une tape dans la zone donne un turbo (3 au plus), trop tard = raté', () => {
  const k = nouveauKart(PERSOS[0], { x: 0, y: 0, z: 0, cap: 0 })
  for (let i = 0; i < 60 * 6; i++) avancerKart(k, { gaz: 1, volant: 0 }, plat); assert.ok(k.u > 30, 'vitesse ' + k.u)
  avancerKart(k, { gaz: 1, volant: 0.8, saut: true }, plat); assert.ok(k.dérive === 1 && k.enLair, 'saut + glissade')
  let turbos = 0
  for (let n = 0; n < 4; n++) {
    let i = 0; while (k.jauge < (FENÊTRE[0] + FENÊTRE[1]) / 2 && i++ < 200) avancerKart(k, { gaz: 1, volant: 0.8, saut: true }, plat)
    const r0 = k.réserve; avancerKart(k, { gaz: 1, volant: 0.8, saut: true, turbo: true }, plat); if (k.réserve > r0 + 0.5) turbos++
  }
  assert.equal(turbos, 3, 'trois turbos par glissade'); assert.ok(k.puissance > 1.3, 'le troisième est le plus fort')
  // nouvelle glissade : on laisse déborder la jauge
  avancerKart(k, { gaz: 1, volant: 0.8, saut: false }, plat); for (let i = 0; i < 30; i++) avancerKart(k, { gaz: 1, volant: 0 }, plat)
  avancerKart(k, { gaz: 1, volant: 0.8, saut: true }, plat); let raté = false
  for (let i = 0; i < 120; i++) { avancerKart(k, { gaz: 1, volant: 0.8, saut: true }, plat); if (k.signaux.includes('raté')) raté = true }
  assert.ok(raté, 'jauge dépassée = raté'); assert.ok(['x', 'z', 'u', 'cap'].every(c => Number.isFinite(k[c])))
})

test('tremplin : le kart s\'envole, et un long saut donne un turbo à l\'atterrissage', () => {
  const k = nouveauKart(PERSOS[0], { x: 0, y: 0, z: 0, cap: 0 })
  for (let i = 0; i < 60 * 5; i++) avancerKart(k, { gaz: 1 }, plat)
  k.vh = 13; k.enLair = true; let hMax = 0
  for (let i = 0; i < 120 && (k.enLair || i < 2); i++) { avancerKart(k, { gaz: 1 }, plat); hMax = Math.max(hMax, k.h) }
  assert.ok(hMax > 2.5, 'hauteur ' + hMax); assert.ok(!k.enLair && k.réserve > 0.3, 'turbo à l\'atterrissage')
})

test('objets : caisse piégée sur la tête (secouer en sautant, sinon explosion), bouclier, horloge, masque', () => {
  const P = course('plage', 2); P.phase = 'course'; const [a, b, c] = P.karts
  // caisse sur la tête puis secousses
  P.pièges.push({ type: 'tnt', x: a.x, z: a.z, y: 0, id: 'x', armé: 0 }); avancerPartie(P); assert.ok(a.tnt > 0, 'caisse posée')
  a.ia.adresse = 1; for (let i = 0; i < 60 * 2.9 && a.tnt > 0; i++) avancerPartie(P); assert.equal(a.tnt, 0)
  // sans sauter : explosion au bout de 3 s
  b.ia = null; b.auto = false; b.humain = false; b.tnt = 0.05; b.invul = 0; b.bouclier = 0
  P.karts.splice(P.karts.indexOf(b), 1)
  for (let i = 0; i < 10; i++) avancerKart(b, { gaz: 1 }, P.piste); assert.ok(b.signaux.includes('tnt-boum') || b.tnt === 0)
  // bouclier
  c.bouclier = 5; c.invul = 0; P.pièges.push({ type: 'fiole', x: c.x, z: c.z, y: 0, id: 'x', armé: 0 }); avancerPartie(P); assert.equal(c.bouclier, 0); assert.equal(c.spin, 0, 'le bouclier protège')
  // horloge et masque
  const j = P.joueur; j.objet = 'horloge'; j.roulette = 0; utiliserObjet(P, j); assert.ok(P.karts.filter(q => q !== j).every(q => q.ralenti > 0 || q.masque > 0))
  j.objet = 'masque'; j.roulette = 0; utiliserObjet(P, j); assert.ok(j.masque > 5 && j.invul > 5)
  // objets boostés avec 10 fruits
  j.fruits = 10; j.objet = 'bouclier'; j.roulette = 0; utiliserObjet(P, j); assert.ok(j.bouclier > 20, 'bouclier boosté')
})

test('course du boss : le boss sème des pièges, la course se termine', () => {
  const P = course('lave', 2, 2, 'normal', 5, { boss: true }); let pièges = 0
  for (let i = 0; i < 60 * 400 && !P.fini; i++) { avancerPartie(P); for (const e of P.événements.splice(0)) if (e.type === 'objet' && e.id === 'boss') pièges++ }
  assert.ok(P.fini && pièges >= 4, `pièges du boss : ${pièges}`); assert.ok(ok(P))
})

test('caisses de piste : posées sur la route, TNT sur la tête, Nitro qui explose puis revient, évitées par l\'IA', () => {
  for (const c of CIRCUITS) {
    const C = créerCircuit(c.id); assert.equal(C.caisses.length, 4, c.id)
    assert.ok(C.caisses.some(x => x.type === 'tnt') && C.caisses.some(x => x.type === 'nitro'), `${c.id} : les deux sortes de caisses`)
    for (const b of C.caisses) { const q = C.piste.projeter(b.x, b.z); assert.ok(Math.abs(q.d) < q.hw - 1.5, `${c.id} : caisse trop près du bord`) }
    // aucune caisse sur une boîte, une plaque ou un tremplin
    for (const b of C.caisses) for (const o of [...C.boîtes, ...C.turbos, ...C.tremplins]) assert.ok(Math.hypot(b.x - o.x, b.z - o.z) > 8, `${c.id} : caisse sur un autre élément`)
  }
  const P = course('plage', 2); P.phase = 'course'; const j = P.joueur
  assert.equal(P.pièges.filter(x => x.fixe).length, 4, 'caisses installées au départ')
  const tnt = P.pièges.find(x => x.type === 'tnt'), nitro = P.pièges.find(x => x.type === 'nitro')
  // TNT : se colle sur la tête du premier kart qui la touche, puis réapparaît après 14 s au même endroit
  Object.assign(j, { x: tnt.x, z: tnt.z, y: tnt.y, h: 0, bouclier: 0, masque: 0, invul: 0, tnt: 0 }); avancerPartie(P); assert.ok(j.tnt > 0, 'TNT sur la tête'); assert.ok(!P.pièges.includes(tnt))
  assert.equal(P.retours.length, 1)
  // Nitro : explose au contact (le kart est projeté)
  const autre = P.karts.find(k => k !== j && !k.humain); Object.assign(autre, { x: nitro.x, z: nitro.z, y: nitro.y, h: 0, bouclier: 0, masque: 0, invul: 0 }); P.karts.filter(k => k !== autre).forEach(k => { k.x += 500 })
  avancerPartie(P); assert.ok(autre.spin > 0 || autre.vh > 0, 'Nitro : explosion')
  // retour des caisses : une fois le délai écoulé et personne à côté
  j.tnt = 0; for (const k of P.karts) { k.x += 900; k.vx = k.vz = 0 }
  for (let i = 0; i < 60 * 15; i++) { P.retours.forEach(r => { r.t = Math.min(r.t, 14 - i / 60) }); avancerPartie(P); for (const k of P.karts) { k.vx = k.vz = 0 } ; if (!P.retours.length) break }
  assert.equal(P.pièges.filter(x => x.fixe).length >= 2, true, 'les caisses reviennent')
  // IA : sur un tour complet sans humain, l'IA se prend peu de caisses (elle les contourne)
  const Q = course('canyon', 2, 6, 'normal', 11); Q.joueur.auto = true; Q.joueur.ia = { off: 0, phase: 1, délai: 0, vitesse: 0.96, adresse: 0.5, prochainSaut: 0, piège: 99 }
  let tnts = 0, nitros = 0; for (let i = 0; i < 60 * 500 && !Q.fini; i++) { avancerPartie(Q); for (const e of Q.événements.splice(0)) { if (e.type === 'tnt-posée') tnts++; if (e.type === 'explosion') nitros++ } }
  assert.ok(Q.fini); assert.ok(tnts < 18, `TNT prises : ${tnts}`)
})

test('comète : vise le premier où qu\'il soit, ne se lance pas depuis la tête', () => {
  const P = course('plage', 2, 6); P.phase = 'course'; const j = P.joueur
  // on place le joueur dernier et un autre en tête, très loin devant
  const tête = P.karts.find(k => k !== j); tête.dist += 400; P.classement = P.karts.slice().sort((a, b) => b.dist - a.dist); P.classement.forEach((k, i) => { k.position = i + 1 })
  j.dist = 0; j.objet = 'comète'; j.roulette = 0; utiliserObjet(P, j)
  const c = P.projectiles.find(p => p.type === 'comète'); assert.ok(c && c.cible === tête, 'comète lancée sur le premier')
  // le premier ne peut pas se la lancer : l'objet devient un turbo
  tête.objet = 'comète'; tête.roulette = 0; const avant = P.projectiles.length; utiliserObjet(P, tête); assert.equal(P.projectiles.length, avant); assert.ok(tête.réserve > 0, 'turbo à la place')
  // la comète rattrape sa cible et explose
  let touché = false; for (let i = 0; i < 60 * 14; i++) { avancerPartie(P); if (P.événements.some(e => e.type === 'touché' && e.id === tête.id && e.par === j.id)) { touché = true; break } }
  assert.ok(touché, 'la comète a touché le premier')
})

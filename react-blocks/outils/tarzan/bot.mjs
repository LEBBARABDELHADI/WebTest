// Robot de test : joue vraiment avec le moteur (anticipation par simulation sur copie de l'état).
import { nouvelÉtat, pas, étoiles } from '../../src/lib/tarzan/moteur.js'
import { ID } from '../../src/lib/tarzan/niveaux.js'
const cl = s => structuredClone(s)
const E = (o = {}) => ({ gauche: false, droite: false, saut: false, tir: false, bas: false, ...o })
const MARCHE = E({ droite: true })
const JUMP2 = s => E({ droite: true, saut: s.vy < 0 })

// simule n images avec une entrée ; renvoie {mort, pv, x, sol}
function sim(s, n, premier, suite = MARCHE) {
  const c = cl(s); let pv0 = c.pv
  for (let i = 0; i < n; i++) { pas(c, i === 0 ? premier : typeof suite === 'function' ? suite(i, c) : suite); if (c.statut !== 'jeu') break }
  return { mort: c.statut === 'mort' || c.statut === 'perdu', gagné: c.statut === 'gagné', blessé: c.pv < pv0 || c.inv > 0 && c.pv < pv0, x: c.x, y: c.y, sol: c.sol, lianes: c.liane, c }
}

// vrai si, en continuant de marcher depuis cet état, le héros ne se pose plus nulle part avant de mourir
function sansAtterrir(c0) {
  const q = cl(c0)
  for (let i = 0; i < 120 && q.statut === 'jeu'; i++) { pas(q, MARCHE); if ((q.sol && q.surMobile < 0) || q.pente || q.liane >= 0 || q.corde >= 0 || q.tyro >= 0) return false }   // se poser sur une plate-forme mobile ne sauve pas : il faudra la quitter
  return q.statut !== 'jeu'
}
const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
// tronc à grimper qui mène à une cage en hauteur (cage plus haute que les pieds du héros)
function cibleTronc(s) {
  const haute = s.cages.find(c => c.vivant && c.y + c.h < s.y + s.h - 60 && Math.abs(c.x - s.x) < 800)
  if (!haute || !s.grimpes.length) return null
  const g = s.grimpes.filter(q => q.y0 <= haute.y + haute.h + 8).sort((a, b) => Math.abs(a.x - s.x) - Math.abs(b.x - s.x))[0]
  return g ? { g, dx: g.x - (s.x + 11) } : null
}
export function jouer(niv, { max = 60 * 400, log = false, graine = 0, bruit = 0, journal = false } = {}) {
  const rnd = mul(graine + 1)
  const s = nouvelÉtat(niv); let tr = null; let plan = null; let t = 0, dernier = 0, bloqué = 0, xMax = 0, attente = false, attendu = 0
  while (t < max && s.statut !== 'gagné' && s.statut !== 'perdu') {
    let e = MARCHE; attente = false
    if (plan && s.statut === 'jeu' && plan.n > 0 && s.liane < 0) { plan.n--; e = E({ droite: true, saut: plan.n > 0 }); pas(s, e); t++; continue } else plan = null
    if (s.statut === 'jeu' && s.nage) {
      // nage : on évalue 5 commandes tenues 45 images et on garde la meilleure
      const cand = [E({ droite: true }), E({ droite: true, saut: true }), E({ droite: true, bas: true }), E({ saut: true }), E({ bas: true })]
      let meilleur = cand[0], note = -1e9
      for (const c of cand) { const r = sim(s, 70, c, c); const v = r.x - (r.mort ? 5000 : 0) - (r.blessé ? 300 : 0) + ((s.t * 7 + (c.saut ? 3 : 0) + (c.bas ? 5 : 0)) % 5) * 0.5; if (v > note) { note = v; meilleur = c } }
      e = meilleur
    } else if (s.statut === 'jeu' && s.grimpe >= 0 && s.cages.some(c => c.vivant)) {
      e = E({ saut: true, droite: true })   // on monte le long du tronc, puis on se retrouve sur la branche du haut
    } else if (s.statut === 'jeu' && s.sol && (tr = cibleTronc(s)) && Math.abs(tr.dx) < 60) {
      // une cage est en hauteur et on passe au pied d'un tronc qui y mène : on s'aligne et on grimpe
      e = Math.abs(tr.dx) > 30 ? E({ droite: tr.dx > 0, gauche: tr.dx < 0 }) : E({ droite: tr.dx > 0, gauche: tr.dx < 0, saut: true })
      attente = true
    } else if (s.statut === 'jeu' && s.tyro >= 0) {
      e = E({ droite: true })   // le câble fait le travail ; il éjecte le héros au bout
    } else if (s.statut === 'jeu' && s.corde >= 0) {
      const k = s.cordes[s.corde]
      e = s.x + 11 >= k.x1 - 3 ? E({ droite: true, saut: true }) : E({ droite: true })
    } else if (s.statut === 'jeu') {
      if (s.liane >= 0) {
        // relâcher dès que le saut mène à une réception sûre plus loin
    
        const r = sim(s, 110, E({ droite: true, saut: true }))
        if (!r.mort && r.sol && r.x > s.x + 60 && r.c.liane < 0 && s.ω > 0.01) e = E({ droite: true, saut: true })
        else e = E({ droite: s.ω >= -0.001, gauche: false })
        if (e.saut === undefined) e.saut = false
      } else {
        const JUMP = E({ droite: true, saut: true })
        const ok = r => !r.mort && !r.blessé
        const devant = sim(s, 80, MARCHE), danger = !ok(devant)
        const cage = s.cages.find(c => c.vivant && c.x + c.w > s.x && c.x - (s.x + 22) < 170 && Math.abs(c.y + c.h - (s.y + s.h)) < 30)
        if (cage && s.sol && s.fruits > 0 && s.face > 0) { e = E({ tir: s.t % 24 < 2 }); attente = true }
        else if (s.fruits > 0 && s.ennemis.some(en => en.vivant && en.x > s.x && en.x - s.x < 260 && Math.abs(en.y + en.h / 2 - (s.y + 14)) < 30) && s.t % 40 === 0) e = E({ droite: true, tir: true })
        if (s.sol && !s.pente && (danger || bloqué > 6)) {
          const essai = c => { const r = sim(c, 80, JUMP, (i, q) => q.surMobile >= 0 && q.sol ? E() : E({ droite: true, saut: q.vy < 0 })); return !r.mort && (r.sol || r.lianes >= 0 || r.c.corde >= 0 || r.c.tyro >= 0 || r.gagné) }
          const maintenant = essai(s)
          let plusTard = false, quitte = false, chuteMortelle = false
          const c = cl(s)
          for (let k = 1; k <= 40 && !plusTard; k++) { pas(c, MARCHE); if (!c.sol || c.pente) { quitte = !c.sol && !c.pente; if (quitte) chuteMortelle = sansAtterrir(c); break } if (essai(c)) plusTard = true }
          if (log === 'pos' && false) console.log('  décision', Math.round(s.x), { danger, maintenant, plusTard, bloqué })
          if (s.mobiles.length && chuteMortelle && !maintenant && !plusTard && s.sol && attendu < 800) { e = E(); attente = true }   // le prochain pas ne mène qu'à l'eau ou au vide : on attend que la plate-forme revienne
          else if ((bloqué > 6 || (maintenant && !plusTard)) && !(bruit && rnd() < bruit)) e = JUMP
        } else if (!s.sol && !s.pente) {
          // en l'air : tenir saut seulement en montée (saut plein) puis chercher une liane
          e = E({ droite: true, saut: s.vy < 0 })
        }
        if (s.slam) e = E({ droite: true })
      }
    }
    // caisse devant : plongeon si on est au-dessus d'elle
    if (log === 'pos' && s.x > (Number(process.env.XA)||2300) && s.x < (Number(process.env.XB)||2520)) console.log(t, Math.round(s.x), Math.round(s.y), s.sol, s.pente ? 'P' : '', s.statut, JSON.stringify(e))
    pas(s, e); t++
    if (journal && s.statut === 'mort' && s.mortT === 1) console.log('MORT t=' + t, 'x=' + Math.round(s.x), 'y=' + Math.round(s.y), s.ev.join(','), 'état', s.état)
    if (journal && s.ev.includes('touché')) console.log('touché t=' + t, 'x=' + Math.round(s.x), 'y=' + Math.round(s.y))
    if (log === 'liane' && s.liane >= 0 && t % 4 === 0) console.log(t, Math.round(s.x), Math.round(s.y), 'θ', s.θ.toFixed(2), 'ω', s.ω.toFixed(3), JSON.stringify(e))
    if (log === 'liane' && s.statut === 'mort' && s.mortT === 1) console.log('MORT', t, Math.round(s.x), Math.round(s.y), s.état)
    attendu = attente ? attendu + 1 : 0
    if (attente) bloqué = 0; else if (Math.abs(s.x - xMax) < 0.01 && s.statut === 'jeu') bloqué++; else bloqué = 0
    xMax = s.x
    if (log && t % 300 === 0) console.log(t, Math.round(s.x), Math.round(s.y), s.statut, 'pv', s.pv, 'vies', s.vies)
  }
  return { statut: s.statut, t, x: Math.round(s.x), vies: s.vies, morts: s.morts, lettres: s.lettres, croquis: s.croquis, étoiles: étoiles(s), score: s.score, s }
}
export function chercher(niv, essais = 40) {
  let meilleur = null
  for (let g = 0; g < essais; g++) {
    const r = jouer(niv, { graine: g, bruit: g === 0 ? 0 : 0.12 })
    if (!meilleur || r.statut === 'gagné' && meilleur.statut !== 'gagné' || r.x > meilleur.x && meilleur.statut !== 'gagné') meilleur = { ...r, graine: g }
    if (r.statut === 'gagné') break
  }
  return meilleur
}
if (process.argv[1].endsWith('bot.mjs')) {
  const arg = process.argv[2], niv = arg && !isNaN(arg) ? [Number(arg) - 1] : arg ? [ID(arg)] : [0, 1, 2]
  for (const n of niv) {
    const r = process.argv[3] ? jouer(n, { log: process.argv[3] === 'liane' || process.argv[3] === 'pos' ? process.argv[3] : true }) : chercher(n)
    delete r.s; console.log('niveau', n + 1, JSON.stringify(r))
  }
}

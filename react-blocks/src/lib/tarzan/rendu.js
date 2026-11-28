// Rendu de « Tarzan » : 100 % dessiné au canvas (aucune image, aucun asset externe), 640×360 logiques, parallaxe sur 4 plans.
import { VUE_L, VUE_H, P, NB_LETTRES } from './moteur.js'
import { NIVEAUX, LETTRES } from './niveaux.js'

const THÈMES = [
  { ciel: ['#7fd4e8', '#d9f2d0'], soleil: '#fff6b0', loin: '#6fae9a', milieu: '#3f8a63', près: '#1f5a3f', herbe: '#5fbf3a', herbe2: '#3f9a2a', terre: '#7a4f2c', terre2: '#5e3a20', feuille: '#2f9e44', brume: 'rgba(255,255,255,.18)' },
  { ciel: ['#f6a25a', '#fbe1a0'], soleil: '#fff0b8', loin: '#c9795a', milieu: '#8a5a3a', près: '#4a3a24', herbe: '#a9c93a', herbe2: '#7ba02a', terre: '#7a4a2a', terre2: '#58321c', feuille: '#6fa83a', brume: 'rgba(255,220,160,.2)' },
  { ciel: ['#3a2f66', '#e58a72'], soleil: '#ffd0a0', loin: '#6a4a7a', milieu: '#4a3560', près: '#271c3c', herbe: '#6fa84a', herbe2: '#4a8035', terre: '#6a3a30', terre2: '#4a2824', feuille: '#4f8a50', brume: 'rgba(255,170,150,.18)' },
]
const caches = new WeakMap()
const h = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const cercle = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill() }
const ellipse = (c, x, y, rx, ry, rot = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 6.2832); c.fill() }

function dégradés(c, th) {
  let k = caches.get(c); if (!k) { k = {}; caches.set(c, k) }
  if (!k[th]) {
    const g = c.createLinearGradient(0, 0, 0, VUE_H); g.addColorStop(0, THÈMES[th].ciel[0]); g.addColorStop(1, THÈMES[th].ciel[1]); k[th] = g
  }
  return k[th]
}

// ----- décors -----
function fond(c, s, cam) {
  const th = NIVEAUX[s.niv].thème, T = THÈMES[th]
  c.fillStyle = dégradés(c, th); c.fillRect(0, 0, VUE_L, VUE_H)
  c.fillStyle = T.soleil; c.globalAlpha = 0.5; cercle(c, 470 - cam.x * 0.02, 70 - cam.y * 0.05, 46); c.globalAlpha = 0.9; cercle(c, 470 - cam.x * 0.02, 70 - cam.y * 0.05, 26); c.globalAlpha = 1
  // montagnes lointaines
  c.fillStyle = T.loin
  c.beginPath(); c.moveTo(0, VUE_H)
  for (let x = 0; x <= VUE_L + 20; x += 20) { const wx = x + cam.x * 0.12; c.lineTo(x, 190 - cam.y * 0.12 - (Math.sin(wx * 0.007) * 38 + Math.sin(wx * 0.017 + 1) * 18 + 30)) }
  c.lineTo(VUE_L, VUE_H); c.fill()
  // canopée moyenne : troncs + masses de feuilles
  parallaxe(c, cam, 0.3, 0.3, 230, 90, T.milieu, T.feuille, 0.55, 17)
  c.fillStyle = T.brume; c.fillRect(0, 150, VUE_L, 120)
  parallaxe(c, cam, 0.55, 0.5, 170, 70, T.près, T.milieu, 1, 91)
}
function parallaxe(c, cam, fx, fy, pas, larg, couleur, feuille, alpha, graine) {
  const ox = cam.x * fx, oy = cam.y * fy, i0 = Math.floor(ox / pas) - 1, i1 = i0 + Math.ceil(VUE_L / pas) + 3
  c.globalAlpha = alpha
  for (let i = i0; i <= i1; i++) {
    const r = h(i + graine), x = i * pas - ox + r * 40, w = larg * (0.45 + r * 0.4), hauteur = 260 + r * 160
    c.fillStyle = couleur
    c.fillRect(x - w / 2, 360 - oy - hauteur, w, hauteur + 400)
    c.fillStyle = feuille
    const y0 = 360 - oy - hauteur
    ellipse(c, x, y0, w * 1.5, w * 0.8); ellipse(c, x - w, y0 + 14, w * 1.1, w * 0.6); ellipse(c, x + w, y0 + 10, w * 1.2, w * 0.65)
  }
  c.globalAlpha = 1
}

function herbe(c, x, y, w, T) {
  c.fillStyle = T.herbe2; c.fillRect(x, y, w, 9)
  c.fillStyle = T.herbe
  c.beginPath(); c.moveTo(x, y + 7)
  for (let px = x; px < x + w; px += 10) { c.quadraticCurveTo(px + 3, y - 2, px + 5, y + 6); c.lineTo(px + 10, y + 7) }
  c.lineTo(x + w, y - 1); c.lineTo(x, y - 1); c.closePath(); c.fill()
}

function solide(c, r, T, cam) {
  if (r.x + r.w < cam.x - 10 || r.x > cam.x + VUE_L + 10 || r.y > cam.y + VUE_H + 10) return
  const tronc = r.w <= 200 && r.h >= 250
  c.fillStyle = T.terre; c.fillRect(r.x, r.y, r.w, Math.min(r.h, cam.y + VUE_H - r.y + 40))
  c.fillStyle = T.terre2
  if (tronc) {
    for (let x = r.x + 6; x < r.x + r.w - 4; x += 14) c.fillRect(x, r.y + 8, 4, Math.min(r.h, 700 - r.y))
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(r.x + r.w - 12, r.y, 12, Math.min(r.h, 700 - r.y))
    c.fillStyle = T.feuille; ellipse(c, r.x + r.w / 2, r.y - 2, r.w * 0.8, 16); ellipse(c, r.x + 8, r.y + 4, 22, 11); ellipse(c, r.x + r.w - 8, r.y + 4, 22, 11)
  } else {
    for (let y = r.y + 22; y < Math.min(r.y + r.h, cam.y + VUE_H + 20); y += 26) c.fillRect(r.x, y, r.w, 3)
    for (let x = r.x + 12; x < r.x + r.w - 10; x += 38) { c.fillStyle = 'rgba(0,0,0,.12)'; ellipse(c, x, r.y + 30 + h(x) * 30, 8, 4) }
    herbe(c, r.x, r.y, r.w, T)
  }
}

function branche(c, b, T) {
  c.fillStyle = '#6a4424'; c.beginPath(); c.roundRect(b.x, b.y, b.w, 11, 5); c.fill()
  c.fillStyle = '#8a5e34'; c.fillRect(b.x + 4, b.y + 2, b.w - 8, 3)
  c.fillStyle = T.feuille
  for (let x = b.x + 4; x < b.x + b.w; x += 16) { ellipse(c, x, b.y + 1, 9, 5, -0.3); ellipse(c, x + 7, b.y + 11, 6, 9, 0.5) }
}

function pente(c, p, T) {
  const dx = p.x1 - p.x0, dy = p.y1 - p.y0, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx)
  c.save(); c.translate(p.x0, p.y0); c.rotate(a)
  c.fillStyle = '#5a3a1c'; c.beginPath(); c.roundRect(-4, -2, L + 8, 20, 9); c.fill()
  c.fillStyle = '#7d5530'; c.fillRect(0, 1, L, 6)
  c.fillStyle = 'rgba(0,0,0,.2)'; for (let x = 12; x < L; x += 34) c.fillRect(x, 9, 2, 9)
  c.fillStyle = T.herbe; for (let x = 6; x < L; x += 26) ellipse(c, x, 0, 8, 3)
  c.restore()
}

function liane(c, l, s, k, t) {
  const att = s.liane === k
  c.strokeStyle = '#1f6a2a'; c.lineWidth = 4; c.lineCap = 'round'
  c.beginPath(); c.moveTo(l.x, l.y)
  if (att) { const hx = s.x + P.w / 2, hy = s.y + 8; c.quadraticCurveTo((l.x + hx) / 2 - Math.sin(s.θ) * 6, (l.y + hy) / 2, hx, hy) }
  else { const sw = Math.sin(t / 50 + k * 2) * 9; c.quadraticCurveTo(l.x + sw * 0.5, l.y + l.l * 0.5, l.x + sw, l.y + l.l) }
  c.stroke()
  c.strokeStyle = '#3fae4a'; c.lineWidth = 1.5; c.stroke()
  c.fillStyle = '#2f8e3a'; ellipse(c, l.x, l.y, 16, 8); ellipse(c, l.x - 10, l.y - 4, 10, 6, -0.4); ellipse(c, l.x + 10, l.y - 3, 10, 6, 0.4)
}

function ressort(c, r) {
  const k = r.t > 0 ? 0.55 + 0.45 * (1 - r.t / 14) : 1
  c.fillStyle = '#2f7a35'; c.fillRect(r.x + r.w / 2 - 3, r.y + 4, 6, 12)
  c.fillStyle = '#58c050'; c.save(); c.translate(r.x + r.w / 2, r.y + 10); c.scale(1, k); ellipse(c, 0, -2, r.w / 2, 8); c.fillStyle = '#8fe06a'; ellipse(c, -4, -4, r.w / 3, 4); c.restore()
}

function caisse(c, b) {
  c.fillStyle = '#a8742f'; c.fillRect(b.x, b.y, b.w, b.h)
  c.fillStyle = '#6a4418'; c.fillRect(b.x, b.y, b.w, 4); c.fillRect(b.x, b.y + b.h - 4, b.w, 4); c.fillRect(b.x, b.y, 4, b.h); c.fillRect(b.x + b.w - 4, b.y, 4, b.h)
  c.strokeStyle = '#6a4418'; c.lineWidth = 3; c.beginPath(); c.moveTo(b.x + 4, b.y + 4); c.lineTo(b.x + b.w - 4, b.y + b.h - 4); c.moveTo(b.x + b.w - 4, b.y + 4); c.lineTo(b.x + 4, b.y + b.h - 4); c.stroke()
}

function totem(c, p, t) {
  c.fillStyle = '#5a3a1c'; c.fillRect(p.x - 6, p.y - 54, 12, 54)
  c.fillStyle = p.actif ? '#ffd24a' : '#a89070'; c.beginPath(); c.roundRect(p.x - 12, p.y - 52, 24, 20, 4); c.fill()
  c.fillStyle = '#3a2410'; c.fillRect(p.x - 7, p.y - 47, 4, 5); c.fillRect(p.x + 3, p.y - 47, 4, 5); c.fillRect(p.x - 5, p.y - 38, 10, 3)
  if (p.actif) { c.globalAlpha = 0.35 + 0.2 * Math.sin(t / 8); c.fillStyle = '#ffe08a'; cercle(c, p.x, p.y - 42, 22); c.globalAlpha = 1 }
}

function cabane(c, a, ouvert, t) {
  const x = a.x, y = a.y + a.h
  c.fillStyle = '#5a3a1c'; c.fillRect(x - 6, y - 140, 12, 140)
  c.fillStyle = '#8a5a2c'; c.fillRect(x - 10, y - 110, 100, 12)
  c.fillStyle = '#a8743c'; c.fillRect(x + 4, y - 100, 74, 70)
  c.fillStyle = '#6a4418'; c.fillRect(x + 4, y - 100, 74, 5)
  c.fillStyle = '#2f8e3a'; ellipse(c, x + 41, y - 106, 56, 18)
  c.fillStyle = ouvert ? '#fff3b0' : '#3a2410'; c.fillRect(x + 26, y - 78, 30, 48)
  if (ouvert) { c.globalAlpha = 0.3 + 0.2 * Math.sin(t / 10); c.fillStyle = '#ffe890'; cercle(c, x + 41, y - 54, 46); c.globalAlpha = 1 }
  c.fillStyle = ouvert ? '#e84a3a' : '#7a6a5a'; c.beginPath(); c.moveTo(x - 6, y - 140); c.lineTo(x + 28, y - 130 + Math.sin(t / 9) * 2); c.lineTo(x - 6, y - 118); c.fill()
}

// ----- objets à ramasser -----
function banane(c, x, y, t) {
  c.save(); c.translate(x, y + Math.sin(t / 14 + x * 0.05) * 2); c.rotate(-0.5)
  c.strokeStyle = '#8a6a00'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.arc(0, 4, 9, 3.6, 5.8); c.stroke()
  c.strokeStyle = '#ffd92a'; c.lineWidth = 5.5; c.beginPath(); c.arc(0, 4, 9, 3.6, 5.8); c.stroke(); c.restore()
}
const FRUITS = [['#6fbf3a', '#b8e86a'], ['#e8c82a', '#fff08a'], ['#e8562a', '#ffa23a'], ['#b02ad8', '#e88aff']]
function pièce(c, x, y, t) {
  const yy = y + Math.sin(t / 14 + x * 0.05) * 2, w = Math.abs(Math.cos(t / 18 + x * 0.03)) * 7 + 2
  c.fillStyle = '#9a6a00'; ellipse(c, x, yy, w + 1.5, 9.5); c.fillStyle = '#ffd92a'; ellipse(c, x, yy, w, 8.2); c.fillStyle = '#fff3a0'; ellipse(c, x - w * 0.25, yy - 2, w * 0.4, 3)
}
function couteau(c, x, y, t) {
  const yy = y + Math.sin(t / 12) * 3
  c.fillStyle = 'rgba(255,255,255,.3)'; cercle(c, x, yy, 18)
  c.save(); c.translate(x, yy); c.rotate(-0.7); c.fillStyle = '#dfe6ea'; c.beginPath(); c.moveTo(-3, -12); c.lineTo(3, -12); c.lineTo(3, 6); c.lineTo(-3, 9); c.closePath(); c.fill(); c.fillStyle = '#6a4418'; c.fillRect(-3, 7, 6, 9); c.restore()
}
function mangue(c, x, y, t, niv = 2) {
  const [a, b2] = FRUITS[Math.max(0, Math.min(3, niv))]
  const yy = y + Math.sin(t / 16 + x * 0.04) * 2
  c.fillStyle = a; ellipse(c, x, yy, 9, 8); c.fillStyle = b2; ellipse(c, x - 2, yy - 2, 5, 4)
  c.fillStyle = '#2f8e3a'; ellipse(c, x + 3, yy - 8, 6, 3, -0.5)
}
function régime(c, x, y, t) { const yy = y + Math.sin(t / 15) * 3; for (let i = -1; i <= 1; i++) banane(c, x + i * 9, yy + Math.abs(i) * 2, t); c.fillStyle = '#3a8a2a'; c.fillRect(x - 3, yy - 14, 6, 6) }
function lettre(c, o, t) {
  const yy = o.y + Math.sin(t / 12 + o.i) * 4
  c.fillStyle = 'rgba(255,230,120,.35)'; cercle(c, o.x, yy, 22)
  c.fillStyle = '#b8801a'; cercle(c, o.x, yy, 15); c.fillStyle = '#ffd24a'; cercle(c, o.x, yy, 12.5)
  c.fillStyle = '#7a4a10'; c.font = 'bold 16px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(LETTRES[o.i], o.x, yy + 1)
}
function croquis(c, o, t) {
  const yy = o.y + Math.sin(t / 13 + o.i) * 3
  c.save(); c.translate(o.x, yy); c.rotate(Math.sin(t / 30) * 0.12)
  c.fillStyle = 'rgba(255,255,255,.35)'; cercle(c, 0, 0, 22)
  c.fillStyle = '#f6ecd0'; c.fillRect(-12, -15, 24, 30); c.strokeStyle = '#8a6a40'; c.lineWidth = 1.5; c.strokeRect(-12, -15, 24, 30)
  c.beginPath(); c.moveTo(-7, 6); c.quadraticCurveTo(-2, -10, 3, 0); c.quadraticCurveTo(6, 6, 8, -6); c.stroke(); c.restore()
}

// ----- personnages -----
function membre(c, x, y, a1, l1, a2, l2, w, col, bord) {
  const kx = x + Math.sin(a1) * l1, ky = y + Math.cos(a1) * l1, ex = kx + Math.sin(a1 + a2) * l2, ey = ky + Math.cos(a1 + a2) * l2
  c.lineCap = 'round'; c.lineJoin = 'round'
  c.strokeStyle = bord; c.lineWidth = w + 2.4; c.beginPath(); c.moveTo(x, y); c.lineTo(kx, ky); c.lineTo(ex, ey); c.stroke()
  c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(kx, ky); c.lineTo(ex, ey); c.stroke()
}
const PEAU = '#e0a064', PEAU2 = '#c27f45', BORD = '#4a2810'

function héros(c, s, t) {
  if (s.inv > 0 && s.statut === 'jeu' && Math.floor(s.inv / 4) % 2 === 0) return
  const fx = s.x + P.w / 2, fy = s.y + s.h, e = s.état, sp = Math.min(1, Math.abs(s.vx) / 4)
  c.save(); c.translate(fx, fy); c.scale(s.face, 1); if (s.h < 44) c.scale(s.h / 44, s.h / 44)
  let pente = 0
  if (e === 'glisse' && s.pente) pente = Math.atan(s.pente.g)
  let lean = 0, aF, aB, jF = 0, jB = 0, bF = 0.2, bB = 0.2, dy = 0
  const ph = t * 0.3 * (0.6 + sp)
  if (s.statut === 'mort') { c.rotate(Math.min(1.6, s.mortT * 0.08)); lean = 0; aF = 2.2; aB = 1.6; jF = 0.2; jB = -0.3 }
  else if (e === 'liane') { c.translate(0, -44 + 8); c.rotate(-s.θ * s.face); c.translate(0, 51); aF = Math.PI; aB = Math.PI; jF = 0.35 + Math.abs(s.ω) * 5; jB = -0.1; bF = 0.5; bB = 0.7 }
  else if (e === 'glisse') { c.rotate(pente); lean = 0.55; aF = 1.9; aB = 1.6; jF = 1.1; jB = 0.7; bF = 0.7; bB = 0.5; dy = 5 }
  else if (s.slam) { lean = 0.1; aF = 3.1; aB = 3.1; jF = 0.5; jB = 0.4; bF = 0.1; bB = 0.1 }
  else if (e === 'air') { if (s.vy < 0) { aF = 2.6; aB = 2.2; jF = 1.2; jB = 0.4; bF = 0.2; bB = 0.4 } else { aF = 1.9; aB = -1.7; jF = 0.5; jB = -0.2; bF = 0.3; bB = 0.3 } lean = 0.1 }
  else if (e === 'court') { aF = Math.sin(ph) * 0.95; aB = -aF; jF = Math.sin(ph) * 0.95; jB = -jF; bF = 0.5 * (1 + Math.sin(ph)) ; bB = 0.5 * (1 - Math.sin(ph)); lean = 0.18 * sp; dy = Math.abs(Math.cos(ph)) * -1.5 }
  else { const b = Math.sin(t / 22) * 1; aF = 0.18 + b * 0.02; aB = -0.18; dy = -b * 0.4 }
  const hiy = -21 + dy
  c.save()
  membre(c, -1, hiy, -jB, 10, bB, 11, 6.5, PEAU2, BORD)
  membre(c, 2, hiy, jF, 10, -bF, 11, 6.5, PEAU, BORD)
  // torse
  c.save(); c.translate(0, hiy); c.rotate(lean)
  c.fillStyle = BORD; c.beginPath(); c.roundRect(-7.5, -17, 15, 19, 6); c.fill()
  c.fillStyle = PEAU; c.beginPath(); c.roundRect(-6, -16, 12, 17, 5); c.fill()
  c.fillStyle = PEAU2; c.fillRect(-1, -12, 2, 8)
  // pagne
  c.fillStyle = '#7a4a22'; c.beginPath(); c.moveTo(-7.5, 0); c.lineTo(7.5, 0); c.lineTo(9, 8); c.lineTo(4, 5); c.lineTo(0, 9); c.lineTo(-4, 5); c.lineTo(-9, 8); c.closePath(); c.fill()
  c.fillStyle = '#c89860'; c.fillRect(-7.5, -1, 15, 3)
  // bras arrière
  membre(c, 0, -14, aB, 8, 0.4, 8, 5.5, PEAU2, BORD)
  // tête
  c.fillStyle = '#3a2210'; ellipse(c, -4 - Math.min(5, Math.abs(s.vx)), -26, 7, 6, 0.3)
  c.fillStyle = BORD; cercle(c, 1, -25, 8); c.fillStyle = PEAU; cercle(c, 1, -25, 6.6)
  c.fillStyle = '#3a2210'; c.beginPath(); c.moveTo(-6, -27); c.quadraticCurveTo(0, -36, 8, -28); c.lineTo(7, -25); c.quadraticCurveTo(2, -30, -5, -24); c.closePath(); c.fill()
  c.fillStyle = '#fff'; cercle(c, 4, -25, 1.9); c.fillStyle = '#2a1a0a'; cercle(c, 4.6, -25, 1)
  c.strokeStyle = '#8a4a20'; c.lineWidth = 1; c.beginPath(); c.arc(4, -22, 2.3, 0.2, 2.2); c.stroke()
  // bras avant
  membre(c, 0, -14, aF, 8, 0.4, 8, 5.5, PEAU, BORD)
  c.restore()
  c.restore()
  c.restore()
}

function singe(c, e, t) {
  const x = e.x + e.w / 2, y = e.y + e.h, f = e.dir, cour = Math.abs(e.x - (e.px ?? e.x)) > 0 ? 1 : 0, ph = t * 0.3
  c.save(); c.translate(x, y); c.scale(f, 1)
  if (e.étourdi > 0) c.rotate(Math.sin(t) * 0.1)
  const col = e.étourdi > 0 ? '#b88a60' : '#6a4426', col2 = '#4a2e18'
  c.fillStyle = col2; membreBabouin(c, ph, col2, cour)
  c.fillStyle = col; ellipse(c, 0, -17, 14, 10)
  c.fillStyle = '#9a7a52'; ellipse(c, 3, -14, 8, 6)
  c.fillStyle = col; cercle(c, 10, -27, 9)
  c.fillStyle = '#d08a6a'; ellipse(c, 15, -25, 6, 5); c.fillStyle = '#e8503a'; cercle(c, 17, -24, 2.4)
  c.fillStyle = '#fff'; cercle(c, 11, -29, 2.4); c.fillStyle = '#000'; cercle(c, 12, -29, 1.2)
  c.fillStyle = col2; c.fillRect(8, -35, 8, 3)
  c.restore()
}
function membreBabouin(c, ph, col, cour) {
  c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'
  const a = cour ? Math.sin(ph) * 6 : 0
  c.beginPath(); c.moveTo(-8, -10); c.lineTo(-8 + a, 0); c.moveTo(6, -10); c.lineTo(6 - a, 0); c.moveTo(8, -16); c.lineTo(12 - a, -4); c.moveTo(-10, -18); c.quadraticCurveTo(-24, -20, -22, -34); c.stroke()
}
function serpent(c, e, t) {
  const x = e.x, y = e.y + e.h, f = e.dir
  c.save(); c.translate(x + e.w / 2, y); c.scale(f, 1)
  c.lineCap = 'round'
  for (const [w, col] of [[10, '#1f5a1f'], [7.5, '#4aa83a']]) {
    c.strokeStyle = col; c.lineWidth = w; c.beginPath()
    for (let i = 0; i <= 8; i++) { const px = -16 + i * 4, py = -6 + Math.sin(i * 0.9 + t / 8) * 3 - (i > 6 ? (i - 6) * 3 : 0); i ? c.lineTo(px, py) : c.moveTo(px, py) }
    c.stroke()
  }
  c.fillStyle = '#d9d02a'; for (let i = 1; i < 7; i += 2) cercle(c, -16 + i * 4, -6 + Math.sin(i * 0.9 + t / 8) * 3, 1.6)
  c.fillStyle = '#4aa83a'; ellipse(c, 17, -14, 6, 4); c.fillStyle = '#fff'; cercle(c, 19, -15, 1.4); c.strokeStyle = '#e83a3a'; c.lineWidth = 1; c.beginPath(); c.moveTo(22, -14); c.lineTo(27, -14); c.stroke()
  c.restore()
}
function oiseau(c, e, t) {
  const x = e.x + e.w / 2, y = e.y + e.h / 2, f = e.dir, fl = Math.sin(t / 3)
  c.save(); c.translate(x, y); c.scale(f, 1)
  c.fillStyle = '#e8453a'; ellipse(c, -9, 2, 11, 3.5, 0.2)
  c.fillStyle = '#2a6ad8'; ellipse(c, 0, 0, 12, 8); c.fillStyle = '#ffd24a'; ellipse(c, 2, 3, 7, 4)
  c.fillStyle = '#e8453a'; c.beginPath(); c.moveTo(-3, -2); c.quadraticCurveTo(-2, -22 * fl - 4, 8, -8 * fl - 2); c.quadraticCurveTo(4, -2, -3, -2); c.fill()
  c.fillStyle = '#2a6ad8'; cercle(c, 10, -4, 6); c.fillStyle = '#ffa020'; c.beginPath(); c.moveTo(14, -5); c.lineTo(22, -3); c.lineTo(14, -1); c.fill()
  c.fillStyle = '#fff'; cercle(c, 11, -6, 1.8); c.fillStyle = '#000'; cercle(c, 11.6, -6, 0.9)
  c.restore()
}
function aigle(c, e, t) {
  const x = e.x + e.w / 2, y = e.y + e.h / 2, fl = Math.sin(t / (e.état === 'pique' ? 2 : 4)), pique = e.état === 'pique'
  c.save(); c.translate(x, y); c.scale(e.dir, 1); if (pique) c.rotate(0.7)
  c.fillStyle = '#5a3a20'; c.beginPath(); c.moveTo(-4, -2); c.quadraticCurveTo(-8, -26 * fl - 8, 12, -14 * fl - 4); c.quadraticCurveTo(4, -2, -4, -2); c.fill()
  c.beginPath(); c.moveTo(-4, 2); c.quadraticCurveTo(-10, 24 * fl + 8, 12, 14 * fl + 4); c.quadraticCurveTo(4, 2, -4, 2); c.fill()
  c.fillStyle = '#7a5230'; ellipse(c, 0, 0, 15, 8); c.fillStyle = '#f0e8d8'; cercle(c, 13, -3, 6.5)
  c.fillStyle = '#e8a020'; c.beginPath(); c.moveTo(18, -4); c.lineTo(27, -1); c.lineTo(18, 1); c.fill()
  c.fillStyle = '#000'; cercle(c, 14, -5, 1.4); c.restore()
}
function sanglier(c, e, t) {
  const x = e.x + e.w / 2, y = e.y + e.h, charge = e.état === 'charge', prép = e.état === 'prépare', a = charge ? Math.sin(t * 0.8) * 5 : Math.sin(t * 0.25) * 2
  c.save(); c.translate(x, y); c.scale(e.dir, 1); if (prép) c.translate(0, 2 + Math.sin(t * 3))
  c.strokeStyle = '#3a2418'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-12, -8); c.lineTo(-12 + a, 0); c.moveTo(12, -8); c.lineTo(12 - a, 0); c.stroke()
  c.fillStyle = e.étourdi > 0 && !charge ? '#8a7a68' : '#5a3a28'; ellipse(c, 0, -15, 22, 12)
  c.fillStyle = '#3a2418'; c.beginPath(); c.moveTo(-14, -26); for (let i = 0; i < 6; i++) c.lineTo(-14 + i * 5, -28 - (i % 2) * 4); c.lineTo(10, -24); c.fill()
  c.fillStyle = '#6a4630'; ellipse(c, 20, -14, 10, 8); c.fillStyle = '#d8a8a0'; ellipse(c, 28, -12, 4, 5)
  c.fillStyle = '#f4efe0'; c.beginPath(); c.moveTo(22, -9); c.lineTo(27, -17); c.lineTo(25, -8); c.fill()
  c.fillStyle = prép || charge ? '#ff3a2a' : '#ffd23a'; cercle(c, 19, -19, 2); c.restore()
}
function panthère(c, b, t) {
  const x = b.x + b.w / 2, y = b.y + b.h, f = b.dir, ph = t * 0.25
  c.save(); c.translate(x, y); c.scale(f, 1)
  const charge = b.état === 'charge', prép = b.état === 'prépare', saute = b.état === 'saute'
  if (prép) c.translate(Math.sin(t * 2) * 1.5, 4)
  const étire = charge ? 1.15 : 1
  c.scale(étire, prép ? 0.88 : 1)
  const fur = b.étourdi > 0 ? '#5a5a66' : '#25252e', fur2 = '#3a3a46'
  // queue
  c.strokeStyle = fur; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-30, -26); c.quadraticCurveTo(-52, -34 + Math.sin(ph) * 6, -48, -52); c.stroke()
  // pattes
  const a = charge || (b.état === 'rôde' && b.étourdi === 0) ? Math.sin(ph * 1.6) * 9 : 0
  c.strokeStyle = fur2; c.lineWidth = 9; c.beginPath(); c.moveTo(-22, -16); c.lineTo(-22 + a, 0); c.moveTo(20, -16); c.lineTo(20 - a, 0); c.stroke()
  c.strokeStyle = fur; c.beginPath(); c.moveTo(-14, -16); c.lineTo(-14 - a, 0); c.moveTo(28, -16); c.lineTo(28 + a, 0); c.stroke()
  // corps
  c.fillStyle = fur; ellipse(c, 0, -26, 34, 15)
  c.fillStyle = '#3d3d4c'; for (let i = -3; i <= 3; i++) cercle(c, i * 9, -30 + (i % 2) * 5, 2.4)
  // tête
  c.fillStyle = fur; ellipse(c, 34, -34, 14, 11); c.beginPath(); c.moveTo(27, -43); c.lineTo(29, -53); c.lineTo(35, -44); c.fill()
  c.fillStyle = prép || charge ? '#ff3a2a' : '#ffd23a'; cercle(c, 39, -36, 3); c.fillStyle = '#000'; c.fillRect(38.5, -38, 1.6, 4)
  c.fillStyle = '#d09a9a'; cercle(c, 47, -32, 2.2)
  if (prép || saute) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(40, -28); c.lineTo(42, -23); c.lineTo(44, -28); c.fill() }
  c.restore()
}

function projectile(c, p) { const [a, b2] = FRUITS[p.niv || 0]; c.fillStyle = a; cercle(c, p.x, p.y, 5 + (p.dmg > 1 ? 1 : 0)); c.fillStyle = b2; cercle(c, p.x - 1, p.y - 1.5, 2.4) }

// ----- interface -----
function pastille(c, x, y, w, hh, txt, on) {
  c.fillStyle = on ? '#ffd24a' : 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(x, y, w, hh, 5); c.fill()
  c.fillStyle = on ? '#6a3a08' : 'rgba(255,255,255,.55)'; c.font = 'bold 13px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x + w / 2, y + hh / 2 + 1)
}
function texte(c, t, x, y, taille, col, align = 'left') {
  c.font = `bold ${taille}px ui-rounded, "Trebuchet MS", sans-serif`; c.textAlign = align; c.textBaseline = 'middle'
  c.lineWidth = 3; c.strokeStyle = 'rgba(30,18,6,.85)'; c.lineJoin = 'round'; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y)
}
function hud(c, s, ui) {
  c.fillStyle = 'rgba(20,40,20,.35)'; c.beginPath(); c.roundRect(6, 6, 118, 22, 8); c.fill()
  for (let i = 0; i < P.pvMax; i++) { c.globalAlpha = i < s.pv ? 1 : 0.28; banane(c, 20 + i * 21, 17, 0); c.globalAlpha = 1 }
  mangue(c, 14, 40, 0, s.puissance); texte(c, `×${s.fruits}`, 26, 40, 13, '#fff')
  if (s.couteau) couteau(c, 104, 40, 0)
  texte(c, `♥ ${Math.max(0, s.vies)}`, 70, 40, 13, '#ff8a8a')
  for (let i = 0; i < NB_LETTRES; i++) pastille(c, VUE_L / 2 - 66 + i * 23, 6, 21, 21, LETTRES[i], !!(s.lettres & (1 << i)))
  texte(c, String(s.score).padStart(6, '0'), VUE_L - 10, 16, 16, '#fff', 'right')
  const nc = s.stats.croquisTot
  for (let i = 0; i < nc; i++) { c.fillStyle = s.croquis & (1 << i) ? '#f6ecd0' : 'rgba(0,0,0,.35)'; c.fillRect(VUE_L - 22 - i * 18, 30, 12, 15); c.strokeStyle = '#8a6a40'; c.lineWidth = 1; c.strokeRect(VUE_L - 22 - i * 18, 30, 12, 15) }
  pièce(c, VUE_L - 62, 58, 0); texte(c, `${s.pièces % 100}/100`, VUE_L - 10, 58, 12, '#ffe066', 'right')
  if (s.conseil) {
    const m = `Terk : ${s.conseil.txt}`, w = Math.min(VUE_L - 40, 20 + m.length * 5.4)
    c.fillStyle = 'rgba(255,248,220,.95)'; c.beginPath(); c.roundRect((VUE_L - w) / 2, VUE_H - 74, w, 24, 10); c.fill(); c.strokeStyle = '#8a5a20'; c.lineWidth = 2; c.stroke()
    c.fillStyle = '#3a2410'; c.font = 'bold 11px ui-rounded, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m, VUE_L / 2, VUE_H - 62)
  }
  if (s.boss && s.boss.vivant && s.arène && s.x > s.arène.x - 200) {
    const w = 220, x = (VUE_L - w) / 2, y = VUE_H - 24
    c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.roundRect(x - 3, y - 3, w + 6, 16, 7); c.fill()
    c.fillStyle = '#e8453a'; c.beginPath(); c.roundRect(x, y, w * Math.max(0, s.boss.pv) / 8, 10, 5); c.fill()
    texte(c, 'PANTHÈRE', VUE_L / 2, y - 10, 11, '#fff', 'center')
  }
  if (ui.aide) { texte(c, ui.aide, VUE_L / 2, VUE_H - 12, 11, '#fff', 'center') }
  if (ui.avert) { c.fillStyle = 'rgba(255,210,74,.92)'; c.fillRect(0, 62, VUE_L, 20); c.fillStyle = '#4a2a00'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ui.avert, VUE_L / 2, 73) }
}

// ----- scène complète -----
export function dessiner(c, s, cam, ui, fx) {
  const T = THÈMES[NIVEAUX[s.niv].thème], t = s.t
  fond(c, s, cam)
  c.save()
  const ox = Math.round(cam.x), oy = Math.round(cam.y)
  c.translate(-ox, -oy)
  const vx0 = ox - 40, vx1 = ox + VUE_L + 40
  const vis = (x, w = 0) => x + w > vx0 && x < vx1
  for (const r of s.solides) solide(c, r, T, cam)
  for (const b of s.branches) if (vis(b.x, b.w)) branche(c, b, T)
  for (const p of s.pentes) if (vis(p.x0, p.x1 - p.x0)) pente(c, p, T)
  for (const p of s.points) if (vis(p.x - 20, 40)) totem(c, p, t)
  cabane(c, s.arrivée, !s.boss || !s.boss.vivant, t)
  for (const r of s.ressorts) if (vis(r.x, r.w)) ressort(c, r)
  for (const b of s.caisses) if (b.vivant && vis(b.x, b.w)) caisse(c, b)
  for (const p of s.portes) { c.fillStyle = '#4a3a2a'; c.fillRect(p.x, oy, p.w, VUE_H); c.fillStyle = '#6a5238'; for (let y = oy; y < oy + VUE_H; y += 22) c.fillRect(p.x + 4, y, p.w - 8, 18) }
  for (const o of s.objets) {
    if (o.pris || !vis(o.x - 20, 40)) continue
    if (o.t === 'b') pièce(c, o.x, o.y, t); else if (o.t === 'k') couteau(c, o.x, o.y, t); else if (o.t === 'f') mangue(c, o.x, o.y, t, o.i); else if (o.t === 'g') régime(c, o.x, o.y, t)
    else if (o.t === 'L') lettre(c, o, t); else if (o.t === 'c') croquis(c, o, t)
  }
  for (let k = 0; k < s.lianes.length; k++) if (vis(s.lianes[k].x - 40, 80)) liane(c, s.lianes[k], s, k, t)
  for (const e of s.ennemis) {
    if (!vis(e.x - 40, e.w + 80)) continue
    if (!e.vivant) { c.globalAlpha = 1 - e.mortT / 40; c.save(); c.translate(0, -e.mortT * 0.8) }
    if (e.type === 'singe') singe(c, e, t); else if (e.type === 'serpent') serpent(c, e, t); else if (e.type === 'oiseau') oiseau(c, e, t); else if (e.type === 'aigle') aigle(c, e, t); else if (e.type === 'sanglier') sanglier(c, e, t); else panthère(c, e, t)
    if (!e.vivant) { c.restore(); c.globalAlpha = 1 }
  }
  for (const p of s.proj) projectile(c, p)
  héros(c, s, t)
  if (s.coupT > 0) { c.save(); c.translate(s.x + P.w / 2 + s.face * 20, s.y + s.h * 0.45); c.scale(s.face, 1); c.strokeStyle = `rgba(255,255,255,${s.coupT / 12})`; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 18, -1.1, 1.1); c.stroke(); c.restore() }
  fx?.dessiner(c)
  c.restore()
  // feuillage de premier plan (profondeur)
  c.fillStyle = T.près; c.globalAlpha = 0.9
  for (let i = -1; i < 5; i++) { const x = i * 190 - (cam.x * 1.3) % 190, r = h(i + Math.floor(cam.x * 1.3 / 190)); ellipse(c, x + r * 40, VUE_H + 6, 60 + r * 30, 24 + r * 10) }
  c.globalAlpha = 1
  hud(c, s, ui)
}

export { THÈMES }

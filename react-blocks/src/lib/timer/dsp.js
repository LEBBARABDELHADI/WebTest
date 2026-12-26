// Boîte à outils du son : bruits, filtres, échos. Tout se calcule sur des boucles : la fin s'enchaîne avec le début.
// Sert aux sonneries du minuteur (dans l'app) et à la fabrication des ambiances (outils/sons).

export const FRÉQUENCE = 32000
export const TAU = Math.PI * 2
const FE = FRÉQUENCE

export function hasard(graine) {
  let a = graine >>> 0
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
export const blanc = (n, r) => { const x = new Float32Array(n); for (let i = 0; i < n; i++) x[i] = r() * 2 - 1; return x }
// Filtres sur une boucle : l'état de départ est celui de la fin, il n'y a donc pas de couture.
const chauffe = n => Math.max(0, n - FE)
export function filtre(x, [b0, b1, b2, a1, a2]) {
  const n = x.length, y = new Float32Array(n); let x1 = 0, x2 = 0, y1 = 0, y2 = 0
  for (let i = chauffe(n), tour = 0; tour < 2; i = 0, tour++) for (; i < n; i++) { const v = x[i], o = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = o; if (tour) y[i] = o }
  return y
}
const angle = (f, q, fe = FE) => { const w = TAU * Math.min(f, fe * .47) / fe; return [Math.cos(w), Math.sin(w) / (2 * q)] }
export const passeBas = (f, q = .707) => { const [c, a] = angle(f, q), n = 1 + a; return [(1 - c) / 2 / n, (1 - c) / n, (1 - c) / 2 / n, -2 * c / n, (1 - a) / n] }
export const passeHaut = (f, q = .707) => { const [c, a] = angle(f, q), n = 1 + a; return [(1 + c) / 2 / n, -(1 + c) / n, (1 + c) / 2 / n, -2 * c / n, (1 - a) / n] }
export const rose = (n, r) => { // −3 dB par octave (filtre de Paul Kellet)
  const w = blanc(n, r), y = new Float32Array(n); let a = 0, b = 0, c = 0
  for (let i = chauffe(n), t = 0; t < 2; i = 0, t++) for (; i < n; i++) { const v = w[i]; a = .99765 * a + v * .0990460; b = .96300 * b + v * .2965164; c = .57000 * c + v * 1.0526913; if (t) y[i] = (a + b + c + v * .1848) * .22 }
  return y
}
export const brun = (n, r) => { const w = blanc(n, r), y = new Float32Array(n); let a = 0; for (let i = chauffe(n), t = 0; t < 2; i = 0, t++) for (; i < n; i++) { a = (a + .02 * w[i]) / 1.02; if (t) y[i] = a * 3.5 } return y }
// variation lente et irrégulière entre 0 et 1, en boucle : `pas` secondes entre deux points
export const vague = (n, pas, r) => { const k = Math.max(2, Math.round(n / FE / pas)), p = Array.from({ length: k }, r); return i => { const x = i / n * k, a = Math.floor(x), f = x - a, g = f * f * (3 - 2 * f); return p[a % k] * (1 - g) + p[(a + 1) % k] * g } }
export const mêler = (cible, source, g) => { for (let i = 0; i < cible.length; i++) cible[i] += source[i] * g }
// pose un son court à l'instant t (secondes), en faisant le tour de la boucle, avec sa place entre gauche et droite
export const poser = ([G, D], t, durée, place, son) => { const n = G.length, d = Math.floor(t * FE), l = Math.min(n, Math.ceil(durée * FE)), g = Math.cos(place * Math.PI / 2), dr = Math.sin(place * Math.PI / 2); for (let i = 0; i < l; i++) { const v = son(i / FE, i), k = (d + i) % n; G[k] += v * g; D[k] += v * dr } }
export const tirer = (débit, durée, r, faire) => { for (let t = -Math.log(1 - r()) / débit; t < durée; t += -Math.log(1 - r()) / débit) faire(t) }
export const entre = (r, a, b) => a + (b - a) * r()
export const stéréo = secondes => [0, 1].map(() => new Float32Array(Math.round(secondes * FE)))
// petite pièce : quatre échos en boucle et deux diffuseurs
export function résonance(x, durée, décalage = 0) {
  const n = x.length, y = new Float32Array(n), C = [.0297, .0371, .0411, .0437].map(d => { const l = Math.round((d + décalage) * FE); return { b: new Float32Array(l), g: 10 ** (-3 * (l / FE) / durée), i: 0, s: 0 } }), A = [.005, .0017].map(d => ({ b: new Float32Array(Math.round((d + décalage / 4) * FE)), i: 0 }))
  for (let i = Math.max(0, n - 3 * FE), t = 0; t < 2; i = 0, t++) for (; i < n; i++) {
    let o = 0
    for (const c of C) { const v = c.b[c.i]; c.s = v * .72 + c.s * .28; c.b[c.i] = x[i] + c.s * c.g; c.i = (c.i + 1) % c.b.length; o += v }
    for (const a of A) { const v = a.b[a.i], e = o + v * -.6; a.b[a.i] = e; a.i = (a.i + 1) % a.b.length; o = v + e * .6 }
    if (t) y[i] = o * .25
  }
  return y
}
// Même volume ressenti pour toutes, sans jamais saturer.
export function mettreAuNiveau(c, rms, crête = .92) {
  let s = 0, m = 0
  for (const x of c) for (let i = 0; i < x.length; i++) { s += x[i] * x[i]; if (Math.abs(x[i]) > m) m = Math.abs(x[i]) }
  const g = rms / Math.sqrt(s / (c.length * c[0].length) || 1), doux = m * g > crête
  for (const x of c) for (let i = 0; i < x.length; i++) { const v = x[i] * g; x[i] = doux ? crête * Math.tanh(v / crête) : v }
  return c
}

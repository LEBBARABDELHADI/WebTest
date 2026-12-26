// Les sonneries du minuteur, calculées dans l'app : rien à télécharger, une alarme ne peut pas manquer.
import { FRÉQUENCE, TAU, blanc, entre, filtre, hasard, mettreAuNiveau, mêler, passeBas, passeHaut, poser, résonance, stéréo } from './dsp.js'
const FE = FRÉQUENCE

// Un sifflement d'oiseau : une hauteur qui glisse de f à g, avec une attaque et une fin douces.
const siffle = (piste, t, d, f, g, a, place, { vib = 0, creux = 0 } = {}) => { let φ = 0; poser(piste, t, d, place, u => { const x = u / d, h = f + (g - f) * x + vib * Math.sin(TAU * 27 * u); φ += TAU * h / FE; const e = Math.min(1, x * 9) * Math.min(1, (1 - x) * 6) * (creux ? 1 - creux * (.5 + .5 * Math.cos(TAU * 62 * u)) : 1); return (Math.sin(φ) + .12 * Math.sin(2 * φ)) * e * a }) }
const OISEAUX = {
  mésange: (p, t, r, a, place) => { const n = 4 + Math.floor(r() * 3), f = entre(r, 4300, 4900); for (let k = 0; k < n; k++) { siffle(p, t + k * .36, .13, f, f * .985, a, place); siffle(p, t + k * .36 + .165, .13, f * .77, f * .76, a * .9, place) } return n * .36 },
  merle: (p, t, r, a, place) => { let u = t; const n = 3 + Math.floor(r() * 3); for (let k = 0; k < n; k++) { const d = entre(r, .12, .34), f = entre(r, 1700, 2700); siffle(p, u, d, f, f * entre(r, .82, 1.22), a, place, { vib: r() < .4 ? 70 : 0 }); u += d + entre(r, .03, .1) } siffle(p, u, .16, 4200, 5200, a * .3, place, { creux: .8 }); return u - t + .2 },
  moineau: (p, t, r, a, place) => { let u = t; const n = 2 + Math.floor(r() * 4); for (let k = 0; k < n; k++) { const f = entre(r, 3000, 4100); siffle(p, u, .055, f, f * 1.42, a, place); siffle(p, u + .05, .05, f * 1.42, f * .95, a, place); u += entre(r, .19, .42) } return u - t },
}

// ---------- un cycle, répété jusqu'à ce qu'on arrête ----------
const partiels = (p, t, S, f, L, a, place = .5) => { for (const [k, g, τ, attaque = .002, bat = 0] of L) poser(p, t, S, place, u => Math.sin(TAU * f * k * u) * (bat ? .75 + .25 * Math.cos(TAU * bat * u) : 1) * g * a * Math.exp(-u / τ) * (1 - Math.exp(-u / attaque)) * Math.min(1, (S - u) * 8)) }
function gong() {
  const c = stéréo(5.6), r = hasard(3), choc = filtre(filtre(blanc(c[0].length, r), passeHaut(180)), passeBas(1100))
  partiels(c, 0, 5.5, 174, [[1, .8, 3.4, .005, .55], [1.51, .42, 2.9, .012, 1.1], [2.01, .6, 2.8, .02, .8], [2.68, .5, 2.3, .035, 1.7], [3.04, .42, 2.1, .045, 1.2], [4.07, .4, 1.8, .06, 2.3], [5.13, .3, 1.5, .075, 1.9], [6.31, .22, 1.2, .09, 2.9], [7.86, .14, .9, .1, 3.4]], 1)
  for (let k = 0; k < 12; k++) partiels(c, 0, 5.5, 174 * entre(r, 3.2, 11), [[1, .07, entre(r, .7, 1.8), .1, entre(r, 1.5, 6)]], 1, r()) // le métal qui frémit
  c.forEach(x => { for (let i = 0; i < FE * .14; i++) x[i] += choc[i] * Math.exp(-i / FE / .02) * Math.min(1, i / 48) * 1.1 })
  return c
}
function cloche() {
  const c = stéréo(3.6), L = [[.5, .32, 2.4], [1, .6, 1.9], [1.2, .5, 1.5], [1.5, .3, 1.1], [2, .72, 1.1], [2.6, .24, .7], [3.01, .3, .6], [4.1, .22, .4], [5.4, .12, .25]]
  partiels(c, 0, 3.5, 698, L, 1, .42); partiels(c, 1.8, 1.79, 587, L, .95, .58)
  return c
}
function oiseaux() {
  const c = stéréo(4.4), r = hasard(8), s = stéréo(4.4)
  OISEAUX.mésange(s, .05, r, .8, .35); OISEAUX.merle(s, 2.1, r, .9, .65); OISEAUX.moineau(s, 3.3, r, .5, .3)
  c.forEach((x, k) => { mêler(x, s[k], 1); mêler(x, résonance(s[k], .8, k * .002), .3) })
  return c
}
function bip() {
  const c = stéréo(1)
  for (const t of [0, .26]) poser(c, t, .18, .5, u => (Math.sin(TAU * 988 * u) + .3 * Math.sin(TAU * 2964 * u) + .12 * Math.sin(TAU * 4940 * u)) * Math.min(1, u * 200) * Math.min(1, (.18 - u) * 40))
  return c
}

const SONS = { gong, cloche, oiseaux, bip }
export const SONNERIES = Object.keys(SONS)
export const fabriquerSonnerie = nom => mettreAuNiveau((SONS[nom] || bip)(), .24)

// ---------- fichier son ----------
export const entiers = canaux => { const n = canaux[0].length, s = new Int16Array(n * canaux.length); for (let i = 0; i < n; i++) canaux.forEach((c, k) => { s[i * canaux.length + k] = Math.round(Math.max(-1, Math.min(1, c[i])) * 32767) }); return s }
// Le volume est mis dans le son lui-même (l'iPhone ne laisse pas une page régler celui d'un lecteur). `fondu` : secondes de
// montée au début et de descente à la fin, pour que deux copies se relaient sans trou.
export function enWav(s, { volume = 1, fondu = 0, canaux = 2 } = {}) {
  const n = s.length / canaux, d = new DataView(new ArrayBuffer(44 + s.length * 2)), texte = (p, t) => [...t].forEach((x, i) => d.setUint8(p + i, x.charCodeAt(0))), F = Math.round(fondu * FE)
  texte(0, 'RIFF'); d.setUint32(4, 36 + s.length * 2, true); texte(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, canaux, true); d.setUint32(24, FE, true); d.setUint32(28, FE * canaux * 2, true); d.setUint16(32, canaux * 2, true); d.setUint16(34, 16, true); texte(36, 'data'); d.setUint32(40, s.length * 2, true)
  for (let i = 0; i < n; i++) { const g = volume * (F ? Math.sin(Math.min(1, i / F, (n - 1 - i) / F) * Math.PI / 2) : 1); for (let k = 0; k < canaux; k++) d.setInt16(44 + (i * canaux + k) * 2, Math.round(s[i * canaux + k] * g), true) }
  return d.buffer
}

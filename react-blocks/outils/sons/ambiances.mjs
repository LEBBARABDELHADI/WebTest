// Les ambiances fabriquées par le calcul : les vagues, le feu, et le vent dans les feuilles (sous les oiseaux de la forêt).
import { FRÉQUENCE, TAU, blanc, brun, entre, filtre, hasard, passeBas, passeHaut, poser, rose, stéréo, tirer, vague } from '../../src/lib/timer/dsp.js'
const FE = FRÉQUENCE

export function vagues(r = hasard(5), S = 38) {
  const c = stéréo(S), lames = [0, 9.1, 18.6, 28.9].map(t => ({ t: t + entre(r, .4, 1.6), a: entre(r, .7, 1), place: entre(r, .25, .75) }))
  // la montée, le déferlement, puis l'eau qui se retire
  const forme = (x, montée, chute) => (x < 0 ? Math.exp(x / montée) ** 1.6 : Math.exp(-x / chute))
  c.forEach((s, k) => {
    const n = s.length, grave = filtre(filtre(brun(n, r), passeHaut(60)), passeBas(420)), corps = filtre(filtre(rose(n, r), passeHaut(420)), passeBas(2600, .6)), écume = filtre(filtre(blanc(n, r), passeHaut(1300)), passeBas(5200, .55)), bulles = vague(n, .05, r), clapot = vague(n, .6, r)
    for (let i = 0; i < n; i++) {
      const t = i / FE; let a = 0, b = 0, e = 0
      for (const l of lames) { let d = t - l.t; if (d > S / 2) d -= S; if (d < -S / 2) d += S; const g = l.a * (k ? .6 + .8 * l.place : 1.4 - .8 * l.place); a += forme(d + .4, 1.5, 2) * g; b += forme(d, .7, 1.5) * g; e += forme(d - .3, .3, 2.1) * g }
      s[i] = grave[i] * (.07 + .62 * a) + corps[i] * (.1 * (.5 + clapot(i)) + 2 * b) + écume[i] * (.006 + .42 * e) * (.55 + .9 * bulles(i))
    }
  })
  return c
}
export function feu(r = hasard(23), S = 30) {
  const c = stéréo(S)
  for (const x of c) {
    const n = x.length, souffle = filtre(filtre(rose(n, r), passeHaut(320)), passeBas(2400)), ronfle = filtre(filtre(brun(n, r), passeHaut(70)), passeBas(260)), a = vague(n, .11, r), b = vague(n, 1.7, r)
    for (let i = 0; i < n; i++) x[i] = ronfle[i] * (.1 + .16 * a(i)) + souffle[i] * (.012 + .05 * b(i) * a(i))
  }
  // un éclat de bois : un claquement très court, parfois suivi d'une petite grappe
  const craque = (t, force, place) => { const d = entre(r, .0003, .0022), f = entre(r, 1100, 5200), g = hasard((r() * 1e9) | 0); let p = 0; poser(c, t, d * 10, place, u => { const w = g() * 2 - 1, h = w - p; p = w; return (h * .75 + Math.sin(TAU * f * u) * .55) * Math.exp(-u / d) * force }) }
  tirer(17, S, r, t => { const place = r(); craque(t, .06 + 1.7 * r() ** 6, place); if (r() < .2) { let u = t; for (let k = 3 + r() * 10; k > 0; k--) craque(u += entre(r, .004, .045), .08 + 1.1 * r() ** 3, place) } })
  tirer(1.1, S, r, t => { const f = entre(r, 380, 1100), d = entre(r, .003, .009), g = hasard((r() * 1e9) | 0), a = entre(r, .7, 1.3); poser(c, t, d * 8, r(), u => (Math.sin(TAU * f * u * (1 - u * 9)) * .55 + (g() * 2 - 1) * .8) * Math.exp(-u / d) * a) })
  return c
}
export function feuilles(S, r = hasard(31)) {
  const c = stéréo(S)
  for (const x of c) { const n = x.length, f = filtre(filtre(rose(n, r), passeHaut(420)), passeBas(4200, .6)), h = filtre(filtre(blanc(n, r), passeHaut(2600)), passeBas(7000)), v = vague(n, 3.4, r), w = vague(n, .5, r); for (let i = 0; i < n; i++) { const g = v(i) ** 1.6; x[i] = f[i] * (.45 + 1.1 * g) + h[i] * (.04 + .16 * g * w(i)) } }
  return c
}

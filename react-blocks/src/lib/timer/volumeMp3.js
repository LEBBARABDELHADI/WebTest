// Baisser le volume d'un MP3 sans le décoder. Chaque trame porte un « gain global » : le diminuer de 1 retire 1,5 dB. L'iPhone ne laisse
// pas une page régler le volume d'un lecteur, et décoder dix minutes de musique remplirait sa mémoire.
const DÉBITS = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], FRÉQUENCES = [44100, 48000, 32000]
export const CRAN = 1.505 // décibels

// Parcourt les trames (MPEG-1 couche III, ce que fabriquent les outils/sons). Rend leur nombre.
export function trames(o, faire = () => {}) {
  let i = 0, n = 0
  if (o[0] === 0x49 && o[1] === 0x44 && o[2] === 0x33) i = 10 + (o[6] << 21 | o[7] << 14 | o[8] << 7 | o[9])
  while (i + 40 < o.length) {
    const débit = DÉBITS[o[i + 2] >> 4], fréquence = FRÉQUENCES[o[i + 2] >> 2 & 3]
    if (o[i] !== 0xFF || (o[i + 1] & 0xFE) !== 0xFA || !débit || !fréquence) break
    const taille = Math.floor(144000 * débit / fréquence) + (o[i + 2] >> 1 & 1)
    faire(i, { mono: o[i + 3] >> 6 === 3, contrôle: !(o[i + 1] & 1) }); i += taille; n++
  }
  return n
}
export const estMp3 = o => trames(o.subarray(0, 4000)) > 0

const lire8 = (o, b) => ((o[b >> 3] << 8 | o[(b >> 3) + 1]) >> (8 - (b & 7))) & 255
function écrire8(o, b, v) { const i = b >> 3, d = 8 - (b & 7), m = (o[i] << 8 | o[i + 1]) & ~(255 << d) | v << d; o[i] = m >> 8; o[i + 1] = m & 255 }
export function atténuer(source, crans) {
  const o = source.slice()
  if (crans > 0) trames(o, (i, { mono, contrôle }) => {
    if (contrôle) return // trame avec somme de contrôle : la changer la rendrait fausse
    const canaux = mono ? 1 : 2, base = (i + 4) * 8 + (mono ? 18 : 20)
    for (let k = 0; k < 2 * canaux; k++) { const b = base + k * 59 + 21; écrire8(o, b, Math.max(0, lire8(o, b) - crans)) }
  })
  return o
}
// Du curseur (0 à 1) au nombre de crans : l'oreille ne compte pas comme un curseur.
export const courbe = v => Math.max(0, Math.min(1, v)) ** 1.6
export const cransPour = v => (v <= 0 ? 255 : Math.max(0, Math.round(-20 * Math.log10(courbe(v)) / CRAN)))

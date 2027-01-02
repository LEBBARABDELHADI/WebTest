// « QUINZE SIÈCLES » : le second film, en deux parties qui s'enchaînent. Fiche, chapitres et reprise de lecture (gardée sur l'appareil).
// livret : l'époque est racontée dans le Livret du citoyen ; sinon, c'est un complément d'histoire de France.
export const FILM2 = {
  titre: 'QUINZE SIÈCLES',
  sousTitre: 'de Clovis à la République',
  durée: '24 min 46',
  parties: [
    {
      nom: 'Première partie', secondes: 819.2, sousTitres: 'partie1.vtt',
      fichiers: [
        { nom: 'partie1-h265.mp4', type: 'video/mp4; codecs="hvc1.2.4.L120.90, mp4a.40.2"', taille: '96 Mo' },
        { nom: 'partie1-h264.mp4', type: 'video/mp4; codecs="avc1.640028, mp4a.40.2"', taille: '90 Mo' },
      ],
    },
    {
      nom: 'Seconde partie', secondes: 667.0, sousTitres: 'partie2.vtt',
      fichiers: [
        { nom: 'partie2-h265.mp4', type: 'video/mp4; codecs="hvc1.2.4.L120.90, mp4a.40.2"', taille: '92 Mo' },
        { nom: 'partie2-h264.mp4', type: 'video/mp4; codecs="avc1.640028, mp4a.40.2"', taille: '91 Mo' },
      ],
    },
  ],
}

// p : la partie (0 ou 1) ; t : les secondes dans cette partie.
export const CHAPITRES2 = [
  { p: 0, t: 0.0, num: '', titre: 'Ouverture' },
  { p: 0, t: 36.4, num: 'I', titre: 'La Gaule', sous: '52 avant Jésus-Christ – 476' },
  { p: 0, t: 100.4, num: 'II', titre: 'Clovis', sous: '481 – 511', livret: true },
  { p: 0, t: 178.3, num: 'III', titre: 'Charlemagne', sous: '511 – 843' },
  { p: 0, t: 308.7, num: 'IV', titre: 'Les hommes du Nord', sous: '845 – 1066' },
  { p: 0, t: 369.8, num: 'V', titre: 'Le temps des cathédrales', sous: '987 – 1244' },
  { p: 0, t: 490.9, num: 'VI', titre: 'Le roi et la loi', sous: '1226 – 1328' },
  { p: 0, t: 596.9, num: 'VII', titre: 'La guerre de Cent Ans', sous: '1337 – 1422', livret: true },
  { p: 0, t: 728.2, num: 'VIII', titre: 'Jeanne d’Arc', sous: '1429 – 1453', livret: true },
  { p: 0, t: 811.6, num: '', titre: 'Entracte' },
  { p: 1, t: 0.0, num: '', titre: 'Seconde partie' },
  { p: 1, t: 10.5, num: 'IX', titre: 'La Renaissance et le sang', sous: '1461 – 1610' },
  { p: 1, t: 99.6, num: 'X', titre: 'Le Roi-Soleil', sous: '1610 – 1789', livret: true },
  { p: 1, t: 173.5, num: 'XI', titre: 'La Révolution', sous: '1789 – 1794', livret: true },
  { p: 1, t: 257.2, num: 'XII', titre: 'L’Empereur', sous: '1799 – 1815', livret: true },
  { p: 1, t: 305.4, num: 'XIII', titre: 'Les barricades', sous: '1830 – 1906', livret: true },
  { p: 1, t: 381.2, num: 'XIV', titre: 'Les deux guerres', sous: '1914 – 1944', livret: true },
  { p: 1, t: 470.2, num: 'XV', titre: 'La République', sous: 'de 1945 à aujourd’hui', livret: true },
  { p: 1, t: 538.4, num: '', titre: 'Épilogue' },
  { p: 1, t: 582.0, num: '', titre: 'Générique' },
]

export const chapitreÀ2 = (p, t) => Math.max(0, CHAPITRES2.findLastIndex(c => c.p < p || (c.p === p && t >= c.t - .05)))
// Le temps écoulé depuis le début du film, les deux parties bout à bout.
export const tempsTotal = (p, t) => FILM2.parties.slice(0, p).reduce((s, x) => s + x.secondes, 0) + t

const CLÉ = 'film-quinze-siecles-reprise', FIN = CHAPITRES2.at(-1)
// Reprise utile seulement : ni les premières secondes du film, ni l'entracte (on repart à la seconde partie), ni le générique.
export function repriseUtile2(p, t) {
  if (!FILM2.parties[p] || !Number.isFinite(t) || t < 0) return null
  if (p === 0 && t < 15) return null
  if (p === 0 && t >= CHAPITRES2.findLast(c => c.p === 0).t) return { p: 1, t: 0 }
  if (p === FIN.p && t >= FIN.t) return null
  return { p, t: Math.floor(t) }
}
export function lireReprise2() { try { const x = JSON.parse(localStorage.getItem(CLÉ)); return x ? repriseUtile2(x.p, x.t) : null } catch { return null } }
export function garderReprise2(p, t) {
  if (!Number.isFinite(t)) return
  const r = repriseUtile2(p, t)
  try { if (r) localStorage.setItem(CLÉ, JSON.stringify(r)); else if (p === FIN.p && t >= FIN.t) localStorage.removeItem(CLÉ) } catch { /* navigation privée */ }
}

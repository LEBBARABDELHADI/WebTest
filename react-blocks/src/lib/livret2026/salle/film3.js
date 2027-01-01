// « LE PALAIS DE LA MÉMOIRE » : le troisième film. Tous les événements du Livret du citoyen, rangés dans dix salles d'une galerie,
// avec un rappel à la fin de chaque salle. Fiche, chapitres, dates et reprise de lecture (gardée sur l'appareil).
export const FILM3 = {
  titre: 'LE PALAIS DE LA MÉMOIRE',
  sousTitre: 'tout ton livret, événement par événement',
  durée: '28 min 54',
  // H.265 pour l'iPhone, l'iPad, le Mac et la plupart des appareils ; AV1, plus léger, pour les navigateurs sans H.265.
  parties: [
    {
      nom: 'Première partie', secondes: 869.9, sousTitres: 'partie1.vtt',
      fichiers: [
        { nom: 'partie1-h265.mp4', type: 'video/mp4; codecs="hvc1.2.4.L120.90, mp4a.40.2"', taille: '75 Mo', télécharger: true },
        { nom: 'partie1-av1.mp4', type: 'video/mp4; codecs="av01.0.05M.10, opus"', taille: '28 Mo' },
      ],
    },
    {
      nom: 'Seconde partie', secondes: 864.8, sousTitres: 'partie2.vtt',
      fichiers: [
        { nom: 'partie2-h265.mp4', type: 'video/mp4; codecs="hvc1.2.4.L120.90, mp4a.40.2"', taille: '75 Mo', télécharger: true },
        { nom: 'partie2-av1.mp4', type: 'video/mp4; codecs="av01.0.05M.10, opus"', taille: '28 Mo' },
      ],
    },
  ],
}

// p : la partie (0 ou 1) ; t : les secondes dans cette partie.
export const CHAPITRES3 = [
  { p: 0, t: 0.0, num: '', titre: 'Prologue' },
  { p: 0, t: 42.1, num: 'I', titre: 'Les origines', sous: 'de Lascaux aux Lumières' },
  { p: 0, t: 203.5, num: 'II', titre: 'La Révolution', sous: '1789 – 1799' },
  { p: 0, t: 367.9, num: 'III', titre: 'Des empires et des rois', sous: '1802 – 1870' },
  { p: 0, t: 522.7, num: 'IV', titre: 'La République prend racine', sous: '1870 – 1905' },
  { p: 0, t: 684.8, num: 'V', titre: 'Les deux guerres', sous: '1914 – 1945' },
  { p: 1, t: 0.0, num: '', titre: 'Seconde partie' },
  { p: 1, t: 5.9, num: 'VI', titre: 'La Cinquième République', sous: '1946 – 1968' },
  { p: 1, t: 151.1, num: 'VII', titre: 'Les lois qui changent la vie', sous: '1967 – 2026' },
  { p: 1, t: 326.4, num: 'VIII', titre: 'L’Europe', sous: '1950 – 2020' },
  { p: 1, t: 475.0, num: 'IX', titre: 'Ils sont devenus français', sous: 'ils ont choisi la France' },
  { p: 1, t: 598.5, num: 'X', titre: 'L’année française', sous: 'les fêtes, et la mémoire' },
  { p: 1, t: 739.4, num: '', titre: 'La grande frise', sous: 'quatorze dates' },
  { p: 1, t: 796.9, num: '', titre: 'L’aube' },
  { p: 1, t: 822.0, num: '', titre: 'Générique' },
]

export const chapitreÀ3 = (p, t) => Math.max(0, CHAPITRES3.findLastIndex(c => c.p < p || (c.p === p && t >= c.t - .05)))
// Le temps écoulé depuis le début du film, les deux parties bout à bout.
export const tempsTotal3 = (p, t) => FILM3.parties.slice(0, p).reduce((s, x) => s + x.secondes, 0) + t
// Les dates, rangées salle par salle, dans l'ordre du livret.
export const datesParSalle = dates => CHAPITRES3.map((c, i) => ({ ...c, dates: dates.filter(d => chapitreÀ3(d.p, d.t + 1) === i) })).filter(c => c.dates.length)

const CLÉ = 'film-palais-memoire-reprise', FIN = CHAPITRES3.at(-1)
// Reprise utile seulement : ni les premières secondes, ni la toute fin de la première partie (on repart à la seconde), ni le générique.
export function repriseUtile3(p, t) {
  if (!FILM3.parties[p] || !Number.isFinite(t) || t < 0) return null
  if (p === 0 && t < 15) return null
  if (p === 0 && t >= FILM3.parties[0].secondes - 8) return { p: 1, t: 0 }
  if (p === FIN.p && t >= FIN.t) return null
  return { p, t: Math.floor(t) }
}
export function lireReprise3() { try { const x = JSON.parse(localStorage.getItem(CLÉ)); return x ? repriseUtile3(x.p, x.t) : null } catch { return null } }
export function garderReprise3(p, t) {
  if (!Number.isFinite(t)) return
  const r = repriseUtile3(p, t)
  try { if (r) localStorage.setItem(CLÉ, JSON.stringify(r)); else if (p === FIN.p && t >= FIN.t) localStorage.removeItem(CLÉ) } catch { /* navigation privée */ }
}

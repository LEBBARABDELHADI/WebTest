// « FRANCE » : fiche du film, chapitres et reprise de lecture (gardée sur l'appareil).
export const FILM = {
  titre: 'FRANCE',
  sousTitre: 'une terre, une histoire',
  secondes: 691.9,
  durée: '11 min 32',
  // Le premier que le navigateur sait lire : H.265 (iPhone, iPad, Mac, téléviseurs), sinon H.264 (partout).
  fichiers: [
    { nom: 'france-h265.mp4', type: 'video/mp4; codecs="hvc1.2.4.L120.90, mp4a.40.2"', taille: '90 Mo' },
    { nom: 'france-h264.mp4', type: 'video/mp4; codecs="avc1.640028, mp4a.40.2"', taille: '90 Mo' },
  ],
}

export const CHAPITRES = [
  { t: 0, num: '', titre: 'Ouverture' },
  { t: 32.4, num: 'I', titre: 'Une terre' },
  { t: 96.6, num: 'II', titre: 'Les origines' },
  { t: 123.5, num: 'III', titre: 'Le royaume' },
  { t: 175.6, num: 'IV', titre: 'Le temps des rois' },
  { t: 242.5, num: 'V', titre: 'La Révolution' },
  { t: 290.2, num: 'VI', titre: 'L’Empire' },
  { t: 329.5, num: 'VII', titre: 'Le siècle des révolutions' },
  { t: 375.5, num: 'VIII', titre: 'La République' },
  { t: 412.7, num: 'IX', titre: 'La Grande Guerre' },
  { t: 442.7, num: 'X', titre: 'La nuit, puis l’aube' },
  { t: 533.7, num: 'XI', titre: 'Un monde nouveau' },
  { t: 585.3, num: '', titre: 'Épilogue' },
  { t: 622.9, num: '', titre: 'Générique' },
]

export const chapitreÀ = t => Math.max(0, CHAPITRES.findLastIndex(c => t >= c.t - .05))
export const horloge = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

const CLÉ = 'film-france-reprise'
// Reprise utile seulement : ni les premières secondes, ni le générique.
export const repriseUtile = t => (Number.isFinite(t) && t >= 15 && t < CHAPITRES.at(-1).t ? Math.floor(t) : 0)
export function lireReprise() { try { return repriseUtile(Number(localStorage.getItem(CLÉ))) } catch { return 0 } }
export function garderReprise(t, d) {
  if (!Number.isFinite(t) || !Number.isFinite(d)) return
  const r = repriseUtile(t)
  try { if (r) localStorage.setItem(CLÉ, String(r)); else if (t === 0 || t >= CHAPITRES.at(-1).t) localStorage.removeItem(CLÉ) } catch { /* navigation privée */ }
}

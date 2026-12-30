// Tout ce que le Timer sait jouer : musiques, ambiances, voix, fins de séance. Les fichiers sont dans public/sons.
const DOUX = ['piano-1', 'piano-2'], CLASSIQUE = ['classique-1', 'classique-2', 'classique-3', 'classique-4', 'classique-5']
const SATIE = ['satie-1', 'satie-2', 'satie-3'], CÉLÈBRE = ['celebre-1', 'celebre-2', 'celebre-3', 'celebre-4', 'celebre-5', 'celebre-6']
export const MUSIQUES = [
  { id: 'aucune', nom: 'Aucune', pistes: [] },
  { id: 'piano', nom: 'Piano doux', pistes: DOUX },
  { id: 'classique', nom: 'Piano classique', pistes: CLASSIQUE },
  { id: 'satie', nom: 'Satie', pistes: SATIE },
  { id: 'celebre', nom: 'Piano célèbre', pistes: CÉLÈBRE },
  // les quatre d'avant à la suite, mélangés : une heure sans réentendre le même morceau
  { id: 'pianos', nom: 'Tous les pianos', pistes: [0, 1, 2, 3, 4, 5].flatMap(n => [CÉLÈBRE[n], CLASSIQUE[n], SATIE[n], DOUX[n]].filter(Boolean)) },
  { id: 'guitare', nom: 'Guitare', pistes: ['guitare-1', 'guitare-2', 'guitare-3', 'guitare-4'] },
  { id: 'voix', nom: 'Voix douce', pistes: ['voix-1', 'voix-2', 'voix-3'] },
  { id: 'lofi', nom: 'Lo-fi', pistes: ['lofi-1', 'lofi-2', 'lofi-3'] },
]
export const AMBIANCES = [
  { id: 'silence', nom: 'Aucune' }, { id: 'cheminee', nom: 'Cheminée' }, { id: 'pluie', nom: 'Pluie' },
  { id: 'vagues', nom: 'Vagues' }, { id: 'foret', nom: 'Forêt' }, { id: 'cafe', nom: 'Café' },
]
// `phrase` : secondes d'une phrase dans un fichier qui la répète de plus en plus fort pendant une minute. Sans elle, la sonnerie est
// calculée dans l'app (sonneries.js).
export const FINS = [
  { id: 'piano', nom: 'Piano', phrase: 8 }, { id: 'voix', nom: 'Voix douce', phrase: 12 }, { id: 'guitare', nom: 'Guitare', phrase: 8 },
  { id: 'boite', nom: 'Boîte à musique', phrase: 10.2 }, { id: 'harpe', nom: 'Harpe', phrase: 7.5 }, { id: 'oiseaux', nom: 'Oiseaux' },
  { id: 'cloche', nom: 'Cloche' }, { id: 'gong', nom: 'Gong' }, { id: 'bip', nom: 'Bip' },
]
// Une phrase est tirée au hasard à chaque fois. Fichiers : voix/debut-1.mp3, voix/moitie-2.mp3… (outils/sons/voix.py les fait dire)
export const PHRASES = {
  début: ['Installe-toi bien. Respire. On y va, une chose à la fois.', 'C\'est parti. Pose tout le reste, je m\'occupe du temps.', 'Prends une grande inspiration. On commence tranquillement.'],
  moitié: ['Tu es à mi-chemin. Continue comme ça, c\'est très bien.', 'La moitié est faite. Redresse-toi, respire, et continue à ton rythme.', 'Déjà la moitié. Tu avances bien.'],
  cinq: ['Il reste cinq minutes. Termine tranquillement.', 'Encore cinq minutes. Tu y es presque.', 'Plus que cinq minutes. Finis ce que tu as commencé, tranquillement.'],
}
export const fichierVoix = (quoi, n) => `voix/${{ début: 'debut', moitié: 'moitie', cinq: 'cinq' }[quoi]}-${n + 1}`

const trouver = (liste, id) => liste.find(x => x.id === id)
export const musique = id => trouver(MUSIQUES, id) || MUSIQUES[0]
export const nomDe = (liste, id) => trouver(liste, id)?.nom || ''
export const pistesDe = id => musique(id).pistes.map(p => `musiques/${p}`)

// ---------- réglages ----------
export const RÉGLAGES = { musique: 'aucune', volumeMusique: .6, ambiance: 'silence', volume: .5, début: true, moitié: false, cinq: true, sonnerie: 'piano', version: 2 }
export function lireRéglages(brut) {
  let o = {}
  try { o = JSON.parse(brut) || {} } catch { /* réglages d'origine */ }
  const ancien = o.version !== 2, entre = (v, d) => (v >= 0 && v <= 1 ? v : d), choix = (liste, id, d) => (trouver(liste, id) ? id : d)
  return {
    musique: choix(MUSIQUES, o.musique, RÉGLAGES.musique), volumeMusique: entre(o.volumeMusique, RÉGLAGES.volumeMusique),
    ambiance: choix(AMBIANCES, o.ambiance === 'feu' ? 'cheminee' : o.ambiance, RÉGLAGES.ambiance), volume: entre(o.volume, RÉGLAGES.volume),
    début: o.début ?? RÉGLAGES.début, moitié: o.moitié ?? RÉGLAGES.moitié, cinq: o.cinq ?? RÉGLAGES.cinq,
    // le gong était la sonnerie d'office : il laisse la place au piano, sauf s'il est choisi depuis
    sonnerie: choix(FINS, ancien && o.sonnerie === 'gong' ? 'piano' : o.sonnerie, RÉGLAGES.sonnerie), version: 2,
  }
}
export const sonsChoisis = s => [s.musique !== 'aucune' && nomDe(MUSIQUES, s.musique), s.ambiance !== 'silence' && nomDe(AMBIANCES, s.ambiance)].filter(Boolean)

// Ce que le Timer doit écrire dans les données en ligne. Chaque écriture attend ici, sur l'appareil, jusqu'à ce que GitHub l'ait
// reçue : ni une coupure de réseau, ni une app fermée trop tôt, ni une copie locale remplacée ne peuvent la faire disparaître.
// Refaire une écriture déjà arrivée ne change rien (voir lien.js), on peut donc toujours réessayer.
import { TOKEN_KEY, lireDepuisGitHub, écrireVersGitHub } from '../githubSync'
import { écrireBase, lireBase, ranger } from '../fusion.js'
import { ÉCRITURES, cibleLà, commeEnLigne, retouche, séanceFaite } from './lien.js'

const CLÉ = 'react-blocs-timer-envois', CLÉ_RETOUCHES = 'react-blocs-timer-retouches'
const stockageDe = e => `react-blocs-${e.outil}-${e.espace}`, cheminDe = e => `react-blocks/src/data/${e.outil}-${e.espace}.json`
const lire = () => { try { const l = JSON.parse(localStorage.getItem(CLÉ)); return Array.isArray(l) ? l.filter(e => ÉCRITURES[e?.type] && e.args) : [] } catch { return [] } }
const garder = l => { try { localStorage.setItem(CLÉ, JSON.stringify(l)) } catch { /* stockage plein */ } }
export const enAttente = () => lire().length
export const attend = n => lire().some(e => e.n === n)
export const résultats = new Map() // écriture → { là : sa cible existait en ligne, faite : la séance du jour y est cochée }

// Ce que nos écritures ont changé dans le plan en ligne (les vingt dernières) : l'appareil peut ne rien en savoir, s'il n'a jamais
// ouvert ce plan ou si sa copie est en retard. Annuler défait donc exactement cela, même après avoir fermé l'app.
const lireRetouches = () => { try { const l = JSON.parse(localStorage.getItem(CLÉ_RETOUCHES)); return Array.isArray(l) ? l : [] } catch { return [] } }
export const retoucheEnLigne = n => lireRetouches().find(([m]) => m === n)?.[1] || null
const retenirRetouche = (n, r) => { try { localStorage.setItem(CLÉ_RETOUCHES, JSON.stringify([...lireRetouches().filter(([m]) => m !== n), [n, r]].slice(-20))) } catch { /* stockage plein */ } }
const argsEnLigne = e => (e.type === 'défaire-plan' && retoucheEnLigne(e.n.replace(/-défait$/, ''))) || e.args

// Sur l'appareil : dans la page ouverte sur ces données (elle les enregistre), sinon dans la copie locale. Rend { avant, après, ouverte },
// ou null si l'outil n'a jamais servi ici. `prête` : faux si la page n'a pas fini de charger, elle relira. On ne crée pas de copie : une page ouverte au même moment la prendrait pour la sienne.
function dansLaPage(e) {
  let vu = null
  window.dispatchEvent(new CustomEvent('react-blocs-modifier', { cancelable: true, detail: { stockage: stockageDe(e), fn: d => ÉCRITURES[e.type](d, e.args), suivi: (avant, après, prête = true) => { vu ||= { avant, après, ouverte: true, prête } } } }))
  return vu
}
export function surAppareil(e) {
  const vu = dansLaPage(e)
  if (vu) return vu
  try {
    const k = stockageDe(e), avant = JSON.parse(localStorage.getItem(k))
    if (!avant) return null
    const après = ÉCRITURES[e.type](avant, e.args), base = lireBase(k)
    if (après !== avant) localStorage.setItem(k, JSON.stringify(après))
    // Annuler vaut aussi pour la version de référence : ce qu'on fera ensuite à la main sur cette séance comptera comme un vrai changement.
    if (e.type.startsWith('défaire') && base) écrireBase(k, JSON.stringify(ÉCRITURES[e.type](JSON.parse(base), e.args)))
    return { avant, après, ouverte: false }
  } catch { return null }
}
export function ajouterEnvoi(e) { garder([...lire().filter(x => x.n !== e.n), e]) }

// Vide la file, dans l'ordre. Ce qui échoue reste, et on réessaie tant que l'app est ouverte : 20 s plus tard, puis de moins en moins
// souvent (5 minutes au plus).
let tournée = null, encore = null, attente = 20e3
export const envoyer = () => (tournée ||= vider().finally(() => {
  tournée = null; clearTimeout(encore)
  if (!enAttente()) { attente = 20e3; return }
  encore = setTimeout(envoyer, attente); attente = Math.min(attente * 2, 300e3)
}))
// Juste après un enregistrement, GitHub rend parfois encore la version d'avant. Annuler sur elle ne trouverait rien à enlever : on attend.
async function lireÀJour(token, chemin) {
  for (let essai = 0; essai < 6; essai++) {
    if (essai) await new Promise(r => setTimeout(r, 1500))
    const lu = await lireDepuisGitHub(token, chemin).catch(x => { if (x.statut === 404) return { data: {}, sha: undefined }; throw x })
    if (!lu.périmé) return lu
  }
  throw new Error('GitHub rend encore une ancienne version')
}
// Tout ce qui attend pour un même fichier part en une seule écriture : personne ne voit d'état intermédiaire.
async function vider() {
  const token = localStorage.getItem(TOKEN_KEY) || '', vus = new Set()
  if (!token) { garder([]); return } // pas de dépôt connecté : la copie de l'appareil est la seule
  for (;;) {
    const premier = lire().find(x => !vus.has(cheminDe(x)))
    if (!premier) return
    const chemin = cheminDe(premier), stockage = stockageDe(premier), lot = lire().filter(x => cheminDe(x) === chemin)
    try {
      const { data, sha } = await lireÀJour(token, chemin)
      // Un autre appareil écrit au même moment ? Tout est refait sur sa version, pas fusionné : annuler doit trouver ce qu'il enlève.
      const appliquer = version => lot.reduce((avant, e) => {
        const après = ÉCRITURES[e.type](avant, argsEnLigne(e))
        if (après !== avant && ['plan', 'cocher'].includes(e.type)) retenirRetouche(e.n, retouche(avant, après, e.args)) // avant l'envoi : la réponse peut se perdre
        résultats.set(e.n, { là: cibleLà(avant, e), faite: séanceFaite(après, e.args.placementId) })
        return après
      }, version)
      const d = appliquer(data), enLigne = d === data ? data : (await écrireVersGitHub(d, token, sha, chemin, appliquer)).données
      const partis = new Set(lot.map(e => e.n)); garder(lire().filter(e => !partis.has(e.n)))
      if (lire().some(x => cheminDe(x) === chemin)) continue // arrivé entre-temps : encore un tour
      // La page ouverte sur ce fichier relit ; sinon la copie de l'appareil repart de cette version.
      const personne = window.dispatchEvent(new CustomEvent('react-blocs-relire', { cancelable: true, detail: { stockage } }))
      if (personne && localStorage.getItem(stockage) != null) ranger(stockage, enLigne, local => commeEnLigne(local, enLigne))
    } catch { /* réseau, panne : au prochain tour */ }
    vus.add(chemin)
  }
}

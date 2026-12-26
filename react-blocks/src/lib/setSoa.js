// Le Set de questions SOA-C03 : contenu lu dans le dépôt privé (avec cache sur l'appareil) et progression synchronisée.
import { TOKEN_KEY, lireFichierBinaire } from './githubSync'
import { lireBase, écrireBase } from './fusion'

const CHEMIN = 'react-blocks/src/data/aws-soa-c03.json', CACHE = 'react-blocs-set-soa', CLÉ_PROGRÈS = 'react-blocs-set-soa-progres'
export const DOMAINES = { surveillance: '📈 Surveillance', fiabilite: '🛟 Fiabilité', deploiement: '🚀 Déploiement', securite: '🔐 Sécurité', reseau: '🌐 Réseau' }

// Progression (réponses, ⭐ à revoir, étapes console) : sur l'appareil ET dans le dépôt privé, comme les autres pages.
// Ancien format (avant la synchro) : la carte { n° : {...} } directement ; elle est reprise telle quelle.
export const compléterProgrès = d => {
  const o = d && typeof d === 'object' && !Array.isArray(d) ? d : {}
  const brut = o.progrès && typeof o.progrès === 'object' && !Array.isArray(o.progrès) ? o.progrès : (o.version ? {} : o)
  const progrès = {}
  for (const [k, v] of Object.entries(brut)) if (/^\d+$/.test(k) && v && typeof v === 'object' && !Array.isArray(v)) progrès[k] = v
  return { version: 1, progrès, ...(Array.isArray(o.examens) ? { examens: o.examens } : {}) }
}
export const CONFIG_PROGRÈS = { id: 'set-soa-c03', stockage: CLÉ_PROGRÈS, chemin: 'react-blocks/src/data/set-soa-c03-progres.json', données: {}, créerSiAbsent: true }
// Première ouverture depuis la synchro : la progression déjà sur l'appareil compte comme « à envoyer »
// (base vide), pour être fusionnée avec celle du dépôt au lieu d'être remplacée.
export const préparerBase = () => { if (lireBase(CLÉ_PROGRÈS) == null) écrireBase(CLÉ_PROGRÈS, JSON.stringify(compléterProgrès({}))) }

export const setEnCache = () => { try { return JSON.parse(localStorage.getItem(CACHE)) ?? null } catch { return null } }
export async function lireSet() {
  const token = localStorage.getItem(TOKEN_KEY) || ''
  if (!token) throw new Error('Ces questions sont dans ton dépôt privé : connecte ton token GitHub (dans la Prépa AWS ou Mémoriser) pour les lire.')
  let d
  try { d = JSON.parse(await (await lireFichierBinaire(CHEMIN, token)).text()) } catch (e) { throw new Error(`Lecture impossible : ${e.message}`, { cause: e }) }
  try { localStorage.setItem(CACHE, JSON.stringify(d)) } catch { /* trop gros : pas de cache */ }
  return d
}

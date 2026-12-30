// Raccourcis d'écriture des modules. `joué(id)` insère une commande du labo et sa sortie réellement enregistrée.
import { SORTIES } from './sorties.js'

export const joué = (id, note, where = 'Terminal, in the lab folder') => {
  const s = SORTIES[id]
  if (!s) throw new Error(`Sortie inconnue : ${id}`)
  return { t: 'cmd', where, cmd: s.cmd, out: s.out, ...(note ? { note } : {}) }
}
export const cmd = (texte, note, where = 'Terminal, in the lab folder') => ({ t: 'cmd', where, cmd: texte, ...(note ? { note } : {}) })
// Exemple tiré de la documentation officielle : jamais exécuté par le cours, et la page le dit.
export const doc = (texte, out, note, where = 'With an Akamai account') => ({ t: 'cmd', where, cmd: texte, ...(out ? { out } : {}), doc: true, ...(note ? { note } : {}) })
export const h = (id, text) => ({ t: 'h', id, text })
export const h3 = text => ({ t: 'h3', text })
export const p = text => ({ t: 'p', text })
export const ul = (...items) => ({ t: 'ul', items })
export const ol = (...items) => ({ t: 'ol', items })
export const table = (head, ...rows) => ({ t: 'table', head, rows })
export const note = (kind, title, text) => ({ t: 'callout', kind, title, text })
export const q = (question, choix, bonne, pourquoi) => ({ q: question, choix, bonne, pourquoi })

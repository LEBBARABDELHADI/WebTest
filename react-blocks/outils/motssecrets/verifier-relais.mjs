// Vérifie que les relais utilisés par le duo en ligne répondent depuis cette machine (Node 22 ou plus : WebSocket intégré).
//   npm run verifier:relais                      → les relais publics par défaut
//   npm run verifier:relais -- ws://127.0.0.1:9001 → un relais de ton choix (ex. un Mosquitto local)
// Pour chaque relais : deux « téléphones » s'y connectent, l'un crée une partie, l'autre la rejoint, puis un coup est échangé.
import { RELAIS, ouvrirSalon } from '../../src/lib/motssecrets/reseau.js'
import { ajouter, codeAléatoire, débutDePartie } from '../../src/lib/motssecrets/moteur.js'

const urls = process.argv.slice(2).length ? process.argv.slice(2) : RELAIS
const pause = ms => new Promise(r => setTimeout(r, ms))
async function attendre(cond, ms) { const t0 = Date.now(); while (!cond()) { if (Date.now() - t0 > ms) return false; await pause(25) } return Date.now() - t0 }
if (typeof WebSocket === 'undefined') { console.error('Ce script demande Node 22 ou plus (WebSocket intégré).'); process.exit(2) }

let bons = 0
for (const url of urls) {
  const code = codeAléatoire(), début = débutDePartie({ mode: 'duo', code, jetons: 9 })
  let reçuB = null, reçuA = null
  const A = ouvrirSalon({ code, moi: 'A', journal: [début], relais: [url], période: 1000, onJournal: j => { reçuA = j } })
  const B = ouvrirSalon({ code, moi: 'B', journal: null, relais: [url], période: 1000, onJournal: j => { reçuB = j } })
  const t1 = await attendre(() => reçuB, 12000)
  let t2 = false
  if (t1 !== false) { const r = ajouter([début], ['i', 'VERIFICATION', 1]); A.mettreÀJour(r.journal); t2 = await attendre(() => reçuB && reçuB.length === 2, 8000) }
  A.fermer({ effacer: true }); B.fermer(); await pause(700)
  void reçuA
  if (t1 !== false && t2 !== false) { bons++; console.log(`✔ ${url}\n    jonction en ${t1} ms, coup échangé en ${t2} ms`) }
  else console.log(`✘ ${url}\n    ${t1 === false ? 'aucune réponse en 12 s (relais injoignable, bloqué par le réseau ou hors service)' : 'la jonction marche mais le coup n\'est pas arrivé'}`)
}
console.log(`\n${bons} relais sur ${urls.length} fonctionnent${bons ? '' : ' : le duo en ligne ne marchera pas depuis ce réseau'}.`)
process.exit(bons ? 0 : 1)

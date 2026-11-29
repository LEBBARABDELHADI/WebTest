// Tests de la liaison en ligne de « Mots secrets » : client MQTT, chiffrement, synchronisation, pertes de messages, relais en panne.
// Un faux relais MQTT en mémoire remplace les vrais (pertes et pannes à volonté) ; la compatibilité avec un vrai broker a été vérifiée à part (Mosquitto).
import test from 'node:test'
import assert from 'node:assert/strict'
import { ClientMQTT, Flux, chiffrer, déchiffrer, dériver, lirePublication, ouvrirSalon, paquet, paquetPublication } from '../../src/lib/motssecrets/reseau.js'
import { ajouter, codeAléatoire, débutDePartie, rejouer } from '../../src/lib/motssecrets/moteur.js'

const pause = ms => new Promise(r => setTimeout(r, ms))
async function attendre(cond, ms = 4000, msg = 'condition') { const t0 = Date.now(); while (!cond()) { if (Date.now() - t0 > ms) assert.fail('délai dépassé : ' + msg); await pause(10) } }

// ---------- faux relais MQTT en mémoire ----------
class FauxRelais {
  constructor({ perte = 0, vivant = true, morcelé = true } = {}) { Object.assign(this, { perte, vivant, morcelé }); this.abonnés = new Map(); this.retenus = new Map(); this.sockets = new Set(); this.reçus = 0 }
  get WS() {
    const relais = this
    return class FauxWS {
      constructor() {
        this.flux = new Flux(); this.fermé = false; relais.sockets.add(this)
        setTimeout(() => { if (this.fermé) return; if (!relais.vivant) this.fin(); else this.onopen?.() }, 1)
      }
      livrer(octets) {
        if (this.fermé) return
        const morceaux = []
        if (relais.morcelé && octets.length > 6 && Math.random() < 0.5) { const k = 1 + Math.floor(Math.random() * (octets.length - 2)); morceaux.push(octets.slice(0, k), octets.slice(k)) } else morceaux.push(octets)
        for (const m of morceaux) setTimeout(() => { if (!this.fermé) this.onmessage?.({ data: m.buffer.slice(m.byteOffset, m.byteOffset + m.byteLength) }) }, 0)
      }
      send(données) {
        if (this.fermé) throw new Error('fermé')
        for (const p of this.flux.ajouter(new Uint8Array(données))) {
          if (p.type === 1) this.livrer(Uint8Array.from([0x20, 2, 0, 0]))
          else if (p.type === 8) {                                   // SUBSCRIBE
            const lt = (p.corps[2] << 8) | p.corps[3], sujet = new TextDecoder().decode(p.corps.slice(4, 4 + lt))
            if (!relais.abonnés.has(sujet)) relais.abonnés.set(sujet, new Set()); relais.abonnés.get(sujet).add(this)
            this.livrer(Uint8Array.from([0x90, 3, p.corps[0], p.corps[1], 0]))
            if (relais.retenus.has(sujet)) this.livrer(paquetPublication(sujet, relais.retenus.get(sujet), true))
          } else if (p.type === 3) {                                 // PUBLISH
            relais.reçus++
            const { sujet, charge } = lirePublication(p)
            if (p.drapeaux & 1) { if (charge.length) relais.retenus.set(sujet, charge); else relais.retenus.delete(sujet) }
            if (Math.random() < relais.perte) continue
            for (const s of relais.abonnés.get(sujet) || []) s.livrer(paquetPublication(sujet, charge, false))
          } else if (p.type === 12) this.livrer(Uint8Array.from([0xd0, 0]))      // PINGREQ → PINGRESP
          else if (p.type === 14) this.fin()
        }
      }
      close() { this.fin() }
      fin() { if (this.fermé) return; this.fermé = true; relais.sockets.delete(this); for (const s of relais.abonnés.values()) s.delete(this); setTimeout(() => this.onclose?.(), 0) }
    }
  }
  // Panne : tous les sockets sont coupés et plus rien ne se connecte jusqu'à la remise en service
  couper() { this.vivant = false; for (const s of [...this.sockets]) s.fin() }
  rétablir() { this.vivant = true }
}
// Un « monde » : plusieurs relais, et une fabrique de WebSocket qui choisit le relais d'après l'URL
function monde(n = 3, options = {}) {
  const relais = Array.from({ length: n }, () => new FauxRelais(options)), urls = relais.map((_, i) => `faux://relais${i}`)
  const WS = class { constructor(url, p) { return new (relais[urls.indexOf(url)].WS)(url, p) } }
  return { relais, urls, WS }
}
const OPTIONS = { période: 40, délaiPartenaire: 400, optionsClient: { garde: 30, attenteMax: 200, délaiOuverture: 500 } }
function partie(jetons = 9) { const code = codeAléatoire(); return { code, début: débutDePartie({ mode: 'duo', code, jetons }) } }
// Ouvre un salon et l'enregistre pour le fermer à la fin du test
function ouvrir(t, monde_, { code, moi, journal }) {
  const étatLocal = { journal, état: null, suites: [] }
  const salon = ouvrirSalon({ code, moi, journal, relais: monde_.urls, WS: monde_.WS, ...OPTIONS, onJournal: j => { étatLocal.journal = j }, onÉtat: e => { étatLocal.état = e }, onSuite: c => étatLocal.suites.push(c) })
  t.after(() => salon.fermer())
  return { salon, local: étatLocal }
}
const jouer = (p, e) => { const r = ajouter(p.local.journal, e); assert.ok(r, 'événement refusé : ' + JSON.stringify(e)); p.local.journal = r.journal; p.salon.mettreÀJour(r.journal); return r.état }

// ---------- paquets MQTT ----------
test('Flux : paquets coupés, groupés, et longueur sur plusieurs octets', () => {
  const grand = new Uint8Array(300).fill(7)
  const p1 = paquetPublication('a/b', Uint8Array.from([1, 2, 3]), true), p2 = paquetPublication('c', grand, false), p3 = paquet(0xc0, new Uint8Array(0))
  const tout = new Uint8Array([...p1, ...p2, ...p3])
  const f = new Flux(); let sortie = []
  for (let i = 0; i < tout.length; i += 5) sortie = sortie.concat(f.ajouter(tout.slice(i, i + 5)))      // par petits morceaux
  assert.equal(sortie.length, 3); assert.deepEqual(sortie.map(p => p.type), [3, 3, 12])
  assert.deepEqual(lirePublication(sortie[0]).charge, Uint8Array.from([1, 2, 3])); assert.equal(lirePublication(sortie[0]).sujet, 'a/b'); assert.equal(sortie[0].drapeaux & 1, 1)
  assert.equal(lirePublication(sortie[1]).charge.length, 300)
  assert.equal(p2[1] & 128, 128, 'la longueur de 303 octets tient sur deux octets')
  assert.equal(new Flux().ajouter(tout).length, 3, 'tout d\'un coup')
  assert.throws(() => new Flux().ajouter(Uint8Array.from([0x30, 0xff, 0xff, 0xff, 0xff, 0x01])), /longueur/)
})

// ---------- chiffrement ----------
test('chiffrement : aller-retour, mauvaise clé, message altéré, sujets distincts', async () => {
  const a = await dériver('K7M2Q'), a2 = await dériver('k7m2q'), b = await dériver('ZZZZZ')
  assert.equal(a.sujet, a2.sujet, 'le code est insensible à la casse'); assert.notEqual(a.sujet, b.sujet); assert.match(a.sujet, /^ms1\/[0-9a-f]{32}$/)
  assert.ok(!a.sujet.includes('K7M2Q'), 'le code ne se lit pas dans le sujet')
  const m = { t: 'état', j: [['i', 'MOT', 1]], accents: 'éèœ☠' }
  const c = await chiffrer(a.clé, m)
  assert.deepEqual(await déchiffrer(a2.clé, c), m)
  assert.equal(await déchiffrer(b.clé, c), null, 'mauvaise clé')
  const texte = new TextDecoder().decode(c); assert.ok(!texte.includes('MOT') && !texte.includes('état'), 'rien de lisible')
  const altéré = c.slice(); altéré[altéré.length - 3] ^= 1; assert.equal(await déchiffrer(a.clé, altéré), null, 'message altéré')
  assert.equal(await déchiffrer(a.clé, Uint8Array.from([1, 2, 3])), null); assert.equal(await déchiffrer(a.clé, new Uint8Array(0)), null)
  const c2 = await chiffrer(a.clé, m); assert.notDeepEqual(c, c2, 'vecteur d\'initialisation différent à chaque message')
})

// ---------- client MQTT ----------
test('client MQTT : connexion, abonnement, publication, reconnexion après coupure', async t => {
  const w = monde(1, { morcelé: true }), reçus = [], états = []
  const { sujet } = await dériver('TESTS')
  const c = new ClientMQTT({ url: w.urls[0], sujet, WS: w.WS, surMessage: m => reçus.push(new TextDecoder().decode(m)), surÉtat: e => états.push(e), attenteMax: 100, garde: 30 })
  t.after(() => c.arrêter()); c.ouvrir()
  await attendre(() => c.état === 'prêt', 2000, 'prêt')
  assert.ok(c.publier(new TextEncoder().encode('bonjour'), false)); await attendre(() => reçus.length === 1); assert.equal(reçus[0], 'bonjour')
  assert.ok(c.publier(new TextEncoder().encode('gardé'), true)); await attendre(() => reçus.length === 2)
  assert.equal(new TextDecoder().decode(w.relais[0].retenus.get(sujet)), 'gardé')
  w.relais[0].couper(); await attendre(() => c.état === 'perdu', 2000, 'perdu'); assert.equal(c.publier(new Uint8Array(1)), false, 'on ne publie pas sans liaison')
  w.relais[0].rétablir(); await attendre(() => c.état === 'prêt', 4000, 'reconnecté')
  await attendre(() => reçus.length === 3, 2000, 'message retenu rejoué'); assert.equal(reçus[2], 'gardé', 'le message retenu est rejoué à la reconnexion')
  assert.deepEqual(états.filter((e, i) => e !== états[i - 1]).slice(0, 5), ['connexion', 'prêt', 'perdu', 'connexion', 'prêt'])
})

// ---------- salon ----------
test('salon : l\'invité reçoit le journal, chacun voit les coups de l\'autre', async t => {
  const w = monde(), { code, début } = partie()
  const A = ouvrir(t, w, { code, moi: 'A', journal: [début] }), B = ouvrir(t, w, { code, moi: 'B', journal: null })
  await attendre(() => B.local.journal, 3000, 'journal reçu'); assert.deepEqual(B.local.journal, [début])
  jouer(A, ['i', 'VOYAGE', 2]); await attendre(() => B.local.journal.length === 2); assert.equal(rejouer(B.local.journal).état.indice.mot, 'VOYAGE')
  const iV = [...début.A].findIndex(c => c === 'V'); jouer(B, ['d', iV]); await attendre(() => A.local.journal.length === 3)
  assert.equal(rejouer(A.local.journal).état.vertes[iV], true)
  await attendre(() => A.local.état?.partenaire && B.local.état?.partenaire, 2000, 'présence'); assert.equal(A.local.état.relaisPrêts, 3)
})

test('salon : une partie complète jusqu\'à la victoire, identique des deux côtés', async t => {
  const w = monde(), { code, début } = partie(11)
  const A = ouvrir(t, w, { code, moi: 'A', journal: [début] }), B = ouvrir(t, w, { code, moi: 'B', journal: null })
  await attendre(() => B.local.journal)
  const idx = (k, c) => [...k].map((x, i) => (x === c ? i : -1)).filter(i => i >= 0)
  jouer(A, ['i', 'ALPHA', 3]); await attendre(() => B.local.journal.length === 2)
  for (const i of idx(début.A, 'V')) jouer(B, ['d', i])
  jouer(B, ['f']); await attendre(() => A.local.journal.length === B.local.journal.length)
  jouer(B, ['i', 'BETA', 2]); await attendre(() => A.local.journal.length === B.local.journal.length)
  let s
  for (const i of idx(début.B, 'V').filter(i => début.A[i] !== 'V')) { s = jouer(A, ['d', i]); await pause(5) }
  assert.deepEqual(s.fin, { victoire: true, raison: 'agents' })
  await attendre(() => B.local.journal.length === A.local.journal.length, 3000, 'fin synchronisée'); assert.deepEqual(B.local.journal, A.local.journal)
  assert.equal(rejouer(B.local.journal).état.fin.victoire, true)
})

test('salon : un message retenu permet de rattraper un retard, même sans que le partenaire soit connecté', async t => {
  const w = monde(2), { code, début } = partie()
  const A = ouvrir(t, w, { code, moi: 'A', journal: [début] })
  await attendre(() => A.salon.état().relaisPrêts === 2); jouer(A, ['i', 'SOLEIL', 1]); await pause(60)
  A.salon.fermer(); await pause(30)                                                      // A part ; le relais garde le dernier journal
  const B = ouvrir(t, w, { code, moi: 'B', journal: null })
  await attendre(() => B.local.journal?.length === 2, 3000, 'B rattrape sans A'); assert.equal(rejouer(B.local.journal).état.indice.mot, 'SOLEIL')
  await pause(500); assert.equal(B.local.état.partenaire, false, 'A est parti : pas de partenaire en ligne')
})

test('salon : pertes de messages (60 %) : la synchronisation régulière finit toujours par converger', async t => {
  const w = monde(3, { perte: 0.6 }), { code, début } = partie()
  const A = ouvrir(t, w, { code, moi: 'A', journal: [début] }), B = ouvrir(t, w, { code, moi: 'B', journal: null })
  await attendre(() => B.local.journal, 6000, 'invité renseigné malgré les pertes')
  jouer(A, ['i', 'NUAGE', 2]); await attendre(() => B.local.journal.length === 2, 6000)
  const iV = [...début.A].findIndex(c => c === 'V'); jouer(B, ['d', iV]); await attendre(() => A.local.journal.length === 3, 6000)
  jouer(B, ['f']); await attendre(() => A.local.journal.length === 4, 6000); assert.deepEqual(A.local.journal, B.local.journal)
})

test('salon : un relais en panne n\'empêche rien ; tous en panne puis rétablis : la partie reprend', async t => {
  const w = monde(3), { code, début } = partie()
  w.relais[0].couper(); w.relais[1].couper()
  const A = ouvrir(t, w, { code, moi: 'A', journal: [début] }), B = ouvrir(t, w, { code, moi: 'B', journal: null })
  await attendre(() => B.local.journal, 3000, 'avec un seul relais'); assert.equal(A.salon.état().relaisPrêts, 1)
  jouer(A, ['i', 'FORET', 1]); await attendre(() => B.local.journal.length === 2)
  w.relais[2].couper(); await attendre(() => A.salon.état().relaisPrêts === 0 && B.salon.état().relaisPrêts === 0, 2000, 'tout coupé')
  assert.doesNotThrow(() => A.salon.mettreÀJour(A.local.journal), 'publier sans liaison ne plante pas')
  for (const r of w.relais) r.rétablir()
  await attendre(() => A.salon.état().relaisPrêts === 3 && B.salon.état().relaisPrêts === 3, 6000, 'reconnexion des 3 relais')
  const iV = [...début.A].findIndex(c => c === 'V'); jouer(B, ['d', iV]); await attendre(() => A.local.journal.length === 3, 3000, 'partie reprise')
})

test('salon : journaux invalides, étrangers ou divergents ne sont jamais adoptés', async t => {
  const w = monde(1), { code, début } = partie()
  const A = ouvrir(t, w, { code, moi: 'A', journal: [début] }); await attendre(() => A.salon.état().relaisPrêts === 1)
  jouer(A, ['i', 'ARBRE', 1])
  const { sujet, clé } = await dériver(code)
  const intrus = new ClientMQTT({ url: w.urls[0], sujet, WS: w.WS, surMessage: () => {}, surÉtat: () => {} }); t.after(() => intrus.arrêter()); intrus.ouvrir(); await attendre(() => intrus.état === 'prêt')
  const envoyer = async m => { intrus.publier(await chiffrer(clé, { de: 'intrus', moi: 'B', t: 'état', n: 99, ...m }), false); await pause(80) }
  const jAutre = [débutDePartie({ mode: 'duo', code: codeAléatoire(), jetons: 9 })]
  await envoyer({ j: jAutre }); await envoyer({ j: [{ ...début, mode: 'classique' }] }); await envoyer({ j: [début, ['d', 3]] })     // autre partie, mode faux, événement illégal
  const [v1, v2] = [...début.A].map((c, i) => (c === 'V' ? i : -1)).filter(i => i >= 0)
  await envoyer({ j: [début, ['i', 'AUTRE', 1], ['d', v1], ['d', v2]] })           // valide et plus long, mais ne prolonge pas le journal local (autre indice)
  await envoyer({ j: 'pas un journal' }); await envoyer({ j: null }); await envoyer({ t: 'inconnu' }); await envoyer({ moi: 'C', j: [début] })
  assert.equal(A.local.journal.length, 2); assert.equal(rejouer(A.local.journal).état.indice.mot, 'ARBRE')
  // un journal valide et plus long, lui, est adopté
  const r = ajouter(A.local.journal, ['d', [...début.A].findIndex(c => c === 'V')]); await envoyer({ j: r.journal })
  await attendre(() => A.local.journal.length === 3, 2000, 'journal valide adopté')
})

test('salon : un message du même rôle (ou de soi-même) est ignoré et il n\'y a pas de tempête de messages', async t => {
  const w = monde(3), { code, début } = partie()
  const A = ouvrir(t, w, { code, moi: 'A', journal: [début] }), B = ouvrir(t, w, { code, moi: 'B', journal: null })
  await attendre(() => B.local.journal); jouer(A, ['i', 'PLAGE', 1]); await attendre(() => B.local.journal.length === 2)
  await pause(300)
  const avant = w.relais.reduce((n, r) => n + r.reçus, 0); await pause(1000)
  const par_seconde = (w.relais.reduce((n, r) => n + r.reçus, 0) - avant)
  // 2 téléphones × 3 relais × (1 sync / 40 ms = 25 par seconde) = 150 au plus ; sans tempête de journaux complets en plus
  assert.ok(par_seconde <= 200, `${par_seconde} messages par seconde`)
})

test('salon : annoncer une suite (nouvelle partie) prévient le partenaire, même s\'il se connecte plus tard', async t => {
  const w = monde(2), { code, début } = partie()
  const A = ouvrir(t, w, { code, moi: 'A', journal: [début] }), B = ouvrir(t, w, { code, moi: 'B', journal: null })
  await attendre(() => B.local.journal)
  const nouveau = codeAléatoire(); A.salon.annoncerSuite(nouveau)
  await attendre(() => B.local.suites.includes(nouveau), 2000, 'suite reçue')
  const C = ouvrir(t, w, { code, moi: 'B', journal: null }); await attendre(() => C.local.suites.includes(nouveau), 2000, 'suite reçue par un retardataire (message conservé)')
  const B2 = ouvrir(t, w, { code, moi: 'B', journal: null }); B2.salon.fermer()
  // annonce puis fermeture immédiate (comme « Rejouer ») : l'annonce part quand même et reste disponible pour un partenaire qui arrive après
  const w2 = monde(2), p2 = partie(); const H = ouvrir(t, w2, { code: p2.code, moi: 'A', journal: [p2.début] }); await attendre(() => H.salon.état().relaisPrêts === 2)
  const suivante = codeAléatoire(); H.salon.annoncerSuite(suivante); H.salon.fermer(); await pause(300)
  const I = ouvrir(t, w2, { code: p2.code, moi: 'B', journal: null }); await attendre(() => I.local.suites.includes(suivante), 3000, 'annonce reçue après la fermeture de l\'hôte')
  A.local.suites.length = 0; await pause(100); assert.equal(A.local.suites.length, 0, 'l\'auteur n\'est pas prévenu de sa propre annonce')
})

test('salon : fermer({ effacer }) supprime le journal conservé par les relais', async t => {
  const w = monde(2), { code, début } = partie()
  const A = ouvrir(t, w, { code, moi: 'A', journal: [début] }); await attendre(() => A.salon.état().relaisPrêts === 2); await pause(80)
  const { sujet } = await dériver(code)
  assert.ok(w.relais.every(r => r.retenus.has(sujet)), 'journal conservé')
  A.salon.fermer({ effacer: true }); await pause(200)
  assert.ok(w.relais.every(r => !r.retenus.has(sujet)), 'journal effacé')
})

test('salon : présence du partenaire (apparaît, puis disparaît quand il part)', async t => {
  const w = monde(2), { code, début } = partie()
  const A = ouvrir(t, w, { code, moi: 'A', journal: [début] }); await pause(150); assert.equal(A.local.état.partenaire, false)
  const B = ouvrir(t, w, { code, moi: 'B', journal: null }); await attendre(() => A.local.état.partenaire, 2000, 'partenaire arrivé')
  B.salon.fermer(); await attendre(() => A.local.état.partenaire === false, 3000, 'partenaire parti')
})

test('salon : sans WebSocket ou sans relais joignables, aucune exception et l\'état le dit', async t => {
  const WSCassé = class { constructor() { throw new Error('WebSocket indisponible') } }
  const { code, début } = partie(); const états = []
  const salon = ouvrirSalon({ code, moi: 'A', journal: [début], relais: ['faux://x', 'faux://y'], WS: WSCassé, ...OPTIONS, onÉtat: e => états.push(e) }); t.after(() => salon.fermer())
  await pause(400); assert.equal(salon.état().relaisPrêts, 0); assert.doesNotThrow(() => salon.mettreÀJour([début]))
})

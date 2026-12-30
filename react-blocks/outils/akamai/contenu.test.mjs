// Intégrité de la formation « Learning Akamai » : blocs valides, extraits identiques aux fichiers du labo,
// sorties réellement enregistrées, schémas lisibles, quiz corrects, contenu en anglais, moteur du labo juste.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import yaml from 'js-yaml'
import { PLAN, LAB, NIVEAUX } from '../../src/lib/akamai/plan.js'
import { SORTIES } from '../../src/lib/akamai/sorties.js'
import { SCHÉMAS, SCHÉMAS_IDS } from '../../src/lib/akamai/schemas.js'
import { COMPOSE_EXTRAIT } from '../../src/lib/akamai/lab0.js'
import { RÈGLE_DEFAUT, RÈGLE_STATIQUE } from '../../src/lib/akamai/module3.js'
import { POLITIQUE } from '../../src/lib/akamai/module8.js'
import { MAIN_JS } from '../../src/lib/akamai/module9.js'
import { EDGERC, SIGNATURE } from '../../src/lib/akamai/module10.js'
import { RÈGLE_TF, ACTIVATION_TF, PIPELINE } from '../../src/lib/akamai/module11.js'
import { evaluate, seconds } from '../../labs/akamai/edge/rules.js'
import { signature } from '../../labs/akamai/edge/edgegrid.js'
import { LABS, fichiersDuLab } from '../labs/generer.mjs'

const racine = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const labo = f => readFileSync(join(racine, 'labs/akamai', f), 'utf8')
const CONTENUS = {}
for (const m of PLAN) CONTENUS[m.id] = (await import(`../../src/lib/akamai/${m.id === 'lab0' ? 'lab0' : `module${m.id.slice(1)}`}.js`)).default
const TYPES = new Set(['objectives', 'h', 'h3', 'p', 'ul', 'ol', 'table', 'code', 'cmd', 'diagram', 'callout', 'errors', 'lab', 'exercise', 'checklist', 'quiz', 'recap'])
function* parcourir(blocs) { for (const b of blocs) { yield b; for (const c of ['étapes', 'solution', 'énoncé']) if (Array.isArray(b[c])) yield* parcourir(b[c]) } }
const tous = Object.fromEntries(Object.entries(CONTENUS).map(([k, v]) => [k, [...parcourir(v)]]))
const chaînes = x => (typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(chaînes) : x && typeof x === 'object' ? Object.values(x).flatMap(chaînes) : [])

test('plan : Lab 0 et 13 modules, chacun avec son contenu', () => {
  assert.deepEqual(PLAN.map(m => m.num), ['Lab 0', ...Array.from({ length: 13 }, (_, i) => `Module ${i + 1}`)])
  for (const m of PLAN) assert.ok(m.disponible && NIVEAUX[m.niveau] && m.objectifs.length && m.sujets.length && m.tp.length && m.résumé && m.durée, m.id)
})
test('blocs : types connus, champs complets, titres et identifiants uniques', () => {
  const ids = new Set(), suivi = new Set()
  for (const [id, blocs] of Object.entries(tous)) {
    for (const b of blocs) {
      assert.ok(TYPES.has(b.t), `${id} : type inconnu ${b.t}`)
      if (b.t === 'h') { assert.ok(!ids.has(b.id), `titre en double ${b.id}`); ids.add(b.id) }
      if (b.t === 'code') { const n = b.code.replace(/\n$/, '').split('\n').length; assert.ok(b.file && b.lang, id); for (const [l] of b.lignes ?? []) assert.ok(l >= 1 && l <= n, `${id} : ligne ${l} sur ${n} dans ${b.file}`) }
      if (b.t === 'table') for (const r of b.rows) assert.equal(r.length, b.head.length, `${id} : tableau irrégulier (${r[0]})`)
      if (b.t === 'lab') assert.ok(b.étapes.length >= 3 && b.solution.length && b.titre && b.durée && b.objectif, `${id} : TP incomplet`)
      if (b.t === 'exercise') assert.ok(b.titre && b.énoncé.length && b.solution.length, `${id} : exercice incomplet`)
      if (b.t === 'errors') for (const r of b.rows) assert.equal(r.length, 3, id)
      if (b.t === 'cmd') assert.ok(b.where && b.cmd, `${id} : commande vide`)
      if (b.t === 'diagram') assert.ok(SCHÉMAS_IDS.includes(b.id) && b.caption, `${id} : schéma ${b.id}`)
      if (b.t === 'callout') assert.ok(['tip', 'warning', 'info', 'enterprise', 'why'].includes(b.kind) && b.text, id)
      if (b.t === 'quiz' || b.t === 'checklist') { const k = `${b.t}/${b.id}`; assert.ok(!suivi.has(k), k); suivi.add(k) }
      if (b.t === 'quiz') for (const q of b.questions) assert.ok(q.choix.length >= 3 && q.bonne >= 0 && q.bonne < q.choix.length && q.pourquoi && new Set(q.choix).size === q.choix.length, `${id} : ${q.q}`)
    }
    for (const t of ['objectives', 'checklist', 'recap', 'quiz', 'errors']) assert.ok(CONTENUS[id].some(b => b.t === t), `${id} : ${t} manquant`)
  }
})
test('les TP annoncés par le plan existent, et chaque sortie enregistrée sert', () => {
  for (const m of PLAN) for (const tp of m.tp) { const n = /^Lab (\d+\.\d+|0)/.exec(tp)?.[0]; if (n) assert.ok(tous[m.id].some(b => b.t === 'lab' && b.titre.startsWith(n)), `${m.id} : ${tp}`) }
  const montrées = new Set(Object.values(tous).flat().filter(b => b.t === 'cmd' && !b.doc).map(b => b.out))
  assert.deepEqual(Object.keys(SORTIES).filter(k => SORTIES[k].out && !montrées.has(SORTIES[k].out)), [], 'sorties jamais montrées')
})
test('honnêteté : les commandes jamais jouées sont signalées, aucune capture imitée', () => {
  for (const [id, blocs] of Object.entries(tous)) for (const b of blocs.filter(x => x.t === 'cmd' && !x.doc)) assert.ok(!/luna\.akamaiapis\.net\/|^akamai (edgeworkers|terraform|property-manager activate)/m.test(b.cmd), `${id} : ${b.cmd.slice(0, 60)}`)
  assert.match(JSON.stringify(CONTENUS.lab0), /It is not Akamai software/)
})
test('schémas : tout tient dans le cadre, les boîtes ne se chevauchent pas, chacun est utilisé', () => {
  const utilisés = new Set(Object.values(tous).flat().filter(b => b.t === 'diagram').map(b => b.id))
  assert.deepEqual([...SCHÉMAS_IDS].filter(i => !utilisés.has(i)), [])
  for (const [id, s] of Object.entries(SCHÉMAS)) {
    const [L, H] = s.vue
    assert.ok(s.aria.length > 30, id)
    s.boites.forEach(([x, y, l, h, titre, lignes = []], i) => {
      assert.ok(x >= 0 && y >= 0 && x + l <= L && y + h <= H, `${id} : ${titre} dépasse`)
      assert.ok(titre.length * 8.1 <= l + 6, `${id} : titre trop long « ${titre} »`)
      for (const t of lignes) assert.ok(t.length * 6.5 <= l + 4, `${id} : ligne trop longue « ${t} » (${l})`)
      assert.ok(!lignes.length || 42 + (lignes.length - 1) * 17 <= h - 4, `${id} : trop de lignes dans « ${titre} »`)
      for (const [x2, y2, l2, h2, t2] of s.boites.slice(i + 1)) assert.ok(x + l <= x2 || x2 + l2 <= x || y + h <= y2 || y2 + h2 <= y, `${id} : « ${titre} » chevauche « ${t2} »`)
    })
    for (const [x, y, t] of s.textes ?? []) { const d = t.length * 3.5; assert.ok(x - d >= -4 && x + d <= L + 4 && y < H, `${id} : texte coupé « ${t} »`) }
  }
})
test('les extraits montrés sont exactement ceux du labo', () => {
  const v1 = JSON.parse(labo('property/v1.json')), v2 = JSON.parse(labo('property/v2.json'))
  assert.deepEqual(JSON.parse(RÈGLE_DEFAUT), v1.rules)
  assert.deepEqual(JSON.parse(RÈGLE_STATIQUE), v2.rules.children[0].children.find(c => c.name === 'Static files'))
  assert.deepEqual(JSON.parse(POLITIQUE), JSON.parse(labo('security-deny.json')))
  assert.equal(MAIN_JS, labo('edgeworker/geo-banner/main.js'))
  assert.ok(labo('edge/edgegrid.js').includes(SIGNATURE.trim()))
  assert.ok(labo('terraform/rules.tf').includes(RÈGLE_TF.trim()))
  assert.ok(labo('terraform/activation.tf.example').includes(ACTIVATION_TF.trim()))
  const sansMarge = t => t.split('\n').map(l => l.trim()).filter(Boolean).join('\n')
  assert.ok(sansMarge(labo('Jenkinsfile')).includes(sansMarge(PIPELINE)))
  const compose = yaml.load(labo('docker-compose.yml'))
  assert.deepEqual(Object.keys(compose.services).sort(), ['edge-paris', 'edge-staging', 'edge-tokyo', 'origin', 'parent'])
  for (const n of Object.keys(compose.services)) assert.ok(COMPOSE_EXTRAIT.includes(`  ${n}:`), n)
  assert.equal(compose.services.origin.image, LAB.image)
  for (const l of ['client_secret', 'host', 'access_token', 'client_token']) assert.ok(EDGERC.includes(`${l} = `), l)
})
test('labo : la dernière règle appliquée gagne, un enfant suit son parent', () => {
  const prop = v => JSON.parse(labo(`property/v${v}.json`))
  const req = (path, plus = {}) => ({ path, method: 'GET', host: 'www.shop.lab', headers: {}, query: new URLSearchParams(), ...plus })
  const cache = (v, r) => evaluate(prop(v).rules, r).behaviors.caching
  assert.equal(cache(1, req('/static/app.css')).behavior, 'NO_STORE')
  assert.equal(cache(2, req('/static/app.css')).ttl, '7d')
  assert.equal(cache(4, req('/account')).behavior, 'NO_STORE')
  assert.equal(cache(5, req('/account')).behavior, 'MAX_AGE', 'le bug volontaire de la version 5')
  assert.equal(cache(4, req('/static/app.css', { method: 'POST' })).behavior, 'NO_STORE')
  assert.equal(evaluate(prop(4).rules, req('/shop/x')).behaviors.redirect.responseCode, 301)
  assert.equal(evaluate(prop(6).rules, req('/geo')).behaviors.edgeWorker.edgeWorkerId, '4242')
  // L'exercice 3.3 : la page privée mise en cache une heure
  const r = { name: 'default', behaviors: [{ name: 'caching', options: { behavior: 'NO_STORE' } }], children: [
    { name: 'A', criteria: [{ name: 'path', options: { matchOperator: 'MATCHES_ONE_OF', values: ['/docs/*'] } }], behaviors: [{ name: 'caching', options: { ttl: '1h' } }] },
    { name: 'B', criteria: [{ name: 'fileExtension', options: { matchOperator: 'IS_ONE_OF', values: ['pdf'] } }], behaviors: [{ name: 'caching', options: { ttl: '30d' } }], children: [{ name: 'privé', criteria: [{ name: 'path', options: { matchOperator: 'MATCHES_ONE_OF', values: ['/docs/private/*'] } }], behaviors: [{ name: 'caching', options: { behavior: 'NO_STORE' } }] }] }] }
  assert.deepEqual(['/docs/guide.html', '/docs/guide.pdf', '/docs/private/salary.pdf', '/docs/private/index.html'].map(p => { const c = evaluate(r, req(p)).behaviors.caching; return c.ttl ?? c.behavior }), ['1h', '30d', 'NO_STORE', '1h'])
  assert.deepEqual(['30s', '5m', '6h', '7d', ''].map(seconds), [30, 300, 21600, 604800, 0])
})
test('EdgeGrid : même signature que la bibliothèque officielle d\'Akamai', () => {
  // Valeur calculée avec edgegrid-python (EdgeGridAuth.make_auth_header), secret, horodatage et nonce fixés.
  const r = JSON.parse(readFileSync(join(racine, 'outils/akamai/edgegrid-officiel.json'), 'utf8'))
  assert.equal(signature({ ...r.entrée, body: Buffer.from(r.entrée.body) }), r.signature)
})
test('zip du labo : complet, sans rien de ce qui est créé en le suivant', () => {
  assert.ok(LABS.some(l => l.dossier === 'labs/akamai' && `labs/${l.nom}.zip` === LAB.zip))
  const f = fichiersDuLab('labs/akamai')
  for (const n of ['docker-compose.yml', 'lab.sh', 'activate.sh', 'purge.mjs', 'edge/edge.js', 'origin/server.js', 'property/v1.json', 'property/v6.json', 'config/edgerc', 'terraform/rules.tf', 'tests/property.test.mjs', 'README.md', 'Jenkinsfile']) assert.ok(f.includes(n), n)
  assert.ok(!f.some(n => /tfstate|\.terraform\/|config\/.*\.json$|activations\.log|property\/v[7-9]/.test(n)), f.join(' '))
})
test('contenu en anglais, sans mention interne', () => {
  for (const [id, blocs] of Object.entries(CONTENUS)) for (const t of chaînes(blocs)) assert.ok(!/\b(le|les|des|une|est|avec|pour|dans|vous)\b [a-zé]+ \b(le|la|les|des|un|une|de|est)\b/.test(t) && !/[«»œ]/.test(t), `${id} : ${t.slice(0, 80)}`)
  assert.ok(existsSync(join(racine, 'src/pages/Akamai.jsx')))
})

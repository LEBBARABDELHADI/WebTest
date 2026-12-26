import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as C from '../../src/lib/quotidien/courses.js'
import * as P from '../../src/lib/quotidien/papiers.js'
import { comprendre, découperPhrases, normaliserHeures } from '../../src/lib/quotidien/dire.js'
const AUJ = '2026-12-26' // samedi
const noms = l => l.map(a => `${a.qté ? a.qté + ' ' : ''}${a.nom}`)

test('courses : une phrase devient des articles avec leur quantité', () => {
  assert.deepEqual(noms(C.lireArticles('2 kg de pommes, du lait et 6 œufs')), ['2 kg Pommes', 'Lait', '6 Œufs'])
  assert.deepEqual(noms(C.lireArticles('de la farine\nune baguette, 500g de riz ; 1,5 l d\'huile, l\'eau')), ['Farine', 'Baguette', '500 g Riz', '1,5 l Huile', 'Eau'])
  assert.deepEqual(noms(C.lireArticles('lentilles, dés de jambon, laitue, Unilac')), ['Lentilles', 'Dés de jambon', 'Laitue', 'Unilac'])
})
test('courses : le bon rayon', () => {
  for (const [n, r] of [['Pommes de terre', 'fruits'], ['Œufs', 'frais'], ['Lait', 'frais'], ['Pain de mie', 'pain'], ['Papier toilette', 'maison'], ['Jus d\'orange', 'boissons'], ['Pâtes', 'epicerie'], ['Pâte à pizza', 'frais'], ['Sauce tomate', 'epicerie'], ['Tomates', 'fruits'], ['Poulet', 'viande'], ['Thé', 'pain'], ['Pizza surgelée', 'surgele'], ['Clou', 'autre'], ['Pois chiches', 'epicerie'], ['Eau', 'boissons']]) assert.equal(C.rayonDe(n), r, n)
})
test('courses : pas de doublon, fin des courses, habituels', () => {
  let d = C.ajouterArticles(C.compléterCourses({}), C.lireArticles('lait, œufs, pain')); d = C.ajouterArticles(d, C.lireArticles('2 l de Lait')); assert.equal(d.articles.length, 3); assert.equal(d.articles[0].qté, '2 l')
  d = C.cocherArticle(d, d.articles[0].id); const f = C.finirCourses(d); assert.equal(f.articles.length, 2); assert.deepEqual(C.habituelsProposés(f).map(h => h.nom), ['Lait'])
  const g = C.ajouterArticles(C.cocherArticle(d, d.articles[1].id), [{ nom: 'œufs' }]); assert.equal(g.articles[1].coché, false, 'redemandé : de nouveau à acheter')
  const h = C.changerRayon(C.ajouterArticles(f, [{ nom: 'lait' }]), C.ajouterArticles(f, [{ nom: 'lait' }]).articles.at(-1).id, 'boissons'); assert.ok(h)
})
test('menus : les ingrédients d\'un plat sont retenus et remplissent la liste', () => {
  let d = C.réglerMenu(C.compléterCourses({}), AUJ, 'Couscous'); d = C.réglerIngrédients(d, 'Couscous', '500 g de semoule, carottes'); d = C.réglerMenu(d, '2026-12-28', 'couscous')
  assert.deepEqual(noms(C.ingrédientsDes(d, [AUJ, '2026-12-28'])), ['500 g Semoule', 'Carottes']); assert.equal(C.réglerIngrédients(d, 'COUSCOUS', 'semoule').recettes.length, 1); assert.deepEqual(C.réglerMenu(d, AUJ, ' ').menus, { '2026-12-28': 'couscous' })
})
test('papiers : dates d\'alerte justes, même en fin de mois', () => {
  assert.equal(P.dateAlerte('2027-05-31', 'm3'), '2027-02-28'); assert.equal(P.dateAlerte('2027-03-31', 'm1'), '2027-02-28'); assert.equal(P.dateAlerte('2027-01-05', 's1'), '2026-12-29'); assert.equal(P.dateAlerte('2027-02-15', 'm2'), '2026-12-15')
  assert.deepEqual(P.alertesÀVenir({ date: '2027-02-15' }, AUJ).map(a => a.date), ['2027-01-15', '2027-02-08']); assert.deepEqual(P.alertesÀVenir({ date: '2027-02-15', alertes: [] }, AUJ), [])
})
test('papiers : export pour le calendrier, une entrée par alerte et les pièces manquantes', () => {
  const t = P.icsPapiers([{ id: 'x', titre: 'Titre de séjour, 10 ans', date: '2027-06-01', pièces: [{ texte: 'Photos', fait: false }, { texte: 'Passeport', fait: true }] }, { id: 'vieux', titre: 'Passé', date: '2026-01-01' }], AUJ)
  assert.equal(t.match(/BEGIN:VEVENT/g).length, 4); assert.equal(t.match(/BEGIN:VALARM/g).length, 4); assert.match(t, /DTSTART:20270301T090000/); assert.match(t, /Titre de séjour\\, 10 ans/); assert.match(t, /À préparer : Photos\r/); assert.doesNotMatch(t, /Passé/)
})
test('dire : la phrase va au bon endroit', () => {
  const c = (t, o) => comprendre(t, AUJ, { maintenant: '10:00', ...o })
  assert.deepEqual(c('Dentiste mardi à 14 h'), { dest: 'calendrier', texte: 'Dentiste', date: '2026-12-29', heure: '14:00', minutes: 60 })
  assert.deepEqual(c('dentiste mardi à quatorze heures trente.'), { dest: 'calendrier', texte: 'Dentiste', date: '2026-12-29', heure: '14:30', minutes: 60 })
  assert.equal(c('réviser à 9h').date, '2026-12-27', 'heure passée : demain'); assert.equal(c('réviser à 18 heures').date, AUJ); assert.deepEqual([c('réviser demain de 18h à 20h').heure, c('réviser demain de 18h à 20h').minutes], ['18:00', 120])
  assert.deepEqual(noms(c('acheter du lait et des œufs').articles), ['Lait', 'Œufs']); assert.deepEqual(noms(c('ajoute 2 baguettes à la liste de courses').articles), ['2 Baguettes']); assert.equal(c('il faut acheter du pain').dest, 'courses')
  assert.deepEqual(c('acheter un cadeau demain'), { dest: 'tâche', texte: 'Acheter un cadeau', date: '2026-12-27' }); assert.deepEqual(c('rappelle-moi d\'appeler la banque lundi'), { dest: 'tâche', texte: 'Appeler la banque', date: '2026-12-28' })
  assert.deepEqual(c('note que le code du portail est 1234'), { dest: 'note', texte: 'Le code du portail est 1234' }); assert.equal(c('ranger le garage').dest, 'tâche'); assert.equal(c('ranger le garage', { vers: 'calendrier' }).date, AUJ); assert.equal(c('  '), null)
  assert.equal(normaliserHeures('déjeuner à midi'), 'déjeuner à 12h'); assert.deepEqual(découperPhrases('Acheter du pain. Dentiste mardi à 14h\nranger'), ['Acheter du pain', 'Dentiste mardi à 14h', 'ranger'])
})

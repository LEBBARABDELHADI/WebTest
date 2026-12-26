// Liste de courses et menus de la semaine. Fonctions pures.
import { uid } from '../plan/moteur.js'

export const aplatir = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/gi, 'oe').replace(/[’']/g, ' ').toLowerCase().replace(/\s+/g, ' ').trim()
const liste = x => (Array.isArray(x) ? x : [])
const objet = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {})
export const compléterCourses = d => { const o = objet(d); return { version: 1, articles: liste(o.articles).filter(a => a?.id && a.nom), habituels: liste(o.habituels).filter(h => h?.id && h.nom), recettes: liste(o.recettes).filter(r => r?.id && r.nom), menus: objet(o.menus) } }

// Dans l'ordre d'un magasin : le frais et le surgelé à la fin.
export const RAYONS = [
  ['fruits', '🥕 Fruits et légumes', 'pomme poire banane orange citron clementine mandarine fraise raisin kiwi ananas mangue avocat tomate salade carotte courgette aubergine poivron oignon ail echalote pomme de terre patate concombre brocoli chou champignon epinard haricot vert persil coriandre menthe basilic gingembre betterave radis poireau navet melon pasteque datte figue legume fruit'],
  ['pain', '🥖 Pain et petit déjeuner', 'pain baguette brioche croissant biscotte cereale confiture miel cafe the chocolat en poudre pain de mie galette msemen'],
  ['viande', '🥩 Viande et poisson', 'viande poulet boeuf agneau veau dinde steak hache merguez saucisse jambon poisson saumon thon frais crevette cabillaud sardine fraiche'],
  ['epicerie', '🥫 Épicerie', 'pates riz semoule couscous farine sucre sel poivre huile vinaigre sauce moutarde ketchup mayonnaise conserve thon lentille pois chiche haricot rouge concentre bouillon epice cumin paprika curry curcuma levure noix amande olive chips biscuit gateau chocolat bonbon ble quinoa'],
  ['boissons', '🥤 Boissons', 'eau jus soda coca limonade sirop bouteille d eau lait d amande'],
  ['maison', '🧽 Maison et hygiène', 'lessive eponge liquide vaisselle papier toilette essuie tout sopalin sac poubelle javel nettoyant shampoing savon gel douche dentifrice brosse a dents deodorant couche mouchoir coton rasoir pile ampoule papier aluminium film alimentaire papier cuisson'],
  ['frais', '🧀 Produits frais', 'lait beurre creme yaourt fromage oeuf comte emmental mozzarella gruyere rape feta camembert petit suisse dessert pate a pizza pate brisee'],
  ['surgele', '🧊 Surgelés', 'surgele glace pizza surgelee frite'],
  ['autre', '🛒 Autres', ''],
]
// Les expressions de plusieurs mots passent avant les mots seuls (« papier toilette », « pain de mie », « jus d'orange »).
const EXPRESSIONS = [['pomme de terre', 'fruits'], ['haricot vert', 'fruits'], ['pain de mie', 'pain'], ['chocolat en poudre', 'pain'], ['thon frais', 'viande'], ['steak hache', 'viande'], ['pois chiche', 'epicerie'], ['haricot rouge', 'epicerie'], ['lait d amande', 'boissons'], ['jus', 'boissons'], ['liquide vaisselle', 'maison'], ['papier', 'maison'], ['essuie tout', 'maison'], ['sac poubelle', 'maison'], ['brosse a dents', 'maison'], ['gel douche', 'maison'], ['film alimentaire', 'maison'], ['pate a pizza', 'frais'], ['pate brisee', 'frais'], ['pate feuilletee', 'frais'], ['surgele', 'surgele'], ['sauce', 'epicerie'], ['concentre', 'epicerie'], ['huile', 'epicerie'], ['vinaigre', 'epicerie'], ['the', 'pain'], ['creme dessert', 'frais']]
const singulier = m => m.replace(/(?<=..)[sx]$/, '')
const INDEX = new Map(RAYONS.flatMap(([id, , mots]) => mots.split(' ').filter(m => m.length > 1 && !['de', 'en', 'pain'].includes(m)).map(m => [singulier(m), id])))
INDEX.set('pain', 'pain').set('pate', 'epicerie')
export function rayonDe(nom) {
  const mots = aplatir(nom).split(/[^a-z0-9]+/).filter(Boolean).map(singulier), t = ` ${mots.join(' ')} `
  const ex = EXPRESSIONS.find(([e]) => t.includes(` ${e.split(' ').map(singulier).join(' ')} `))
  return ex ? ex[1] : mots.map(m => INDEX.get(m)).find(Boolean) || 'autre'
}

// « 2 kg de pommes, du lait et 6 œufs » → articles avec quantité.
const UNITÉ = 'kg|kilos?|g|grammes?|l|litres?|cl|ml|bo[iî]tes?|paquets?|bouteilles?|sachets?|pots?|packs?|tranches?|sacs?|briques?|tubes?|rouleaux'
export function lireArticles(texte) {
  return String(texte).split(/(?<!\d),|,(?!\d)|[;\n]+|\s(?:et|puis)\s/i).map(x => x.trim().replace(/^(?:et|puis)\s+/i, '').replace(/[.!]+$/, '')).filter(Boolean).map(x => {
    const m = x.match(new RegExp(`^(\\d+(?:[.,]\\d+)?)\\s*(${UNITÉ})?(?=\\s)\\s*(?:de\\s|d['’])?(.+)$`, 'i')), collé = !m && x.match(new RegExp(`^(\\d+)(kg|g|l|cl|ml)\\s+(?:de\\s|d['’])?(.+)$`, 'i')), q = m || collé
    const nom = (q ? q[3] : x).replace(/^(?:du |de la |de l['’]|des |de |d['’]|un peu de |une? |le |la |les |l['’])/i, '').trim()
    return { nom: nom.charAt(0).toUpperCase() + nom.slice(1), qté: q ? `${q[1]}${q[2] ? ` ${q[2]}` : ''}` : '' }
  }).filter(a => a.nom)
}

// Ajoute sans doublon : déjà dans la liste, l'article revient « à acheter » et prend la nouvelle quantité.
export function ajouterArticles(d, articles, ids = articles.map(uid)) {
  const l = d.articles.map(a => ({ ...a }))
  articles.forEach((a, i) => {
    const x = l.find(y => aplatir(y.nom) === aplatir(a.nom))
    if (x) { x.coché = false; if (a.qté) x.qté = a.qté } else l.push({ id: ids[i], nom: a.nom, qté: a.qté || '', rayon: a.rayon || d.habituels.find(h => aplatir(h.nom) === aplatir(a.nom))?.rayon || rayonDe(a.nom), coché: false })
  })
  return { ...d, articles: l }
}
export const cocherArticle = (d, id) => ({ ...d, articles: d.articles.map(a => (a.id === id ? { ...a, coché: !a.coché } : a)) })
// Changer de rayon : retenu pour la prochaine fois.
export const changerRayon = (d, id, rayon) => {
  const a = d.articles.find(x => x.id === id)
  return { ...d, articles: d.articles.map(x => (x.id === id ? { ...x, rayon } : x)), habituels: d.habituels.map(h => (aplatir(h.nom) === aplatir(a?.nom || '') ? { ...h, rayon } : h)) }
}
// Fin des courses : ce qui est coché part de la liste et compte dans les achats habituels.
export function finirCourses(d) {
  const habituels = d.habituels.map(h => ({ ...h }))
  for (const a of d.articles.filter(x => x.coché)) {
    const h = habituels.find(x => aplatir(x.nom) === aplatir(a.nom))
    if (h) { h.fois = (h.fois || 0) + 1; h.rayon = a.rayon } else habituels.push({ id: `h-${a.id}`, nom: a.nom, rayon: a.rayon, fois: 1 })
  }
  return { ...d, articles: d.articles.filter(a => !a.coché), habituels }
}
export const habituelsProposés = (d, max = 14) => d.habituels.filter(h => !d.articles.some(a => aplatir(a.nom) === aplatir(h.nom))).sort((a, b) => (b.fois || 0) - (a.fois || 0) || a.nom.localeCompare(b.nom)).slice(0, max)
export const parRayon = articles => RAYONS.map(([id, nom]) => ({ id, nom, articles: articles.filter(a => (a.rayon || 'autre') === id) })).filter(r => r.articles.length)

// ---------- menus ----------
export const recetteDe = (d, plat) => d.recettes.find(r => aplatir(r.nom) === aplatir(plat || ''))
export function réglerMenu(d, date, plat) {
  const { [date]: _avant, ...reste } = d.menus; void _avant
  return { ...d, menus: plat.trim() ? { ...reste, [date]: plat.trim() } : reste }
}
// Les ingrédients d'un plat sont gardés : ils reviennent la prochaine fois qu'on l'écrit.
export function réglerIngrédients(d, plat, ingrédients, id = uid()) {
  const r = recetteDe(d, plat), t = ingrédients.trim()
  if (!t) return { ...d, recettes: d.recettes.filter(x => x !== r) }
  return { ...d, recettes: r ? d.recettes.map(x => (x === r ? { ...x, ingrédients: t } : x)) : [...d.recettes, { id, nom: plat.trim(), ingrédients: t }] }
}
export const ingrédientsDes = (d, dates) => dates.flatMap(j => { const r = recetteDe(d, d.menus[j]); return r ? lireArticles(r.ingrédients) : [] }).filter((a, i, l) => l.findIndex(b => aplatir(b.nom) === aplatir(a.nom)) === i)

// Examen blanc sur le Set de questions : tirage pondéré par domaine, correction, et cartes à réviser tirées des erreurs.
export const POIDS = { surveillance: 22, fiabilite: 22, deploiement: 22, securite: 16, reseau: 18 }   // guide officiel SOA-C03
export const FORMATS = [
  { id: 'complet', nom: 'Examen complet', questions: 65, minutes: 130 },
  { id: 'court', nom: 'Entraînement court', questions: 20, minutes: 40 },
]
export const SEUIL = 72       // % : repère, l'examen réel demande 720 sur 1000 avec un barème non publié

export const mêmeRéponse = (a = [], b = []) => a.length === b.length && [...a].sort().join('') === [...b].sort().join('')
const mélanger = (l, hasard) => { const r = [...l]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(hasard() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] } return r }

// Combien de questions par domaine, au plus proche des poids, sans dépasser ce qui existe.
export function quotas(total, disponibles, poids = POIDS) {
  const ids = Object.keys(poids).filter(d => disponibles[d]), somme = ids.reduce((n, d) => n + poids[d], 0), q = {}
  for (const d of ids) q[d] = Math.min(disponibles[d], Math.floor((total * poids[d]) / somme))
  const reste = d => (total * poids[d]) / somme - q[d]
  for (let n = Object.values(q).reduce((a, b) => a + b, 0); n < total; n++) {
    const d = ids.filter(x => q[x] < disponibles[x]).sort((a, b) => reste(b) - reste(a))[0]
    if (!d) break
    q[d]++
  }
  return q
}

// Les questions jamais faites d'abord, puis les ratées, puis les réussies. Celles dont la réponse est discutée en dernier :
// un examen ne doit pas se jouer sur elles.
export function tirer(questions, progrès, nombre, hasard = Math.random) {
  const rang = x => (x.doute || x.accord === false ? 3 : !progrès[x.n]?.choix ? 0 : progrès[x.n].juste ? 2 : 1)
  const parDomaine = {}
  for (const x of mélanger(questions, hasard)) (parDomaine[x.domaine] ||= []).push(x)
  const q = quotas(Math.min(nombre, questions.length), Object.fromEntries(Object.entries(parDomaine).map(([d, l]) => [d, l.length])))
  return mélanger(Object.entries(q).flatMap(([d, n]) => parDomaine[d].sort((a, b) => rang(a) - rang(b)).slice(0, n)), hasard).map(x => x.n)
}

// Une question sans réponse compte comme fausse, comme à l'examen.
export function corriger(questions, réponses) {
  const domaines = {}, ratées = []
  let justes = 0
  for (const x of questions) {
    const d = (domaines[x.domaine] ||= { justes: 0, total: 0 }), bon = mêmeRéponse(réponses[x.n], x.réponse)
    d.total++
    if (bon) { d.justes++; justes++ } else ratées.push(x.n)
  }
  return { total: questions.length, justes, pourcent: questions.length ? Math.round((justes / questions.length) * 100) : 0, domaines, ratées }
}

// ---------- erreurs → cartes de Mémoriser ----------
export const PAQUET_ERREURS = 'erreurs-soa-c03'
export const idCarte = n => `erreur-soa-${n}`
const versCarte = q => ({
  recto: `${q.question.trim()}\n\n${q.choix.map(c => `${c.l}. ${c.t}`).join('\n')}`,
  verso: `**${q.réponse.map(l => `${l}. ${q.choix.find(c => c.l === l)?.t || ''}`).join('\n')}**${q.aRetenir ? `\n\n💡 ${q.aRetenir}` : ''}`,
})
// Une carte par question ratée. Ratée de nouveau, la carte existante repart du début au lieu d'être créée deux fois.
export function ajouterErreurs(d, questions, auj) {
  const paquets = d.paquets || [], cartes = d.cartes || [], àFaire = new Map(questions.map(q => [idCarte(q.n), q]))
  const existe = new Set(cartes.map(c => c.id))
  return {
    ...d,
    paquets: paquets.some(p => p.id === PAQUET_ERREURS) ? paquets : [...paquets, { id: PAQUET_ERREURS, nom: 'Erreurs SOA-C03', couleur: '#c98a1b' }],
    cartes: [
      ...cartes.map(c => (àFaire.has(c.id) ? { ...c, niveau: 0, prochaineRevision: auj, fautesConsécutives: (c.fautesConsécutives || 0) + 1 } : c)),
      ...[...àFaire].filter(([id]) => !existe.has(id)).map(([id, q]) => ({ id, paquetId: PAQUET_ERREURS, ...versCarte(q), niveau: 0, prochaineRevision: auj })),
    ],
  }
}

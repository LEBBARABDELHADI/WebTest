import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PROGRAMMES, réglagesParDéfaut, compléter, planifier, préparation, trajectoire, ajouterBlanc, versIcs, tâches, iso, ajouter } from '../../src/lib/certification.js'

const AUJ = new Date(2026, 11, 14) // lundi 14 décembre 2026

test('poids des domaines = 100 % pour chaque programme', () => {
  for (const [id, p] of Object.entries(PROGRAMMES)) assert.equal(p.domaines.reduce((s, d) => s + d.poids, 0), 100, id)
})

test('plan par défaut : tout tient, aucun jour au-dessus de sa capacité, rien le jour de l\'examen', () => {
  const r = réglagesParDéfaut(AUJ)
  const p = planifier(r, AUJ)
  assert.equal(p.débordement.length, 0)
  for (const j of Object.values(p.jours)) {
    const charge = j.tâches.reduce((s, x) => s + x.minutes, 0)
    assert.ok(charge <= j.capacité, `${j.date} : ${charge} > ${j.capacité}`)
  }
  assert.equal(p.jours[r.examen].tâches.length, 0)
  const toutes = Object.values(p.jours).flatMap(j => j.tâches)
  assert.equal(new Set(toutes.map(x => x.id)).size, toutes.length, 'tâche en double')
  assert.equal(new Set(toutes.filter(x => x.type === 'blanc').map(x => x.groupe)).size, 3)
  assert.ok(toutes.some(x => x.type === 'révision'))
  assert.ok(p.stats.margeJours >= 0)
})

test('les séances respectent la durée maximale et les examens blancs sont dans l\'ordre', () => {
  const r = réglagesParDéfaut(AUJ)
  const p = planifier(r, AUJ)
  const toutes = Object.values(p.jours).flatMap(j => j.tâches.map(x => ({ ...x, date: j.date })))
  for (const x of toutes.filter(x => x.type === 'étude' || x.type === 'pratique')) assert.ok(x.minutes <= r.séanceMax, x.id)
  const parties = g => toutes.filter(x => x.groupe === g).map(x => x.date).sort()
  const b = ['blanc-1', 'blanc-2', 'blanc-3'].map(parties)
  assert.ok(b[0].at(-1) < b[1][0] && b[1].at(-1) < b[2][0], JSON.stringify(b))
  const a1 = toutes.find(x => x.id === 'analyse-1').date
  assert.ok(a1 > b[0].at(-1))
  // avec un jour de 3 h, l'examen blanc n'est plus coupé
  const r3 = { ...r, dispo: [200, 45, 45, 45, 45, 0, 120] }
  assert.ok(Object.values(planifier(r3, AUJ).jours).some(j => j.tâches.some(x => x.id === 'blanc-1')))
})

test('une tâche manquée est replanifiée à partir d\'aujourd\'hui', () => {
  const r = réglagesParDéfaut(AUJ)
  const plus10 = ajouter(AUJ, 10)
  const p = planifier(r, plus10)
  for (const j of Object.values(p.jours)) if (j.date < iso(plus10)) assert.equal(j.tâches.filter(x => !x.fait).length, 0, j.date)
})

test('jour indisponible : plus rien ce jour-là ; tâche faite gardée à sa date', () => {
  const r = réglagesParDéfaut(AUJ)
  const p0 = planifier(r, AUJ)
  const premier = p0.jours[iso(AUJ)].tâches[0]
  const r2 = { ...r, indispo: [iso(ajouter(AUJ, 1))], faites: { [premier.id]: { date: iso(AUJ), minutes: premier.minutes, note: 4 } } }
  const p = planifier(r2, AUJ)
  assert.equal(p.jours[iso(ajouter(AUJ, 1))].tâches.length, 0)
  assert.ok(p.jours[iso(AUJ)].tâches.some(x => x.id === premier.id && x.fait))
})

test('pas assez de temps : débordement et conseil chiffré', () => {
  const r = { ...réglagesParDéfaut(AUJ), examen: iso(ajouter(AUJ, 20)) }
  const p = planifier(r, AUJ)
  assert.ok(p.débordement.length > 0)
  const t = trajectoire(r, p, AUJ)
  assert.equal(t.état, 'retard')
  assert.match(t.conseils[0], /Il manque/)
})

test('examen blanc faible : rattrapage créé et placé en priorité', () => {
  const r = ajouterBlanc(réglagesParDéfaut(AUJ), { date: iso(AUJ), score: 640, domaines: { d1: 80, d2: 55, d3: 72, d4: 60, d5: 90, d6: 75 } })
  assert.deepEqual(r.remédiations.map(x => x.domaine), ['d2', 'd4'])
  const p = planifier(r, AUJ)
  const remed = Object.values(p.jours).flatMap(j => j.tâches.map(x => ({ ...x, date: j.date }))).filter(x => x.type === 'remédiation')
  assert.equal(remed.length, 2)
  assert.ok(remed.every(x => x.date <= iso(ajouter(AUJ, 3))))
  const prep = préparation(r, p)
  assert.equal(prep.faible.id, 'd2')
})

test('confiance basse : le domaine passe en tête de l\'entrelacement', () => {
  const r = { ...réglagesParDéfaut(AUJ), confiance: { d4: 1 } }
  assert.equal(tâches(r).étude[0].domaine, 'd4')
})

test('export iCalendar valide', () => {
  const r = réglagesParDéfaut(AUJ)
  const ics = versIcs(r, planifier(r, AUJ))
  assert.match(ics, /^BEGIN:VCALENDAR\r\n/)
  assert.match(ics, /END:VCALENDAR\r\n$/)
  assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, (ics.match(/END:VEVENT/g) || []).length)
  assert.match(ics, /DTSTART:20261214T193000/)
  assert.match(ics, /Examen DOP-C02/)
})

test('compléter tolère des données vides ou partielles', () => {
  const r = compléter({ cert: 'cka', dispo: [1, 2] }, AUJ)
  assert.equal(r.cert, 'cka'); assert.equal(r.dispo.length, 7)
  const p = planifier(r, AUJ)
  assert.ok(Object.keys(p.jours).length > 0)
})

test('date conseillée : plus courte pour Terraform que pour DOP-C02, et le plan y tient', async () => {
  const { dateConseillée } = await import('../../src/lib/certification.js')
  const dop = dateConseillée(réglagesParDéfaut(AUJ, 'aws-dop'), AUJ), tf = dateConseillée(réglagesParDéfaut(AUJ, 'terraform'), AUJ)
  assert.ok(tf < dop, `${tf} ${dop}`)
  assert.equal(planifier({ ...réglagesParDéfaut(AUJ), examen: dop }, AUJ).débordement.length, 0)
})

const AWS = 'aws-cloudops'

test('CloudOps : le parcours reprend les 37 formations du Learning Plan Skill Builder (85 h 10, 17 cours, 20 labs)', () => {
  const prog = PROGRAMMES[AWS]
  assert.equal(prog.code, 'SOA-C03')
  assert.deepEqual({ ...prog.examen }, { minutes: 130, questions: 65, réussite: '720 / 1000', échelle: 1000 })
  assert.deepEqual(prog.domaines.map(d => d.poids), [22, 22, 22, 16, 18])
  const sujets = prog.domaines.flatMap(d => d.sujets)
  const sb = sujets.filter(x => x.sb)
  assert.equal(sb.length, 37)
  assert.equal(sb.filter(x => !x.pratique).length, 17)
  assert.equal(sb.filter(x => x.pratique).length, 20)
  assert.equal(sb.reduce((n, x) => n + x.minutes, 0), 85 * 60 + 10)
  // l'étape 1 (2 sujets) et l'étape 3 (5 revues + 5 pratiques) complètent les 37 formations
  assert.equal(sujets.filter(x => /^Étape/.test(x.titre)).length, 12)
  // chaque sujet est dans l'ordre, une seule fois, et les formations suivent l'ordre de la page Skill Builder
  const ids = sujets.map(x => x.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual([...prog.ordre].sort(), [...ids].sort())
  assert.deepEqual(prog.ordre.slice(0, 8), ['guide', 'qs', 'apercu', 'intro', 'acces', 'lab-iam', 'monitoring', 'lab-anomalie'])
  assert.deepEqual(prog.ordre.slice(-11, -9), ['lab-ops', 'rev1'])
  // les 3 labs terminés dans Skill Builder sont des acquis par défaut
  assert.deepEqual(Object.keys(réglagesParDéfaut(AUJ, AWS).acquis).sort(), ['lab-anomalie', 'lab-iac', 'lab-iam'])
  assert.deepEqual(réglagesParDéfaut(AUJ, 'cka').acquis, {})
})

test('CloudOps : 1 h par jour, séances de 45 min (cours) ou 1 h (lab), jamais plus d\'1 h un jour', async () => {
  const { UNE_HEURE_PAR_JOUR } = await import('../../src/lib/certification.js')
  const r0 = réglagesParDéfaut(AUJ, AWS)
  assert.deepEqual(r0.dispo, UNE_HEURE_PAR_JOUR)
  assert.equal(r0.séanceMax, 45)
  r0.dispo[0] = 0
  assert.equal(PROGRAMMES[AWS].dispo[0], 60, 'les réglages ne modifient pas le programme')
  assert.deepEqual(réglagesParDéfaut(AUJ, 'aws-dop').dispo, [90, 45, 45, 45, 45, 0, 120])
  assert.equal(réglagesParDéfaut(AUJ, 'cka').séanceMax, 40)
  const t = tâches(réglagesParDéfaut(AUJ, AWS))
  const labs = t.étude.filter(x => x.type === 'pratique'), cours = t.étude.filter(x => x.type === 'étude')
  assert.ok(labs.every(x => x.minutes <= 60) && cours.every(x => x.minutes <= 45))
  assert.ok(labs.some(x => x.minutes === 60), 'un lab d\'1 h tient en une séance')
  // un lab de 3 h (Peering / Transit Gateway) : 3 séances d'1 h ; un lab de 2 h : 2 séances
  assert.equal(t.étude.filter(x => x.sujet === 'lab-peering').length, 3)
  assert.equal(t.étude.filter(x => x.sujet === 'lab-aurora').length, 2)
  // les acquis sont sautés
  assert.ok(!t.étude.some(x => ['lab-iam', 'lab-anomalie', 'lab-iac'].includes(x.sujet)))
  // pas de révision espacée pour les étapes 1 et 3
  assert.ok(t.étude.filter(x => /^o\d-(guide|qs|rev\d|prat\d)-/.test(x.id)).every(x => !x.révision))
})

test('CloudOps : le plan tient à la date conseillée, dans l\'ordre de Skill Builder, practice exam après les révisions', async () => {
  const { dateConseillée, semaines } = await import('../../src/lib/certification.js')
  const r0 = réglagesParDéfaut(AUJ, AWS)
  const examen = dateConseillée(r0, AUJ)
  const nbSemaines = Math.round((new Date(`${examen}T12:00:00`) - AUJ) / 864e5 / 7)
  assert.ok(nbSemaines >= 16 && nbSemaines <= 26, `${examen} (${nbSemaines} semaines)`)
  const r = { ...r0, examen }
  const p = planifier(r, AUJ)
  assert.equal(p.débordement.length, 0)
  const parJour = Object.values(p.jours)
  for (const j of parJour) assert.ok(j.tâches.reduce((s, x) => s + x.minutes, 0) <= 60, j.date)
  const toutes = parJour.flatMap(j => j.tâches.map(x => ({ ...x, date: j.date })))
  // tout ce qui n'est pas acquis est planifié
  const prévus = tâches(r).étude
  assert.equal(toutes.filter(x => x.type === 'étude' || x.type === 'pratique').length, prévus.length)
  // l'ordre de Skill Builder est respecté : la 1re séance de chaque sujet suit celle du sujet précédent
  const premièreDate = id => toutes.filter(x => x.sujet === id).map(x => x.date).sort()[0]
  const suivis = PROGRAMMES[AWS].ordre.filter(id => premièreDate(id))
  for (let i = 1; i < suivis.length; i++) assert.ok(premièreDate(suivis[i - 1]) <= premièreDate(suivis[i]), `${suivis[i - 1]} → ${suivis[i]}`)
  // 3 examens, chacun en 3 parties (130 min ne tiennent pas dans un jour d'1 h)
  assert.deepEqual([1, 2, 3].map(k => toutes.filter(x => x.groupe === `blanc-${k}`).length), [3, 3, 3])
  // le Pretest (diagnostic) vient tôt ; l'Official Practice Exam après la dernière révision de domaine, puis son analyse
  const dernierPrat = toutes.filter(x => x.sujet === 'prat5').map(x => x.date).sort().at(-1)
  const pretest = toutes.filter(x => x.groupe === 'blanc-1').map(x => x.date).sort()
  const practice = toutes.filter(x => x.groupe === 'blanc-3').map(x => x.date).sort()
  assert.ok(pretest[0] <= iso(ajouter(AUJ, 12)), `pretest ${pretest[0]}`)
  assert.ok(practice[0] > dernierPrat, `practice ${practice[0]} après ${dernierPrat}`)
  assert.ok(toutes.find(x => x.id === 'analyse-3').date > practice.at(-1))
  assert.ok(practice.at(-1) < examen)
  // aperçu semaine par semaine
  const l = semaines(p)
  assert.ok(l.at(-1).examen)
  assert.equal(l.reduce((n, s) => n + s.minutes, 0), toutes.reduce((n, x) => n + x.minutes, 0))
  for (const k of [1, 2, 3]) {
    const morceaux = l.flatMap(s => s.blancs).filter(b => b.n === k)
    assert.deepEqual(morceaux.flatMap(b => b.parties), [1, 2, 3], `blanc ${k}`)
    assert.ok(morceaux.every(b => b.total === 3 && b.nom))
  }
  assert.equal(l[0].premier, iso(AUJ))
})

test('acquis : ils sortent du plan et comptent comme étudiés dans la préparation', () => {
  const r = { ...réglagesParDéfaut(AUJ, AWS), examen: iso(ajouter(AUJ, 200)) }
  const avant = planifier(r, AUJ).stats.totalPrévu
  const plus = planifier({ ...r, acquis: { ...r.acquis, monitoring: true } }, AUJ)
  assert.equal(avant - plus.stats.totalPrévu, 420 + 2 * 15, 'le cours Monitoring (7 h) sort du plan, avec ses 2 révisions de 15 min')
  assert.ok(!Object.values(plus.jours).flatMap(j => j.tâches).some(x => x.sujet === 'monitoring' || x.id.startsWith('rev-o1-monitoring')))
  const tous = planifier({ ...r, acquis: Object.fromEntries(PROGRAMMES[AWS].domaines.flatMap(d => d.sujets).map(x => [x.id, true])) }, AUJ)
  assert.equal(tous.stats.resteMin, tâches({ ...r, acquis: {} }).blancs.reduce((n, x) => n + x.minutes, 0) + tâches({ ...r, acquis: {} }).analyses.reduce((n, x) => n + x.minutes, 0) + 75, 'il ne reste que les examens, leurs analyses et la révision finale')
  const prép = préparation({ ...r, acquis: { monitoring: true } }, planifier(r, AUJ))
  const d1 = prép.parDomaine.find(d => d.id === 'o1')
  assert.equal(d1.fait, 420)
  assert.ok(d1.progrès > 0)
})

test('diagnostic de départ : pas de rattrapage ; un examen blanc faible en crée toujours', () => {
  const r = réglagesParDéfaut(AUJ, AWS)
  const a = ajouterBlanc(r, { date: '2026-12-20', score: 300, diagnostic: true, domaines: { o1: 30, o2: 40, o3: 50 } })
  assert.deepEqual(a.remédiations, [])
  assert.equal(a.blancs.length, 1)
  const b = ajouterBlanc(r, { date: '2026-12-20', score: 300, domaines: { o1: 30, o2: 40, o3: 90 } })
  assert.equal(b.remédiations.length, 2)
})

test('révision espacée : après la dernière séance d\'un sujet découpé', () => {
  const r = { ...réglagesParDéfaut(AUJ, 'cka'), examen: iso(ajouter(AUJ, 120)) }
  const p = planifier(r, AUJ)
  const toutes = Object.values(p.jours).flatMap(j => j.tâches.map(x => ({ ...x, date: j.date })))
  const découpés = tâches(r).étude.filter(x => x.type === 'étude' && x.dernière && !x.id.endsWith('-1'))
  assert.ok(découpés.length > 0)
  const x = découpés[0], rév = toutes.find(t => t.id === `rev-${x.id}-1`)
  assert.ok(rév, `révision de ${x.id}`)
  assert.ok(rév.date > toutes.find(t => t.id === x.id).date)
  assert.ok(!toutes.some(t => t.id === `rev-${x.id.replace(/-\d+$/, '-1')}-1`), 'pas de révision accrochée à la première séance')
})

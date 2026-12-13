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

test('CloudOps (SOA-C03) : 1 h par jour, séances de 45 min, format et domaines du guide officiel', async () => {
  const { UNE_HEURE_PAR_JOUR } = await import('../../src/lib/certification.js')
  const prog = PROGRAMMES['aws-soa']
  assert.equal(prog.code, 'SOA-C03')
  assert.deepEqual({ ...prog.examen }, { minutes: 130, questions: 65, réussite: '720 / 1000', échelle: 1000 })
  assert.deepEqual(prog.domaines.map(d => d.poids), [22, 22, 22, 16, 18])
  const r = réglagesParDéfaut(AUJ, 'aws-soa')
  assert.deepEqual(r.dispo, UNE_HEURE_PAR_JOUR)
  assert.equal(r.séanceMax, 45)
  r.dispo[0] = 0
  assert.equal(PROGRAMMES['aws-soa'].dispo[0], 60, 'les réglages ne modifient pas le programme')
  // les autres programmes gardent leurs réglages par défaut
  assert.deepEqual(réglagesParDéfaut(AUJ, 'aws-dop').dispo, [90, 45, 45, 45, 45, 0, 120])
  assert.equal(réglagesParDéfaut(AUJ, 'cka').séanceMax, 40)
})

test('CloudOps : le plan à 1 h par jour tient à la date conseillée, jamais plus d\'1 h un jour', async () => {
  const { dateConseillée, semaines } = await import('../../src/lib/certification.js')
  const r0 = réglagesParDéfaut(AUJ, 'aws-soa')
  const examen = dateConseillée(r0, AUJ)
  const nbSemaines = Math.round((new Date(`${examen}T12:00:00`) - AUJ) / 864e5 / 7)
  assert.ok(nbSemaines >= 8 && nbSemaines <= 16, `${examen} (${nbSemaines} semaines)`)
  const r = { ...r0, examen }
  const p = planifier(r, AUJ)
  assert.equal(p.débordement.length, 0)
  const toutes = Object.values(p.jours).flatMap(j => j.tâches)
  for (const j of Object.values(p.jours)) assert.ok(j.tâches.reduce((s, x) => s + x.minutes, 0) <= 60, j.date)
  for (const x of toutes.filter(x => x.type === 'étude' || x.type === 'pratique')) assert.ok(x.minutes <= 45, x.id)
  // tous les sujets du programme sont planifiés, et chacun en entier
  const prévus = tâches(r).étude
  assert.equal(toutes.filter(x => x.type === 'étude' || x.type === 'pratique').length, prévus.length)
  // 130 min ne tiennent pas dans une journée d'1 h : chaque examen blanc est coupé en 3 parties
  assert.deepEqual([1, 2, 3].map(k => toutes.filter(x => x.groupe === `blanc-${k}`).length), [3, 3, 3])
  // aperçu semaine par semaine : chaque sujet apparaît, l'examen est dans la dernière semaine
  const l = semaines(p)
  const vus = new Set(l.flatMap(s => s.sujets.map(x => `${x.domaine}-${x.sujet}`)))
  for (const d of PROGRAMMES['aws-soa'].domaines) for (const s of d.sujets) assert.ok(vus.has(`${d.id}-${s.id}`), `${d.id}-${s.id}`)
  assert.ok(l.at(-1).examen)
  assert.equal(l.reduce((n, s) => n + s.minutes, 0), toutes.reduce((n, x) => n + x.minutes, 0))
  assert.ok(l.flatMap(s => s.sujets).every(x => !/\(\d+\/\d+\)$/.test(x.titre)))
  // examens blancs : chaque partie est comptée une fois, dans sa semaine, même à cheval sur deux semaines
  for (const k of [1, 2, 3]) {
    const morceaux = l.flatMap(s => s.blancs).filter(b => b.n === k)
    assert.deepEqual(morceaux.flatMap(b => b.parties), [1, 2, 3], `blanc ${k}`)
    assert.ok(morceaux.every(b => b.total === 3))
  }
  assert.equal(l[0].premier, iso(AUJ))
})

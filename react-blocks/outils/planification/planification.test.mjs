import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HORIZONS, MODES, SUGGESTIONS, DURÉES, nouvelleTâche, compléter, poidsDuMode, valeur, horizonDominant, urgence, score, classer, raison, planSemaines, répartition, résumé } from '../../src/lib/planification.js'

const AUJ = '2026-12-21'
const t = (titre, minutes, court, moyen, long, plus = {}) => nouvelleTâche({ titre, minutes, court, moyen, long, ...plus })
const mode = id => poidsDuMode(id)

test('la valeur est pondérée par l\'horizon qui compte', () => {
  const examen = t('examen', 60, 3, 0, 0), carrière = t('carrière', 60, 0, 0, 3)
  assert.equal(valeur(examen, mode('court')), 3 * 5 / 6)
  assert.ok(valeur(examen, mode('court')) > valeur(carrière, mode('court')))
  assert.ok(valeur(carrière, mode('long')) > valeur(examen, mode('long')))
  assert.equal(valeur(examen, { court: 0, moyen: 0, long: 0 }), 0, 'poids tous nuls : pas de division par zéro')
})

test('le mode change le classement : court terme met l\'examen devant, long terme la carrière', () => {
  const l = [t('Passer le pretest', 60, 3, 1, 0), t('Projet portfolio', 60, 1, 3, 3), t('Cours CKA', 60, 0, 2, 3)]
  assert.equal(classer(l, mode('court'), AUJ)[0].titre, 'Passer le pretest')
  assert.equal(classer(l, mode('long'), AUJ)[0].titre, 'Projet portfolio')
  assert.equal(classer(l, mode('long'), AUJ).at(-1).titre, 'Passer le pretest')
  assert.equal(classer(l, mode('moyen'), AUJ)[0].titre, 'Projet portfolio')
})

test('à rapport égal, la petite tâche passe devant la grosse, sans l\'écraser', () => {
  const petite = t('petite', 60, 2, 2, 2), grosse = t('grosse', 600, 2, 2, 2)
  const p = mode('équilibré')
  assert.ok(score(petite, p, AUJ) > score(grosse, p, AUJ))
  assert.ok(score(grosse, p, AUJ) > 0)
  // une grosse tâche très rentable reste devant une petite qui rapporte peu
  assert.ok(score(t('énorme', 600, 3, 3, 3), p, AUJ) > score(t('mince', 30, 1, 0, 0), p, AUJ))
})

test('l\'urgence ajoute des points, une tâche en retard passe devant', () => {
  assert.equal(urgence(t('x', 60, 1, 1, 1), AUJ).points, 0)
  assert.equal(urgence(t('x', 60, 1, 1, 1, { échéance: '2026-12-30' }), AUJ).points, 6)
  assert.equal(urgence(t('x', 60, 1, 1, 1, { échéance: '2026-12-26' }), AUJ).points, 12)
  assert.equal(urgence(t('x', 60, 1, 1, 1, { échéance: '2026-12-23' }), AUJ).points, 20)
  assert.equal(urgence(t('x', 60, 1, 1, 1, { échéance: '2026-12-19' }), AUJ).texte, 'en retard de 2 j')
  assert.equal(urgence(t('x', 60, 1, 1, 1, { échéance: AUJ }), AUJ).texte, 'pour aujourd\'hui')
  // à notes égales, celle qui est en retard passe devant
  const l = classer([t('à l\'heure', 60, 2, 1, 1), t('en retard', 60, 2, 1, 1, { échéance: '2026-12-10' })], mode('équilibré'), AUJ)
  assert.equal(l[0].titre, 'en retard')
  // et l'urgence peut faire passer une tâche moyenne devant une tâche un peu plus rentable
  const m = classer([t('plus rentable', 60, 2, 1, 1), t('moins rentable mais urgente', 60, 1, 1, 0, { échéance: '2026-12-22' })], mode('équilibré'), AUJ)
  assert.equal(m[0].titre, 'moins rentable mais urgente')
})

test('horizon dominant : celui qui rapporte le plus avec les poids du mode ; à égalité le plus proche', () => {
  assert.equal(horizonDominant(t('a', 60, 1, 3, 2), mode('équilibré')), 'moyen')
  assert.equal(horizonDominant(t('b', 60, 1, 3, 2), mode('court')), 'court', 'poids 5 × note 1 > poids 1 × note 3')
  assert.equal(horizonDominant(t('c', 60, 2, 2, 2), mode('long')), 'long')
  assert.equal(horizonDominant(t('d', 60, 0, 0, 0), mode('court')), 'court', 'aucune note : horizon le plus proche')
})

test('les tâches faites sortent du classement ; la raison est lisible', () => {
  const l = classer([t('a', 60, 3, 0, 0), t('b', 60, 3, 0, 0, { fait: AUJ })], mode('court'), AUJ)
  assert.equal(l.length, 1)
  assert.match(raison(l[0]), /rapporte énormément à court terme · 1 h/)
  const r = classer([t('c', 90, 1, 1, 0, { échéance: '2026-12-22' })], mode('court'), AUJ)[0]
  assert.match(raison(r), /pour demain/)
})

test('semaines : remplies dans l\'ordre, une grosse tâche déborde, le reste va « plus tard »', () => {
  const l = classer([t('A', 120, 3, 3, 3), t('B', 300, 2, 2, 2), t('C', 600, 1, 1, 1), t('D', 60, 0, 0, 1)], mode('équilibré'), AUJ)
  const p = planSemaines(l, 5, 2)
  assert.equal(p.capacité, 300)
  assert.ok(p.semaines.every(s => s.minutes <= 300))
  const planifié = p.semaines.reduce((n, s) => n + s.minutes, 0)
  const restant = p.plusTard.reduce((n, x) => n + x.minutes, 0)
  assert.equal(planifié + restant, 120 + 300 + 600 + 60, 'rien ne se perd')
  assert.equal(planifié, 600, '2 semaines de 5 h pleines')
  const b = p.semaines.flatMap(s => s.tâches).filter(x => x.id === l.find(y => y.titre === 'B').id)
  assert.ok(b.length >= 1 && b.reduce((n, x) => n + x.minutes, 0) <= 300)
  assert.ok(p.semaines.flatMap(s => s.tâches).filter(x => x.début).length >= 2)
  assert.deepEqual(Object.keys(répartition(p.semaines)), ['court', 'moyen', 'long'])
  assert.equal(Object.values(répartition(p.semaines)).reduce((a, b) => a + b, 0), planifié)
})

test('compléter tolère les données vides, partielles ou mal formées', () => {
  assert.deepEqual(compléter(undefined).tâches, [])
  const d = compléter({ tâches: [{ id: '1', titre: 'x', minutes: 'abc', court: 9, moyen: -2 }, null, { titre: 'sans id' }], mode: 'inconnu', poids: { court: 99 }, heuresSemaine: 8 })
  assert.equal(d.tâches.length, 1)
  assert.deepEqual([d.tâches[0].minutes, d.tâches[0].court, d.tâches[0].moyen, d.tâches[0].long], [60, 3, 0, 0])
  assert.equal(d.mode, 'équilibré'); assert.equal(d.poids.court, 5); assert.equal(d.heuresSemaine, 7)
  assert.deepEqual(compléter({ mode: 'long' }).poids, mode('long'))
})

test('suggestions : identifiants uniques, notes de 0 à 3, durées raisonnables, chaque horizon représenté', () => {
  assert.equal(new Set(SUGGESTIONS.map(s => s.modèle)).size, SUGGESTIONS.length)
  for (const s of SUGGESTIONS) {
    assert.ok(s.titre && ['examen', 'cours', 'pratique', 'carrière'].includes(s.cat), s.modèle)
    for (const h of HORIZONS) assert.ok(Number.isInteger(s[h.id]) && s[h.id] >= 0 && s[h.id] <= 3, `${s.modèle} ${h.id}`)
    assert.ok(s.minutes >= 15 && s.minutes <= 3000, s.modèle)
    assert.ok(DURÉES.includes(s.minutes) || s.minutes % 5 === 0)
  }
  for (const h of HORIZONS) assert.ok(SUGGESTIONS.some(s => horizonDominant({ ...s }, mode('équilibré')) === h.id), h.id)
  // avec les suggestions seules, le mode court terme commence par l'examen, le mode long terme par la pratique ou la carrière
  const l = SUGGESTIONS.map(s => nouvelleTâche(s))
  assert.ok(['examen', 'cours'].includes(classer(l, mode('court'), AUJ)[0].cat))
  assert.ok(['pratique', 'carrière', 'cours'].includes(classer(l, mode('long'), AUJ)[0].cat))
  assert.notEqual(classer(l, mode('court'), AUJ)[0].id, classer(l, mode('long'), AUJ)[0].id)
})

test('résumé pour l\'accueil', () => {
  const r = résumé({ tâches: [{ id: '1', titre: 'Pretest', court: 3, minutes: 60 }, { id: '2', titre: 'Fini', fait: AUJ, court: 3 }], mode: 'court' })
  assert.deepEqual({ ...r }, { restantes: 1, premier: 'Pretest', horizon: 'court', faites: 1 })
  assert.equal(résumé(undefined).restantes, 0)
  assert.equal(MODES.length, 4)
})

// Tests de la progression de « Tarzan » (node --test) : migration de la sauvegarde, pourcentages, déblocages, secret à 100 %.
import test from 'node:test'
import assert from 'node:assert/strict'
import { migrer, appliquerFin, pourcentage, pourcentageTotal, débloqué, séquenceDébloquée, séquenceOuverte, secretDébloqué, étoilesTotal, CRITÈRES, profilVide } from '../../src/lib/tarzan/progression.js'
import { NIVEAUX, ID } from '../../src/lib/tarzan/niveaux.js'
import { SÉQUENCES, ORDRE_CINÉMA, duréeSéquence } from '../../src/lib/tarzan/sequences.js'

const bilan = (id, o = {}) => ({ statut: 'gagné', score: 1000, lettres: 63, croquis: 15, nbLettres: 6, nbCroquis: 4, croquisTot: 4, bananes: 30, pièces: 30, diff: 1, temps: 3000, étoiles: 3, morts: 0, ennemis: 2, niveau: ID(id),
  critères: { terminé: true, lettres: true, croquis: true, secrets: true, pièces: true }, ...o })

test('migration : une sauvegarde indexée par numéro (version 1) garde toute la progression', () => {
  const v1 = { version: 1, diff: 2, pièces: 77, meilleur: 4200, succès: { premier: '2026-11-01' },
    niveaux: { 0: { étoiles: 3, meilleur: 2500, temps: 4000, crit: { terminé: true, lettres: true, croquis: true } }, 1: { étoiles: 1, meilleur: 900, crit: { terminé: true } }, 2: { étoiles: 2, meilleur: 1500, crit: { terminé: true, lettres: true } },
      5: { étoiles: 1, meilleur: 700, crit: { terminé: true } }, 7: { étoiles: 1, meilleur: 300, crit: { terminé: true, croquis: true } } } }
  const p = migrer(v1)
  assert.equal(p.version, 2); assert.equal(p.diff, 2); assert.equal(p.pièces, 77); assert.deepEqual(p.succès, { premier: '2026-11-01' })
  assert.equal(p.niveaux.jungle.étoiles, 3); assert.equal(p.niveaux.singe.meilleur, 900)
  assert.equal(p.niveaux.gorge.crit.lettres, true, 'l\'ancien niveau 3 (panthère) est devenu « gorge »')
  assert.equal(p.niveaux.chasseurs.étoiles, 1, 'l\'ancien niveau 6 est devenu « chasseurs »'); assert.equal(p.niveaux.bonus.crit.croquis, true)
  assert.ok(p.vus.jungle && p.vus.gorge && !p.vus.nage, 'les niveaux déjà terminés ont été vus')
  assert.equal(Object.keys(p.niveaux).some(k => /^\d+$/.test(k)), false)
  assert.deepEqual(migrer(p), p, 'idempotente')
  assert.deepEqual(migrer(null), profilVide()); assert.deepEqual(migrer('abc'), profilVide())
})

test('déblocage : niveaux dans l\'ordre, le bonus avec un croquis complet', () => {
  let n = {}
  assert.equal(débloqué(n, 0), true); assert.equal(débloqué(n, 1), false)
  n = { jungle: { étoiles: 1 } }; assert.equal(débloqué(n, 1), true); assert.equal(débloqué(n, 2), false)
  const dernier = NIVEAUX.length - 1; assert.ok(NIVEAUX[dernier].bonus)
  assert.equal(débloqué(n, dernier), false); n.jungle.crit = { croquis: true }; assert.equal(débloqué(n, dernier), true)
  assert.equal(débloqué(n, 99), false)
  // un niveau déjà joué reste ouvert même si le niveau précédent (nouveau) n'est pas terminé
  const vieux = migrer({ version: 1, niveaux: { 0: { étoiles: 3, crit: { terminé: true } }, 1: { étoiles: 1, crit: { terminé: true } }, 2: { étoiles: 1, crit: { terminé: true } }, 3: { étoiles: 1, crit: { terminé: true } } } }).niveaux
  assert.equal(débloqué(vieux, ID('tantor')), true, 'nouveau niveau ouvert (singe terminé)'); assert.equal(débloqué(vieux, ID('ruée')), true, 'ruée déjà jouée : ouverte malgré Tantor non terminé')
  assert.equal(débloqué(vieux, ID('gorge')), true); assert.equal(débloqué(vieux, ID('nage')), true, 'la gorge est terminée : la nage s\'ouvre'); assert.equal(débloqué(vieux, ID('marais')), false, 'la nage n\'a jamais été jouée')
})

test('fin de partie : critères cumulés, record, succès, séquence débloquée par les 6 lettres', () => {
  let p = profilVide()
  p = appliquerFin(p, bilan('jungle', { étoiles: 1, nbLettres: 3, critères: { terminé: true, lettres: false, croquis: false, secrets: true, pièces: false } }), '2026-11-29')
  assert.equal(p.niveaux.jungle.étoiles, 1); assert.equal(pourcentage(p.niveaux.jungle), 40); assert.equal(séquenceDébloquée(p.niveaux.jungle), false)
  assert.ok(p.succès.premier && !p.succès.mot); assert.ok(p.vus.jungle)
  p = appliquerFin(p, bilan('jungle', { score: 800, critères: { terminé: true, lettres: true, croquis: false, secrets: false, pièces: true } }), '2026-11-30')
  assert.equal(p.niveaux.jungle.meilleur, 1000, 'le record n\'est pas écrasé'); assert.equal(pourcentage(p.niveaux.jungle), 80, 'les critères se cumulent d\'une partie à l\'autre')
  assert.equal(séquenceDébloquée(p.niveaux.jungle), true); assert.ok(p.succès.mot && p.succès.parfait)
  const perdu = appliquerFin(p, bilan('jungle', { statut: 'perdu', étoiles: 0, critères: { terminé: false, lettres: true, croquis: true, secrets: true, pièces: true } }), '2026-12-01')
  assert.equal(perdu.niveaux.jungle.étoiles, 1 + 2, 'une partie perdue ne retire rien'); assert.equal(pourcentage(perdu.niveaux.jungle), 80, 'et ne valide aucun critère')
  const l = appliquerFin(profilVide(), bilan('captifs'), '2026-12-02'); assert.ok(l.succès.captifs)
})

test('100 % : tous les critères de tous les niveaux débloquent le secret et le succès', () => {
  let p = profilVide()
  assert.equal(pourcentageTotal(p.niveaux), 0)
  for (const n of NIVEAUX.slice(0, -1)) p = appliquerFin(p, bilan(n.id), '2026-12-03')
  assert.ok(!p.secret && !secretDébloqué(p.niveaux)); assert.ok(p.succès.maître, 'toutes les étoiles')
  assert.ok(pourcentageTotal(p.niveaux) > 90 && pourcentageTotal(p.niveaux) < 100)
  p = appliquerFin(p, bilan('bonus'), '2026-12-04')
  assert.equal(pourcentageTotal(p.niveaux), 100); assert.ok(p.secret && p.succès.cent)
  assert.equal(CRITÈRES.length, 5)
})

test('cinéma : une séquence par niveau + fin + secret, déblocage par les 6 lettres', () => {
  for (const n of NIVEAUX) assert.ok(SÉQUENCES[n.id], `séquence manquante pour ${n.id}`)
  assert.ok(SÉQUENCES.fin && SÉQUENCES.secret); assert.equal(ORDRE_CINÉMA.length, NIVEAUX.length + 2); assert.equal(new Set(ORDRE_CINÉMA).size, ORDRE_CINÉMA.length)
  for (const [id, sq] of Object.entries(SÉQUENCES)) {
    assert.ok(sq.titre && sq.plans.length >= 2 && duréeSéquence(id) > 6 && duréeSéquence(id) < 30, `${id} : durée ${duréeSéquence(id)} s`)
    for (const p of sq.plans) {
      assert.ok(p.d >= 2.5 && p.d <= 5 && p.cam.length >= 6 && p.t && p.t.length < 125, `${id} : plan trop court, trop long ou texte trop long (${p.t?.length})`)
      for (const [qui, K] of Object.entries(p.a)) assert.ok(sq.acteurs[qui], `${id} : acteur « ${qui} » non déclaré`)
    }
    for (const [qui, spec] of Object.entries(sq.acteurs)) assert.ok(sq.plans.some(p => p.a[qui]), `${id} : acteur « ${qui} » jamais utilisé`)
  }
  const p = migrer({ version: 1, niveaux: { 0: { étoiles: 3, crit: { terminé: true, lettres: true } }, 1: { étoiles: 1, crit: { terminé: true } } } })
  assert.equal(séquenceOuverte(p, 'jungle'), true); assert.equal(séquenceOuverte(p, 'singe'), false); assert.equal(séquenceOuverte(p, 'fin'), false); assert.equal(séquenceOuverte(p, 'secret'), false)
  const q = appliquerFin(profilVide(), { statut: 'gagné', score: 1, lettres: 63, croquis: 0, nbLettres: 6, nbCroquis: 0, croquisTot: 4, bananes: 0, pièces: 0, diff: 1, temps: 1, étoiles: 2, morts: 0, ennemis: 0, niveau: ID('clayton'), critères: { terminé: true, lettres: true, croquis: false, secrets: false, pièces: false } }, '2026-12-05')
  assert.equal(séquenceOuverte(q, 'fin'), true, 'la fin s\'ouvre après Clayton'); assert.equal(séquenceOuverte(q, 'clayton'), true)
})

test('étoiles totales : les niveaux d\'histoire seulement (le bonus ne compte pas), sauvegarde absente ou abîmée sans erreur', () => {
  assert.equal(étoilesTotal(undefined), 0); assert.equal(étoilesTotal({}), 0)
  assert.equal(étoilesTotal({ jungle: { étoiles: 3 }, tantor: { étoiles: 2 }, bonus: { étoiles: 3 }, inconnu: { étoiles: 1 }, vide: null }), 6)
  assert.equal(étoilesTotal(migrer({ version: 1, niveaux: { 0: { étoiles: 3 }, 7: { étoiles: 3 } } }).niveaux), 3, 'l\'ancien niveau bonus (numéro 7) ne compte pas')
})

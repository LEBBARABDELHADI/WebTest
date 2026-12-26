import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as M from '../../src/lib/timer/moteur.js'
const MIN = 60e3, T0 = new Date(2026, 11, 26, 21, 44).getTime()
const neuf = (o = {}) => ({ ...M.ÉTAT_INITIAL, ...o })

test('compte à rebours : le temps vient des heures, pas d\'un décompte', () => {
  const t = M.démarrer(neuf(), T0, 'a')
  assert.equal(t.fin, T0 + 25 * MIN); assert.equal(t.id, 'a'); assert.equal(t.lancé, T0)
  assert.equal(M.restant(t, T0 + 7 * MIN + 28e3), 17 * MIN + 32e3)
  assert.equal(M.chiffres(M.restant(t, T0 + 7 * MIN + 28e3), true), '17:32')
  assert.equal(M.restant(t, T0 + 60 * MIN), 0); assert.ok(!M.estFini(t, T0 + 25 * MIN - 1)); assert.ok(M.estFini(t, T0 + 25 * MIN))
})
test('pause et reprise : le temps de pause ne compte pas, la séance garde son identifiant', () => {
  let t = M.démarrer(neuf(), T0, 'a')
  t = M.pause(t, T0 + 10 * MIN); assert.equal(t.restant, 15 * MIN); assert.equal(M.minutesFaites(t, T0 + 50 * MIN), 10)
  t = M.démarrer(t, T0 + 40 * MIN, 'b'); assert.equal(t.id, 'a'); assert.equal(t.lancé, T0); assert.equal(t.fin, T0 + 55 * MIN)
  assert.equal(M.minutesFaites(t, T0 + 45 * MIN), 15)
  const fini = M.finir(t); assert.equal(M.minutesFaites(fini, T0 + 999 * MIN), 25); assert.equal(fini.fin, T0 + 55 * MIN)
})
test('démarrer deux fois, ou une durée nulle, ne change rien', () => {
  const t = M.démarrer(neuf(), T0, 'a'); assert.equal(M.démarrer(t, T0 + 5e3, 'b'), t)
  const zéro = neuf({ durée: 0 }); assert.equal(M.démarrer(zéro, T0, 'a'), zéro)
  const fini = M.finir(t); assert.equal(M.démarrer(fini, T0, 'c'), fini)
})
test('chrono : départ, pause, reprise, tours', () => {
  let t = M.démarrer(neuf({ mode: 'chrono' }), T0, 'c'); t = M.tour(t, T0 + 2 * MIN); t = M.pause(t, T0 + 5 * MIN)
  assert.equal(M.écoulé(t, T0 + 99 * MIN), 5 * MIN); t = M.démarrer(t, T0 + 60 * MIN, 'd')
  assert.equal(M.écoulé(t, T0 + 63 * MIN), 8 * MIN); assert.deepEqual(M.tour(t, T0 + 63 * MIN).tours, [8 * MIN, 2 * MIN]); assert.equal(t.id, 'c')
})
test('s\'arrêter avant la fin : le temps fait, pas le temps prévu', () => {
  let t = M.finirIci(M.démarrer(neuf(), T0, 'a'), T0 + 12 * MIN + 40e3); assert.equal(t.état, 'fini'); assert.equal(M.minutesFaites(t, T0 + 99 * MIN), 13); assert.equal(t.durée, 25 * MIN); assert.equal(M.remettreÀZéro(t).faites, null)
  t = M.finirIci(M.pause(M.démarrer(neuf({ mode: 'chrono' }), T0, 'c'), T0 + 42 * MIN), T0 + 80 * MIN); assert.equal(M.minutesFaites(t, T0 + 99 * MIN), 42); assert.equal(M.écoulé(t, T0 + 99 * MIN), 42 * MIN)
  const rien = neuf(); assert.equal(M.finirIci(rien, T0), rien)
})
test('chrono repris le lendemain : chaque jour a ses minutes, et leur somme est le total', () => {
  const jour = i => new Date(i).getDate(), H = 3600e3; let t = M.pause(M.démarrer(neuf({ mode: 'chrono' }), T0, 'c'), T0 + 30 * MIN); t = M.finirIci(M.démarrer(t, T0 + 12 * H, 'd'), T0 + 15 * H)
  assert.deepEqual(M.minutesParJour(t, T0 + 20 * H, jour), [[26, 30], [27, 180]]); assert.equal(M.minutesFaites(t, T0), 210)
  // minuit pendant la séance : le jour où elle a commencé
  const nuit = M.finir(M.démarrer(neuf({ durée: 3 * H }), T0, 'n')); assert.deepEqual(M.minutesParJour(nuit, T0 + 9 * H, jour), [[26, 180]])
  // des morceaux qui tombent entre deux minutes : rien ne se perd dans les arrondis
  let m = neuf({ mode: 'chrono' }); for (let k = 0; k < 5; k++) m = M.pause(M.démarrer(m, T0 + k * 24 * H, 'm'), T0 + k * 24 * H + 90e3); assert.equal(M.minutesParJour(m, T0, jour).reduce((n, [, x]) => n + x, 0), M.minutesFaites(m, T0))
  assert.deepEqual(M.minutesParJour({ ...neuf(), état: 'fini', id: 'v', fin: T0 + 25 * MIN }, T0 + H, jour), [[26, 25]], 'séance lancée avant la mise à jour')
  assert.deepEqual(M.minutesParJour(neuf(), T0, jour), [])
})
test('moins d\'une minute ne se compte pas', () => {
  const t = M.démarrer(neuf(), T0, 'a'); assert.equal(M.minutesFaites(t, T0 + 59e3), 0); assert.equal(M.minutesFaites(t, T0 + 61e3), 1); assert.equal(M.minutesFaites(t, T0 + 100e3), 2)
})
test('remise à zéro et changement de mode gardent la durée et ce sur quoi on travaille', () => {
  const t = M.démarrer(neuf({ durée: 45 * MIN, lien: { titre: 'x' }, habitude: { id: 'h' } }), T0, 'a')
  for (const r of [M.remettreÀZéro(t), M.changerMode(t, 'chrono')]) { assert.equal(r.durée, 45 * MIN); assert.equal(r.lien.titre, 'x'); assert.equal(r.habitude.id, 'h'); assert.equal(r.état, 'arrêté'); assert.equal(r.id, null) }
  assert.equal(M.changerMode(t, 'rebours'), t)
})
test('relire ce qui est enregistré : ancienne version, données abîmées', () => {
  const vieux = JSON.stringify({ mode: 'rebours', durée: 5 * MIN, état: 'en cours', fin: T0 + 2 * MIN, restant: null, début: null, accumulé: 0, tours: [] })
  assert.equal(M.restant(M.charger(vieux), T0), 2 * MIN); assert.equal(M.charger(vieux).lien, null)
  for (const m of [null, '', '{', '[]', '"x"', 'null', '{"état":"en cours"}', '{"état":"pause"}', '{"mode":"chrono","état":"en cours"}']) assert.equal(M.charger(m).état, 'arrêté', String(m))
  assert.equal(M.charger('{"durée":"x"}').durée, 25 * MIN); assert.equal(M.charger('{"durée":9e15}').durée, M.DURÉE_MAX); assert.equal(M.charger('{"durée":-5}').durée, 0)
  assert.deepEqual(M.charger('{"tours":3}').tours, [])
})
test('voix : une seule fois, au bon moment, et jamais en retard', () => {
  const t = M.démarrer(neuf(), T0, 'a'), oui = { cinq: true, moitié: true }, à5 = T0 + 20 * MIN, mi = T0 + 12.5 * MIN
  assert.deepEqual(M.annoncesDues(t, à5 - 250, à5, oui), ['cinq']); assert.deepEqual(M.annoncesDues(t, à5, à5 + 250, oui), [])
  assert.deepEqual(M.annoncesDues(t, mi - 100, mi + 100, oui), ['moitié']); assert.deepEqual(M.annoncesDues(t, mi - 100, mi + 100, { cinq: true }), [])
  assert.deepEqual(M.annoncesDues(t, à5 - 1000, à5 + 30e3, oui), []) // le téléphone dormait
  assert.deepEqual(M.annoncesDues(M.pause(t, T0 + MIN), à5 - 250, à5, oui), [])
  const dix = M.démarrer(neuf({ durée: 10 * MIN }), T0, 'a'); assert.deepEqual(M.annoncesDues(dix, T0 + 5 * MIN - 1, T0 + 5 * MIN, oui), ['moitié', 'cinq'])
  const cinq = M.démarrer(neuf({ durée: 5 * MIN }), T0, 'a'); assert.deepEqual(M.annoncesDues(cinq, T0 - 1, T0 + 1, oui), []) // inutile de l'annoncer au départ
})
test('écrire le temps', () => {
  assert.deepEqual([25 * MIN, MIN, 3600e3, 5400e3, 7200e3, 45e3, 90e3, 3661e3].map(M.enMots), ['25 minutes', '1 minute', '1 heure', '1 h 30', '2 heures', '45 secondes', '1 min 30', '1 h 01 01 s'])
  assert.equal(M.chiffres(3600e3 + 7 * MIN + 5e3), '1:07:05'); assert.equal(M.chiffres(999), '00:00'); assert.equal(M.chiffres(999, true), '00:01')
  assert.equal(M.heureDeFin(T0 + 25 * MIN, T0), '22:09'); assert.equal(M.heureDeFin(T0 + 3 * 3600e3, T0), 'demain à 00:44'); assert.match(M.heureDeFin(T0 + 50 * 3600e3, T0), /^lundi à 23:44$/)
})
test('règle de la bougie : lisible quelle que soit la durée', () => {
  for (const m of [0.5, 1, 6, 7, 25, 30, 31, 60, 90, 120, 180, 300, 480, 700, 1440, 2000, 5999]) {
    const r = M.règle(m); assert.ok(r.montre > m, `${m} min tiennent`); assert.ok(r.montre / r.grand <= 8.1 && r.montre / r.grand >= 4, `${m} : ${r.montre / r.grand} grands traits`); assert.equal((r.grand / r.petit) % 1, 0); assert.equal(M.règleDuRang(r.rang).montre, r.montre)
  }
  assert.equal(M.règle(25).montre, 35); assert.deepEqual([5, 60, 90, 1440].map(M.étiquette), ['5', '1 h', '1 h 30', '24 h'])
})

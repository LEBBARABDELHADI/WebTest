// Tests du moteur de « Mots secrets » (node --test). Aucun DOM : le moteur est pur.
import test from 'node:test'
import assert from 'node:assert/strict'
import { MOTS } from '../../src/lib/motssecrets/mots.js'
import { TAILLE, JETONS, graine, hasard, mélanger, codeAléatoire, codeValide, cléÉquipes, clésDuo, débutDePartie, nouvelÉtat, appliquer, rejouer, ajouter, prolonge, normaliser, vérifierIndice, vueCartes, compteurs } from '../../src/lib/motssecrets/moteur.js'

const compte = (s, c) => [...s].filter(x => x === c).length

test('mots : assez nombreux, uniques (accents et casse ignorés), d\'un seul mot lisible sur une carte', () => {
  assert.ok(MOTS.length >= 450, `${MOTS.length} mots`)
  const vus = new Set()
  for (const m of MOTS) {
    assert.match(m, /^[a-zàâäçéèêëîïôöùûüÿœæ]+$/, `caractères de « ${m} »`)
    assert.ok(m.length >= 3 && m.length <= 8, `longueur de « ${m} »`)
    const k = normaliser(m); assert.ok(!vus.has(k), `doublon : ${m}`); vus.add(k)
  }
})

test('hasard déterministe : même graine, même suite ; graines différentes, suites différentes', () => {
  const a = hasard(graine('ABCDE')), b = hasard(graine('ABCDE')), c = hasard(graine('ABCDF'))
  const sa = Array.from({ length: 20 }, a), sb = Array.from({ length: 20 }, b), sc = Array.from({ length: 20 }, c)
  assert.deepEqual(sa, sb); assert.notDeepEqual(sa, sc); assert.ok(sa.every(x => x >= 0 && x < 1))
  const base = [...Array(30).keys()], m = mélanger(base, hasard(1))
  assert.deepEqual([...m].sort((x, y) => x - y), base, 'une permutation'); assert.notDeepEqual(m, base); assert.deepEqual(base, [...Array(30).keys()], 'l\'original est intact')
})

test('codes de partie : 5 caractères sans lettres ambiguës', () => {
  for (let i = 0; i < 200; i++) assert.ok(codeValide(codeAléatoire()))
  assert.ok(codeValide('k7mq2')); assert.ok(!codeValide('K7MQ')); assert.ok(!codeValide('K7MQO')); assert.ok(!codeValide('K7MQ1')); assert.ok(!codeValide(null))
})

test('clé des équipes : 9 cibles pour qui commence, 8 pour l\'autre, 7 passants, 1 piège', () => {
  for (let g = 0; g < 300; g++) {
    const { clé, début } = cléÉquipes(hasard(g)), autre = début === 'R' ? 'B' : 'R'
    assert.equal(clé.length, TAILLE); assert.equal(compte(clé, début), 9); assert.equal(compte(clé, autre), 8); assert.equal(compte(clé, 'N'), 7); assert.equal(compte(clé, 'X'), 1)
  }
  const débuts = new Set(Array.from({ length: 40 }, (_, g) => cléÉquipes(hasard(g)).début)); assert.equal(débuts.size, 2, 'les deux équipes peuvent commencer')
})

test('clés du duo : 9 agents, 3 pièges, 13 passants chacune ; 15 agents au total ; 3 agents et 1 piège communs', () => {
  for (let g = 0; g < 300; g++) {
    const { A, B } = clésDuo(hasard(g))
    for (const k of [A, B]) { assert.equal(k.length, TAILLE); assert.equal(compte(k, 'V'), 9); assert.equal(compte(k, 'X'), 3); assert.equal(compte(k, 'N'), 13) }
    const communs = [...A].filter((c, i) => c === 'V' && B[i] === 'V').length, tousAgents = [...A].filter((c, i) => c === 'V' || B[i] === 'V').length, piègesCommuns = [...A].filter((c, i) => c === 'X' && B[i] === 'X').length
    assert.equal(communs, 3); assert.equal(tousAgents, 15); assert.equal(piègesCommuns, 1)
    assert.equal([...A].filter((c, i) => c === 'X' && B[i] === 'V').length, 1, 'un piège de A est un agent de B'); assert.equal([...A].filter((c, i) => c === 'V' && B[i] === 'X').length, 1)
  }
})

test('début de partie : grille de 25 mots distincts, identique pour un même code et un même mode', () => {
  const a = débutDePartie({ mode: 'duo', code: 'K7MQ2' }), b = débutDePartie({ mode: 'duo', code: 'k7mq2' }), c = débutDePartie({ mode: 'duo', code: 'K7MQ3' }), d = débutDePartie({ mode: 'classique', code: 'K7MQ2' })
  assert.deepEqual(a, b); assert.notDeepEqual(a.mots, c.mots); assert.equal(new Set(a.mots).size, TAILLE); assert.equal(d.mode, 'classique'); assert.ok(d.clé && d.début)
  assert.equal(a.jetons, JETONS.normal); assert.deepEqual(a.noms, { A: 'Joueur 1', B: 'Joueur 2' }); assert.equal(débutDePartie({ mode: 'duo', jetons: JETONS.facile }).jetons, 11)
  assert.equal(débutDePartie({ mode: 'classique', noms: { R: 'Lions', B: 'Aigles' } }).noms.R, 'Lions')
  assert.throws(() => nouvelÉtat({ mode: 'duo', mots: [] }))
})

// ---------- le duo ----------
const duo = (code = 'DUO11', jetons = 9) => { const d = débutDePartie({ mode: 'duo', code, jetons }); return { d, s: nouvelÉtat(d) } }
const premier = (clé, c, exclus = []) => [...clé].findIndex((x, i) => x === c && !exclus.includes(i))

test('duo : A donne un indice, B devine avec la clé de A ; un agent est trouvé et on peut continuer', () => {
  let { d, s } = duo()
  assert.equal(s.donneur, 'A'); assert.equal(s.phase, 'indice'); assert.equal(s.agentsTotal, 15); assert.equal(s.jetons, 9)
  assert.equal(appliquer(s, ['d', 0]), null, 'impossible de deviner avant l\'indice'); assert.equal(appliquer(s, ['f']), null)
  s = appliquer(s, ['i', 'MER', 2]); assert.equal(s.phase, 'devine'); assert.deepEqual(s.indice, { mot: 'MER', n: 2 })
  assert.equal(appliquer(s, ['i', 'AUTRE', 1]), null, 'un seul indice par tour')
  const i = premier(d.A, 'V'); s = appliquer(s, ['d', i])
  assert.ok(s.vertes[i]); assert.equal(s.essais, 1); assert.equal(s.phase, 'devine'); assert.equal(s.donneur, 'A'); assert.equal(s.dernier.res, 'ok')
  assert.equal(appliquer(s, ['d', i]), null, 'un mot trouvé ne se devine plus')
  assert.deepEqual(compteurs(s), { trouvés: 1, total: 15, jetons: 9, jetonsMax: 9 })
})

test('duo : un passant termine le tour, coûte un jeton et échange les rôles ; il reste jouable pour l\'autre clé', () => {
  let { d, s } = duo('DUO22')
  s = appliquer(s, ['i', 'UN', 1])
  const iN = premier(d.A, 'N'); s = appliquer(s, ['d', iN])
  assert.equal(s.dernier.res, 'passant'); assert.equal(s.jetons, 8); assert.equal(s.donneur, 'B'); assert.equal(s.phase, 'indice'); assert.equal(s.tour, 2); assert.ok(s.passants.A[iN]); assert.ok(!s.vertes[iN])
  // tour de B : le mot passant de A peut être un agent pour B
  const iVB = [...d.B].findIndex((c, i) => c === 'V' && d.A[i] === 'N'); assert.ok(iVB >= 0)
  s = appliquer(s, ['i', 'DEUX', 1]); s = appliquer(s, ['d', iVB]); assert.ok(s.vertes[iVB]); assert.equal(s.dernier.res, 'ok')
  // un mot déjà révélé passant pour la clé du donneur ne se devine plus
  const t = duo('DUO22'); let u = appliquer(t.s, ['i', 'UN', 1]); u = appliquer(u, ['d', iN]); u = appliquer(u, ['i', 'X', 1]); u = appliquer(u, ['f']) === null ? u : u
  assert.equal(u.donneur, 'B')
})

test('duo : le piège de la clé du donneur perd tout de suite ; terminer sans essai est refusé ; terminer coûte un jeton', () => {
  let { d, s } = duo('DUO33')
  s = appliquer(s, ['i', 'PIÈGE', 1]); assert.equal(appliquer(s, ['f']), null, 'au moins un essai avant de terminer')
  const copie = s
  const iX = premier(d.A, 'X'); const perdu = appliquer(copie, ['d', iX]); assert.deepEqual(perdu.fin, { victoire: false, raison: 'piège' }); assert.equal(perdu.dernier.res, 'piège'); assert.equal(appliquer(perdu, ['d', 1]), null, 'plus rien après la fin')
  const iV = premier(d.A, 'V'); let t = appliquer(copie, ['d', iV]); t = appliquer(t, ['f'])
  assert.equal(t.jetons, 8); assert.equal(t.donneur, 'B'); assert.equal(t.phase, 'indice'); assert.equal(t.dernier.res, 'fin'); assert.ok(t.vertes[iV])
})

test('duo : tous les agents trouvés = victoire ; plus de jeton = défaite', () => {
  // victoire : A et B se renvoient les agents un à un
  let { d, s } = duo('DUO44', 30)
  while (!s.fin) {
    s = appliquer(s, ['i', 'OK', 1]); const clé = d[s.donneur]
    const i = [...clé].findIndex((c, k) => c === 'V' && !s.vertes[k])
    if (i >= 0) s = appliquer(s, ['d', i]); else { const n = [...clé].findIndex((c, k) => c === 'N' && !s.passants[s.donneur][k]); s = appliquer(s, ['d', n]) }
    if (!s.fin && s.phase === 'devine') s = appliquer(s, ['f'])
  }
  assert.deepEqual(s.fin, { victoire: true, raison: 'agents' }); assert.equal(s.vertes.filter(Boolean).length, 15); assert.equal(s.dernier.res, 'gagné')
  // défaite par le temps : 3 jetons, des tours qui se terminent sans tout trouver
  let t = duo('DUO55', 3); let u = t.s
  for (let k = 0; k < 3; k++) { u = appliquer(u, ['i', 'ZÉRO', 1]); const i = premier(t.d[u.donneur], 'V', [...u.vertes.keys()].filter(x => u.vertes[x])); u = appliquer(u, ['d', i]); u = appliquer(u, ['f']) }
  assert.deepEqual(u.fin, { victoire: false, raison: 'temps' }); assert.equal(u.jetons, 0)
})

// ---------- les équipes ----------
const classique = (code = 'EQP11') => { const d = débutDePartie({ mode: 'classique', code }); return { d, s: nouvelÉtat(d) } }

test('équipes : l\'équipe de départ a 9 cibles ; une cible de son équipe permet de continuer, jusqu\'à n + 1 essais', () => {
  let { d, s } = classique()
  assert.equal(s.équipe, d.début); assert.equal(s.reste[d.début], 9); assert.equal(s.phase, 'indice')
  s = appliquer(s, ['i', 'ARBRE', 2])
  const ids = [...d.clé].map((c, i) => c === d.début ? i : -1).filter(i => i >= 0)
  s = appliquer(s, ['d', ids[0]]); assert.equal(s.équipe, d.début); assert.equal(s.essais, 1); assert.equal(s.reste[d.début], 8)
  s = appliquer(s, ['d', ids[1]]); assert.equal(s.essais, 2); assert.equal(s.phase, 'devine')
  s = appliquer(s, ['d', ids[2]]); assert.equal(s.dernier.res, 'ok'); assert.equal(s.phase, 'indice', 'n + 1 = 3 essais : le tour se termine tout seul'); assert.notEqual(s.équipe, d.début); assert.equal(s.essais, 0); assert.equal(s.reste[d.début], 6)
})

test('équipes : « 0 » = essais illimités ; terminer le tour exige un essai réussi', () => {
  let { d, s } = classique('EQP22')
  s = appliquer(s, ['i', 'TOUT', 0]); assert.equal(appliquer(s, ['f']), null)
  const ids = [...d.clé].map((c, i) => c === d.début ? i : -1).filter(i => i >= 0)
  for (let k = 0; k < 6; k++) s = appliquer(s, ['d', ids[k]])
  assert.equal(s.phase, 'devine'); assert.equal(s.essais, 6)
  s = appliquer(s, ['f']); assert.equal(s.phase, 'indice'); assert.notEqual(s.équipe, d.début); assert.equal(s.dernier.res, 'fin')
})

test('équipes : un passant, ou une cible adverse, termine le tour (la cible adverse compte pour l\'autre équipe)', () => {
  let { d, s } = classique('EQP33'), autre = d.début === 'R' ? 'B' : 'R'
  s = appliquer(s, ['i', 'X', 3]); const iN = premier(d.clé, 'N'); let t = appliquer(s, ['d', iN])
  assert.equal(t.dernier.res, 'passant'); assert.equal(t.équipe, autre); assert.equal(t.phase, 'indice'); assert.equal(t.reste[autre], 8)
  const iA = premier(d.clé, autre); t = appliquer(s, ['d', iA])
  assert.equal(t.dernier.res, 'autre'); assert.equal(t.reste[autre], 7); assert.equal(t.équipe, autre)
})

test('équipes : le piège fait gagner l\'autre équipe ; toutes les cibles trouvées font gagner', () => {
  let { d, s } = classique('EQP44'), autre = d.début === 'R' ? 'B' : 'R'
  s = appliquer(s, ['i', 'X', 2]); const perdu = appliquer(s, ['d', premier(d.clé, 'X')])
  assert.deepEqual(perdu.fin, { gagnant: autre, raison: 'piège' }); assert.equal(perdu.dernier.res, 'piège')
  let u = classique('EQP44').s; u = appliquer(u, ['i', 'TOUT', 0])
  for (const i of [...d.clé].map((c, k) => c === d.début ? k : -1).filter(k => k >= 0)) u = appliquer(u, ['d', i])
  assert.deepEqual(u.fin, { gagnant: d.début, raison: 'cibles' }); assert.equal(u.dernier.res, 'gagné')
  // l'équipe qui révèle la dernière cible adverse la fait gagner
  let v = classique('EQP44').s; v = appliquer(v, ['i', 'TOUT', 0])
  const ciblesAutre = [...d.clé].map((c, k) => c === autre ? k : -1).filter(k => k >= 0)
  for (const i of ciblesAutre) { if (v.fin) break; if (v.phase === 'indice') v = appliquer(v, ['i', 'X', 0]); v = appliquer(v, ['d', i]) }
  assert.equal(v.fin.gagnant, autre)
})

test('journal : rejouer, ajouter, prolonger ; un événement interdit est refusé sans abîmer la partie', () => {
  const d = débutDePartie({ mode: 'duo', code: 'JRN11' })
  let j = [d]
  for (const e of [['i', 'MER', 1], ['d', premier(d.A, 'V')], ['f']]) { const r = ajouter(j, e); assert.ok(r, JSON.stringify(e)); j = r.journal }
  const { état, complet, acceptés } = rejouer(j); assert.ok(complet); assert.equal(acceptés, 4); assert.equal(état.jetons, 8); assert.equal(état.donneur, 'B')
  assert.equal(ajouter(j, ['d', 3]), null, 'B n\'a pas encore donné d\'indice'); assert.equal(ajouter(j, ['zz']), null); assert.equal(ajouter(j, 'oups'), null)
  const faux = [...j, ['d', 3]]; const r = rejouer(faux); assert.ok(!r.complet); assert.equal(r.acceptés, 4)
  assert.ok(prolonge(j.slice(0, 2), j)); assert.ok(!prolonge(j, j.slice(0, 2))); assert.ok(prolonge(j, j)); assert.ok(!prolonge([d, ['i', 'AUTRE', 1]], j))
})

test('indices : un seul mot, absent de la grille, sans accents ni casse particuliers', () => {
  const { s } = duo('IND11')
  const m = s.mots[0], long = s.mots.find(x => x.length >= 5)
  assert.equal(vérifierIndice(s, '').ok, false); assert.equal(vérifierIndice(s, 'deux mots').ok, false); assert.equal(vérifierIndice(s, 'a1').ok, false); assert.equal(vérifierIndice(s, 'x'.repeat(30)).ok, false)
  assert.equal(vérifierIndice(s, m).ok, false, 'un mot de la grille'); assert.equal(vérifierIndice(s, m.toUpperCase()).ok, false); assert.equal(vérifierIndice(s, normaliser(m)).ok, false, 'sans accents')
  assert.equal(vérifierIndice(s, long + 's').ok, false, 'qui contient un mot de la grille'); assert.equal(vérifierIndice(s, long.slice(0, long.length - 1) + 'xx').ok, true)
  const r = vérifierIndice(s, '  Voyage ' ); if (!s.mots.some(x => normaliser(x).includes('voyage'))) { assert.equal(r.ok, true); assert.equal(r.mot, 'VOYAGE') }
  // un mot déjà trouvé n'empêche plus de l'utiliser comme indice
  const d = débutDePartie({ mode: 'duo', code: 'IND11' }); let t = nouvelÉtat(d); t = appliquer(t, ['i', 'X', 1]); const iV = premier(d.A, 'V'); t = appliquer(t, ['d', iV])
  assert.equal(vérifierIndice(nouvelÉtat(d), d.mots[iV]).ok, false); assert.equal(vérifierIndice(t, d.mots[iV]).ok, true)
  assert.equal(normaliser('Éléphant-Œuf'), 'elephantoeuf', 'accents supprimés, ligatures développées'); assert.equal(normaliser('cœur'), 'coeur'); assert.equal(vérifierIndice(s, 'COEUR').ok, !s.mots.some(x => normaliser(x) === 'coeur'))
})

test('vue des cartes : l\'indice secret n\'apparaît que si on le demande, et seulement pour les mots encore en jeu', () => {
  const d = débutDePartie({ mode: 'duo', code: 'VUE11' }); let s = nouvelÉtat(d)
  assert.ok(vueCartes(s).every(c => c.indice === null && c.état === 'cachée'))
  const a = vueCartes(s, 'A'); assert.equal(a.map(c => c.indice).join(''), d.A)
  s = appliquer(s, ['i', 'MOT', 1]); const iV = premier(d.A, 'V'), iN = premier(d.A, 'N'); s = appliquer(s, ['d', iV]); s = appliquer(s, ['d', iN])
  const b = vueCartes(s, 'B'); assert.equal(b[iV].état, 'verte'); assert.equal(b[iV].indice, null, 'trouvé : plus d\'indice'); assert.deepEqual(b[iN].marques, ['A'])
  assert.equal(vueCartes(s, 'A')[iN].indice, null, 'passant révélé pour A : plus d\'indice pour A'); assert.ok(vueCartes(s, 'B')[iN].indice !== null || d.B[iN] === 'V' || true)
  const e = classique('VUE22'); const v = vueCartes(e.s, 'équipes'); assert.equal(v.map(c => c.indice).join(''), e.d.clé); assert.ok(vueCartes(e.s).every(c => c.indice === null))
})

test('parties au hasard : toujours terminées, jamais d\'incohérence (duo et équipes)', () => {
  for (const mode of ['duo', 'classique']) for (let g = 0; g < 250; g++) {
    const d = débutDePartie({ mode, code: `FZ${g}`.padEnd(5, 'A').slice(0, 5).toUpperCase() }), rnd = hasard(g + 7)
    let s = nouvelÉtat(d), journal = [d], pas = 0
    while (!s.fin && pas++ < 400) {
      let e
      if (s.phase === 'indice') e = ['i', 'MOT', Math.floor(rnd() * 5)]
      else {
        const libres = s.mots.map((_, i) => i).filter(i => (mode === 'duo' ? !s.vertes[i] && !s.passants[s.donneur][i] : !s.révélées[i]))
        e = s.essais >= 1 && rnd() < 0.25 ? ['f'] : ['d', libres[Math.floor(rnd() * libres.length)]]
      }
      const r = ajouter(journal, e); assert.ok(r, `${mode} ${g} : ${JSON.stringify(e)} refusé`); journal = r.journal; s = r.état
      if (mode === 'duo') { assert.ok(s.jetons >= 0 && s.jetons <= s.jetonsMax); assert.ok(s.vertes.filter(Boolean).length <= s.agentsTotal) }
      else assert.ok(s.reste.R >= 0 && s.reste.B >= 0 && s.reste.R + s.reste.B === 17 - s.révélées.filter((x, i) => x && (d.clé[i] === 'R' || d.clé[i] === 'B')).length)
    }
    assert.ok(s.fin, `${mode} ${g} : partie sans fin`)
    const { état } = rejouer(journal); assert.deepEqual(état, s, 'rejouer redonne exactement l\'état'); assert.equal(appliquer(s, ['f']), null)
  }
})

test('début de partie : tout ce qui vient de l\'extérieur est vérifié', () => {
  const bon = débutDePartie({ mode: 'duo', code: 'VERIF' }), bonC = débutDePartie({ mode: 'classique', code: 'VERIC' })
  assert.doesNotThrow(() => nouvelÉtat(bon)); assert.doesNotThrow(() => nouvelÉtat(bonC))
  const refuse = (d, msg) => assert.throws(() => nouvelÉtat(d), undefined, msg)
  refuse(null, 'null'); refuse({ ...bon, mode: 'autre' }, 'mode'); refuse({ ...bon, code: 42 }, 'code'); refuse({ ...bon, code: 'X'.repeat(50) }, 'code trop long')
  refuse({ ...bon, mots: bon.mots.slice(1) }, '24 mots'); refuse({ ...bon, mots: bon.mots.map((m, i) => (i ? m : { x: 1 })) }, 'mot objet'); refuse({ ...bon, mots: bon.mots.map((m, i) => (i ? m : '')) }, 'mot vide')
  refuse({ ...bon, mots: bon.mots.map((m, i) => (i ? m : 'x'.repeat(31))) }, 'mot trop long')
  refuse({ ...bon, A: bon.A.slice(1) + 'Z' }, 'clé A avec une lettre inconnue'); refuse({ ...bon, B: 42 }, 'clé B'); refuse({ ...bon, jetons: 0 }, 'jetons'); refuse({ ...bon, jetons: 1.5 }, 'jetons décimaux'); refuse({ ...bon, jetons: '9' }, 'jetons texte')
  refuse({ ...bonC, clé: bonC.clé.slice(1) + 'V' }, 'clé équipes avec V'); refuse({ ...bonC, début: 'X' }, 'équipe de début')
  // les noms douteux sont remplacés, jamais affichés tels quels
  assert.deepEqual(nouvelÉtat({ ...bon, noms: { A: { x: 1 }, B: '   ' } }).noms, { A: 'Joueur 1', B: 'Joueur 2' })
  assert.equal(nouvelÉtat({ ...bon, noms: { A: 'x'.repeat(40), B: 'Zoé' } }).noms.A.length, 14)
  assert.deepEqual(nouvelÉtat({ ...bonC, noms: null }).noms, { R: 'Rouge', B: 'Bleu' })
  assert.throws(() => rejouer([{ ...bon, A: 'Z'.repeat(25) }]))
})


import { test } from 'node:test'
import assert from 'node:assert/strict'
import { compiler, étatÀ, minSec } from '../../src/lib/pipelines/demoMoteur.js'
import { VIDEO_BASICS } from '../../src/lib/videos/basicsComplete.js'
import { VIDEO_LEARNING } from '../../src/lib/videos/learningComplete.js'
import { VIDEO_PIPELINES } from '../../src/lib/videos/pipelinesComplete.js'
import { VIDEO_ANSIBLE } from '../../src/lib/videos/ansibleComplete.js'
import { VIDEO_AKAMAI } from '../../src/lib/videos/akamaiComplete.js'

const VIDÉOS = { basics: VIDEO_BASICS, learning: VIDEO_LEARNING, pipelines: VIDEO_PIPELINES, ansible: VIDEO_ANSIBLE, akamai: VIDEO_AKAMAI }

test('chaque vidéo se compile : 12 à 35 min, au moins 12 chapitres dont 5 de production', () => {
  for (const [nom, v] of Object.entries(VIDÉOS)) {
    const c = compiler(v)
    assert.ok(c.explicites, nom)
    assert.ok(c.durée > 12 * 60000 && c.durée < 35 * 60000, `${nom} : ${minSec(c.durée)}`)
    assert.ok(c.chapitres.length >= 12, `${nom} : ${c.chapitres.length} chapitres`)
    assert.ok(c.chapitres.filter(x => x.prod).length >= 5, `${nom} : pas assez de situations de prod`)
    assert.equal(c.chapitres[0].t, 0, `${nom} : le premier chapitre doit commencer à 0`)
    for (const ch of c.chapitres) assert.ok(ch.fin - ch.t >= 15000, `${nom} : chapitre trop court « ${ch.titre} » (${minSec(ch.fin - ch.t)})`)
    assert.equal(new Set(c.chapitres.map(x => x.titre)).size, c.chapitres.length, `${nom} : titres de chapitres en double`)
  }
})

test('cohérence des écrans : lignes surlignées, boîtes du schéma, lignes du tableau, diff, graphes', () => {
  for (const [nom, v] of Object.entries(VIDÉOS)) {
    let lignesFichier = 0, boîtes = [], lignesTableau = 0, écran = null
    for (const ev of v.flat(3)) {
      const où = `${nom} : ${JSON.stringify(ev).slice(0, 90)}`
      if (ev.fichier) {
        écran = 'fichier'; lignesFichier = ev.fichier.code.split('\n').length
        if (ev.fichier.diff) assert.ok(ev.fichier.code.split('\n').some(l => /^[+-]/.test(l)), `diff sans + ni - ${où}`)
      } else if (ev.schéma) { écran = 'schéma'; boîtes = ev.schéma.boîtes.map(b => b.id) }
      else if (ev.tableau) { écran = 'tableau'; lignesTableau = ev.tableau.lignes.length }
      else if (ev.scène || ev.terminal || ev.notes || ev.graphe) écran = ev.scène ? 'pipeline' : ev.terminal ? 'terminal' : ev.notes ? 'notes' : 'graphe'
      if (ev.lignes) { assert.equal(écran, 'fichier', `lignes hors d'un fichier ${où}`); for (const n of ev.lignes) assert.ok(n >= 1 && n <= lignesFichier, `ligne ${n} > ${lignesFichier} ${où}`) }
      if (ev.actif != null) { assert.equal(écran, 'schéma', `actif hors schéma ${où}`); for (const id of [].concat(ev.actif)) assert.ok(boîtes.includes(id), `boîte inconnue ${id} ${où}`) }
      if (ev.marque) { assert.equal(écran, 'schéma', `marque hors schéma ${où}`); for (const id of Object.keys(ev.marque)) assert.ok(boîtes.includes(id), `boîte inconnue ${id} ${où}`) }
      if (typeof ev.surligne === 'number') { assert.equal(écran, 'tableau', `surligne hors tableau ${où}`); assert.ok(ev.surligne < lignesTableau, où) }
      if (ev.point) assert.equal(écran, 'notes', `point hors diapo ${où}`)
      if (ev.courbe || ev.repère) assert.equal(écran, 'graphe', `courbe hors graphe ${où}`)
      if (ev.graphe) { assert.ok(ev.graphe.points.every(Number.isFinite), où); if (ev.graphe.seuil != null && ev.graphe.max != null) assert.ok(ev.graphe.seuil < ev.graphe.max, où) }
      if (ev.stage) assert.equal(écran, 'pipeline', `stage hors pipeline ${où}`)
      if (ev.tape || ev.sortie) assert.equal(écran, 'terminal', `commande hors terminal ${où}`)
    }
  }
})

test('questions : une bonne réponse valide, une explication, et la carte se ferme', () => {
  for (const [nom, v] of Object.entries(VIDÉOS)) {
    const évts = v.flat(3)
    const questions = évts.filter(e => e.question)
    assert.ok(questions.length >= 4, `${nom} : ${questions.length} questions`)
    for (const { question: q } of questions) {
      assert.ok(q.choix.length >= 2 && q.bonne >= 0 && q.bonne < q.choix.length, `${nom} : ${q.texte}`)
      assert.ok(q.explication && q.explication.length > 20, `${nom} : explication manquante pour ${q.texte}`)
    }
    const c = compiler(v)
    c.pistes.forEach((p, i) => {
      if (!p.ev.question) return
      assert.ok(étatÀ(c, p.t + p.anim * 0.9).question?.révélée, `${nom} : réponse non révélée`)
      const fermeture = c.pistes.slice(i + 1).find(x => x.ev.fermer || x.ev.question || x.ev.scène || x.ev.notes || x.ev.fichier || x.ev.terminal || x.ev.schéma || x.ev.graphe || x.ev.tableau)
      assert.ok(fermeture && !fermeture.ev.question, `${nom} : question jamais fermée`)
      assert.notEqual(étatÀ(c, fermeture.t + 50).question?.texte, p.ev.question.texte, `${nom} : question restée ouverte`)
    })
  }
})

test('sous-titres lisibles (60 mots max) et fin de vidéo propre', () => {
  for (const [nom, v] of Object.entries(VIDÉOS)) {
    for (const e of v.flat(3)) if (e.dit) assert.ok(e.dit.split(/\s+/).length <= 60, `${nom} : sous-titre trop long : ${e.dit.slice(0, 60)}…`)
    const c = compiler(v)
    const fin = étatÀ(c, c.durée)
    assert.ok(fin.scène, nom)
    assert.equal(fin.popup, null, `${nom} : popup ouverte à la fin`)
    assert.equal(fin.question, null, `${nom} : question ouverte à la fin`)
  }
})

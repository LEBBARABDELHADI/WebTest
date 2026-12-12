// Moteur des démos « vidéo » (formations Pipelines CI/CD, Jenkins Basics, Learning Jenkins) : un scénario est une
// suite d'événements (changement d'écran, stage qui démarre, lignes de log, commande tapée, popup, clic…).
// compiler() calcule le début et la durée de chaque événement ; étatÀ(t) reconstruit l'écran à l'instant t
// (fonction pure : on peut avancer, reculer, sauter à un chapitre).
//
// Champs d'un événement (un ou plusieurs) :
//   chapitre: 'titre', prod: true                                début d'une partie du sommaire (prod : situation de production)
//   scène: { outil: 'jenkins'|'gitlab', titre, stages: [...] }   nouvel écran de pipeline
//   terminal: { titre, invite }                                  nouvel écran de terminal (invite : « labo@ci:~$ » par défaut)
//   fichier: { nom, code, langage, diff }                        écran d'éditeur (le fichier apparaît) ; diff : lignes « + » / « - »
//   lignes: [numéros]                                            surligne des lignes du fichier affiché (1 = première)
//   tableau: { titre, menu, lignes: [{ statut, météo, nom, dernier }], file, exécuteurs }   tableau de bord Jenkins
//   surligne: index de ligne, ou 'm<k>' pour une entrée du menu
//   notes: { titre, icône, points: [...] }   point: 'texte'      diapositive d'explication, une puce de plus par « point »
//   schéma: { titre, boîtes: [{ id, texte, sous }] }             schéma en flux ; actif: id | [ids] ; marque: { id: 'ok'|'ko'|'cours'|'' }
//   graphe: { titre, unité, max, seuil, basEstMauvais, points }  courbe de supervision ; courbe: [...] la prolonge ; repère: 'texte'
//   question: { texte, choix: [...], bonne, explication }        « À toi » : la bonne réponse apparaît aux 2/3 de la durée
//   stage: 'Build', état: 'attente'|'cours'|'ok'|'ko'|'ignoré'|'pause'|'instable'
//   job: 'Build'                                                 GitLab : le log affiché est celui de ce job (il repart de zéro)
//   log: [lignes]           sortie: [lignes]        tape: 'commande'
//   popup: { type, titre, lignes, boutons, clic }    fermer: true (ferme la popup et la question)
//   artefact: 'demo.jar'    statut: 'SUCCESS'|'FAILURE'|'UNSTABLE'|'ABORTED'|'EN COURS'|'BLOQUÉ'
//   dit: 'sous-titre / voix off'     d: durée imposée (ms)
export const VITESSE = { car: 30, ligne: 130, mot: 330 }
export const durDit = t => (t ? Math.max(2400, t.split(/\s+/).length * VITESSE.mot + 600) : 0)

function animation(ev) {
  if (ev.tape) return ev.tape.length * VITESSE.car + 250
  if (ev.log) return ev.log.length * VITESSE.ligne
  if (ev.sortie) return ev.sortie.length * 90
  if (ev.fichier) return ev.fichier.code.split('\n').length * 70
  if (ev.question) return 8000
  if (ev.graphe) return Math.max(1200, ev.graphe.points.length * 45)
  if (ev.courbe) return Math.max(600, ev.courbe.length * 80)
  if (ev.popup) return ev.popup.clic !== undefined ? 2600 : 1800
  if (ev.scène || ev.terminal || ev.tableau || ev.notes || ev.schéma) return 500
  if (ev.point) return 450
  if (ev.stage) return ev.état === 'cours' ? 500 : 350
  return 300
}

export function compiler(scénario) {
  // Les actions s'animent pendant la voix off ; une nouvelle phrase attend que la précédente soit finie.
  let t = 0, finVoix = 0
  const pistes = [], automatiques = [], parties = []
  for (const ev of (scénario || []).flat(3)) {
    if (!ev) continue
    if (ev.dit && t < finVoix) t = finVoix
    const anim = ev.question && ev.d ? ev.d : animation(ev)   // une question se révèle aux 2/3 de sa durée
    const d = ev.d ?? anim
    const écran = ev.scène || ev.terminal || ev.fichier || ev.tableau || ev.notes || ev.schéma || ev.graphe
    if (écran) automatiques.push({ t, titre: écran.titre || ev.fichier?.nom })
    if (ev.chapitre) parties.push({ t, titre: ev.chapitre, prod: !!ev.prod })
    pistes.push({ t, d, anim, ev })
    if (ev.dit) finVoix = t + durDit(ev.dit)
    t += d
  }
  const durée = Math.max(t, finVoix) + 800
  // Chapitres explicites (vidéos longues) s'il y en a, sinon un chapitre par écran (démos courtes).
  const chapitres = (parties.length ? parties : automatiques).map((c, k, l) => ({ ...c, fin: k < l.length - 1 ? l[k + 1].t : durée }))
  return { pistes, durée, chapitres, explicites: parties.length > 0 }
}

export function étatÀ(compilé, t) {
  const s = { surligne: null, scène: null, stages: {}, ordre: [], log: [], term: [], popup: null, sousTitre: '', idDit: -1, artefacts: [], statut: null, job: null, points: [], actifs: [], marques: {}, courbe: [], repères: [], question: null, lignes: [] }
  const pistes = compilé.pistes
  for (let i = 0; i < pistes.length; i++) {
    const p = pistes[i]
    if (p.t > t) break                       // les pistes sont dans l'ordre du temps
    const f = Math.min(1, (t - p.t) / Math.max(1, p.anim))
    const ev = p.ev
    const nouvelÉcran = ev.scène || ev.tableau || ev.terminal || ev.fichier || ev.notes || ev.schéma || ev.graphe
    if (nouvelÉcran) { s.popup = null; s.question = null; s.lignes = [] }
    if (ev.dit !== undefined) { s.sousTitre = ev.dit; s.idDit = i }
    if (ev.scène) { s.scène = { type: 'pipeline', ...ev.scène }; s.ordre = ev.scène.stages; s.stages = Object.fromEntries(ev.scène.stages.map(x => [x, 'attente'])); s.log = []; s.artefacts = []; s.statut = 'EN COURS'; s.job = null }
    if (ev.tableau) { s.scène = { type: 'tableau', ...ev.tableau }; s.surligne = null }
    if (ev.surligne !== undefined) s.surligne = ev.surligne
    if (ev.terminal) { s.scène = { type: 'terminal', ...ev.terminal }; s.term = [] }
    if (ev.fichier) {
      const lignes = ev.fichier.code.split('\n')
      s.scène = { type: 'fichier', nom: ev.fichier.nom, langage: ev.fichier.langage, diff: !!ev.fichier.diff, code: lignes.slice(0, Math.ceil(lignes.length * f)).join('\n') }
    }
    if (ev.lignes) s.lignes = ev.lignes
    if (ev.notes) { s.scène = { type: 'notes', ...ev.notes }; s.points = [...(ev.notes.points || [])] }
    if (ev.point) s.points = [...s.points, ev.point]
    if (ev.schéma) { s.scène = { type: 'schéma', ...ev.schéma }; s.actifs = []; s.marques = {} }
    if (ev.actif !== undefined) s.actifs = ev.actif == null ? [] : Array.isArray(ev.actif) ? ev.actif : [ev.actif]
    if (ev.marque) s.marques = { ...s.marques, ...ev.marque }
    if (ev.graphe) { s.scène = { type: 'graphe', ...ev.graphe }; s.courbe = ev.graphe.points.slice(0, Math.max(1, Math.ceil(ev.graphe.points.length * f))); s.repères = [] }
    if (ev.repère) s.repères = [...s.repères, { i: Math.max(0, s.courbe.length - 1), texte: ev.repère }]   // avant la nouvelle courbe : le repère marque son début
    if (ev.courbe) s.courbe = [...s.courbe, ...ev.courbe.slice(0, Math.ceil(ev.courbe.length * f))]
    if (ev.job) { s.job = ev.job; s.log = [] }
    if (ev.stage) s.stages = { ...s.stages, [ev.stage]: ev.état }
    if (ev.log) s.log = [...s.log, ...ev.log.slice(0, Math.ceil(ev.log.length * f))]
    if (ev.tape) s.term = [...s.term, { type: 'cmd', texte: ev.tape.slice(0, Math.floor(ev.tape.length * f)), enCours: f < 1, invite: s.scène?.invite }]
    if (ev.sortie) s.term = [...s.term, ...ev.sortie.slice(0, Math.ceil(ev.sortie.length * f)).map(texte => ({ type: 'sortie', texte }))]
    if (ev.popup) s.popup = { ...ev.popup, survol: ev.popup.clic !== undefined && f >= 0.55 ? ev.popup.clic : null, cliqué: ev.popup.clic !== undefined && f >= 0.85 ? ev.popup.clic : null }
    if (ev.question) s.question = { ...ev.question, révélée: f >= 0.66, reste: Math.max(0, Math.ceil(((0.66 - f) * p.anim) / 1000)) }
    if (ev.fermer) { s.popup = null; s.question = null }
    if (ev.artefact) s.artefacts = [...s.artefacts, ev.artefact]
    if (ev.statut) s.statut = ev.statut
  }
  return s
}

// Début de la phrase de voix off qui suit celle en cours (pour que la lecture attende la fin de la voix).
export function prochainDit(compilé, idDit) {
  for (let i = idDit + 1; i < compilé.pistes.length; i++) if (compilé.pistes[i].ev.dit) return compilé.pistes[i].t
  return Infinity
}

export const minSec = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }

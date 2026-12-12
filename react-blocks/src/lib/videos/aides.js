// Briques communes des « vidéos complètes » des formations (Jenkins Basics, Learning Jenkins, Pipelines CI/CD).
// Une vidéo est un scénario du moteur de démos (lib/pipelines/demoMoteur.js) découpé en chapitres.
import { durDit } from '../pipelines/demoMoteur.js'

// Log Jenkins d'un stage, et un stage qui démarre, écrit ses lignes puis finit.
export const stg = (nom, lignes) => ['[Pipeline] stage', `[Pipeline] { (${nom})`, ...lignes, '[Pipeline] }', '[Pipeline] // stage']
export const run = (stage, lignes, { ok = true, état, dit } = {}) => [{ stage, état: 'cours', dit }, { log: lignes }, { stage, état: état ?? (ok ? 'ok' : 'ko') }]

// GitLab : un job dans un conteneur neuf.
const gJob = (image, cmds) => ['Running with gitlab-runner 17.6.0 (on labo-runner)', `Using Docker executor with image ${image} ...`, 'Getting source from Git repository', ...cmds]
export const job = (stage, image, cmds, { ok = true, dit } = {}) => [{ stage, état: 'cours', job: stage, dit }, { log: [...gJob(image, cmds), 'Cleaning up project directory and file based variables', ok ? 'Job succeeded' : 'ERROR: Job failed: exit code 1'] }, { stage, état: ok ? 'ok' : 'ko' }]

// Diapositive : un titre lu, puis des puces ; une puce est 'texte' (affichée sans voix) ou ['texte', 'voix off'].
export function diapo(titre, icône, dit, points = [], extra = {}) {
  return [
    { notes: { titre, icône, ...extra }, dit },
    ...points.map(p => (Array.isArray(p) ? { point: p[0], dit: p[1] } : { point: p, d: 1100 })),
  ]
}

// Question « à toi de jouer » : la question est lue, un compte à rebours laisse réfléchir, la réponse apparaît
// puis est expliquée ; la carte reste affichée pendant l'explication.
export function question(texte, choix, bonne, explication, { dit, réponse, d = 9000 } = {}) {
  const voixRéponse = réponse ?? `Réponse : ${choix[bonne].replace(/[«»]/g, '')}. ${explication.charAt(0).toUpperCase()}${explication.slice(1)}`
  return [
    { question: { texte, choix, bonne, explication }, dit: dit ?? `Question. ${texte}`, d },
    { dit: voixRéponse, d: durDit(voixRéponse) },
    { fermer: true, d: 400 },
  ]
}

// Met un marqueur de chapitre sur le premier événement d'une liste (prod : situation de production).
export const chap = (titre, évts, prod = false) => { const [a, ...r] = évts.flat(3); return [{ ...a, chapitre: titre, ...(prod ? { prod: true } : {}) }, ...r] }

// Début d'un chapitre « situation de production » : l'alerte qui tombe.
export const alerte = (titre, lignes, dit, type = 'incident') => ({ popup: { type, titre, lignes }, dit, d: 2600 })

// Petits outils (non composants) partagés par les vues de l'Atelier.
import { COULEURS, xDe, yDe } from '../../lib/atelier/idees'
import { heures, jour } from '../../lib/plan/moteur'

export const couleurDe = (plan, objectifId) => {
  const i = plan.objectifs.findIndex(o => o.id === objectifId)
  return i < 0 ? '#8d8371' : plan.objectifs[i].couleur || (plan.objectifs[i].type === 'certification' ? '#c98a1b' : COULEURS[i % COULEURS.length])
}

// Une idée devenue tâche suit sa tâche : modifiée dans « Mon plan », elle bouge aussi sur la carte.
export function suivreTâches(idées, plan) {
  const idx = new Map(plan.tâches.map(t => [t.id, t]))
  return idées.map(i => {
    const t = i.tâcheId && idx.get(i.tâcheId)
    if (!t) return i.tâcheId ? { ...i, tâcheId: null } : i
    return {
      ...i, texte: t.titre, date: t.échéance || null, faite: t.statut === 'terminée',
      minutes: t.estimation, impact: t.valeur,
      x: i.x == null || i.minutes !== t.estimation ? xDe(t.estimation) : i.x, y: i.y == null || i.impact !== t.valeur ? yDe(t.valeur) : i.y,
    }
  })
}

// un seul formateur de dates pour toute la page : en créer un par case prenait la moitié du temps d'un toucher
const LONG = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }), MOIS = new Intl.DateTimeFormat('fr-FR', { month: 'short' })
export const jourLong = d => LONG.format(jour(d)), moisCourt = d => MOIS.format(jour(d))
export const majuscule = s => s.charAt(0).toUpperCase() + s.slice(1)
export const phrase = s => (/[.!?…]$/.test(s) ? s : `${s}.`)
// couleur d'une séance : adoucie vers le fond pour que le texte reste lisible, avec un trait franc en surface. Pâle, seule la
// couleur s'efface : le texte écrit dessus garde tout son contraste.
export const teinte = (c, pâle) => ({ backgroundColor: `color-mix(in srgb, ${c} ${pâle ? 18 : 58}%, var(--surface))`, '--trait': pâle ? `color-mix(in srgb, ${c} 40%, var(--surface))` : c })
// « 30 min posées », « 1 h posée », « 1 h 30 posées »
export const avecAccord = (m, mot) => `${heures(m)} ${mot}${m === 60 || m === 1 ? '' : 's'}`
export const pluriel = (n, un, des = `${un}s`) => `${n} ${n > 1 ? des : un}`
export const nomDuJour = d => jour(d).toLocaleDateString('fr-FR', { weekday: 'long' })
// comparer des titres sans se soucier des accents ni des majuscules
export const aplatir = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

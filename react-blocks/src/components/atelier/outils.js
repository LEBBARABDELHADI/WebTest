// Petits outils (non composants) partagés par les vues de l'Atelier.
import { COULEURS, xDe, yDe } from '../../lib/atelier/idees'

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

export const jourLong = d => new Date(`${d}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
export const majuscule = s => s.charAt(0).toUpperCase() + s.slice(1)
export const phrase = s => (/[.!?…]$/.test(s) ? s : `${s}.`)
// couleur d'une séance : adoucie vers le fond pour que le texte reste lisible, avec un trait franc en surface
export const teinte = c => ({ backgroundColor: `color-mix(in srgb, ${c} 58%, var(--surface))`, '--trait': c })

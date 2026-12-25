// Le bouton « Atelier » de Programme : brainstormer, fixer un objectif, planifier. Dit ce qui t'y attend.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { grotesk, useTheme } from '../../lib/theme'
import { aujourdhui, compléterPlan, heures } from '../../lib/plan/moteur'
import { compléterAtelier } from '../../lib/atelier/idees'

const lire = clé => { try { return JSON.parse(localStorage.getItem(clé) || 'null') } catch { return null } }

function détail(espace) {
  const plan = compléterPlan(lire(`react-blocs-plan-${espace}`)), idées = compléterAtelier(lire(`react-blocs-atelier-${espace}`)).idées
  const auj = aujourdhui(), tâches = new Set(plan.tâches.map(t => t.id))
  const séances = plan.placements.filter(p => p.date === auj && !p.fait && p.état !== 'manqué' && tâches.has(p.tâcheId))
  if (séances.length) return `Aujourd'hui : ${séances.length} séance${séances.length > 1 ? 's' : ''}, ${heures(séances.reduce((n, p) => n + p.minutes, 0))}`
  const attente = idées.filter(i => i.état === 'active' && !i.tâcheId).length
  if (attente) return `${attente} idée${attente > 1 ? 's' : ''} en attente d'un objectif`
  return 'Brainstormer, fixer un objectif, le poser sur un calendrier'
}

export default function BoutonAtelier({ espace }) {
  const T = useTheme()
  const [texte] = useState(() => détail(espace))
  return (
    <Link to={`/atelier/${espace}`} style={{ display: 'flex', alignItems: 'center', gap: 14, minHeight: 64, padding: '10px 16px', marginBottom: 22, borderRadius: 14, background: T.accentSoft, border: `1px solid ${T.accent}`, color: T.text, textDecoration: 'none' }}>
      {/* trois bocaux qui se remplissent : le calendrier de l'Atelier */}
      <svg width="42" height="34" viewBox="0 0 42 34" aria-hidden="true" style={{ flex: 'none' }}>
        {[[0, 10], [15, 19], [30, 26]].map(([x, h]) => <g key={x}><rect x={x + 1} y="2" width="10" height="30" rx="3" fill="none" stroke={T.accent} strokeWidth="1.6" /><rect x={x + 1} y={32 - h} width="10" height={h} rx="2.4" fill={T.accent} /></g>)}
      </svg>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontFamily: grotesk, fontWeight: 700, fontSize: 16, lineHeight: 1.3 }}>Atelier</span>
        <span style={{ display: 'block', fontSize: 13, color: T.textMuted, lineHeight: 1.4 }}>{texte}</span>
      </span>
      <span aria-hidden="true" style={{ color: T.accent, fontFamily: grotesk, fontWeight: 700, fontSize: 18 }}>→</span>
    </Link>
  )
}

// Planning à valider, séance du jour et tâches à terminer : partagés par « Aujourd'hui », la page Certification et Mon plan.
import { useState } from 'react'
import { réalisés, restantDe, valider, heures, raisons, terminer, peutTerminer, priorité } from '../../lib/plan/moteur'
import { cocher } from '../../lib/atelier/seances'
import { useLancer } from '../../lib/timer/lancer'
import { horizon } from './outils'

export function Replanification({ ctx }) {
  const { T, S, data, prop, maj, auj, annoncer } = ctx
  const [voir, setVoir] = useState(false)
  if (prop.àJour) return null
  const premier = !data.placements.some(p => !p.épinglé)
  return (
    <section aria-label="Planning à valider" style={{ ...S.carte, borderColor: T.accent }}>
      <p style={S.étiquette}>{premier ? '🗓️ Ton planning est prêt' : '🔄 Planning à mettre à jour'}</p>
      <p style={{ fontSize: 14, margin: '0 0 10px', lineHeight: 1.5 }}>
        {premier ? `${prop.placements.length} séances proposées à partir d'aujourd'hui, selon tes disponibilités, tes échéances et l'ordre des prérequis.` : `${prop.changements.length} changement${prop.changements.length > 1 ? 's' : ''} proposé${prop.changements.length > 1 ? 's' : ''}. Rien ne bouge tant que tu ne valides pas ; ce qui est fait ou épinglé est conservé.`}
      </p>
      {voir && !premier && (
        <ul style={{ margin: '0 0 10px', paddingLeft: 18, display: 'grid', gap: 4, fontSize: 13.5, lineHeight: 1.4, maxHeight: 260, overflowY: 'auto' }}>
          {prop.changements.slice(0, 40).map((c, i) => <li key={i}>{c.manqué ? '⏭️ ' : ''}{c.texte}</li>)}
          {prop.changements.length > 40 && <li>… et {prop.changements.length - 40} autres</li>}
        </ul>
      )}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button onClick={() => { maj(d => valider(d, prop, auj)); annoncer('✓ Planning validé') }} style={S.bouton(true)}>✓ Valider {premier ? 'ce planning' : 'les changements'}</button>
        {!premier && <button onClick={() => setVoir(v => !v)} aria-expanded={voir} style={S.bouton()}>{voir ? 'Masquer' : 'Voir les changements'}</button>}
      </div>
    </section>
  )
}

export function CarteSeance({ ctx, p, t, aujourdhui = false }) {
  const { T, S, data, maj, prios, annoncer, auj, ouvrirTâche } = ctx
  const pr = prios.find(x => x.t.id === t.id)
  const h = horizon(t.horizon)
  const obj = data.objectifs.find(o => o.id === t.objectifId)
  const { occupé, lancer } = useLancer()
  const fait = p.fait
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 0', borderTop: `1px solid ${T.border}`, opacity: fait ? 0.6 : 1 }}>
      <div style={{ width: 4, alignSelf: 'stretch', borderRadius: 2, background: h.couleur, flex: 'none' }} />
      <button onClick={() => ouvrirTâche(t.id)} style={{ flex: 1, minWidth: 0, textAlign: 'left', background: 'none', border: 'none', color: T.text, cursor: 'pointer', padding: 0, minHeight: 44 }}>
        <span style={{ display: 'block', fontSize: 14.5, fontWeight: 650, lineHeight: 1.35, textDecoration: fait ? 'line-through' : 'none' }}>{t.priorité !== 'auto' ? `${priorité(t.priorité).emoji} ` : ''}{t.titre}</span>
        <span style={{ display: 'block', ...S.méta, marginTop: 2 }}>{heures(p.minutes)}{obj ? ` · ${obj.titre}` : ''}{p.épinglé ? ' · 📌' : ''}{p.état === 'manqué' ? ' · manquée' : ''}{pr && !fait ? ` · ${raisons(pr)[0]}` : ''}</span>
      </button>
      {aujourdhui && !fait && (
        <div style={{ display: 'flex', gap: 6, flex: 'none', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {!occupé && !data.enCours && <button onClick={() => lancer({ type: 'plan', espace: ctx.espace, tâcheId: t.id, placementId: p.id, titre: t.titre, minutes: p.minutes })} aria-label={`Démarrer ${t.titre}`} title="Démarrer le minuteur" style={S.petit}>▶</button>}
          <button onClick={() => {
            maj(d => cocher(d, p.id, auj))
            annoncer('✓ Séance faite')
          }} aria-label={`Séance faite : ${t.titre}`} title="Séance faite" style={{ ...S.petit, background: '#2e9e6b', borderColor: '#2e9e6b', color: '#fff' }}>✓</button>
        </div>
      )}
    </div>
  )
}

// Tâches dont le temps prévu est épuisé, à terminer (avec score si l'examen l'exige) ou à prolonger.
export function ATerminer({ ctx }) {
  const { T, S, data, maj, annoncer, auj } = ctx
  const réal = réalisés(data.sessions)
  const l = data.tâches.filter(t => restantDe(t, réal) === 0 && !['terminée', 'abandonnée'].includes(t.statut) && (réal.get(t.id) || 0) > 0)
  const [scores, setScores] = useState({})
  if (!l.length) return null
  return (
    <section aria-label="À terminer" style={S.carte}>
      <p style={S.étiquette}>✅ Temps prévu atteint : à terminer</p>
      {l.map(t => {
        const v = peutTerminer(data, t.id, scores[t.id])
        return (
          <div key={t.id} style={{ padding: '8px 0', borderTop: `1px solid ${T.border}` }}>
            <div style={{ fontSize: 14.5, fontWeight: 650 }}>{t.titre} <span style={S.méta}>· {heures(réal.get(t.id))} faites</span></div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6, alignItems: 'center' }}>
              {t.validation?.type === 'score' && <input inputMode="numeric" aria-label={`Score de ${t.titre}`} placeholder={`score % (≥ ${t.validation.min})`} value={scores[t.id] ?? ''} onChange={e => setScores(s => ({ ...s, [t.id]: e.target.value.replace(/\D/g, '').slice(0, 3) }))} style={{ ...S.champ, width: 150 }} />}
              <button onClick={() => { const r = terminer(data, t.id, { résultat: scores[t.id] === '' ? null : scores[t.id], auj }); if (!r.ok) { annoncer(r.raison); return } maj(() => r.data); annoncer(`✓ « ${t.titre} » terminée`) }} style={S.bouton(true, '#2e9e6b')}>Terminer</button>
              <button onClick={() => maj(d => ({ ...d, tâches: d.tâches.map(x => (x.id === t.id ? { ...x, estimation: x.estimation + 30 } : x)) }))} style={S.bouton()}>+30 min d'estimation</button>
            </div>
            {!v.ok && t.validation && scores[t.id] && <p style={{ ...S.méta, color: '#e2574c', margin: '4px 0 0' }}>{v.raison}</p>}
          </div>
        )
      })}
    </section>
  )
}

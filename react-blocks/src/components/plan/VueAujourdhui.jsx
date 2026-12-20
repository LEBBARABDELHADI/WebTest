// Vue « Aujourd'hui » : le planning accepté du jour, le minuteur, la replanification à valider et les alertes.
import { useState } from 'react'
import { grotesk } from '../../lib/theme'
import { parId, réalisés, restantDe, statutEffectif, faireSéance, ajouterSession, démarrer, valider, ajouter, heures, dateCourte, raisons, terminer, peutTerminer, priorité } from '../../lib/plan/moteur'
import { Alertes, Minuteur, AjoutTemps, Pastille } from './commun'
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
  const enCours = data.enCours?.tâcheId === t.id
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
          {!enCours && <button onClick={() => maj(d => démarrer(d, t.id, new Date().toISOString()))} aria-label={`Démarrer ${t.titre}`} title="Démarrer le minuteur" style={S.petit}>▶</button>}
          <button onClick={() => {
            maj(d => {
              const d2 = faireSéance(d, p.id, p.minutes, auj)
              const x = d2.tâches.find(y => y.id === t.id)
              if (x && !x.validation && restantDe(x, réalisés(d2.sessions)) === 0) { const r = terminer(d2, t.id, { auj }); if (r.ok) return r.data }
              return d2
            })
            annoncer(`✓ ${heures(p.minutes)} enregistrées`)
          }} aria-label={`Séance faite : ${t.titre}`} title="Séance faite" style={{ ...S.petit, background: '#2e9e6b', borderColor: '#2e9e6b', color: '#fff' }}>✓</button>
        </div>
      )}
    </div>
  )
}

// Tâches dont le temps prévu est épuisé, à terminer (avec score si l'examen l'exige) ou à prolonger.
function ATerminer({ ctx }) {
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

export default function VueAujourdhui({ ctx }) {
  const { T, S, data, prop, auj, prios, maj, annoncer } = ctx
  const idx = parId(data.tâches), réal = réalisés(data.sessions)
  const duJour = data.placements.filter(p => p.date === auj && idx.has(p.tâcheId))
  const demain = data.placements.filter(p => p.date === ajouter(auj, 1) && idx.has(p.tâcheId))
  const minutes = duJour.filter(p => !p.fait).reduce((n, p) => n + p.minutes, 0)
  const faitAuj = data.sessions.filter(s => s.date === auj).reduce((n, s) => n + s.minutes, 0)
  const proposéesAuj = prop.placements.filter(p => p.date === auj)
  const prochaine = prios.find(p => ['à faire', 'en cours'].includes(statutEffectif(p.t, idx, réal)) && p.restant > 0)
  return (
    <>
      <Minuteur ctx={ctx} />
      <Replanification ctx={ctx} />
      <Alertes ctx={ctx} alertes={prop.alertes} />
      <section aria-label="Aujourd'hui" style={S.carte}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline', flexWrap: 'wrap' }}>
          <p style={{ ...S.étiquette, margin: 0 }}>Aujourd'hui · {dateCourte(auj)}</p>
          <span style={{ ...S.méta, fontFamily: grotesk, fontWeight: 700 }}>{minutes ? `${heures(minutes)} prévues` : ''}{faitAuj ? ` · ${heures(faitAuj)} faites` : ''}</span>
        </div>
        {!duJour.length && (
          <p style={{ fontSize: 14, color: T.textMuted, margin: '10px 0 0', lineHeight: 1.5 }}>
            {!data.placements.some(p => !p.épinglé) && proposéesAuj.length ? 'Valide le planning ci-dessus pour voir tes séances du jour.' : 'Rien de prévu aujourd\'hui.'}
          </p>
        )}
        {duJour.map(p => <CarteSeance key={p.id} ctx={ctx} p={p} t={idx.get(p.tâcheId)} aujourdhui />)}
        {prochaine && !data.enCours && (
          <div style={{ marginTop: 10, padding: 10, borderRadius: 12, background: T.surface2, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ flex: '1 1 200px', fontSize: 13.5, lineHeight: 1.4 }}>⚡ Du temps en plus ? <b>{prochaine.t.titre}</b> <span style={S.méta}>· {raisons(prochaine).join(' · ')}</span></span>
            <button onClick={() => maj(d => démarrer(d, prochaine.t.id, new Date().toISOString()))} style={S.bouton()}>▶ Commencer</button>
            <AjoutTemps ctx={ctx} onAjouter={m => { maj(d => ajouterSession(d, prochaine.t.id, m, { date: auj })); annoncer(`✓ ${heures(m)} ajoutées`) }} />
          </div>
        )}
      </section>
      <ATerminer ctx={ctx} />
      {demain.length > 0 && (
        <section aria-label="Demain" style={S.carte}>
          <p style={S.étiquette}>Demain · {dateCourte(ajouter(auj, 1))}</p>
          {demain.map(p => <div key={p.id} style={{ display: 'flex', gap: 8, alignItems: 'baseline', fontSize: 14, padding: '3px 0' }}><Pastille couleur={horizon(idx.get(p.tâcheId).horizon).couleur} /><span style={{ flex: 1 }}>{idx.get(p.tâcheId).titre}</span><span style={S.méta}>{heures(p.minutes)}</span></div>)}
        </section>
      )}
    </>
  )
}

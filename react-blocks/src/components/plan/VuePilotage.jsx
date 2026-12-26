// Vue « Suivi et réglages » : prochaines tâches conseillées, répartition du temps, tâches bloquées, échéances et réglages.
import { grotesk } from '../../lib/theme'
import { HORIZONS, JOURS, parId, réalisés, statutEffectif, bloquantes, raisons, répartition, ajouter, heures, dateCourte, versIcs } from '../../lib/plan/moteur'
import { Barre, Pastille } from './commun'

function Réglages({ ctx }) {
  const { T, S, data, maj, annoncer, auj } = ctx
  const setDispo = champs => maj(d => ({ ...d, dispo: { ...d.dispo, ...champs } }))
  const q = data.réglages.quotas
  const exporter = () => {
    const blob = new Blob([versIcs(data, auj)], { type: 'text/calendar;charset=utf-8' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mon-plan.ics'; document.body.appendChild(a); a.click(); a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000); annoncer('📆 mon-plan.ics téléchargé')
  }
  return (
    <section aria-label="Réglages" style={S.carte}>
      <p style={S.étiquette}>⚙️ Disponibilités et réglages</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 4 }}>
        {[1, 2, 3, 4, 5, 6, 0].map(j => (
          <label key={j} style={{ display: 'grid', gap: 4, textAlign: 'center', fontFamily: grotesk, fontSize: 12, fontWeight: 700, color: T.textMuted }}>{JOURS[j]}
            <select aria-label={`Minutes le ${JOURS[j]}`} value={data.dispo.semaine[j]} onChange={e => setDispo({ semaine: data.dispo.semaine.map((m, i) => (i === j ? Number(e.target.value) : m)) })} style={{ ...S.champ, padding: '4px 0', fontSize: 13, width: '100%', textAlign: 'center' }}>
              {[...new Set([0, 15, 30, 45, 60, 90, 120, 180, 240, data.dispo.semaine[j]])].sort((a, b) => a - b).map(m => <option key={m} value={m}>{m ? (m < 60 ? `${m}′` : m % 60 ? `${Math.floor(m / 60)}h${m % 60}` : `${m / 60}h`) : '—'}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
        <label style={S.label}>Heure des séances<input type="time" value={data.dispo.heure} onChange={e => setDispo({ heure: e.target.value })} style={S.champ} /></label>
        <label style={S.label}>Séance max.<select value={data.dispo.séanceMax} onChange={e => setDispo({ séanceMax: Number(e.target.value) })} style={S.champ}>{[30, 45, 60, 90, 120].map(m => <option key={m} value={m}>{heures(m)}</option>)}</select></label>
        <label style={S.label}>Marge de sécurité<select value={data.dispo.marge} onChange={e => setDispo({ marge: Number(e.target.value) })} style={S.champ}>{[0, 10, 20, 30].map(m => <option key={m} value={m}>{m} %</option>)}</select></label>
      </div>
      <p style={{ ...S.méta, margin: '12px 0 4px' }}>Répartition visée du temps (ajustée seule à moins de 30 jours d'un examen : court terme renforcé)</p>
      {HORIZONS.map(h => (
        <label key={h.id} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 44px', alignItems: 'center', gap: 10, minHeight: 44, fontSize: 13.5 }}>
          <span>{h.emoji} {h.nom}</span>
          <input type="range" min="0" max="100" step="5" value={q[h.id]} onChange={e => maj(d => ({ ...d, réglages: { ...d.réglages, quotas: { ...d.réglages.quotas, [h.id]: Number(e.target.value) } } }))} aria-label={`Part ${h.nom}`} style={{ width: '100%', minWidth: 0 }} />
          <b style={{ fontFamily: grotesk, textAlign: 'right' }}>{Math.round((q[h.id] / (q.court + q.moyen + q.long || 1)) * 100)} %</b>
        </label>
      ))}
      <button onClick={exporter} style={{ ...S.bouton(), marginTop: 10 }}>📆 Exporter mon planning (.ics)</button>
    </section>
  )
}

export default function VuePilotage({ ctx }) {
  const { T, S, data, prios, prop, auj } = ctx
  const idx = parId(data.tâches), réal = réalisés(data.sessions)
  const prêtes = prios.filter(p => ['à faire', 'en cours'].includes(p.statut) && p.restant > 0).slice(0, 3)
  const bloquées = data.tâches.filter(t => statutEffectif(t, idx, réal) === 'bloquée')
  const dans45 = ajouter(auj, 45)
  const échéances = [...data.objectifs.filter(o => o.échéance && o.échéance >= auj && o.échéance <= dans45).map(o => ({ date: o.échéance, titre: `🎯 ${o.titre}` })), ...data.tâches.filter(t => t.échéance && t.échéance >= auj && t.échéance <= dans45 && !['terminée', 'abandonnée'].includes(t.statut)).map(t => ({ date: t.échéance, titre: t.titre }))].sort((a, b2) => a.date.localeCompare(b2.date))
  const source = (data.placements.length ? data.placements : prop.placements).filter(p => p.date >= auj && p.date < ajouter(auj, 28))
  const rép = répartition(data, source, auj)
  return (
    <>
      <section aria-label="À faire ensuite" style={{ ...S.carte, borderColor: T.accent }}>
        <p style={S.étiquette}>🏁 À faire ensuite, selon ton plan</p>
        {!prêtes.length && <p style={{ fontSize: 14, color: T.textMuted, margin: 0 }}>Aucune tâche prête : ajoute des objectifs ou importe ta certification.</p>}
        {prêtes.map((p, i) => (
          <div key={p.t.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0', borderTop: i ? `1px solid ${T.border}` : 'none' }}>
            <b style={{ fontFamily: grotesk, fontSize: 18, color: T.accent, width: 22 }}>{i + 1}</b>
            <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.35 }}>{p.t.titre}</div><div style={S.méta}>{raisons(p).join(' · ')}</div></div>
            <span title="Score de priorité (sur 100)" style={{ fontFamily: grotesk, fontWeight: 800, color: T.accent }}>{p.score}</span>
          </div>
        ))}
        <p style={{ ...S.méta, margin: '8px 0 0' }}>Score sur 100 : urgence réelle (30), valeur (25), tâches débloquées (15), rendement (15), risque (10), équilibre des horizons (5). Une tâche bloquée n'apparaît jamais ici.</p>
      </section>

      <section aria-label="Répartition" style={S.carte}>
        <p style={S.étiquette}>Répartition des 4 prochaines semaines</p>
        {rép.map(h => (
          <div key={h.id} style={{ display: 'grid', gridTemplateColumns: '110px 1fr 92px', gap: 8, alignItems: 'center', fontSize: 13.5, minHeight: 30 }}>
            <span>{h.emoji} {h.nom}</span>
            <div style={{ position: 'relative' }}><Barre T={T} valeur={h.part * 100} max={100} couleur={h.couleur} label={h.nom} /><span style={{ position: 'absolute', top: -3, bottom: -3, left: `${h.objectif * 100}%`, width: 2, background: T.text }} title="Objectif" /></div>
            <span style={{ textAlign: 'right', color: Math.abs(h.écart) > 0.15 ? '#e2574c' : T.textMuted, fontSize: 12.5 }}>{Math.round(h.part * 100)} % / {Math.round(h.objectif * 100)} %</span>
          </div>
        ))}
        {rép.every(h => !h.minutes) ? <p style={S.méta}>Rien de planifié pour l'instant.</p> : rép.some(h => Math.abs(h.écart) > 0.15) && <p style={{ ...S.méta, margin: '6px 0 0' }}>Écart de plus de 15 points : souvent parce qu'un horizon n'a pas de tâche prête (prérequis, examen proche). Ajoute des tâches dans cet horizon ou ajuste les parts.</p>}
      </section>

      <section aria-label="Bloquées et échéances" style={S.carte}>
        <p style={S.étiquette}>🔒 Bloquées ({bloquées.length}) · 📅 échéances à 45 jours ({échéances.length})</p>
        {échéances.map((e, i) => <div key={i} style={{ display: 'flex', gap: 8, fontSize: 14, padding: '3px 0' }}><b style={{ fontFamily: grotesk, minWidth: 88 }}>{dateCourte(e.date)}</b><span>{e.titre}</span></div>)}
        {bloquées.length > 0 && (
          <details style={{ marginTop: 8 }}>
            <summary style={{ cursor: 'pointer', fontSize: 13.5, minHeight: 36 }}>Voir les tâches bloquées</summary>
            {bloquées.slice(0, 30).map(t => <div key={t.id} style={{ fontSize: 13.5, padding: '3px 0' }}><Pastille couleur={T.border} /> {t.titre} <span style={S.méta}>· attend « {bloquantes(t, idx)[0]?.titre} »</span></div>)}
            {bloquées.length > 30 && <div style={S.méta}>… et {bloquées.length - 30} autres</div>}
          </details>
        )}
      </section>

      <Réglages ctx={ctx} />
    </>
  )
}

// Dans « Ma semaine » : ce que le plan prévoyait et ce qui a été fait, avec les revues écrites avant dans Planification.
import { useState } from 'react'
import { useDonnéesSynchronisées } from '../lib/synchro'
import { configPlan } from '../lib/plan/stockage'
import { bilanSemaine, compléterPlan, dateCourte, heures } from '../lib/plan/moteur'

export default function BilanPlan({ T, S, foyer, lundi }) {
  const [cp] = useState(() => configPlan(`${foyer.préfixe}perso`)), [cq] = useState(() => configPlan(`${foyer.préfixe}pro`))
  const perso = useDonnéesSynchronisées(cp, compléterPlan).data, pro = useDonnéesSynchronisées(cq, compléterPlan).data
  const deux = [[perso, 'Perso'], [pro, 'Pro']].map(([d, nom]) => ({ nom, b: bilanSemaine(d, lundi), revues: d.revues.filter(r => r.note) })), somme = k => deux.reduce((n, x) => n + x.b[k], 0)
  const prévu = somme('prévu'), fait = somme('fait'), nonFaits = deux.flatMap(x => x.b.nonFaits), terminées = deux.flatMap(x => x.b.terminées)
  const revues = deux.flatMap(x => x.revues.map(r => ({ ...r, nom: x.nom }))).sort((a, b) => b.semaine.localeCompare(a.semaine)), ici = revues.filter(r => r.semaine === lundi)
  if (!prévu && !fait && !revues.length) return null
  return (
    <section style={S.carte} aria-labelledby="t-plan">
      <h2 id="t-plan" style={S.titre}>🧭 Mes séances de la semaine</h2>
      <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 5, fontSize: 14.5, lineHeight: 1.45 }}>
        <li><b>Prévu</b> : {heures(prévu)} · <b>fait</b> : {heures(fait)}{prévu ? ` (${Math.round((fait / prévu) * 100)} %)` : ''}</li>
        {terminées.length > 0 && <li><b>Terminé</b> : {terminées.map(t => t.titre).join(', ')}</li>}
        {nonFaits.length > 0 && <li><b>Pas fait</b> : {nonFaits.length} séance{nonFaits.length > 1 ? 's' : ''} ({heures(nonFaits.reduce((n, p) => n + p.minutes, 0))}) : {[...new Set(nonFaits.map(p => p.titre))].slice(0, 5).join(', ')}{new Set(nonFaits.map(p => p.titre)).size > 5 ? '…' : ''}</li>}
      </ul>
      {ici.map(r => <p key={r.id} style={{ margin: '10px 0 0', padding: '8px 12px', borderRadius: 10, background: T.bg, fontSize: 14, whiteSpace: 'pre-wrap' }}>📝 {r.note}</p>)}
      {revues.length > ici.length && (
        <details style={{ marginTop: 8 }}>
          <summary style={{ cursor: 'pointer', minHeight: 44, display: 'flex', alignItems: 'center', fontWeight: 700, fontSize: 14 }}>Mes revues écrites dans Planification ({revues.length}) ▾</summary>
          {revues.map(r => <p key={r.id} style={{ margin: 0, padding: '8px 0', borderTop: `1px solid ${T.border}`, fontSize: 14, whiteSpace: 'pre-wrap' }}><b>{dateCourte(r.semaine)}</b> · {r.nom} · {heures(r.fait || 0)} sur {heures(r.prévu || 0)}<br />{r.note}</p>)}
        </details>
      )}
    </section>
  )
}

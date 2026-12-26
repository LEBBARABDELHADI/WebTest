// Les séances du calendrier (Mon plan et Atelier) pour aujourd'hui, et celles en retard : à cocher ou à ramener.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDonnéesSynchronisées } from '../lib/synchro'
import { fusionner } from '../lib/fusion'
import { configPlan } from '../lib/plan/stockage'
import { compléterPlan, dateCourte, heures } from '../lib/plan/moteur'
import { enRetard, séancesLe } from '../lib/atelier/calendrier'
import { cocher, heureFr } from '../lib/atelier/seances'
import { ramener } from '../lib/atelier/series'

function useSéances({ T, S, espace, nom, auj, dire }) {
  const [config] = useState(() => configPlan(espace)), { data: plan, setData } = useDonnéesSynchronisées(config, compléterPlan)
  const titres = new Map(plan.tâches.map(t => [t.id, t.titre])), retards = enRetard(plan, auj)
  const jour = [...séancesLe(plan, auj)].sort((a, b) => (a.heure || '99').localeCompare(b.heure || '99'))
  // seul ce qui change est écrit : « Annuler » ne défait que cela
  const agir = (calcul, texte) => {
    const après = calcul(plan)
    setData(d => fusionner(plan, après, d))
    dire({ texte, annuler: () => setData(d => fusionner(après, plan, d)) })
  }
  const ligne = (p, tard) => (
    <li key={p.id} style={{ display: 'grid', gridTemplateColumns: `44px minmax(0, 1fr)${tard ? ' auto' : ''}`, alignItems: 'center', gap: 4, minHeight: 50, borderTop: `1px solid ${T.border}` }}>
      <button onClick={() => agir(d => cocher(d, p.id, auj), `${heures(p.minutes)} enregistrée${p.minutes === 60 ? '' : 's'}.`)} disabled={p.fait} aria-label={`${p.fait ? 'Déjà faite' : 'Séance faite'} : ${titres.get(p.tâcheId)}`} style={{ width: 44, height: 44, display: 'grid', placeItems: 'center', border: 'none', background: 'none', cursor: p.fait ? 'default' : 'pointer', touchAction: 'manipulation' }}>
        <span style={{ width: 26, height: 26, borderRadius: 13, border: '2px solid #237a52', background: p.fait ? '#237a52' : 'transparent', color: '#fff', fontWeight: 800, fontSize: 14, lineHeight: '22px' }}>{p.fait ? '✓' : ''}</span>
      </button>
      <span style={{ minWidth: 0, padding: '6px 0' }}>
        <span style={{ display: 'block', fontSize: 15, lineHeight: 1.3, textDecoration: p.fait ? 'line-through' : 'none', color: p.fait ? T.textMuted : T.text }}>{titres.get(p.tâcheId)}</span>
        <span style={{ fontSize: 12.5, color: tard ? T.danger : T.textMuted }}>{[tard && dateCourte(p.date), !tard && p.heure && heureFr(p.heure), heures(p.minutes), nom].filter(Boolean).join(' · ')}</span>
      </span>
      {tard && <button onClick={() => agir(d => ramener(d, p.id, auj).plan, 'Ramenée à aujourd\'hui.')} aria-label={`Ramener ${titres.get(p.tâcheId)} à aujourd'hui`} style={{ ...S.bouton(false), minHeight: 44, padding: '0 10px', fontSize: 13 }}>Aujourd'hui</button>}
    </li>
  )
  return { jour: jour.map(p => ligne(p, false)), retards: retards.map(p => ligne(p, true)), faites: jour.filter(p => p.fait).length }
}

export default function SeancesDuJour({ T, S, foyer, auj }) {
  const [message, setMessage] = useState(null)
  const perso = useSéances({ T, S, espace: `${foyer.préfixe}perso`, nom: 'Perso', auj, dire: setMessage }), pro = useSéances({ T, S, espace: `${foyer.préfixe}pro`, nom: 'Pro', auj, dire: setMessage })
  const jour = [...perso.jour, ...pro.jour], retards = [...perso.retards, ...pro.retards], liste = { listStyle: 'none', margin: 0, padding: 0 }
  return (
    <section style={S.carte} aria-labelledby="titre-seances">
      <h2 id="titre-seances" style={S.titre}>🗓️ Mes séances <span style={{ marginLeft: 'auto', textTransform: 'none', letterSpacing: 0, fontSize: 13 }}>{jour.length ? `${perso.faites + pro.faites}/${jour.length}` : ''}</span></h2>
      {jour.length ? <ul style={liste}>{jour}</ul> : <p style={S.discret}>Aucune séance posée aujourd'hui.</p>}
      {retards.length > 0 && (
        <details style={{ marginTop: 8 }}>
          <summary style={{ cursor: 'pointer', minHeight: 44, display: 'flex', alignItems: 'center', fontFamily: 'inherit', fontWeight: 700, fontSize: 14 }}>⏳ {retards.length} séance{retards.length > 1 ? 's' : ''} en retard ▾</summary>
          <ul style={liste}>{retards}</ul>
        </details>
      )}
      {message && <p role="status" style={{ ...S.discret, marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>{message.texte} <button onClick={() => { message.annuler(); setMessage(null) }} style={{ ...S.bouton(false), minHeight: 44 }}>Annuler</button></p>}
      <Link to={`/atelier/${foyer.préfixe}perso`} onClick={() => { try { sessionStorage.setItem('react-blocs-atelier-etape', 'calendrier') } catch { /* ignore */ } }} style={{ ...S.lien, display: 'inline-block', padding: '10px 0 4px' }}>Ouvrir le calendrier →</Link>
    </section>
  )
}

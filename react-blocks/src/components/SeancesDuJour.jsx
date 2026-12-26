// Le plan du jour (Mon plan et Atelier), perso et pro : minuteur, planning à valider, séances à cocher ou à chronométrer,
// retards à ramener, tâches à terminer. C'est le seul endroit du site qui montre la journée du plan.
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDonnéesSynchronisées } from '../lib/synchro'
import { fusionner } from '../lib/fusion'
import { configPlan } from '../lib/plan/stockage'
import { ajouterSession, compléterPlan, dateCourte, heures, parId, priorité, priorités, proposition, raisons, réalisés, réaliséDe, statutEffectif } from '../lib/plan/moteur'
import { enRetard, séancesLe } from '../lib/atelier/calendrier'
import { cocher, heureFr } from '../lib/atelier/seances'
import { ramener } from '../lib/atelier/series'
import { séancesDuJour } from '../lib/timer/lien'
import { useLancer } from '../lib/timer/lancer'
import { AjoutTemps, Minuteur } from './plan/commun'
import { styles } from './plan/outils'
import { ATerminer, Replanification } from './plan/VueAujourdhui'

function useSéances({ T, S, espace, nom, auj, dire }) {
  const { occupé, lancer } = useLancer()
  const [config] = useState(() => configPlan(espace)), { data: plan, setData } = useDonnéesSynchronisées(config, compléterPlan)
  const prop = useMemo(() => proposition(plan, auj), [plan, auj]), prios = useMemo(() => priorités(plan, auj), [plan, auj])
  const titres = new Map(plan.tâches.map(t => [t.id, `${t.priorité !== 'auto' ? `${priorité(t.priorité).emoji} ` : ''}${t.titre}`])), retards = enRetard(plan, auj)
  const jour = [...séancesLe(plan, auj)].sort((a, b) => (a.heure || '99').localeCompare(b.heure || '99'))
  const ctx = { T, S: styles(T), data: plan, auj, prop, prios, espace, annoncer: texte => dire({ texte }), maj: fn => setData(d => fn(compléterPlan(d))) }
  // seul ce qui change est écrit : « Annuler » ne défait que cela
  const agir = (calcul, texte) => {
    const après = calcul(plan)
    setData(d => fusionner(plan, après, d))
    dire({ texte: typeof texte === 'function' ? texte(après) : texte, annuler: () => setData(d => fusionner(après, plan, d)) })
  }
  const faite = p => agir(d => cocher(d, p.id, auj), après => { const m = réaliséDe(après, p.tâcheId) - réaliséDe(plan, p.tâcheId); return m ? `${heures(m)} enregistrée${m === 60 ? '' : 's'}.` : 'Séance faite : ton temps était déjà compté.' })
  const bouton = { ...S.bouton(false), minHeight: 44, minWidth: 44, padding: '0 10px', fontSize: 13 }
  const ligne = (p, tard) => (
    <li key={p.id} style={{ display: 'grid', gridTemplateColumns: '44px minmax(0, 1fr) auto', alignItems: 'center', gap: 4, minHeight: 50, borderTop: `1px solid ${T.border}` }}>
      <button onClick={() => faite(p)} disabled={p.fait} aria-label={`${p.fait ? 'Déjà faite' : 'Séance faite'} : ${titres.get(p.tâcheId)}`} style={{ width: 44, height: 44, display: 'grid', placeItems: 'center', border: 'none', background: 'none', cursor: p.fait ? 'default' : 'pointer', touchAction: 'manipulation' }}>
        <span style={{ width: 26, height: 26, borderRadius: 13, border: '2px solid #237a52', background: p.fait ? '#237a52' : 'transparent', color: '#fff', fontWeight: 800, fontSize: 14, lineHeight: '22px' }}>{p.fait ? '✓' : ''}</span>
      </button>
      <span style={{ minWidth: 0, padding: '6px 0' }}>
        <span style={{ display: 'block', fontSize: 15, lineHeight: 1.3, textDecoration: p.fait ? 'line-through' : 'none', color: p.fait ? T.textMuted : T.text }}>{titres.get(p.tâcheId)}</span>
        <span style={{ fontSize: 12.5, color: tard ? T.danger : T.textMuted }}>{[tard && dateCourte(p.date), !tard && p.heure && heureFr(p.heure), heures(p.minutes), nom].filter(Boolean).join(' · ')}</span>
      </span>
      {tard ? <button onClick={() => agir(d => ramener(d, p.id, auj).plan, 'Ramenée à aujourd\'hui.')} aria-label={`Ramener ${titres.get(p.tâcheId)} à aujourd'hui`} style={bouton}>Aujourd'hui</button>
        : !p.fait && !plan.enCours && !occupé && <button onClick={() => lancer(séancesDuJour(plan, espace, auj).find(l => l.placementId === p.id))} aria-label={`Démarrer le minuteur : ${titres.get(p.tâcheId)}`} style={bouton}>▶</button>}
    </li>
  )
  // la tâche la plus utile s'il reste du temps, en dehors des séances du jour
  const idx = parId(plan.tâches), réal = réalisés(plan.sessions), prévues = new Set(jour.map(p => p.tâcheId))
  const enPlus = prios.find(p => ['à faire', 'en cours'].includes(statutEffectif(p.t, idx, réal)) && p.restant > 0 && !prévues.has(p.t.id))
  return { ctx, nom, occupé, lancer, jour: jour.map(p => ligne(p, false)), retards: retards.map(p => ligne(p, true)), faites: jour.filter(p => p.fait).length, enPlus, àArbitrer: prop.alertes.filter(a => a.gravité === 'erreur').length }
}

export default function SeancesDuJour({ T, S, foyer, auj }) {
  const [message, setMessage] = useState(null)
  const perso = useSéances({ T, S, espace: `${foyer.préfixe}perso`, nom: 'Perso', auj, dire: setMessage }), pro = useSéances({ T, S, espace: `${foyer.préfixe}pro`, nom: 'Pro', auj, dire: setMessage }), deux = [perso, pro]
  const jour = [...perso.jour, ...pro.jour], retards = [...perso.retards, ...pro.retards], liste = { listStyle: 'none', margin: 0, padding: 0 }, reste = jour.length > perso.faites + pro.faites
  const plus = !reste && deux.find(e => e.enPlus && !e.ctx.data.enCours && !e.occupé)
  return (
    <>
      {deux.map(e => <Minuteur key={e.nom} ctx={e.ctx} />)}
      <section style={S.carte} aria-labelledby="titre-seances">
        <h2 id="titre-seances" style={S.titre}>🗓️ Mes séances <span style={{ marginLeft: 'auto', textTransform: 'none', letterSpacing: 0, fontSize: 13 }}>{jour.length ? `${perso.faites + pro.faites}/${jour.length}` : ''}</span></h2>
        {jour.length ? <ul style={liste}>{jour}</ul> : <p style={S.discret}>Aucune séance posée aujourd'hui.</p>}
        {retards.length > 0 && (
          <details style={{ marginTop: 8 }}>
            <summary style={{ cursor: 'pointer', minHeight: 44, display: 'flex', alignItems: 'center', fontFamily: 'inherit', fontWeight: 700, fontSize: 14 }}>⏳ {retards.length} séance{retards.length > 1 ? 's' : ''} en retard ▾</summary>
            <ul style={liste}>{retards}</ul>
          </details>
        )}
        {message && <p role="status" style={{ ...S.discret, marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>{message.texte} {message.annuler && <button onClick={() => { message.annuler(); setMessage(null) }} style={{ ...S.bouton(false), minHeight: 44 }}>Annuler</button>}</p>}
        {plus && (
          <div style={{ marginTop: 10, padding: 10, borderRadius: 12, background: T.surface2, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ flex: '1 1 200px', fontSize: 13.5, lineHeight: 1.4 }}>⚡ Du temps en plus ? <b>{plus.enPlus.t.titre}</b> <span style={{ color: T.textMuted }}>· {raisons(plus.enPlus)[0]}</span></span>
            <button onClick={() => plus.lancer({ type: 'plan', espace: plus.ctx.espace, tâcheId: plus.enPlus.t.id, titre: plus.enPlus.t.titre, minutes: Math.min(plus.enPlus.restant, plus.ctx.data.dispo.séanceMax) })} style={{ ...S.bouton(false), minHeight: 44 }}>▶ Commencer</button>
            <AjoutTemps ctx={plus.ctx} onAjouter={m => { plus.ctx.maj(d => ajouterSession(d, plus.enPlus.t.id, m, { date: auj })); setMessage({ texte: `${heures(m)} ajoutées.` }) }} />
          </div>
        )}
        <Link to={`/atelier/${foyer.préfixe}perso`} onClick={() => { try { sessionStorage.setItem('react-blocs-atelier-etape', 'calendrier') } catch { /* ignore */ } }} style={{ ...S.lien, display: 'inline-block', padding: '10px 0 4px' }}>Ouvrir le calendrier →</Link>
      </section>
      {deux.filter(e => e.ctx.data.tâches.length).map(e => (
        <div key={e.nom}>
          <Replanification ctx={e.ctx} />
          {e.àArbitrer > 0 && <Link to={`/plan/${e.ctx.espace}`} style={{ ...S.carte, display: 'block', textDecoration: 'none', color: T.text, borderColor: T.danger, fontSize: 14 }}>⚠️ {e.àArbitrer} choix à faire dans Mon plan {e.nom.toLowerCase()} →</Link>}
          <ATerminer ctx={e.ctx} />
        </div>
      ))}
    </>
  )
}

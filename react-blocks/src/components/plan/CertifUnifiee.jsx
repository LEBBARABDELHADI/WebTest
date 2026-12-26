// La page « Préparation certification » branchée sur le plan unifié : mêmes tâches, mêmes séances, même date
// d'examen que dans /plan (une seule source de vérité). L'ancien moteur reste accessible le temps d'une version.
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { grotesk } from '../../lib/theme'
import { PROGRAMMES } from '../../lib/certification'
import { importerCertification, avancementCertification, idObjectif, réglagesDepuisCertification } from '../../lib/plan/certification'
import { proposition, priorités, parId, heures, dateCourte, écart, aujourdhui } from '../../lib/plan/moteur'
import { styles } from './outils'
import { Alertes, Barre, Minuteur } from './commun'
import { CarteSeance, Replanification } from './VueAujourdhui'

export default function CertifUnifiee({ T, espace, cert, plan, setPlan, brut, importé, unifié, onMoteur, annoncer }) {
  const navigate = useNavigate()
  const [auj] = useState(aujourdhui)
  const prog = PROGRAMMES[cert]
  const réglages = réglagesDepuisCertification(brut, cert)
  const [examen, setExamen] = useState(réglages.examen)
  const prop = useMemo(() => proposition(plan, auj), [plan, auj])
  const prios = useMemo(() => priorités(plan, auj), [plan, auj])
  const S = styles(T)
  const ctx = {
    T, S, data: plan, auj, prop, prios, espace, annoncer,
    maj: fn => setPlan(d => fn(d)),
    ouvrirTâche: () => { try { sessionStorage.setItem('react-blocs-plan-onglet', 'objectifs') } catch { /* ignore */ } navigate(`/plan/${espace}`) },
  }
  const importer = () => { const r = importerCertification(plan, cert, prog, { examen, acquis: réglages.acquis }); setPlan(() => r.data); onMoteur('unifié'); annoncer(`✓ ${r.créées} tâches dans ton plan unifié`) }

  if (!importé) return (
    <section aria-label="Plan unifié" style={{ ...S.carte, borderColor: T.accent }}>
      <p style={S.étiquette}>🧭 Nouveau : le plan unifié</p>
      <p style={{ fontSize: 14, lineHeight: 1.55, margin: '0 0 10px' }}>Un seul calendrier pour tout : cette certification devient des tâches dans <b>Mon plan</b>, avec les prérequis du parcours (Pretest, cours, labs après leur cours, révisions, Practice Exam), le suivi du temps et des alertes si la date ne tient pas.</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'end' }}>
        <label style={S.label}>Date d'examen<input type="date" value={examen} onChange={e => setExamen(e.target.value)} style={S.champ} /></label>
        <button onClick={importer} style={S.bouton(true)}>Passer au plan unifié</button>
      </div>
      {réglages.origine === 'ancien' && <p style={{ ...S.méta, margin: '8px 0 0' }}>Date reprise de ton plan précédent.</p>}
    </section>
  )
  if (!unifié) return (
    <div style={{ ...S.carte, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
      <span style={{ flex: '1 1 220px', fontSize: 13.5, lineHeight: 1.45 }}>Ancien moteur affiché. Il ne voit pas tes autres tâches et ses séances ne comptent pas dans Mon plan.</span>
      <button onClick={() => onMoteur('unifié')} style={S.bouton(true)}>Revenir au plan unifié</button>
    </div>
  )
  const obj = plan.objectifs.find(o => o.id === idObjectif(cert))
  const a = avancementCertification(plan, cert, prog)
  const idx = parId(plan.tâches)
  const duJour = plan.placements.filter(p => p.date === auj && idx.get(p.tâcheId)?.source?.cert === cert)
  const alertes = prop.alertes.filter(x => x.objectifId === obj.id || x.tâches?.some(id => idx.get(id)?.source?.cert === cert))
  const fin = prop.placements.filter(p => idx.get(p.tâcheId)?.source?.cert === cert).map(p => p.date).sort().at(-1)
  return (
    <>
      <Minuteur ctx={ctx} />
      <section aria-label="Plan unifié" style={S.carte}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
          <p style={{ ...S.étiquette, margin: 0 }}>🧭 Dans mon plan unifié</p>
          <b style={{ fontFamily: grotesk, fontSize: 22, color: T.accent }}>{a.pourcent} %</b>
        </div>
        <div style={{ margin: '8px 0 4px' }}><Barre T={T} valeur={a.fait} max={a.total} couleur="#2e9e6b" label="Avancement" /></div>
        <div style={S.méta}>{heures(a.fait)} faites sur {heures(a.total)}{obj.échéance ? ` · examen le ${dateCourte(obj.échéance)} (J-${Math.max(0, écart(auj, obj.échéance))})` : ''}{fin ? ` · fin du parcours prévue le ${dateCourte(fin)}` : ''}</div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'end', marginTop: 10 }}>
          <label style={S.label}>Date d'examen<input type="date" value={obj.échéance} onChange={e => setPlan(d => ({ ...d, objectifs: d.objectifs.map(o => (o.id === obj.id ? { ...o, échéance: e.target.value } : o)) }))} style={S.champ} /></label>
          <Link to={`/plan/${espace}`} style={{ ...S.bouton(), display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>Ouvrir Mon plan</Link>
          {cert === 'aws-cloudops' && <Link to={`/pret/${espace}`} style={{ ...S.bouton(true), display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>📊 Suis-je prêt ?</Link>}
        </div>
      </section>
      <Replanification ctx={ctx} />
      <Alertes ctx={ctx} alertes={alertes} max={3} />
      <section aria-label="Séances du jour" style={S.carte}>
        <p style={S.étiquette}>Aujourd'hui · {dateCourte(auj)}</p>
        {!duJour.length && <p style={{ fontSize: 14, color: T.textMuted, margin: 0 }}>{plan.placements.length ? 'Pas de séance de cette certification aujourd\'hui.' : 'Valide le planning ci-dessus pour voir tes séances.'}</p>}
        {duJour.map(p => <CarteSeance key={p.id} ctx={ctx} p={p} t={idx.get(p.tâcheId)} aujourdhui />)}
      </section>
      <section aria-label="Domaines" style={S.carte}>
        <p style={S.étiquette}>Avancement par domaine</p>
        {a.domaines.map(d => (
          <div key={d.id} style={{ marginBottom: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}><span>{d.nom}</span><span style={S.méta}>{d.poids} % de l'examen · {d.total ? Math.round((d.fait / d.total) * 100) : 0} %</span></div>
            <Barre T={T} valeur={d.fait} max={d.total} hauteur={5} label={d.nom} />
          </div>
        ))}
      </section>
      <button onClick={() => { if (window.confirm('Afficher l\'ancien moteur de cette page ? Ses séances ne comptent pas dans Mon plan.')) onMoteur('ancien') }} style={{ ...S.bouton(), marginBottom: 14, fontSize: 12.5 }}>Afficher l'ancien moteur (archive)</button>
    </>
  )
}

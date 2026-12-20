// Vue « Mes certifications » : import des programmes dans le plan, avancement par domaine, date d'examen et faisabilité.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { grotesk } from '../../lib/theme'
import { PROGRAMMES } from '../../lib/certification'
import { importerCertification, avancementCertification, idObjectif, réglagesDepuisCertification } from '../../lib/plan/certification'
import { parId, réalisés, statutEffectif, heures, dateCourte, écart } from '../../lib/plan/moteur'
import { Alertes, Barre } from './commun'

function Import({ ctx, cert, prog, réglages }) {
  const { S, maj, annoncer } = ctx
  const [examen, setExamen] = useState(réglages.examen)
  const nbAcquis = Object.values(réglages.acquis).filter(Boolean).length
  return (
    <div style={{ display: 'grid', gap: 10, marginTop: 8 }}>
      <p style={{ ...S.méta, margin: 0 }}>{prog.domaines.flatMap(d => d.sujets).length} sujets et {(prog.blancs || [1, 2, 3]).length} examens blancs deviennent des tâches, avec leurs prérequis.{nbAcquis ? ` ${nbAcquis} acquis repris de la page certification.` : ''}{réglages.origine === 'ancien' ? ' Date reprise de ton plan précédent.' : ''}</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'end' }}>
        <label style={S.label}>Date d'examen<input type="date" value={examen} onChange={e => setExamen(e.target.value)} style={S.champ} /></label>
        <button onClick={() => { const r = importerCertification(ctx.data, cert, prog, { examen, acquis: réglages.acquis }); maj(() => r.data); annoncer(`✓ ${r.créées} tâches créées dans le plan`) }} style={S.bouton(true)}>Importer dans mon plan</button>
      </div>
    </div>
  )
}

function Certif({ ctx, cert, prog, réglages }) {
  const { T, S, data, maj, annoncer, prop, espace } = ctx
  const obj = data.objectifs.find(o => o.id === idObjectif(cert))
  if (!obj) return (
    <section style={S.carte} aria-label={prog.nom}>
      <h2 style={{ fontFamily: grotesk, fontSize: 16, margin: 0 }}>{prog.icône} {prog.court} <span style={S.méta}>· {prog.code}</span></h2>
      <Import ctx={ctx} cert={cert} prog={prog} réglages={réglages} />
    </section>
  )
  const a = avancementCertification(data, cert, prog)
  const idx = parId(data.tâches), réal = réalisés(data.sessions)
  const siennes = data.tâches.filter(t => t.source?.cert === cert)
  const bloquées = siennes.filter(t => statutEffectif(t, idx, réal) === 'bloquée').length
  const restant = siennes.filter(t => !['terminée', 'abandonnée'].includes(t.statut)).reduce((n, t) => n + Math.max(0, t.estimation - (réal.get(t.id) || 0)), 0)
  const fin = prop.placements.filter(p => idx.get(p.tâcheId)?.source?.cert === cert).map(p => p.date).sort().at(-1)
  const alertes = prop.alertes.filter(x => x.objectifId === obj.id || x.tâches?.some(id => idx.get(id)?.source?.cert === cert))
  return (
    <section style={S.carte} aria-label={prog.nom}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
        <h2 style={{ fontFamily: grotesk, fontSize: 17, margin: 0 }}>{prog.icône} {prog.court} <span style={S.méta}>· {prog.code}</span></h2>
        <b style={{ fontFamily: grotesk, fontSize: 20, color: T.accent }}>{a.pourcent} %</b>
      </div>
      <div style={{ margin: '8px 0 4px' }}><Barre T={T} valeur={a.fait} max={a.total} couleur="#2e9e6b" label="Avancement de la certification" /></div>
      <div style={S.méta}>{heures(a.fait)} faites sur {heures(a.total)} · reste {heures(restant)} · {bloquées} tâche{bloquées > 1 ? 's' : ''} en attente de prérequis</div>
      <div style={{ display: 'grid', gap: 6, margin: '12px 0' }}>
        {a.domaines.map(d => (
          <div key={d.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}><span>{d.nom}</span><span style={S.méta}>{d.poids} % · {d.total ? Math.round((d.fait / d.total) * 100) : 0} %</span></div>
            <Barre T={T} valeur={d.fait} max={d.total} hauteur={5} label={d.nom} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'end' }}>
        <label style={S.label}>Date d'examen<input type="date" value={obj.échéance} onChange={e => maj(d => ({ ...d, objectifs: d.objectifs.map(o => (o.id === obj.id ? { ...o, échéance: e.target.value } : o)) }))} style={S.champ} /></label>
        <div style={{ ...S.méta, paddingBottom: 12 }}>{obj.échéance ? `J-${Math.max(0, écart(ctx.auj, obj.échéance))}` : 'Pas de date'}{fin ? ` · fin du parcours prévue le ${dateCourte(fin)}` : ''}</div>
      </div>
      {obj.échéance && !alertes.some(x => x.type === 'irréalisable') && fin && <p style={{ fontSize: 13.5, color: '#2e9e6b', margin: '8px 0 0' }}>✅ Tenable : le parcours finit avant l'examen avec tes disponibilités actuelles.</p>}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
        <Link to={`/certification/${espace}`} style={{ ...S.bouton(), display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>🎓 Page certification</Link>
        <button onClick={() => { const r = importerCertification(data, cert, prog, { acquis: {} }); maj(() => r.data); annoncer(r.créées ? `✓ ${r.créées} nouvelles tâches` : '✓ Déjà à jour : aucun doublon créé') }} style={S.bouton()}>↻ Mettre à jour depuis le programme</button>
      </div>
      {alertes.length > 0 && <div style={{ marginTop: 12 }}><Alertes ctx={ctx} alertes={alertes} max={3} /></div>}
    </section>
  )
}

export default function VueCertifications({ ctx }) {
  const { S, espace } = ctx
  let brut = null
  try { brut = JSON.parse(localStorage.getItem(`react-blocs-certification-${espace}`) || 'null') } catch { brut = null }
  const importées = Object.keys(PROGRAMMES).filter(c => ctx.data.objectifs.some(o => o.id === idObjectif(c)))
  const ordre = [...importées, ...Object.keys(PROGRAMMES).filter(c => !importées.includes(c))]
  return (
    <>
      <p style={{ ...S.méta, margin: '0 0 12px' }}>Une seule source : les séances cochées ici ou dans la page certification sont les mêmes. Le parcours suit l'ordre Skill Builder : guide, Pretest, cours, labs après leur cours, révisions par domaine, puis Practice Exam.</p>
      {ordre.map(c => <Certif key={c} ctx={ctx} cert={c} prog={PROGRAMMES[c]} réglages={réglagesDepuisCertification(brut, c)} />)}
    </>
  )
}

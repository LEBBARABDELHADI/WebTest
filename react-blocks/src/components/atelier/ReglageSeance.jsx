// Régler une séance posée : la décaler dans la journée (heure), dans la semaine (jour) ou de semaine en semaine,
// changer sa durée, la retirer. Pour une séance répétée : elle seule, ou elle et les suivantes.
import { useState } from 'react'
import { ajouter, heures, jour, lundi, dateCourte } from '../../lib/plan/moteur'
import { libre } from '../../lib/atelier/calendrier'
import { décaler, décalerAu, régler, retirer, rangDans, chevauche } from '../../lib/atelier/seances'

const LETTRES = ['D', 'L', 'M', 'M', 'J', 'V', 'S']

export default function ReglageSeance({ ctx, p, t, suivre }) {
  const { plan, auj, majPlan, annoncer } = ctx
  const [portée, setPortée] = useState('une')
  const rang = rangDans(plan, p), suite = rang?.suivantes > 1 && portée === 'suite'
  const défaire = () => majPlan(x => ({ ...x, placements: plan.placements, tâches: plan.tâches }))
  const appliquer = (r, texte, date) => {
    if (r.raison) { annoncer(r.raison); return }
    majPlan(() => r.plan); annoncer(`${r.nombre > 1 ? `${r.nombre} séances : ` : ''}${texte}`, défaire)
    if (date) suivre(date, p.id)
  }
  const qui = suite ? 'suite' : 'une'
  const auJour = d => appliquer(décalerAu(plan, p.id, d, qui, auj), `${suite ? 'déplacées' : 'Déplacée'} au ${dateCourte(d)}${libre(plan, d) < p.minutes ? ', qui déborde' : ''}`, d)
  const semaine = n => { const d = ajouter(p.date, 7 * n); appliquer(décaler(plan, p.id, { jours: 7 * n }, qui, auj), `${suite ? 'décalées' : 'Décalée'} d'une semaine`, d) }
  const minutes = n => appliquer(décaler(plan, p.id, { minutes: n }, qui, auj), `${Math.abs(n)} min plus ${n < 0 ? 'tôt' : 'tard'}`)
  const lun = lundi(p.date), gêne = chevauche(plan, p)
  const durées = [...new Set([15, 30, 45, 60, 90, 120, 180, 240, p.minutes])].sort((a, b) => a - b)
  return (
    <div className="at-reglage">
      {rang?.suivantes > 1 && (
        <div className="at-ligne" role="radiogroup" aria-label="Appliquer à" style={{ gap: 6 }}>
          {[['une', 'Cette séance'], ['suite', `Et les suivantes (${rang.suivantes})`]].map(([id, nom]) => <button key={id} role="radio" aria-checked={portée === id} className="at-puce" onClick={() => setPortée(id)}>{nom}</button>)}
        </div>
      )}
      <div>
        <p className="at-doux">Dans la journée</p>
        <div className="at-ligne" style={{ gap: 6 }}>
          <input type="time" className="at-champ" style={{ width: 112, flex: 'none' }} aria-label={`Heure de « ${t.titre} »`} value={p.heure || ''} onChange={e => majPlan(x => régler(x, p.id, { heure: e.target.value }, qui))} />
          <button className="at-btn petit" onClick={() => minutes(-30)}>−30 min</button>
          <button className="at-btn petit" onClick={() => minutes(30)}>+30 min</button>
        </div>
        {gêne && <p className="at-doux" style={{ color: 'var(--danger)' }}>En même temps que « {gêne} ».</p>}
      </div>
      <div>
        <p className="at-doux">Dans la semaine</p>
        <div className="at-sept" role="group" aria-label={`Jour de « ${t.titre} »`}>
          {Array.from({ length: 7 }, (_, k) => ajouter(lun, k)).map(d => <button key={d} className="at-puce" aria-pressed={d === p.date} disabled={d < auj} aria-label={`${d === p.date ? 'Posée le' : 'Déplacer au'} ${dateCourte(d)}`} onClick={() => d !== p.date && auJour(d)}><span>{LETTRES[jour(d).getDay()]}<br />{jour(d).getDate()}</span></button>)}
        </div>
        <div className="at-ligne" style={{ gap: 6, marginTop: 6 }}>
          <button className="at-btn petit" disabled={ajouter(p.date, -7) < auj} onClick={() => semaine(-1)}>← Une semaine</button>
          <button className="at-btn petit" onClick={() => semaine(1)}>Une semaine →</button>
        </div>
      </div>
      <div className="at-ligne at-entre">
        <label className="at-ligne" style={{ gap: 8 }}><span className="at-doux">Durée</span><select className="at-champ" style={{ width: 'auto' }} aria-label={`Durée de « ${t.titre} »`} value={p.minutes} onChange={e => majPlan(x => régler(x, p.id, { minutes: +e.target.value }, qui))}>{durées.map(m => <option key={m} value={m}>{heures(m)}</option>)}</select></label>
        <button className="at-btn nu" style={{ color: 'var(--danger)' }} onClick={() => appliquer(retirer(plan, p.id, qui), suite ? 'retirées' : 'Séance retirée')}>Retirer{suite ? ` les ${rang.suivantes}` : ''}</button>
      </div>
    </div>
  )
}

// Le jour choisi : son temps, sa couleur à lui (emoji, note), ses séances, et ce que Programme y a mis.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ajouter, capacité, heures, jour } from '../../lib/plan/moteur'
import { cocher, libre, retirerSéance, réglerJour, réglerSéance } from '../../lib/atelier/calendrier'
import { couleurDe, jourLong, majuscule } from './outils'

const SIGNES = ['', '⭐', '🎉', '✈️', '👨‍👩‍👧', '🏃', '😴']

export default function FicheJour({ ctx, date, séances, autres, àPoser, poserTâche, poignée, occupé }) {
  const { plan, atelier, auj, majPlan, majAtelier, annoncer } = ctx
  const [plus, setPlus] = useState(false)
  const [ouverte, setOuverte] = useState(null)       // séance dont on règle l'heure et le jour
  const cap = capacité(plan.dispo, date), habituel = plan.dispo.semaine[jour(date).getDay()], propre = plan.dispo.exceptions[date] != null
  const perso = atelier.jours[date] || {}, thème = atelier.rythme[jour(date).getDay()]
  const place = libre(plan, date), passé = date < auj
  const tâches = new Map(plan.tâches.map(t => [t.id, t]))
  const marquer = champs => majAtelier(d => {
    const j = { ...(d.jours[date] || {}), ...champs }
    if (!j.emoji) delete j.emoji
    if (!j.note) delete j.note
    const { [date]: _avant, ...reste } = d.jours; void _avant
    return { ...d, jours: Object.keys(j).length ? { ...reste, [date]: j } : reste }
  })
  const triées = [...séances].sort((a, b) => (a.heure || '99').localeCompare(b.heure || '99'))
  const bouger = (p, n) => {
    const d = ajouter(p.date, n)
    if (d < auj) return
    majPlan(x => réglerSéance(x, p.id, { date: d }))
    annoncer(`Déplacée ${n > 0 ? 'au lendemain' : 'à la veille'}${libre(plan, d) < p.minutes ? ', mais ce jour déborde' : ''}`, () => majPlan(x => réglerSéance(x, p.id, { date: p.date })))
  }
  const retirer = p => { const avant = plan.placements; majPlan(x => retirerSéance(x, p.id)); annoncer('Séance retirée : la tâche est de nouveau à poser', () => majPlan(x => ({ ...x, placements: avant }))) }
  // une seule séance ce jour-là : ses réglages sont ouverts d'office
  const réglable = p => (ouverte == null ? triées.length === 1 : ouverte === p.id)
  const temps = [...new Set([0, 30, 60, 90, 120, 180, 240, 360, habituel, cap])].sort((a, b) => a - b)

  return (
    <section className="at-carte at-pile" aria-label={`Jour : ${jourLong(date)}`}>
      <div>
        <h2>{perso.emoji ? `${perso.emoji} ` : ''}{majuscule(jourLong(date))}</h2>
        <p className="at-doux">{thème?.nom ? `${thème.emoji || ''} ${thème.nom} · `.trimStart() : ''}{passé ? 'Jour passé' : cap ? `${heures(occupé)} posées, ${heures(place)} libres` : 'Repos'}</p>
      </div>

      {triées.length > 0 && (
        <div>
          {triées.map(p => {
            const t = tâches.get(p.tâcheId), o = plan.objectifs.find(x => x.id === t.objectifId)
            return (
              <div key={p.id} className="at-seance" style={{ opacity: p.fait ? 0.65 : 1 }}>
                {!p.fait && !passé ? <button className="at-poignee" aria-label={`Glisser « ${t.titre} » vers un autre jour`} title="Glisser vers un autre jour" {...poignée({ séanceId: p.id, titre: t.titre })}>⠿</button> : <span className="at-point" style={{ background: couleurDe(plan, t.objectifId), justifySelf: 'center' }} />}
                <button className="at-nu" disabled={p.fait || passé} aria-expanded={!p.fait && !passé ? réglable(p) : undefined} onClick={() => setOuverte(o => (o === p.id ? '' : p.id))}>
                  <b style={{ fontWeight: 650, textDecoration: p.fait ? 'line-through' : 'none' }}>{t.titre}</b>
                  <span className="at-doux" style={{ display: 'block' }}><span className="at-point" style={{ background: couleurDe(plan, t.objectifId), display: 'inline-block', marginRight: 6 }} />{p.heure ? `${p.heure.replace(':', ' h ')} · ` : ''}{heures(p.minutes)}{o ? ` · ${o.titre}` : ''}{!p.épinglé && !p.fait ? ' · déplaçable par Mon plan' : ''}</span>
                </button>
                {p.fait ? <span className="at-doux">faite</span> : <button className="at-btn petit" style={{ background: '#2e9e6b', borderColor: '#2e9e6b', color: '#fff' }} aria-label={`Séance faite : ${t.titre}`} onClick={() => { const avant = plan; majPlan(x => cocher(x, p.id, auj)); annoncer(`${heures(p.minutes)} enregistrées`, () => majPlan(() => avant)) }}>✓</button>}
                {!p.fait && !passé && réglable(p) && (
                  <div className="at-ligne" style={{ gridColumn: '2 / -1', gap: 5 }}>
                    <input type="time" className="at-champ" style={{ width: 118, minHeight: 44, padding: '4px 8px', fontSize: 14.5 }} aria-label={`Heure de « ${t.titre} »`} value={p.heure || ''} onChange={e => majPlan(x => réglerSéance(x, p.id, { heure: e.target.value }))} />
                    <button className="at-btn petit" disabled={date <= auj} aria-label={`Avancer « ${t.titre} » d'un jour`} onClick={() => bouger(p, -1)}>←</button>
                    <button className="at-btn petit" aria-label={`Reporter « ${t.titre} » d'un jour`} onClick={() => bouger(p, 1)}>→</button>
                    <button className="at-btn nu petit" aria-label={`Retirer « ${t.titre} » de ce jour`} onClick={() => retirer(p)}>✕</button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
      {!triées.length && !autres.length && <p className="at-doux">{passé ? 'Rien n\'était posé.' : 'Rien de posé.'}</p>}

      {autres.length > 0 && (
        <div className="at-pile" style={{ gap: 2 }}>
          <p className="at-doux">Dans Programme</p>
          {autres.map((e, k) => <Link key={k} to={e.lien} style={{ color: 'var(--text)', textDecoration: e.fait ? 'line-through' : 'none', padding: '8px 0', display: 'block' }}>{e.titre}{e.retard ? <span style={{ color: 'var(--danger)', fontSize: 13 }}> · en retard</span> : null}</Link>)}
        </div>
      )}

      {!passé && àPoser.length > 0 && (
        <div className="at-pile" style={{ gap: 7 }}>
          <p className="at-doux">{place ? 'Poser ce jour-là' : 'Ce jour est plein'}</p>
          {place > 0 && <div className="at-reserve">{àPoser.slice(0, plus ? 40 : 5).map(({ t, reste }) => <button key={t.id} className="at-puce" style={{ touchAction: 'auto' }} onClick={() => poserTâche(t.id, date)}><span>＋ {t.titre}</span><b style={{ fontWeight: 600, opacity: 0.7 }}>{heures(reste)}</b></button>)}{àPoser.length > 5 && !plus && <button className="at-btn nu" onClick={() => setPlus(true)}>Voir les {àPoser.length - 5} autres</button>}</div>}
        </div>
      )}

      {!passé && (
        <div className="at-pile" style={{ gap: 9, borderTop: '1px solid var(--border)', paddingTop: 12 }}>
          <label className="at-ligne at-entre" style={{ flexWrap: 'nowrap' }}><span className="at-doux" style={{ flex: 'none' }}>Temps ce jour-là</span>
            <select className="at-champ" style={{ width: 'auto' }} value={propre ? cap : 'habituel'} onChange={e => majPlan(x => réglerJour(x, date, e.target.value === 'habituel' ? null : +e.target.value))}>
              <option value="habituel">Habituel ({habituel ? heures(habituel) : 'repos'})</option>
              {temps.map(m => <option key={m} value={m}>{m ? heures(m) : 'Repos'}</option>)}
            </select>
          </label>
          <div className="at-ligne" role="radiogroup" aria-label="Signe du jour" style={{ gap: 2 }}>
            {SIGNES.map(s => <button key={s || 'aucun'} role="radio" aria-checked={(perso.emoji || '') === s} aria-label={s ? `Signe ${s}` : 'Aucun signe'} className="at-btn nu petit" style={{ minWidth: 42, padding: 0, fontSize: 19, ...((perso.emoji || '') === s ? { background: 'var(--surface2)', borderColor: 'var(--accent)' } : {}) }} onClick={() => marquer({ emoji: s })}>{s || '–'}</button>)}
          </div>
          <input className="at-champ" value={perso.note || ''} maxLength={120} placeholder="Une note pour ce jour" aria-label="Note du jour" onChange={e => marquer({ note: e.target.value })} />
        </div>
      )}
      {passé && perso.note && <p>{perso.note}</p>}
    </section>
  )
}

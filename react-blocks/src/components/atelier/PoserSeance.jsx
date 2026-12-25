// Poser une séance : une tâche (existante ou nouvelle), la durée voulue, un jour, une heure si on veut, et une
// répétition chaque semaine. Le résumé dit exactement ce qui sera posé, et quels jours débordent.
import { useEffect, useState } from 'react'
import { ajouter, heures, dateCourte, jour, réalisés } from '../../lib/plan/moteur'
import { resteÀPoser } from '../../lib/atelier/calendrier'
import { occurrences, débordements, poserSéances, décrireSéances } from '../../lib/atelier/seances'
import { ChampDuree } from '../plan/commun'
import { styles } from '../plan/outils'
import { majuscule, phrase } from './outils'

const JOURS = [[1, 'L', 'lundi'], [2, 'M', 'mardi'], [3, 'M', 'mercredi'], [4, 'J', 'jeudi'], [5, 'V', 'vendredi'], [6, 'S', 'samedi'], [0, 'D', 'dimanche']]
const RÉPÉTER = [[0, 'Une fois'], [1, 'Chaque semaine'], [2, 'Une semaine sur deux']]

export default function PoserSeance({ ctx, départ, fermer, après }) {
  const { plan, auj, majPlan, annoncer } = ctx
  const vivantes = plan.tâches.filter(t => t.statut !== 'terminée' && t.statut !== 'abandonnée')
  const réal = réalisés(plan.sessions)
  const conseillée = t => { const r = resteÀPoser(plan, t, auj, réal); return Math.max(5, Math.min(r || t.estimation, 240)) }
  const [f, setF] = useState(() => {
    const t = vivantes.find(x => x.id === départ.tâcheId)
    return { tâcheId: t?.id || '', titre: '', objectifId: plan.objectifs.some(o => o.id === départ.objectifId) ? départ.objectifId : '', date: départ.date < auj ? auj : départ.date, heure: départ.heure || '', minutes: t ? conseillée(t) : 60, répéter: 0, jours: null, au: '', sauter: true }
  })
  const set = c => setF(x => ({ ...x, ...c }))
  useEffect(() => { const k = e => { if (e.key === 'Escape') fermer() }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [fermer])

  const tâche = vivantes.find(t => t.id === f.tâcheId)
  const objectif = plan.objectifs.find(o => o.id === (tâche ? tâche.objectifId : f.objectifId))
  const jours = f.jours || (f.date ? [jour(f.date).getDay()] : [])
  const fin = f.au || (f.date ? ajouter(f.date, 7 * 8 - 1) : '')          // huit semaines, sauf choix
  const toutes = f.date && f.date >= auj ? (f.répéter ? occurrences({ du: f.date, jours, toutes: f.répéter, au: fin }) : [f.date]) : []
  const pleins = débordements(plan, toutes, f.minutes)
  const dates = f.répéter && f.sauter ? toutes.filter(d => !pleins.includes(d)) : toutes
  const prêt = dates.length > 0 && (tâche || f.titre.trim())
  const basculer = j => { const n = jours.includes(j) ? jours.filter(x => x !== j) : [...jours, j]; if (n.length) set({ jours: n }) }
  const raccourcis = f.date ? [['4 semaines', ajouter(f.date, 27)], ['8 semaines', ajouter(f.date, 55)], ['12 semaines', ajouter(f.date, 83)], ...(objectif?.échéance > f.date ? [['Jusqu\'à l\'arrivée', objectif.échéance]] : [])] : []

  const valider = e => {
    e.preventDefault()
    if (!prêt) return
    const avant = plan
    const r = poserSéances(plan, { tâcheId: tâche?.id, titre: f.titre, objectifId: f.objectifId, minutes: f.minutes, heure: f.heure, dates, auj })
    majPlan(() => r.plan)
    annoncer(dates.length > 1 ? `${dates.length} séances posées` : `${heures(f.minutes)} le ${dateCourte(dates[0])}`, () => majPlan(p => ({ ...p, placements: avant.placements, tâches: avant.tâches })))
    après(dates[0], r.plan.tâches.find(t => t.id === r.tâcheId)?.objectifId || '')
  }
  const groupes = [...plan.objectifs.map(o => [o.titre, vivantes.filter(t => t.objectifId === o.id)]), ['Tâches perso', vivantes.filter(t => !plan.objectifs.some(o => o.id === t.objectifId))]].filter(([, l]) => l.length)

  return (
    <div className="at-voile" onClick={e => { if (e.target === e.currentTarget) fermer() }}>
      <form className="at-feuille" role="dialog" aria-modal="true" aria-label="Poser une séance" onSubmit={valider}>
        <div className="at-ligne at-entre" style={{ flexWrap: 'nowrap' }}><h2>Poser une séance</h2><button type="button" className="at-btn petit" onClick={fermer}>Fermer</button></div>

        <div className="at-pile" style={{ gap: 8 }}>
          <label className="at-pile" style={{ gap: 5 }}><span className="at-doux">Tâche</span>
            <select className="at-champ" aria-label="Tâche" value={f.tâcheId} onChange={e => { const t = vivantes.find(x => x.id === e.target.value); set({ tâcheId: e.target.value, ...(t ? { minutes: conseillée(t) } : {}) }) }}>
              <option value="">＋ Nouvelle tâche</option>
              {groupes.map(([nom, l]) => <optgroup key={nom} label={nom}>{[...l].sort((a, b) => a.ordre - b.ordre).map(t => <option key={t.id} value={t.id}>{t.titre}</option>)}</optgroup>)}
            </select>
          </label>
          {!tâche && (
            <>
              <input className="at-champ" value={f.titre} maxLength={140} placeholder="Ex. : Exam topics" aria-label="Nom de la nouvelle tâche" onChange={e => set({ titre: e.target.value })} />
              {plan.objectifs.length > 0 && <label className="at-pile" style={{ gap: 5 }}><span className="at-doux">Pour l'objectif</span><select className="at-champ" aria-label="Pour l'objectif" value={f.objectifId} onChange={e => set({ objectifId: e.target.value })}><option value="">Aucun (tâche perso)</option>{plan.objectifs.map(o => <option key={o.id} value={o.id}>{o.titre}</option>)}</select></label>}
            </>
          )}
        </div>

        <div className="at-pile" style={{ gap: 5 }}><span className="at-doux">Durée de la séance</span><ChampDuree ctx={{ T: ctx.T, S: styles(ctx.T) }} minutes={f.minutes} id="seance" onChange={m => set({ minutes: m })} /></div>

        <div className="at-deux">
          <label className="at-pile" style={{ gap: 5 }}><span className="at-doux">{f.répéter ? 'À partir du' : 'Jour'}</span><input type="date" className="at-champ" required min={auj} value={f.date} onChange={e => set({ date: e.target.value })} /></label>
          <label className="at-pile" style={{ gap: 5 }}><span className="at-doux">Heure (facultatif)</span><input type="time" className="at-champ" value={f.heure} onChange={e => set({ heure: e.target.value })} /></label>
        </div>

        <div className="at-pile" style={{ gap: 8 }}>
          <span className="at-doux">Répéter</span>
          <div className="at-ligne" role="radiogroup" aria-label="Répéter" style={{ gap: 6 }}>{RÉPÉTER.map(([n, nom]) => <button key={n} type="button" role="radio" aria-checked={f.répéter === n} className="at-puce" onClick={() => set({ répéter: n })}>{nom}</button>)}</div>
          {f.répéter > 0 && (
            <>
              <div className="at-sept" role="group" aria-label="Jours de la semaine">{JOURS.map(([j, lettre, nom]) => <button key={j} type="button" className="at-puce" aria-pressed={jours.includes(j)} aria-label={majuscule(nom)} onClick={() => basculer(j)}>{lettre}</button>)}</div>
              <div className="at-ligne" style={{ gap: 6 }}>{raccourcis.map(([nom, d]) => <button key={nom} type="button" className="at-puce" aria-pressed={fin === d} onClick={() => set({ au: d })}>{nom}</button>)}</div>
              <label className="at-ligne" style={{ gap: 8 }}><span className="at-doux">Jusqu'au</span><input type="date" className="at-champ" style={{ width: 'auto', flex: '0 1 180px' }} min={f.date || auj} value={fin} onChange={e => set({ au: e.target.value })} /></label>
            </>
          )}
        </div>

        <div className="at-pile" style={{ gap: 8, borderTop: '1px solid var(--border)', paddingTop: 12 }} aria-live="polite">
          <p>{dates.length ? phrase(majuscule(décrireSéances({ dates, minutes: f.minutes, heure: f.heure, jours: f.répéter ? jours : null, toutes: f.répéter }))) : pleins.length ? 'Tous ces jours sont déjà pleins.' : 'Choisis un jour à venir.'}</p>
          {pleins.length > 0 && (f.répéter
            ? <label className="at-ligne" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}><input type="checkbox" checked={f.sauter} onChange={e => set({ sauter: e.target.checked })} /><span>Sauter {pleins.length > 1 ? `les ${pleins.length} jours déjà pleins` : 'le jour déjà plein'} <span className="at-doux">({pleins.slice(0, 3).map(dateCourte).join(', ')}{pleins.length > 3 ? '…' : ''})</span></span></label>
            : <p className="at-doux">Ce jour débordera : il y reste moins de {heures(f.minutes)}. Tu peux quand même la poser.</p>)}
        </div>
        <button className="at-btn plein" disabled={!prêt}>{dates.length > 1 ? `Poser ${dates.length} séances` : 'Poser la séance'}</button>
      </form>
    </div>
  )
}

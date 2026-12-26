// Écrire d'un trait : « Réviser IAM 30 min à 19 h ». Ce qui a été compris s'affiche dessous et se corrige avant d'ajouter.
import { useState } from 'react'
import { heures, dateCourte } from '../../lib/plan/moteur'
import { lireIdée } from '../../lib/atelier/idees'
import { heureFr } from '../../lib/atelier/seances'

const DURÉES = [15, 30, 45, 60, 90, 120, 180, 240, 360, 480]

// `date` : le jour ouvert (absent : on ajoute seulement une tâche). `objectif` : celui proposé (absent : pas de choix).
// `connue(titre)` : la tâche qui porte déjà ce nom, { titre, minutes } : elle recevra une séance de plus.
export default function ChampRapide({ ctx, date, nom, exemple, objectif, connue, surTexte, envoyer }) {
  const { plan, auj } = ctx
  const [texte, setTexte] = useState('')
  const [choix, setChoix] = useState({})              // corrigé à la main : { minutes, objectifId }
  const lu = lireIdée(texte, auj, { calendrier: !!date }), prêt = texte.trim().length > 0, montré = texte.trim().length > 1
  const déjà = montré ? connue?.(lu.texte) : null, minutes = choix.minutes ?? lu.minutes ?? déjà?.minutes ?? 60, objectifId = choix.objectifId ?? objectif ?? ''
  const jourLu = lu.date && lu.date >= auj ? lu.date : date
  const écrire = v => { setTexte(v); surTexte?.(v) }
  const valider = e => {
    e.preventDefault()
    if (!prêt) return
    envoyer({ titre: lu.texte, minutes, heure: lu.heure || '', date: jourLu, échéance: date ? '' : lu.date || '', objectifId, impact: lu.impact })
    écrire(''); setChoix({})
  }
  return (
    <form onSubmit={valider} className="at-pile" style={{ gap: 8 }}>
      <div className="at-ligne" style={{ flexWrap: 'nowrap' }}>
        <input className="at-champ" value={texte} maxLength={160} placeholder={exemple} aria-label={nom} enterKeyHint="done" autoComplete="off" onChange={e => écrire(e.target.value)} />
        <button className="at-btn plein petit" disabled={!prêt}>Ajouter</button>
      </div>
      {montré && (
        <div className="at-compris">
          <select className="at-champ" aria-label="Durée" value={minutes} onChange={e => setChoix(c => ({ ...c, minutes: +e.target.value }))}>{[...new Set([...DURÉES, minutes])].sort((a, b) => a - b).map(m => <option key={m} value={m}>{heures(m)}</option>)}</select>
          {déjà ? <span className="at-doux">de plus pour « {déjà.titre} »</span> : objectif !== undefined && <select className="at-champ" aria-label="Pour quel objectif" value={objectifId} onChange={e => setChoix(c => ({ ...c, objectifId: e.target.value }))}><option value="">Aucun objectif</option>{plan.objectifs.filter(o => o.type !== 'certification').map(o => <option key={o.id} value={o.id}>{o.titre}</option>)}</select>}
          {(date || lu.date) && <span className="at-doux">{date ? dateCourte(jourLu) : `avant le ${dateCourte(lu.date)}`}{lu.heure ? ` à ${heureFr(lu.heure)}` : ''}</span>}
        </div>
      )}
    </form>
  )
}

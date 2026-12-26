// Mon rythme : la semaine type. Le temps de chaque jour (partagé avec « Mon plan »), son nom, et l'objectif auquel
// il est réservé : le remplissage automatique s'en sert.
import { useEffect } from 'react'
import { heures, dateCourte } from '../../lib/plan/moteur'
import { réglerJour, réglerSemaine } from '../../lib/atelier/calendrier'

const NOMS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
const MODÈLES = [
  ['Un peu chaque jour', [60, 60, 60, 60, 60, 60, 60]],
  ['Trois soirs par semaine', [0, 60, 0, 60, 60, 0, 0]],
  ['Plutôt le week-end', [180, 30, 30, 30, 30, 0, 180]],
]
const SIGNES = ['', '🔥', '📚', '🧠', '💻', '🏃', '🎨', '🏠', '👨‍👩‍👧', '🌙']

export default function MonRythme({ ctx, fermer }) {
  const { plan, atelier, auj, majAtelier, agir } = ctx
  useEffect(() => { const k = e => { if (e.key === 'Escape') fermer() }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [fermer])
  const régler = (j, champs) => majAtelier(d => {
    const v = Object.fromEntries(Object.entries({ ...(d.rythme[j] || {}), ...champs }).filter(([, x]) => x))
    const { [j]: _avant, ...reste } = d.rythme; void _avant
    return { ...d, rythme: Object.keys(v).length ? { ...reste, [j]: v } : reste }
  })
  const semaine = plan.dispo.semaine
  const particuliers = Object.entries(plan.dispo.exceptions).filter(([d]) => d >= auj).sort()
  return (
    <div className="at-voile" onClick={e => { if (e.target === e.currentTarget) fermer() }}>
      <div className="at-feuille" role="dialog" aria-modal="true" aria-label="Mon rythme">
        <div className="at-ligne at-entre" style={{ flexWrap: 'nowrap' }}>
          <h2>Mon rythme · {heures(semaine.reduce((a, b) => a + b, 0))} par semaine</h2>
          <button className="at-btn petit" autoFocus onClick={fermer}>Fermer</button>
        </div>
        <p className="at-doux">Le temps que tu peux donner chaque jour. Mon plan utilise le même : le changer ici le change là-bas, et il te proposera un nouveau planning.</p>
        <div className="at-ligne" style={{ gap: 6 }}>
          {MODÈLES.map(([nom, m]) => <button key={nom} className="at-puce" aria-pressed={m.every((x, i) => x === semaine[i])} onClick={() => agir(p => ({ plan: { ...p, dispo: { ...p.dispo, semaine: m } } }), () => `Semaine « ${nom.toLowerCase()} ».`)}>{nom}</button>)}
        </div>
        <div>
          {[1, 2, 3, 4, 5, 6, 0].map(j => {
            const r = atelier.rythme[j] || {}
            return (
              <div key={j} className="at-semaine">
                <b style={{ fontFamily: 'var(--grotesk)', fontSize: 14 }}>{NOMS[j].slice(0, 3)}</b>
                <div className="at-ligne" style={{ flexWrap: 'nowrap', gap: 5 }}>
                  <select className="at-champ" style={{ width: 58, flex: 'none', padding: '6px 4px', textAlign: 'center' }} aria-label={`Signe du ${NOMS[j].toLowerCase()}`} value={r.emoji || ''} onChange={e => régler(j, { emoji: e.target.value })}>{SIGNES.map(s => <option key={s} value={s}>{s || '–'}</option>)}</select>
                  <input className="at-champ" placeholder="Nom du jour" maxLength={24} aria-label={`Nom du ${NOMS[j].toLowerCase()}`} value={r.nom || ''} onChange={e => régler(j, { nom: e.target.value })} />
                </div>
                <select className="at-champ" aria-label={`Temps du ${NOMS[j].toLowerCase()}`} value={semaine[j]} onChange={e => { const m = +e.target.value; agir(p => ({ plan: réglerSemaine(p, j, m) }), () => `${NOMS[j]} : ${m ? heures(m) : 'repos'}.`) }}>{[...new Set([0, 15, 30, 45, 60, 90, 120, 180, 240, 300, 360, 480, semaine[j]])].sort((a, b) => a - b).map(m => <option key={m} value={m}>{m ? heures(m) : 'Repos'}</option>)}</select>
                <select className="at-champ at-reserve-a" aria-label={`Objectif du ${NOMS[j].toLowerCase()}`} value={plan.objectifs.some(o => o.id === r.objectifId) ? r.objectifId : ''} onChange={e => régler(j, { objectifId: e.target.value })}><option value="">Pour tout</option>{plan.objectifs.map(o => <option key={o.id} value={o.id}>Réservé : {o.titre}</option>)}</select>
              </div>
            )
          })}
        </div>
        {particuliers.length > 0 && (
          <div className="at-pile" style={{ gap: 6 }}>
            <p className="at-doux">Jours particuliers (touche pour revenir au temps habituel)</p>
            <div className="at-reserve">{particuliers.map(([d, m]) => <button key={d} className="at-puce" style={{ touchAction: 'auto' }} onClick={() => agir(p => ({ plan: réglerJour(p, d, null) }), () => `${dateCourte(d)} : temps habituel.`)}>{dateCourte(d)} : {m ? heures(m) : 'repos'} ✕</button>)}</div>
          </div>
        )}
      </div>
    </div>
  )
}

// Repartir d'un calendrier vide : d'un objectif, ou de tout. Dit ce qui part et ce qui reste, et s'annule.
import { useEffect, useState } from 'react'
import { heures } from '../../lib/plan/moteur'
import { réinitialiser, àEffacer } from '../../lib/atelier/seances'

export default function Reinitialiser({ ctx, objectifId, fermer }) {
  const { plan, atelier, auj, majPlan, majAtelier, annoncer } = ctx
  const objectif = plan.objectifs.find(o => o.id === objectifId), précis = objectifId !== '*'
  const [tout, setTout] = useState(!précis)
  const [aussi, setAussi] = useState({ jours: false, rythme: false })
  useEffect(() => { const k = e => { if (e.key === 'Escape') fermer() }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [fermer])
  const cible = tout ? '*' : objectifId, n = àEffacer(plan, cible, auj), options = tout ? aussi : { jours: false, rythme: false }
  const rien = !n.futures && !n.passées && !options.jours && !options.rythme
  const lancer = () => {
    const avant = { plan, atelier }, r = réinitialiser(plan, atelier, { objectifId: cible, ...options }, auj)
    majPlan(() => r.plan); if (options.jours || options.rythme) majAtelier(() => r.atelier)
    annoncer('Calendrier réinitialisé', () => { majPlan(p => ({ ...p, placements: avant.plan.placements, tâches: avant.plan.tâches, dispo: avant.plan.dispo })); if (options.jours || options.rythme) majAtelier(d => ({ ...d, jours: avant.atelier.jours, rythme: avant.atelier.rythme })) })
    fermer()
  }
  const particuliers = Object.keys(plan.dispo.exceptions).filter(d => d >= auj).length + Object.keys(atelier.jours).length
  return (
    <div className="at-voile" onClick={e => { if (e.target === e.currentTarget) fermer() }}>
      <div className="at-feuille" role="dialog" aria-modal="true" aria-label="Réinitialiser le calendrier">
        <h2>Réinitialiser le calendrier</h2>
        {précis && (
          <div className="at-ligne" role="radiogroup" aria-label="Que réinitialiser" style={{ gap: 6 }}>
            <button role="radio" aria-checked={!tout} className="at-puce" onClick={() => setTout(false)}>{objectif?.titre || 'Tâches perso'}</button>
            <button role="radio" aria-checked={tout} className="at-puce" onClick={() => setTout(true)}>Tout le calendrier</button>
          </div>
        )}
        <p>{n.futures ? <><b>{n.futures} séance{n.futures > 1 ? 's' : ''} à venir</b> ({heures(n.minutes)}) {n.futures > 1 ? 'seront retirées' : 'sera retirée'}.</> : 'Aucune séance à venir.'}{n.passées ? ` ${n.passées} séance${n.passées > 1 ? 's' : ''} passée${n.passées > 1 ? 's' : ''} non cochée${n.passées > 1 ? 's' : ''} ${n.passées > 1 ? 'quitteront' : 'quittera'} aussi le calendrier.` : ''}{n.monPlan ? ` ${n.monPlan > 1 ? `${n.monPlan} viennent` : 'Une vient'} de Mon plan, qui te proposera un nouveau planning.` : ''}</p>
        {tout && (
          <div>
            <label className="at-ligne" style={{ flexWrap: 'nowrap', minHeight: 46 }}><input type="checkbox" checked={aussi.jours} onChange={e => setAussi(a => ({ ...a, jours: e.target.checked }))} /><span>Effacer aussi mes jours particuliers <span className="at-doux">(temps, signes et notes{particuliers ? ` : ${particuliers}` : ''})</span></span></label>
            <label className="at-ligne" style={{ flexWrap: 'nowrap', minHeight: 46 }}><input type="checkbox" checked={aussi.rythme} onChange={e => setAussi(a => ({ ...a, rythme: e.target.checked }))} /><span>Remettre mon rythme à 1 h par jour</span></label>
          </div>
        )}
        <p className="at-doux">Tes objectifs, tes tâches et le temps déjà fait restent.</p>
        <div className="at-ligne">
          <button className="at-btn" style={{ background: 'var(--danger)', borderColor: 'var(--danger)', color: '#fff' }} disabled={rien} onClick={lancer}>Réinitialiser</button>
          <button className="at-btn" autoFocus onClick={fermer}>Annuler</button>
        </div>
      </div>
    </div>
  )
}

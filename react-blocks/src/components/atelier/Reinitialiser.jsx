// Repartir d'un calendrier vide : d'un objectif, ou de tout. Dit ce qui part et ce qui reste, et s'annule.
import { useEffect, useState } from 'react'
import { heures } from '../../lib/plan/moteur'
import { réinitialiser, àEffacer } from '../../lib/atelier/seances'
import { pluriel } from './outils'

export default function Reinitialiser({ ctx, objectifId, fermer }) {
  const { plan, atelier, auj, agir } = ctx
  const objectif = plan.objectifs.find(o => o.id === objectifId), précis = objectifId !== '*'
  const [aussi, setAussi] = useState({ jours: false, rythme: false })
  useEffect(() => { const k = e => { if (e.key === 'Escape') { e.preventDefault(); fermer() } }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [fermer])
  const n = àEffacer(plan, objectifId, auj), options = précis ? { jours: false, rythme: false } : aussi
  const titre = précis ? `Supprimer les séances de « ${objectif?.titre || 'Tâches perso'} »` : 'Réinitialiser le calendrier'
  const rien = !n.futures && !n.passées && !options.jours && !options.rythme
  const lancer = () => {
    agir((p, a) => { const r = réinitialiser(p, a, { objectifId, ...options }, auj); return r.atelier === a ? { ...r, atelier: undefined } : r }, () => (n.futures ? `${pluriel(n.futures, 'séance supprimée', 'séances supprimées')}.` : 'Calendrier réinitialisé.'))
    fermer(true)
  }
  const particuliers = Object.keys(plan.dispo.exceptions).filter(d => d >= auj).length + Object.keys(atelier.jours).length
  return (
    <div className="at-voile" onClick={e => { if (e.target === e.currentTarget) fermer() }}>
      <div className="at-feuille" role="dialog" aria-modal="true" aria-label={titre}>
        <h2>{titre}</h2>
        <p>{n.futures ? <><b>{pluriel(n.futures, 'séance')} à venir</b> ({heures(n.minutes)}) {n.futures > 1 ? 'seront supprimées' : 'sera supprimée'}.</> : 'Aucune séance à venir.'}{n.passées ? ` ${pluriel(n.passées, 'séance passée non cochée', 'séances passées non cochées')} ${n.passées > 1 ? 'quitteront' : 'quittera'} aussi le calendrier.` : ''}{n.monPlan ? ` ${n.monPlan > 1 ? `${n.monPlan} viennent` : 'Une vient'} de Mon plan, qui te proposera un nouveau planning.` : ''}</p>
        {!précis && (
          <div>
            <label className="at-ligne" style={{ flexWrap: 'nowrap', minHeight: 46 }}><input type="checkbox" checked={aussi.jours} onChange={e => setAussi(a => ({ ...a, jours: e.target.checked }))} /><span>Effacer aussi mes jours particuliers <span className="at-doux">(temps, signes et notes{particuliers ? ` : ${particuliers}` : ''})</span></span></label>
            <label className="at-ligne" style={{ flexWrap: 'nowrap', minHeight: 46 }}><input type="checkbox" checked={aussi.rythme} onChange={e => setAussi(a => ({ ...a, rythme: e.target.checked }))} /><span>Remettre mon rythme à 1 h par jour</span></label>
          </div>
        )}
        <p className="at-doux">Tes objectifs, tes tâches et le temps déjà fait restent.</p>
        <div className="at-ligne">
          <button className="at-btn danger rempli" disabled={rien} onClick={lancer}>{précis ? `Supprimer ${pluriel(n.futures, 'séance')}` : 'Réinitialiser'}</button>
          <button className="at-btn" autoFocus onClick={() => fermer()}>Garder</button>
        </div>
      </div>
    </div>
  )
}

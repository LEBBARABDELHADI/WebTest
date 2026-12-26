import Feuille from './Feuille'
import { découper, enMots } from '../../lib/timer/moteur'

const PRÊTES = [1, 5, 10, 15, 25, 30, 60, 90, 120, 1440]
export default function FeuilleDuree({ durée, régler, fermer }) {
  const { h, m, s } = découper(durée, false), min = durée / 60e3
  return (
    <Feuille titre="Durée" fermer={fermer}>
      <div className="bo-durees">{PRÊTES.map(x => <button key={x} aria-pressed={min === x} onClick={() => { régler(x * 60e3); fermer() }}>{x < 60 ? <><b>{x}</b> min</> : <b>{enMots(x * 60e3).replace(/ heures?/, ' h')}</b>}</button>)}</div>
      <h3>Au plus juste</h3>
      <div className="bo-pas">
        {[['heures', h, 3600e3], ['minutes', m, 60e3], ['secondes', s, 1e3]].map(([nom, v, pas]) => (
          <div key={nom}><button onClick={() => régler(durée + pas)} aria-label={`Plus de ${nom}`}>+</button><b aria-live="polite">{String(v).padStart(2, '0')}</b><span>{nom}</span><button onClick={() => régler(Math.max(0, durée - pas))} disabled={durée < pas} aria-label={`Moins de ${nom}`}>−</button></div>
        ))}
      </div>
      <button className="bo-grand" onClick={fermer}>{durée ? enMots(durée) : 'Fermer'}</button>
    </Feuille>
  )
}

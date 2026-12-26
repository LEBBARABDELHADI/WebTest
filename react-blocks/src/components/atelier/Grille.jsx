// La grille du calendrier : cinq semaines (chaque jour est un bocal qui se remplit) ou une seule (une ligne par jour).
// Au clavier, elle ne compte que pour un arrêt de tabulation : les flèches passent d'un jour à l'autre.
import { useEffect, useRef, useState } from 'react'
import { ajouter, heures, jour } from '../../lib/plan/moteur'
import { moisCourt, teinte } from './outils'

const JOURS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']

export default function Grille({ dates, vue, auj, choisi, rythme, caseDe, toucher, montrer, survol }) {
  const [pointé, setPointé] = useState(null)
  const cadre = useRef(null), àViser = useRef(null)
  useEffect(() => { const d = àViser.current; if (d) { àViser.current = null; cadre.current?.querySelector(`[data-jour="${d}"]`)?.focus() } })
  const seul = [pointé, choisi, auj].find(d => dates.includes(d)) || dates[0], cinq = vue === 'cinq'
  const clavier = e => {
    const d = e.target.closest('[data-jour]')?.dataset.jour, rang = d ? (jour(d).getDay() + 6) % 7 : 0
    const pas = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cinq ? 7 : 1, ArrowUp: cinq ? -7 : -1, Home: -rang, End: 6 - rang, PageDown: cinq ? 28 : 7, PageUp: cinq ? -28 : -7 }[e.key]
    if (!d || pas == null) return
    e.preventDefault()
    const cible = ajouter(d, pas)
    àViser.current = cible; setPointé(cible)
    if (!dates.includes(cible)) montrer(cible)
  }
  const rendre = d => {
    const c = caseDe(d), n = jour(d).getDate(), échelle = Math.max(c.cap, c.pris, 30)
    const couche = (x, sens) => <span key={x.id} className={`couche${x.fantôme ? ' fantome' : ''}`} style={{ [sens]: `${(x.minutes / échelle) * 100}%`, ...teinte(x.couleur, x.pâle) }}>{sens === 'height' && x.fait ? '✓' : null}</span>
    const mois = n === 1 && <span className="mois">{moisCourt(d)}</span>
    const marque = c.marque && <span className={`marque${c.plus ? ' plus' : ''}`}>{c.marque}</span>
    return (
      <button key={d} type="button" data-jour={d} aria-label={c.étiquette} aria-pressed={c.vidé ?? d === choisi} aria-disabled={c.interdit || undefined} aria-current={d === auj ? 'date' : undefined} tabIndex={d === seul ? 0 : -1}
        className={`${cinq ? 'at-bocal' : 'at-rangee'} ${c.classes}${survol === d ? ' dessus' : ''}`} style={c.réservé ? { '--reserve': c.réservé } : undefined} onFocus={() => setPointé(d)} onClick={e => toucher(d, e.timeStamp)}>
        {cinq ? (
          <>
            <span className="verre">{c.couches.map(x => couche(x, 'height'))}</span>
            <span className="num">{n}</span>{mois}
            {c.signe && <span className="signe">{c.signe}</span>}
            <span className="titres">{[...c.couches].reverse().slice(0, 3).map(x => <span key={x.id} className={x.pâle ? 'pale' : undefined}>{x.titre}</span>)}</span>
            {marque || (c.points > 0 && <span className="points">{Array.from({ length: Math.min(3, c.points) }, (_, k) => <i key={k} />)}</span>)}
          </>
        ) : (
          <>
            <span className="date"><b>{JOURS[jour(d).getDay()]} {n}</b> {c.signe}<small>{c.cap ? heures(c.cap) : 'repos'}</small></span>
            <span className="contenu">
              <span className="noms">{c.couches.map(x => <span key={x.id} className={x.pâle ? 'pale' : undefined}><i className="at-point" style={{ background: x.couleur }} />{x.fait ? '✓ ' : ''}{x.titre}</span>)}{marque}</span>
              <span className="verre">{c.couches.map(x => couche(x, 'width'))}</span>
            </span>
          </>
        )}
      </button>
    )
  }
  return (
    <div ref={cadre} role="group" aria-label={cinq ? 'Calendrier, 5 semaines' : 'Calendrier, une semaine'} className={cinq ? 'at-mois' : 'at-lignes'} onKeyDown={clavier}>
      {cinq && [1, 2, 3, 4, 5, 6, 0].map(j => <div key={j} className="at-entete" title={rythme[j]?.nom || undefined}>{JOURS[j]}{rythme[j]?.emoji ? ` ${rythme[j].emoji}` : ''}</div>)}
      {dates.map(rendre)}
    </div>
  )
}

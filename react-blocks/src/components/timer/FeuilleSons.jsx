import { useEffect, useRef } from 'react'
import Feuille from './Feuille'
import { AMBIANCES, NOMS, SONNERIES, ambiance, arrêterAmbiance, déverrouiller, sonner } from '../../lib/timer/sons'
import { réglerSons } from '../../lib/timer/timer'

const DESSINS = {
  silence: 'M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6', pluie: 'M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2M16 14v6M8 14v6M12 16v6',
  cafe: 'M10 2v2M14 2v2M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2', vagues: 'M2 6c.6.5 1.200 1 2.500 1C7 7 7 5 9.500 5c2.600 0 2.400 2 5 2 2.500 0 2.500-2 5-2 1.300 0 1.900.5 2.500 1M2 12c.6.5 1.200 1 2.500 1 2.500 0 2.500-2 5-2 2.600 0 2.400 2 5 2 2.500 0 2.500-2 5-2 1.300 0 1.900.5 2.500 1M2 18c.6.5 1.200 1 2.500 1 2.500 0 2.500-2 5-2 2.600 0 2.400 2 5 2 2.500 0 2.500-2 5-2 1.300 0 1.900.5 2.500 1',
  feu: 'M8.500 14.500A2.500 2.500 0 0 0 11 12c0-1.380-.5-2-1-3-1.070-2.140-.220-4.050 2-6 .5 2.500 2 4.900 4 6.500 2 1.600 3 3.500 3 5.500a7 7 0 1 1-14 0c0-1.150.430-2.290 1-3a2.500 2.500 0 0 0 2.500 2.500z', foret: 'M12 22v-9M12 13 7.500 9M12 16l4.500-4M12 2a6 6 0 0 0-5.200 9A5 5 0 0 0 8 19h8a5 5 0 0 0 1.200-8A6 6 0 0 0 12 2',
}
const Interrupteur = ({ titre, détail, oui, changer }) => <button role="switch" aria-checked={oui} className="bo-ligne" onClick={() => changer(!oui)}><span><b>{titre}</b>{détail}</span><i className="bo-inter" aria-hidden="true" /></button>

export default function FeuilleSons({ sons, joue, manquant, fermer }) {
  // hors séance, l'ambiance choisie s'écoute le temps que la feuille est ouverte
  const choisir = nom => { déverrouiller(); réglerSons({ ambiance: nom }); if (!joue) ambiance(nom, sons.volume) }
  const jeu = useRef(joue)
  useEffect(() => { jeu.current = joue })
  useEffect(() => () => { if (!jeu.current) arrêterAmbiance() }, []) // fermée, ou page quittée d'un geste : l'écoute s'arrête
  return (
    <Feuille titre="Sons" fermer={fermer}>
      <h3>Pendant la séance</h3>
      <div className="bo-ambiances" role="radiogroup" aria-label="Ambiance">{AMBIANCES.map(n => <button key={n} role="radio" aria-checked={sons.ambiance === n} onClick={() => choisir(n)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={DESSINS[n]} /></svg>{NOMS[n]}</button>)}</div>
      {manquant && <p className="bo-note" role="status">Ce son n'a pas pu être chargé. Réessaie avec du réseau : il restera ensuite sur ton téléphone.</p>}
      {sons.ambiance !== 'silence' && <label className="bo-volume"><span>Volume</span><input type="range" min="0.05" max="1" step="0.05" value={sons.volume} aria-label="Volume de l'ambiance" style={{ '--v': `${(sons.volume - .05) / .95 * 100}%` }} onChange={e => réglerSons({ volume: +e.target.value }, false)} onPointerUp={e => réglerSons({ volume: +e.currentTarget.value })} onKeyUp={e => réglerSons({ volume: +e.currentTarget.value })} /></label>}
      <h3>Une voix te prévient</h3>
      <div className="bo-bloc">
        <Interrupteur titre="À 5 minutes de la fin" détail="« Il reste cinq minutes »" oui={sons.cinq} changer={v => réglerSons({ cinq: v })} />
        <Interrupteur titre="À la moitié" détail="« Tu es à mi-chemin »" oui={sons.moitié} changer={v => réglerSons({ moitié: v })} />
      </div>
      <h3>Sonnerie de fin</h3>
      <div className="bo-sonneries" role="radiogroup" aria-label="Sonnerie de fin">{SONNERIES.map(n => <button key={n} role="radio" aria-checked={sons.sonnerie === n} onClick={() => { déverrouiller(); réglerSons({ sonnerie: n }); sonner(n, false) }}>{NOMS[n]}</button>)}</div>
      <p className="bo-note">Elle sonne sur toutes les pages, tant que l'app est ouverte à l'écran. L'écran reste allumé pendant la séance.</p>
      <button className="bo-grand" onClick={fermer}>C'est bon</button>
    </Feuille>
  )
}

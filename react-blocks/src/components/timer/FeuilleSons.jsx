import { useEffect, useRef, useState } from 'react'
import Feuille from './Feuille'
import { accompagner, annoncer, arrêter, déverrouiller, seTaire, sonner } from '../../lib/timer/sons'
import { AMBIANCES, FINS, MUSIQUES } from '../../lib/timer/catalogue'
import { réglerSons } from '../../lib/timer/timer'

const MUET = 'M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6'
const DESSINS = {
  aucune: MUET, silence: MUET, piano: 'M3 5h18v14H3zM7.500 5v8.500M12 5v8.500M16.500 5v8.500M7.500 13.500V19M12 13.500V19M16.500 13.500V19',
  classique: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 9l11-2',
  satie: 'M9 18V4M9 4c1 4 6 4 6 9 0 1.500-.5 2.500-1 3.500M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  celebre: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z',
  pianos: 'M3 9h18v11H3zM8 9v6M12 9v6M16 9v6M5 6h14M7 3h10',
  guitare: 'M20.500 3.500l-7.300 7.300M18.500 2.500l3 3M13.200 10.800c1.700 1.700 1.100 3.200-.3 4-.9.500-.8 1.300-.9 2.300C11.700 20 9 21.500 6.300 20.200a5.500 5.500 0 0 1-2.500-2.500C2.500 15 4 12.300 6.900 12c1 0 1.800 0 2.300-.9.800-1.400 2.300-2 4-.3zM8.200 15.800h.01',
  voix: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7', lofi: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5.500A1.500 1.500 0 0 1 4 18.500zM20 14h-3v6h1.500a1.500 1.500 0 0 0 1.500-1.500z',
  cheminee: 'M8.500 14.500A2.500 2.500 0 0 0 11 12c0-1.380-.5-2-1-3-1.070-2.140-.220-4.050 2-6 .5 2.500 2 4.900 4 6.500 2 1.600 3 3.500 3 5.500a7 7 0 1 1-14 0c0-1.150.430-2.290 1-3a2.500 2.500 0 0 0 2.500 2.500z', pluie: 'M4 14.9A7 7 0 1 1 15.7 8h1.8a4.500 4.500 0 0 1 2.500 8.200M16 14v6M8 14v6M12 16v6',
  cafe: 'M10 2v2M14 2v2M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2', vagues: 'M2 6c.6.5 1.200 1 2.500 1C7 7 7 5 9.500 5c2.600 0 2.400 2 5 2 2.500 0 2.500-2 5-2 1.300 0 1.900.5 2.500 1M2 12c.6.5 1.200 1 2.500 1 2.500 0 2.500-2 5-2 2.600 0 2.400 2 5 2 2.500 0 2.500-2 5-2 1.300 0 1.900.5 2.500 1M2 18c.6.5 1.200 1 2.500 1 2.500 0 2.500-2 5-2 2.600 0 2.400 2 5 2 2.500 0 2.500-2 5-2 1.300 0 1.900.5 2.500 1',
  foret: 'M12 22v-9M12 13 7.500 9M12 16l4.500-4M12 2a6 6 0 0 0-5.200 9A5 5 0 0 0 8 19h8a5 5 0 0 0 1.200-8A6 6 0 0 0 12 2',
}
const Interrupteur = ({ titre, détail, oui, changer }) => <button role="switch" aria-checked={oui} className="bo-ligne" onClick={() => changer(!oui)}><span><b>{titre}</b>{détail}</span><i className="bo-inter" aria-hidden="true" /></button>
const Tuiles = ({ nom, liste, choisi, choisir }) => <div className="bo-ambiances" role="radiogroup" aria-label={nom}>{liste.map(x => <button key={x.id} role="radio" aria-checked={choisi === x.id} onClick={() => choisir(x.id)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={DESSINS[x.id]} /></svg>{x.nom}</button>)}</div>
const Volume = ({ clé, valeur, nom }) => <label className="bo-volume"><span>Volume</span><input type="range" min="0.05" max="1" step="0.05" value={valeur} aria-label={nom} style={{ '--v': `${(valeur - .05) / .95 * 100}%` }} onChange={e => réglerSons({ [clé]: +e.target.value }, false)} onPointerUp={e => réglerSons({ [clé]: +e.currentTarget.value })} onKeyUp={e => réglerSons({ [clé]: +e.currentTarget.value })} /></label>

export default function FeuilleSons({ sons, joue, manquant, attendu, fermer }) {
  // hors séance, ce qu'on choisit s'écoute le temps que la feuille est ouverte
  const [dernier, setDernier] = useState('')
  const choisir = (clé, id) => { setDernier(clé); déverrouiller(); réglerSons({ [clé]: id }); if (!joue) accompagner({ ...sons, [clé]: id }) }
  const parler = (clé, oui) => { déverrouiller(); réglerSons({ [clé]: oui }); if (oui) annoncer([clé]); else seTaire() }
  const attente = clé => attendu && dernier === clé && <span className="bo-attente" role="status"> chargement…</span>
  const jeu = useRef(joue)
  useEffect(() => { jeu.current = joue })
  useEffect(() => () => { if (!jeu.current) { arrêter(); seTaire() } }, []) // fermée, ou page quittée d'un geste : l'écoute s'arrête
  return (
    <Feuille titre="Sons" fermer={fermer}>
      <h3>Musique{attente('musique')}</h3>
      <Tuiles nom="Musique" liste={MUSIQUES} choisi={sons.musique} choisir={id => choisir('musique', id)} />
      {sons.musique !== 'aucune' && <Volume clé="volumeMusique" valeur={sons.volumeMusique} nom="Volume de la musique" />}
      <h3>Ambiance, seule ou avec la musique{attente('ambiance')}</h3>
      <Tuiles nom="Ambiance" liste={AMBIANCES} choisi={sons.ambiance} choisir={id => choisir('ambiance', id)} />
      {sons.ambiance !== 'silence' && <Volume clé="volume" valeur={sons.volume} nom="Volume de l'ambiance" />}
      {manquant && <p className="bo-note" role="status">Un son n'a pas pu être chargé. Réessaie avec du réseau : il restera ensuite sur ton téléphone.</p>}
      <h3>Une voix douce t'accompagne</h3>
      <div className="bo-bloc">
        <Interrupteur titre="Au début" détail="« Respire. On y va, une chose à la fois. »" oui={sons.début} changer={v => parler('début', v)} />
        <Interrupteur titre="À la moitié" détail="« Tu es à mi-chemin. Continue comme ça. »" oui={sons.moitié} changer={v => parler('moitié', v)} />
        <Interrupteur titre="À 5 minutes de la fin" détail="« Encore cinq minutes. Tu y es presque. »" oui={sons.cinq} changer={v => parler('cinq', v)} />
      </div>
      <h3>À la fin</h3>
      <div className="bo-sonneries" role="radiogroup" aria-label="Sonnerie de fin">{FINS.map(f => <button key={f.id} role="radio" aria-checked={sons.sonnerie === f.id} onClick={() => { déverrouiller(); réglerSons({ sonnerie: f.id }); sonner(f.id, false) }}>{f.nom}</button>)}</div>
      <p className="bo-note">Les cinq premières commencent doucement, puis montent. La fin s'entend sur toutes les pages, tant que l'app est ouverte à l'écran. L'écran reste allumé pendant la séance.</p>
      <button className="bo-grand" onClick={fermer}>C'est bon</button>
    </Feuille>
  )
}

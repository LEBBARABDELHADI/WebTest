// Le Timer : une bougie graduée qui fond. Le minuteur lui-même vit dans lib/timer/timer.js : il continue, sonne et compte le
// temps quelle que soit la page ouverte. Ici, on le règle et on le regarde.
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Bougie from '../components/timer/Bougie'
import FeuilleDuree from '../components/timer/FeuilleDuree'
import FeuilleSons from '../components/timer/FeuilleSons'
import FeuilleTravail from '../components/timer/FeuilleTravail'
import { useÉcranAllumé } from '../lib/ecoute'
import { heures } from '../lib/plan/moteur'
import * as M from '../lib/timer/moteur'
import { sonsChoisis } from '../lib/timer/catalogue'
import { allumer, annuler, changerMode, cocher, effacer, finirIci, lireVue, retenirVue, régler, souffler, taire, tour, useTimer } from '../lib/timer/timer'
import '../components/timer/timer.css'

function useFenêtre() {
  const s = useSyncExternalStore(f => { window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, () => `${window.innerWidth}x${window.innerHeight}`)
  return s.split('x').map(Number)
}
function useTaille() {
  const [taille, setTaille] = useState(null), obs = useRef(null)
  const ref = useCallback(e => { obs.current?.disconnect(); if (!e) return; obs.current = new ResizeObserver(([x]) => { const { width, height } = x.contentRect; if (width && height) setTaille([Math.round(width), Math.round(height)]) }); obs.current.observe(e) }, [])
  return [ref, taille]
}
// Des chiffres qui ne sautent pas : chacun garde sa place, même si le 1 est plus fin que le 8.
const Chiffres = ({ texte, dit, classe = '' }) => <div role="timer" aria-label={dit} className={`bo-chiffres ${classe}`}>{[...texte].map((c, i) => <span key={i} aria-hidden="true" className={c === ':' ? 'dp' : c === '0' ? 'z' : ''}>{c}</span>)}</div>
const Icone = ({ d, plein }) => <svg viewBox="0 0 24 24" aria-hidden="true" className="bo-icone" fill={plein ? 'currentColor' : 'none'}><path d={d} /></svg>
const D = {
  retour: 'M15 18l-6-6 6-6', plein: 'M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3', flamme: 'M8.500 14.500A2.500 2.500 0 0 0 11 12c0-1.380-.5-2-1-3-1.070-2.140-.220-4.050 2-6 .5 2.500 2 4.900 4 6.500 2 1.600 3 3.500 3 5.500a7 7 0 1 1-14 0c0-1.150.430-2.290 1-3a2.500 2.500 0 0 0 2.500 2.500z',
  vent: 'M12.800 19.600A2 2 0 1 0 14 16H2M17.500 8a2.500 2.500 0 1 1 2 4H2M9.800 4.400A2 2 0 1 1 11 8H2', zero: 'M3 12a9 9 0 1 0 9-9 9.750 9.750 0 0 0-6.740 2.740L3 8M3 3v5h5', cible: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 11.500v1',
  son: 'M11 5 6 9H2v6h4l5 4zM15.500 8.500a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14', muet: 'M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6', drapeau: 'M4 22V4s1-1 4-1 5 2 8 2 4-1 4-1v11s-1 1-4 1-5-2-8-2-4 1-4 1', tourner: 'M4 4h9a2 2 0 0 1 2 2v3M4 4v14a2 2 0 0 0 2 2h1M20 20v-9a2 2 0 0 0-2-2h-8M11 20h9M7 1l3 3-3 3', ok: 'M20 6 9 17l-5-5', cloche: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.300 21a1.940 1.940 0 0 0 3.400 0',
}

export default function Timer() {
  const navigate = useNavigate(), [paramètres, setParamètres] = useSearchParams()
  const { t, sons, maintenant, sonManquant, sonAttendu, sonne } = useTimer(), choisis = sonsChoisis(sons)
  const [vue, setVue] = useState(lireVue), [feuille, setFeuille] = useState(null), [plein, setPlein] = useState(false), [tourné, setTourné] = useState(false), [visibles, setVisibles] = useState(true), [avis, setAvis] = useState('')
  const [zone, taille] = useTaille(), [large, haut] = useFenêtre(), masquage = useRef(null), [ici, setIci] = useState(() => Date.now())
  // une séance qui se termine passe devant l'horloge : il faut pouvoir arrêter la sonnerie
  const heure = vue === 'heure' && t.état !== 'fini', chrono = t.mode === 'chrono', enCours = t.état === 'en cours', enPause = t.état === 'pause', fini = t.état === 'fini', repos = t.état === 'arrêté'
  const choisirVue = v => { setVue(v); retenirVue(v) }
  // Changer de mode efface la bougie : on ne le fait pas dans le dos d'une séance commencée. (Revenir de l'heure au même mode n'efface rien.)
  const mode = m => {
    setFeuille(null); choisirVue('minuteur')
    if (t.mode === m) return
    if ((enCours || enPause) && M.minutesFaites(t, ici) > 0) { setAvis('Arrête d\'abord cette bougie pour changer'); setTimeout(() => setAvis(''), 3500) } else changerMode(m)
  }
  useÉcranAllumé(heure || plein)

  // derrière la page aussi, il fait sombre
  useEffect(() => { const s = document.documentElement.style, avant = s.getPropertyValue('--fond-page'); s.setProperty('--fond-page', '#140a04'); return () => s.setProperty('--fond-page', avant) }, [])
  // l'heure qu'il est : pour l'horloge, et pour « jusqu'à 22:09 » tant que rien ne tourne
  useEffect(() => { const i = setInterval(() => setIci(Date.now()), heure ? 250 : 1000); return () => clearInterval(i) }, [heure])
  // Lien « Session de 25 min » (pages Prépa) : minuteur réglé, prêt à allumer.
  useEffect(() => {
    const n = Number(paramètres.get('minutes'))
    if (!n) return
    setParamètres({}, { replace: true })
    if (enCours || enPause) return
    if (fini) effacer()
    changerMode('rebours'); régler(n * 60e3); retenirVue('minuteur'); requestAnimationFrame(() => setVue('minuteur'))
  }, [paramètres, setParamètres, enCours, enPause, fini])

  // Plein écran dans la page (seule possibilité sur iPhone), doublé de celui du navigateur là où il existe. Les commandes
  // s'effacent après 3 secondes, un toucher les ramène.
  const montrer = useCallback(() => { setVisibles(true); clearTimeout(masquage.current); masquage.current = setTimeout(() => setVisibles(false), 3000) }, [])
  const entrer = () => { setFeuille(null); setPlein(true); montrer(); document.documentElement.requestFullscreen?.().catch(() => {}) }
  const sortir = () => { setPlein(false); setTourné(false); setVisibles(true); clearTimeout(masquage.current); if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}) }
  useEffect(() => {
    const changer = () => { if (!document.fullscreenElement) { setPlein(false); setTourné(false); setVisibles(true) } }, clavier = e => { if (e.key === 'Escape') changer() }
    document.addEventListener('fullscreenchange', changer); document.addEventListener('keydown', clavier)
    return () => { document.removeEventListener('fullscreenchange', changer); document.removeEventListener('keydown', clavier); clearTimeout(masquage.current) }
  }, [])

  const instant = enCours ? Math.max(maintenant, ici - 1000) : ici, reste = M.restant(t, instant), passé = M.écoulé(t, instant), faites = M.minutesFaites(t, instant), n = new Date(ici)
  const pivoté = plein && tourné && haut > large // couché sur le côté, sans que le téléphone ait besoin de tourner l'app
  const couché = pivoté || (large > haut && (haut < 620 || large >= 1000)), cachées = plein && !visibles && !fini
  const minutesHeure = n.getMinutes() + n.getSeconds() / 60, tours = Math.floor(passé / 3600e3)
  const bougie = heure ? { minutes: 60 - minutesHeure, total: 60, inverse: true, flamme: 'allumee' }
    : chrono ? { minutes: repos ? 60 : 60 - (passé / 60e3) % 60, total: 60, inverse: true, flamme: repos ? 'neuve' : enCours ? 'allumee' : 'soufflee' }
      : { minutes: reste / 60e3, total: t.durée / 60e3, flamme: repos ? 'neuve' : enCours ? 'allumee' : 'soufflee', onRégler: repos && !pivoté ? min => régler(min * 60e3) : null }
  const bilan = t.bilan, retard = fini && t.fin ? Math.floor((ici - t.fin) / 60e3) : 0
  const grandBouton = (texte, icône, action, autre) => <button className={`bo-grand ${autre || ''}`} onClick={action}><Icone d={D[icône]} />{texte}</button>
  const rond = (nom, icône, action, off) => <button className="bo-rondbt" onClick={action} disabled={off} aria-label={nom} title={nom}><Icone d={D[icône]} /></button>

  return (
    <div className={`bo-page ${heure || enCours ? 'allumee' : ''} ${couché ? 'couche' : ''} ${plein ? 'plein' : ''} ${pivoté ? 'tourne' : ''} ${cachées ? 'cachees' : ''}`} onClick={plein ? montrer : undefined} {...(plein ? { role: 'dialog', 'aria-label': heure ? 'Heure en plein écran' : 'Timer en plein écran' } : {})}>
      <header className="bo-nav">
        {plein ? <button className="bo-rondnav" onClick={e => { e.stopPropagation(); sortir() }} aria-label="Quitter le plein écran">✕</button>
          : <button className="bo-rondnav" onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))} aria-label="Retour"><Icone d={D.retour} /></button>}
        {!plein && <div className="bo-modes" role="group" aria-label="Mode">{[['rebours', 'Minuteur'], ['chrono', 'Chrono']].map(([id, nom]) => <button key={id} aria-pressed={!heure && t.mode === id} onClick={() => mode(id)}>{nom}</button>)}<button aria-pressed={heure} onClick={() => { setFeuille(null); if (fini) effacer(); choisirVue('heure') }}>Heure</button></div>}
        {plein ? <div className="bo-coin">{!heure && <span>{M.heure(ici)}</span>}{haut > large && <button className="bo-rondnav" onClick={() => setTourné(x => !x)} aria-label="Tourner l'affichage" aria-pressed={tourné}><Icone d={D.tourner} /></button>}</div>
          : <button className="bo-rondnav" onClick={entrer} aria-label="Plein écran" title="Plein écran"><Icone d={D.plein} /></button>}
      </header>

      <div className="bo-zone" ref={zone}>{taille && <Bougie taille={taille} {...bougie} />}</div>

      <div className="bo-texte">
        {heure ? <>
          <Chiffres texte={M.heure(ici)} dit={`Il est ${M.heure(ici)}`} />
          <p>{(d => d[0].toUpperCase() + d.slice(1))(n.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}</p>
        </> : fini ? <>
          <p className="bo-fini" role="status">C'est fini</p>
          <p>{chrono ? heures(faites || 1) : t.faites != null ? `${faites} min sur ${M.enMots(t.durée)}` : M.enMots(t.durée)}{retard >= 1 ? `, depuis ${heures(retard)}` : ''}</p>
        </> : chrono ? <>
          <Chiffres texte={M.chiffres(passé)} dit={`${M.enMots(passé || 0)} écoulées`} classe={`${enPause ? 'pale' : ''} ${passé >= 3600e3 ? 'long' : ''}`} />
          <p>{avis || (enPause ? `En pause${t.lien ? `, ${t.lien.titre}` : ''}` : repos ? 'Une bougie dure une heure' : [t.lien?.titre, tours ? `${tours + 1}e bougie` : ''].filter(Boolean).join(', ') || 'Le temps passe')}</p>
        </> : repos ? <>
          <button className="bo-duree" onClick={() => setFeuille('durée')} aria-label={`Durée : ${M.enMots(t.durée)}. Régler au plus juste`}>{M.enMots(t.durée)}<Icone d="M6 9l6 6 6-6" /></button>
          <p>{t.durée ? `jusqu'à ${M.heureDeFin(ici + t.durée, ici)}` : 'Tire la bougie vers le haut'}</p>
        </> : <>
          <Chiffres texte={M.chiffres(reste, true)} dit={`Il reste ${M.enMots(reste)}`} classe={`${enPause ? 'pale' : ''} ${reste >= 3600e3 ? 'long' : ''}`} />
          <p>{avis || (enPause ? `En pause${t.lien ? `, ${t.lien.titre}` : ''}` : `${t.lien ? `${t.lien.titre}, ` : ''}jusqu'à ${M.heureDeFin(t.fin, instant)}`)}</p>
        </>}
      </div>

      {heure ? <div className="bo-puces">{(enCours || enPause) && <button onClick={() => choisirVue('minuteur')}><Icone d={D.flamme} /><span>{chrono ? `Chrono ${enPause ? 'en pause' : M.chiffres(passé)}` : enPause ? 'Minuteur en pause' : `Il reste ${M.chiffres(reste, true)}`}</span></button>}</div>
        : fini ? (
          <div className="bo-bilan">
            {bilan?.lignes?.map(l => <p key={l}><Icone d={bilan.annulé || /non compté|déjà/.test(l) ? 'M12 8v5M12 16.500v.5' : D.ok} />{l}</p>)}
            {bilan?.enLigne === false && bilan.lignes?.length > 0 && !bilan.annulé && <p className="note">Enregistré sur cet appareil. Il partira en ligne dès que le réseau revient.</p>}
            <div className="bo-puces">
              {!bilan && faites > 0 && <button onClick={() => setFeuille('travail')}><Icone d={D.cible} /><span>Compter ces {heures(faites)}</span></button>}
              {bilan?.àCocher && <button onClick={cocher}><Icone d={D.ok} /><span>Séance faite</span></button>}
              {bilan?.retours?.length > 0 && <button onClick={annuler}><span>Annuler</span></button>}
            </div>
          </div>
        ) : (
          <div className="bo-puces">
            {enPause && faites > 0 ? <button className="choisi" onClick={finirIci}><Icone d={D.ok} /><span>{t.lien || t.habitude ? `Finir ici, compter ${heures(faites)}` : 'Finir ici'}</span></button> : <button onClick={() => setFeuille('travail')} className={t.lien ? 'choisi' : ''} aria-label={t.lien ? `Je travaille sur ${t.lien.titre}. Changer` : 'Choisir sur quoi je travaille'}><Icone d={D.cible} /><span>{t.lien?.titre || t.habitude?.nom || 'Je travaille sur…'}</span></button>}
            <button onClick={() => setFeuille('sons')} className={choisis.length ? 'choisi court' : 'court'} aria-label={`Sons : ${choisis.join(' et ') || 'aucun'}`}><Icone d={choisis.length ? D.son : D.muet} /><span>{sonManquant ? 'Son absent' : choisis.length > 1 ? `${choisis[0]} +` : choisis[0] || 'Sons'}</span></button>
          </div>
        )}

      {!heure && <div className="bo-actions">
        {fini ? (sonne ? grandBouton('Arrêter la sonnerie', 'cloche', taire, 'alerte') : grandBouton('Nouvelle bougie', 'flamme', effacer))
          : repos ? grandBouton('Allumer', 'flamme', allumer, t.mode === 'rebours' && !t.durée ? 'vide' : '')
            : enCours ? <>{chrono ? rond('Tour', 'drapeau', tour) : rond('Arrêter', 'zero', () => (faites && (t.lien || t.habitude) ? souffler() : effacer()))}{grandBouton('Souffler, pause', 'vent', souffler)}</>
              : <>{rond('Remettre à zéro', 'zero', effacer)}{grandBouton('Rallumer', 'flamme', allumer)}</>}
      </div>}

      {!heure && chrono && t.tours.length > 0 && <ol className="bo-tours">{t.tours.map((ms, i) => <li key={t.tours.length - i}><span>Tour {t.tours.length - i}</span><b>+{M.chiffres(ms - (t.tours[i + 1] || 0))}</b><span>{M.chiffres(ms)}</span></li>)}</ol>}

      {feuille === 'durée' && <FeuilleDuree durée={t.durée} régler={régler} fermer={() => setFeuille(null)} />}
      {feuille === 'travail' && <FeuilleTravail t={t} minutes={faites} fermer={() => setFeuille(null)} />}
      {feuille === 'sons' && <FeuilleSons sons={sons} joue={enCours} manquant={sonManquant} attendu={sonAttendu} fermer={() => setFeuille(null)} />}
    </div>
  )
}

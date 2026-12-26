// « Il te suit partout » : le temps restant sur toutes les pages, et l'alarme où que l'on soit. Se branche une fois, dans App.
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { foyersOuverts } from '../../lib/acces'
import { useÉcranAllumé } from '../../lib/ecoute'
import * as M from '../../lib/timer/moteur'
import { allumer, brancher, effacer, souffler, taire, useTimer } from '../../lib/timer/timer'
import './pastille.css'

const CLÉ_PLACE = 'react-blocs-timer-place' // hauteur de la petite pastille, en % de l'écran
const lirePlace = () => { try { const n = Number(localStorage.getItem(CLÉ_PLACE)); return n > 0 ? n : 22 } catch { return 22 } }
// Ces pages (dessin, jeux) ont leurs outils en bas de l'écran : la pastille y est petite, sur le côté.
const AVEC_OUTILS_EN_BAS = /^\/(graph|tableau|tarzan)(\/|$)|^\/jeux\/[^/]+\/./

const MiniBougie = ({ part, allumée }) => {
  const h = 4 + 26 * Math.max(0, Math.min(1, part)), y = 42 - h
  return (
    <svg className="bp-bougie" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill={allumée ? '#4a2408' : '#2a1a0e'} /><ellipse cx="24" cy="42" rx="13" ry="2.600" fill="#c69848" />
      <rect x="17.500" y={y} width="13" height={h} rx="2" fill={allumée ? '#ffe0a8' : '#cdbb95'} /><path d={`M24 ${y + 1}v-4`} stroke="#2a1406" strokeWidth="1.600" />
      {allumée && <path className="bp-flamme" style={{ transformOrigin: `24px ${y - 1}px` }} d={`M24 ${y - 1}c-4.500-.5-5-5.500-2.300-8.500 1.300-1.500 1.900-2.700 2.300-4.500 1.200 2.500 4.600 4.700 4.400 8.500-.150 3-2 4.500-4.400 4.500z`} fill="#ffb52e" />}
    </svg>
  )
}

export default function Pastille() {
  const { t, maintenant, sonne } = useTimer(), { pathname } = useLocation(), navigate = useNavigate()
  const ref = useRef(null), geste = useRef(null), glissée = useRef(false), [couverte, setCouverte] = useState(false), [place, setPlace] = useState(lirePlace), [écartée, setÉcartée] = useState(null)
  useEffect(() => brancher(), [])
  const enCours = t.état === 'en cours', enPause = t.état === 'pause', fini = t.état === 'fini', ouvert = foyersOuverts().length > 0
  const visible = t.état !== 'arrêté' && pathname !== '/timer' && écartée !== t.id && (ouvert || (fini && sonne)) // verrouillé : seulement de quoi arrêter la sonnerie
  useÉcranAllumé(enCours) // si l'écran s'éteint, l'iPhone endort l'app et rien ne peut sonner
  const petite = couverte || AVEC_OUTILS_EN_BAS.test(pathname)

  // Une fenêtre plein écran (lecture, vidéo, jeu) la recouvre ? La petite pastille prend le relais, par-dessus.
  useEffect(() => {
    if (!visible) return
    // un point invisible au milieu de la pastille : est-ce bien lui que l'on touche à cet endroit ?
    const voir = () => { const r = ref.current?.getBoundingClientRect(); if (!r?.width) return; const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); setCouverte(!!e && !ref.current.contains(e)) }
    const i = setInterval(voir, 600)
    return () => clearInterval(i)
  }, [visible, pathname])
  // Les pages lui laissent sa place en bas (voir pastille.css et --pastille).
  useEffect(() => {
    const r = document.documentElement
    if (visible && !petite) r.dataset.pastille = ''; else delete r.dataset.pastille
    return () => { delete r.dataset.pastille }
  }, [visible, petite])
  if (!visible) return null

  const temps = t.mode === 'chrono' ? M.chiffres(M.écoulé(t, maintenant)) : M.chiffres(M.restant(t, maintenant), true)
  const part = t.mode === 'chrono' ? 1 - (M.écoulé(t, maintenant) % 3600e3) / 3600e3 : M.restant(t, maintenant) / (t.durée || 1)
  const ouvrir = () => navigate('/timer'), dessous = enPause ? 'en pause' : t.mode === 'chrono' ? t.lien?.titre || 'chrono' : `fini ${(f => (/^\d/.test(f) ? `à ${f}` : f))(M.heureDeFin(t.fin, maintenant))}`
  const dit = fini ? 'La séance est finie. Ouvrir le Timer' : `${t.mode === 'chrono' ? 'Chrono' : 'Il reste'} ${temps}${enPause ? ', en pause' : ''}. Ouvrir le Timer`
  // la petite pastille se déplace de haut en bas, pour ne rien cacher
  const prendre = e => { glissée.current = false; geste.current = { y: e.clientY, place }; e.currentTarget.setPointerCapture(e.pointerId) }
  const tirer = e => { const g = geste.current; if (!g) return; const d = (e.clientY - g.y) / window.innerHeight * 100; if (Math.abs(e.clientY - g.y) > 6) glissée.current = true; if (glissée.current) setPlace(Math.max(9, Math.min(86, g.place + d))) }
  const lâcher = () => { const g = geste.current; geste.current = null; if (g && glissée.current) { try { localStorage.setItem(CLÉ_PLACE, String(Math.round(place))) } catch { /* ignore */ } } }

  if (fini) return (
    <section ref={ref} className={`bo-pastille fini ${sonne ? 'sonne' : ''}`} role="alert">
      <button className="bp-corps" onClick={() => { taire(); if (!document.querySelector('[role="dialog"]')) ouvrir() }} aria-label={dit}><MiniBougie part={0} /><span><b>C'est fini</b><small>{!ouvert ? 'Timer' : t.bilan?.lignes?.[0] || [M.enMots(t.faites != null ? t.faites * 60e3 : t.durée), t.lien?.titre].filter(Boolean).join(', ')}</small></span></button>
      <button className="bp-stop" onClick={() => { taire(); if (t.bilan && !t.bilan.àCocher) effacer(); else setÉcartée(t.id) }}>{sonne ? 'Arrêter' : 'OK'}</button>
    </section>
  )
  return (
    <>
      <section ref={ref} className={`bo-pastille ${enPause ? 'pause' : ''} ${petite ? 'cachee' : ''}`} aria-label="Timer en cours" aria-hidden={petite || undefined}>
        <button className="bp-corps" onClick={ouvrir} aria-label={dit}><MiniBougie part={part} allumée={enCours} /><span><b>{temps}</b><small>{dessous}</small></span></button>
        <button className="bp-rond" onClick={enCours ? souffler : allumer} aria-label={enCours ? 'Mettre en pause' : 'Reprendre'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={enCours ? 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z' : 'M8 5l11 7-11 7z'} /></svg></button>
        <i className="bp-sonde" onClick={ouvrir} />
      </section>
      {petite && <button className={`bo-pastille petite ${enPause ? 'pause' : ''}`} style={{ top: `${place}%` }} aria-label={dit} onPointerDown={prendre} onPointerMove={tirer} onPointerUp={lâcher} onPointerCancel={lâcher} onClick={() => { if (!glissée.current) ouvrir() }}><MiniBougie part={part} allumée={enCours} /><b>{temps}</b></button>}
    </>
  )
}

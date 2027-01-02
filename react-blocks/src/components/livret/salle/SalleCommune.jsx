// La salle de cinéma du Livret, commune aux trois films. Une vraie vidéo (format large 2,39), en une ou plusieurs parties
// qui s'enchaînent ; plein écran, sur la télé (AirPlay, Chromecast), sous-titres, chapitres, reprise.
// fiche : { titre, sousTitre, durée, dossier, parties, chapitres, chapitreÀ, temps, lireReprise, garderReprise, marque, genre, fin, àSavoir, Crédits, Dates? }
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { horloge } from '../../../lib/livret2026/salle/film'

const OR = '#e6c27a', CRÈME = '#f3ecdc', SERIF = 'Georgia, "Times New Roman", serif'
const CSS = `
.sa-ecran { position: fixed; inset: 0; z-index: 1000; background: radial-gradient(120% 60% at 50% 0%, #17130e 0%, #070708 55%, #040405 100%); color: ${CRÈME}; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; font-family: system-ui, -apple-system, "Segoe UI", sans-serif }
.sa-ecran button, .sa-ecran a.sa-b { font-family: inherit }
.sa-ecran a.sa-b { min-height: 46px }
.sa-b { min-height: 46px; padding: 0 18px; border-radius: 23px; border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.05); color: ${CRÈME}; font-size: 15px; font-weight: 650; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 9px; text-decoration: none; text-align: center }
.sa-b:hover { background: rgba(255,255,255,.12) }
.sa-b.sa-or { background: ${OR}; border-color: ${OR}; color: #17110a; font-weight: 800 }
.sa-b.sa-or:hover { background: #f0d193 }
.sa-b[aria-pressed="true"] { border-color: ${OR}; color: ${OR} }
.sa-ecran :focus-visible { outline: 3px solid ${OR}; outline-offset: 2px }
.sa-toile { position: relative; width: 100%; max-width: 1400px; margin: 0 auto; background: #000; aspect-ratio: 1920 / 804; box-shadow: 0 0 120px rgba(230,194,122,.10) }
.sa-toile video { position: absolute; inset: 0; width: 100%; height: 100%; display: block; background: #000 }
.sa-toile video::cue { background: rgba(0,0,0,.55); color: #fff; font-family: ${SERIF} }
.sa-chapitres { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; list-style: none; margin: 0; padding: 0 }
.sa-chapitre { display: block; width: 100%; padding: 0; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; overflow: hidden; background: #0d0c0b; color: ${CRÈME}; cursor: pointer; text-align: left }
.sa-chapitre[aria-current="true"] { border-color: ${OR} }
.sa-chapitre img { display: block; width: 100%; height: auto; aspect-ratio: 1920 / 804; object-fit: cover; background: #15130f }
.sa-chapitre > span { display: block; padding: 8px 10px 10px; font-size: 13.5px; line-height: 1.3 }
.sa-chapitre small { display: block; color: ${OR}; font-size: 12px; margin-bottom: 2px; font-variant-numeric: tabular-nums }
.sa-livret { display: block; font-style: normal; font-size: 12px; opacity: .8; margin-top: 3px }
.sa-h { font-size: 12px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: ${OR}; margin: 34px 0 12px }
.sa-credits summary { cursor: pointer; min-height: 44px; display: flex; align-items: center; gap: 8px; font-weight: 700 }
.sa-credits li { margin: 0 0 7px; line-height: 1.45; font-size: 14px; overflow-wrap: anywhere }
.sa-credits a { color: ${OR} }
@media (max-width: 560px) { .sa-chapitres { grid-template-columns: 1fr 1fr } .sa-actions > .sa-b { flex: 1 1 100% } }
@media (orientation: landscape) and (max-height: 500px) { .sa-toile { max-width: calc((100dvh - 8px) * 2.388) } }
`

export default function SalleCommune({ fiche, onFermer, onImmersion }) {
  const vidéo = useRef(null), zone = useRef(null), dernier = useRef(0)
  const [reprise, setReprise] = useState(() => fiche.lireReprise()) // { p, t } ou null
  const [partie, setPartie] = useState(reprise?.p || 0)
  const [t, setT] = useState(0)
  const [lu, setLu] = useState(false)      // la vidéo a démarré une fois
  const [fini, setFini] = useState(false)
  const [sousTitres, setSousTitres] = useState(false)
  const [télé, setTélé] = useState(false)
  const [erreur, setErreur] = useState('')
  const base = import.meta.env.BASE_URL + fiche.dossier
  const film = fiche.parties[partie], courant = fiche.chapitreÀ(partie, t)
  const garder = useRef(null); useEffect(() => { garder.current = v => { if (v.currentTime > 0) fiche.garderReprise(partie, v.currentTime, v.duration) } }) // à 0, rien n'a été vu : la reprise déjà gardée reste

  useEffect(() => {
    const v = vidéo.current
    const touche = e => { if (e.key === 'Escape' && !document.fullscreenElement) onFermer() }
    window.addEventListener('keydown', touche)
    const pistes = () => setSousTitres(v.textTracks[0]?.mode === 'showing')
    v.textTracks.addEventListener?.('change', pistes)
    const ancien = document.body.style.overflow; document.body.style.overflow = 'hidden'
    // La télé : AirPlay sur iPhone, Mac et iPad ; Chromecast et téléviseurs compatibles ailleurs.
    const airplay = e => setTélé(e.availability === 'available')
    v.addEventListener('webkitplaybacktargetavailabilitychanged', airplay)
    let suivi
    if (!('webkitShowPlaybackTargetPicker' in v)) v.remote?.watchAvailability?.(d => setTélé(d)).then(i => { suivi = i }).catch(() => {})
    return () => {
      window.removeEventListener('keydown', touche); document.body.style.overflow = ancien
      v.removeEventListener('webkitplaybacktargetavailabilitychanged', airplay); v.textTracks.removeEventListener?.('change', pistes)
      if (suivi !== undefined) v.remote?.cancelWatchAvailability?.(suivi).catch(() => {})
      garder.current(v); v.pause()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const aller = s => {
    const v = vidéo.current
    const poser = () => { v.currentTime = s }
    if (v.readyState >= 1) poser(); else v.addEventListener('loadedmetadata', poser, { once: true })
  }
  // Changer de partie tout de suite, dans le geste : sinon l'iPhone refuse de lancer la lecture.
  const changer = p => {
    const v = vidéo.current, actif = v.textTracks[0]?.mode === 'showing'
    flushSync(() => { setPartie(p); setT(0) }); dernier.current = 0; v.load()
    if (v.textTracks[0]) v.textTracks[0].mode = actif ? 'showing' : 'hidden'
  }
  // où : { p, t }, ou null pour continuer là où l'on est
  const lire = (où, grand) => {
    const v = vidéo.current; setFini(false); setErreur('')
    if (où && où.p !== partie) { changer(où.p); if (où.t) aller(où.t) } else if (où) aller(où.t)
    v.play().catch(e => { if (e.name !== 'AbortError') setErreur('La lecture n’a pas démarré. Touche la vidéo pour la lancer.') })
    if (grand) pleinÉcran()
  }
  const pleinÉcran = () => {
    const v = vidéo.current
    if (v.requestFullscreen) { v.requestFullscreen().then(() => window.screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {}); return }
    // iPhone : le lecteur plein écran d'Apple, dès que la vidéo est prête.
    if (v.webkitEnterFullscreen) { const f = () => { try { v.webkitEnterFullscreen() } catch { /* pas encore prête */ } }; if (v.readyState >= 1) f(); else v.addEventListener('loadedmetadata', f, { once: true }) }
  }
  const surLaTélé = () => { const v = vidéo.current; if (v.webkitShowPlaybackTargetPicker) v.webkitShowPlaybackTargetPicker(); else v.remote?.prompt?.().catch(() => {}) }
  const basculerSousTitres = () => { const p = vidéo.current.textTracks[0]; if (!p) return; const actif = p.mode !== 'showing'; p.mode = actif ? 'showing' : 'hidden'; setSousTitres(actif) }

  const avance = e => {
    const v = e.currentTarget; setT(v.currentTime)
    if (Math.abs(v.currentTime - dernier.current) > 4) { dernier.current = v.currentTime; garder.current(v) }
  }
  const terminé = () => {
    if (partie < fiche.parties.length - 1) { lire({ p: partie + 1, t: 0 }, false); return } // la suite, sans quitter le plein écran
    fiche.garderReprise(partie, film.secondes, film.secondes); setReprise(null); setFini(true); if (document.fullscreenElement) document.exitFullscreen?.(); vidéo.current.webkitExitFullscreen?.()
  }

  return (
    <div className="sa-ecran" role="dialog" aria-modal="true" aria-label={`Le film ${fiche.titre}`} ref={zone}>
      <style>{CSS}</style>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'max(10px, env(safe-area-inset-top)) max(14px, env(safe-area-inset-right)) 10px max(14px, env(safe-area-inset-left))' }}>
        <span style={{ fontSize: 12, letterSpacing: '.22em', textTransform: 'uppercase', color: OR, fontWeight: 700 }}>{fiche.marque}</span>
        <button type="button" className="sa-b" style={{ minWidth: 46, padding: 0 }} onClick={onFermer} aria-label="Fermer la salle de cinéma">✕</button>
      </div>

      <div className="sa-toile">
        <video ref={vidéo} controls playsInline preload="metadata" poster={`${base}affiche.jpg`} x-webkit-airplay="allow" aria-label={[fiche.titre, fiche.sousTitre, film.nom].filter(Boolean).join(', ')}
          onTimeUpdate={avance} onPlay={() => { setLu(true); setFini(false); setErreur('') }} onPause={e => garder.current(e.currentTarget)} onEnded={terminé}>
          {film.fichiers.map((f, i) => <source key={f.nom} src={base + f.nom} type={f.type} onError={i === film.fichiers.length - 1 ? () => setErreur('Le film ne se charge pas. Vérifie ta connexion, puis réessaie.') : undefined} />)}
          <track key={film.sousTitres} kind="subtitles" srcLang="fr" label="Français" src={base + film.sousTitres} />
        </video>
      </div>

      <div style={{ maxWidth: 980, margin: '0 auto', padding: '20px max(18px, env(safe-area-inset-right)) calc(60px + env(safe-area-inset-bottom)) max(18px, env(safe-area-inset-left))' }}>
        {erreur && <p role="alert" style={{ margin: '0 0 14px', padding: '12px 14px', borderRadius: 12, background: 'rgba(255,120,90,.14)', border: '1px solid rgba(255,120,90,.5)' }}>{erreur}</p>}
        {fini && (
          <section aria-label="Fin du film" style={{ margin: '0 0 22px', padding: 18, borderRadius: 16, border: `1px solid ${OR}`, background: 'rgba(230,194,122,.08)' }}>
            <p style={{ fontFamily: SERIF, fontSize: 21, margin: '0 0 12px' }}>{fiche.fin}</p>
            <div className="sa-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="button" className="sa-b sa-or" onClick={onImmersion}>🧠 Tester ce que j’ai retenu</button>
              <button type="button" className="sa-b" onClick={() => lire({ p: 0, t: 0 }, true)}>↺ Revoir le film</button>
            </div>
          </section>
        )}
        <h1 style={{ fontFamily: SERIF, fontWeight: 500, letterSpacing: '.2em', fontSize: 'clamp(30px, 7vw, 54px)', margin: '0 0 4px', lineHeight: 1.1 }}>{fiche.titre}</h1>
        <p style={{ fontFamily: SERIF, fontStyle: 'italic', color: OR, fontSize: 'clamp(17px, 3.6vw, 22px)', margin: '0 0 10px' }}>{fiche.sousTitre}</p>
        <p style={{ margin: '0 0 18px', fontSize: 14, opacity: .75 }}>{fiche.durée} · {fiche.genre}</p>

        <div className="sa-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="sa-b sa-or" onClick={() => lire(lu ? null : reprise || { p: 0, t: 0 }, true)}>{!lu && reprise ? `▶ Reprendre à ${horloge(fiche.temps(reprise.p, reprise.t))}` : '▶ Plein écran'}</button>
          {!lu && !!reprise && <button type="button" className="sa-b" onClick={() => lire({ p: 0, t: 0 }, true)}>↺ Depuis le début</button>}
          {télé && <button type="button" className="sa-b" onClick={surLaTélé}>📺 Sur la télé</button>}
          <button type="button" className="sa-b" aria-pressed={sousTitres} onClick={basculerSousTitres}>💬 Sous-titres</button>
          {fiche.parties.map(x => { const f = x.fichiers.find(y => y.télécharger) || x.fichiers[1]; return <a key={x.téléchargement} className="sa-b" href={base + f.nom} download={x.téléchargement}>⬇️ Télécharger{x.nom ? ` la ${x.nom.toLowerCase()}` : ''} ({f.taille})</a> })}
        </div>
        <p style={{ margin: '14px 0 0', fontSize: 14, lineHeight: 1.55, opacity: .75 }}>Pour l’effet cinéma : écouteurs ou enceinte, lumière basse, téléphone à l’horizontale. Sur la télé, utilise le bouton AirPlay du lecteur.</p>

        <h2 className="sa-h">Chapitres</h2>
        <ul className="sa-chapitres">
          {fiche.chapitres.map((c, i) => (
            <li key={c.titre}>
              <button type="button" className="sa-chapitre" aria-current={lu && courant === i ? 'true' : undefined} onClick={() => { lire(c, false); zone.current?.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                <img src={`${base}ch${String(i).padStart(2, '0')}.jpg`} alt="" loading="lazy" width="384" height="161" />
                <span><small>{horloge(fiche.temps(c.p, c.t))}{c.sous && ` · ${c.sous}`}</small>{c.num && `${c.num} · `}{c.titre}{c.livret && <em className="sa-livret">📘 dans le Livret</em>}</span>
              </button>
            </li>
          ))}
        </ul>

        {fiche.Dates && <fiche.Dates aller={où => { lire(où, false); zone.current?.scrollTo({ top: 0, behavior: 'smooth' }) }} />}

        <h2 className="sa-h">À savoir</h2>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, opacity: .85 }}>{fiche.àSavoir}</p>

        <details className="sa-credits" style={{ marginTop: 18, borderTop: '1px solid rgba(255,255,255,.14)' }}>
          <summary>Sources et crédits</summary>
          <fiche.Crédits />
        </details>
      </div>
    </div>
  )
}

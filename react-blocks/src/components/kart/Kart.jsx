import { useEffect, useRef, useState } from 'react'
import { SANS_SÉLECTION, créerRefAntiAppuiLong } from '../../lib/jeux/tactile'
import { créerJeuKart, NOMS_OBJETS } from '../../lib/kart/jeu'
import { créerEntrées } from '../../lib/kart/entrees'
import { créerSon } from '../../lib/course/son'
import { formaterTemps } from '../../lib/course/course'

// Course de kart : canvas 3D, tableau de bord, commandes tactiles (volant flottant, gaz, frein, dérapage, objet), pause, résultats et classement de la coupe.
const OR = '#ffd23a', TXT = '#fff', FOND = 'rgba(20,14,40,.6)', CADRE = 'rgba(255,255,255,.32)'
const police = '"Space Grotesk", "Segoe UI", system-ui, sans-serif'
const puce = (extra = {}) => ({ background: FOND, border: `1px solid ${CADRE}`, borderRadius: 14, color: TXT, ...extra })
const hex = c => `#${c.toString(16).padStart(6, '0')}`
const ICÔNES = { fusée: '🚀', bombe: '💣', caisse: '📦', turbo: '⚡', bouclier: '🛡️' }
const ordinal = n => (n === 1 ? '1ᵉʳ' : `${n}ᵉ`)
const COULEURS_CHARGE = ['#ffffff', '#66ccff', '#ffa030', '#ff4ad0']

function dessinerCarte(cv, piste, pts) {
  if (!cv) return
  const g = cv.getContext('2d'), l = cv.width, h = cv.height; g.clearRect(0, 0, l, h)
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity
  for (let i = 0; i < piste.n; i += 4) { x0 = Math.min(x0, piste.X[i]); x1 = Math.max(x1, piste.X[i]); z0 = Math.min(z0, piste.Z[i]); z1 = Math.max(z1, piste.Z[i]) }
  const m = 12, k = Math.min((l - 2 * m) / (x1 - x0), (h - 2 * m) / (z1 - z0)), ox = (l - (x1 - x0) * k) / 2 - x0 * k, oz = (h - (z1 - z0) * k) / 2 - z0 * k
  g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= piste.n; i += 3) { const j = i % piste.n, X = piste.X[j] * k + ox, Z = piste.Z[j] * k + oz; if (i === 0) g.moveTo(X, Z); else g.lineTo(X, Z) }
  g.closePath(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 9; g.stroke(); g.strokeStyle = 'rgba(255,240,210,.95)'; g.lineWidth = 5.5; g.stroke()
  for (const p of pts.slice().sort((a, b) => (a.humain ? 1 : 0) - (b.humain ? 1 : 0))) { g.beginPath(); g.arc(p.x * k + ox, p.z * k + oz, p.humain ? 6 : 4, 0, 6.3); g.fillStyle = p.humain ? OR : hex(p.couleur); g.fill(); g.lineWidth = 1.6; g.strokeStyle = '#000'; g.stroke() }
}
const signature = s => [s.phase, s.feux, s.position, s.total, s.tour, s.objet, s.fruits, s.turbo ? 1 : 0, s.bouclier ? 1 : 0, s.fini ? 1 : 0, s.meilleur, s.messages.map(m => m.texte).join('|'), s.classement.map(q => q.id).join(',')].join(';')

function Bouton({ k, lib, couleur, taille, tenir, rond = false, extra = {}, children }) {
  const [w, h] = taille, lâcher = e => { tenir(k, 0); e.currentTarget.style.transform = '' }
  return (
    <button type="button" aria-label={lib} data-commande={k} onContextMenu={e => e.preventDefault()}
      onPointerDown={e => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); tenir(k, 1); try { navigator.vibrate?.(8) } catch { /* ignoré */ } e.currentTarget.style.transform = 'scale(.93)' }}
      onPointerUp={lâcher} onPointerCancel={lâcher} onLostPointerCapture={lâcher}
      style={{ width: w, height: h, borderRadius: rond ? '50%' : 20, border: `3px solid ${couleur}`, background: `${couleur}55`, color: TXT, fontWeight: 900, fontSize: 14, fontFamily: police, letterSpacing: '.05em', touchAction: 'none', cursor: 'pointer', transition: 'transform .06s', display: 'grid', placeItems: 'center', padding: 0, ...SANS_SÉLECTION, ...extra }}>{children || lib}</button>
  )
}

export default function Kart({ réglages, son: sonExterne = null, coupe = null, onFin, onSuivant, onMenu }) {
  const zone = useRef(null), cv = useRef(null), carte = useRef(null), jeuRef = useRef(null), entréesRef = useRef(null), sonRef = useRef(null), volantRef = useRef(null), bagueRef = useRef(null), pouceRef = useRef(null), origineRef = useRef(null)
  const rChrono = useRef(null), rVitesse = useRef(null), rCharge = useRef(null), pauseRef = useRef(false), finRef = useRef(false), quitteRef = useRef(false), autoGazRef = useRef(!!réglages.autoGaz), surFin = useRef(onFin)
  const [chargement, setChargement] = useState(true), [erreur, setErreur] = useState(null), [hud, setHud] = useState(null), [pause, setPause] = useState(false), [bilan, setBilan] = useState(null)
  const [son] = useState(() => sonExterne || créerSon()), [tactile] = useState(() => !!window.matchMedia?.('(pointer: coarse)').matches)
  const [dim, setDim] = useState(() => ({ l: window.innerWidth, h: window.innerHeight })), [autoGaz, setAutoGaz] = useState(!!réglages.autoGaz), [antiAppuiLong] = useState(() => créerRefAntiAppuiLong(true)), [passe, setPasse] = useState(0)
  const [vol, setVol] = useState(() => ({ muet: son.estMuet(), volume: son.volume() }))
  useEffect(() => { surFin.current = onFin; autoGazRef.current = autoGaz })

  const placerPouce = (dx, origine) => { const b = bagueRef.current, p = pouceRef.current; if (!b || !p) return; if (origine) { b.style.left = `${origine.x}px`; b.style.top = `${origine.y}px`; b.style.opacity = '1' } else if (dx === 0) { b.style.opacity = '.55'; b.style.left = '26%'; b.style.top = '68%' } p.style.transform = `translate(calc(-50% + ${dx}px), -50%)` }
  const définirPause = v => { if (finRef.current || pauseRef.current === v) return; pauseRef.current = v; setPause(v); jeuRef.current?.pause(v); entréesRef.current?.vider(); placerPouce(0); if (v) sonRef.current?.suspendre(); else sonRef.current?.reprendre() }
  const quitter = f => () => { quitteRef.current = true; sonRef.current?.silence(); f?.() }

  useEffect(() => {
    let vivant = true, id = 0, jeu = null, dernierHud = 0, dernièreSig = '', délai = 0
    const propre = !sonExterne; sonRef.current = son; quitteRef.current = false
    const entrées = créerEntrées({ surPause: () => définirPause(!pauseRef.current), surMuet: () => { son.régler(!son.estMuet()); setVol(v => ({ ...v, muet: son.estMuet() })) }, surGeste: () => son.activer(), actif: () => !pauseRef.current })
    entréesRef.current = entrées; entrées.attacher()
    const gestes = ['pointerup', 'touchend', 'click', 'keydown']
    const déverrouiller = () => { son.activer(); if (son.actif()) for (const t of gestes) window.removeEventListener(t, déverrouiller, true) }
    for (const t of gestes) window.addEventListener(t, déverrouiller, true); son.activer()
    const caché = () => { if (document.hidden) définirPause(true) }; document.addEventListener('visibilitychange', caché)
    const surNav = () => { if (!/[?&]jeu=kart/.test(window.location.hash)) quitteRef.current = true }; window.addEventListener('hashchange', surNav); window.addEventListener('popstate', surNav)
    const surRedim = () => { const z = zone.current; if (!z) return; setDim({ l: z.clientWidth, h: z.clientHeight }); if (jeu) jeu.taille(z.clientWidth, z.clientHeight) }
    const obs = new ResizeObserver(surRedim); if (zone.current) obs.observe(zone.current); window.addEventListener('resize', surRedim)
    délai = setTimeout(() => {
      if (!vivant || !cv.current) return
      try { jeu = créerJeuKart(cv.current, { ...réglages, graine: réglages.graine ?? Math.floor(Math.random() * 1e9) + 1, son }) } catch (e) { setErreur(e && e.message ? e.message : 'Impossible de créer la scène 3D'); setChargement(false); return }
      jeuRef.current = jeu; surRedim(); setChargement(false)
      if (import.meta.env.DEV) { window.__kart = jeu; window.__entrees = entrées }
      let dernier = performance.now()
      const boucle = now => {
        if (quitteRef.current || !vivant) return
        id = requestAnimationFrame(boucle); const dtMs = now - dernier; dernier = now
        jeu.image(dtMs, entrées.lire({ autoGaz: autoGazRef.current }))
        if (now - dernierHud > 60) {
          dernierHud = now; const s = jeu.instantané()
          if (rChrono.current) rChrono.current.textContent = formaterTemps(s.chrono)
          if (rVitesse.current) rVitesse.current.textContent = String(Math.round(s.vitesse))
          if (rCharge.current) { const niv = s.charge > 2.1 ? 3 : s.charge > 1.3 ? 2 : s.charge > 0.55 ? 1 : 0; rCharge.current.style.width = `${Math.min(100, (s.charge / 2.4) * 100)}%`; rCharge.current.style.background = COULEURS_CHARGE[niv]; rCharge.current.parentElement.style.opacity = s.charge > 0 ? '1' : '0' }
          dessinerCarte(carte.current, jeu.circuit.piste, s.position2D)
          const sig = signature(s); if (sig !== dernièreSig) { dernièreSig = sig; setHud(s) }
          if (s.fini && !finRef.current) {
            finRef.current = true; son.silence(); const res = jeu.résultats(), moi = res.find(r => r.humain)
            const b = { résultats: res, position: moi.position, meilleurTour: moi.meilleur, temps: moi.temps, circuitId: réglages.circuitId, persoId: réglages.persoId, date: new Date().toISOString().slice(0, 10) }
            b.record = Number.isFinite(b.meilleurTour) && (!réglages.recordAvant || b.meilleurTour < réglages.recordAvant)
            setTimeout(() => { if (vivant) { setBilan(b); surFin.current?.(b) } }, 3000)
          }
        }
      }
      id = requestAnimationFrame(boucle)
    }, 60)
    return () => {
      vivant = false; clearTimeout(délai); cancelAnimationFrame(id); obs.disconnect(); window.removeEventListener('resize', surRedim); document.removeEventListener('visibilitychange', caché)
      window.removeEventListener('hashchange', surNav); window.removeEventListener('popstate', surNav); for (const t of gestes) window.removeEventListener(t, déverrouiller, true)
      entrées.détacher(); son.silence(); if (propre) son.détruire(); if (jeu) jeu.détruire(); jeuRef.current = null
      if (import.meta.env.DEV && window.__kart === jeu) { delete window.__kart; delete window.__entrees }
      pauseRef.current = false; finRef.current = false
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passe])

  const rejouer = () => { setBilan(null); setPause(false); setHud(null); setChargement(true); finRef.current = false; pauseRef.current = false; quitteRef.current = false; setPasse(n => n + 1) }
  const surVolant = e => {
    const E = entréesRef.current, él = volantRef.current; if (!E || !él) return
    const r = él.getBoundingClientRect(), portée = Math.max(55, Math.min(110, r.width * 0.28))
    if (e.type === 'pointerdown') { origineRef.current = { x: e.clientX - r.left, y: e.clientY - r.top, cx: e.clientX }; placerPouce(0, origineRef.current); try { navigator.vibrate?.(8) } catch { /* ignoré */ } }
    if (e.type === 'pointerup' || e.type === 'pointercancel' || e.type === 'lostpointercapture') { origineRef.current = null; E.tactile.volant = 0; placerPouce(0); return }
    const o = origineRef.current; if (!o) return
    const dx = Math.max(-portée, Math.min(portée, e.clientX - o.cx)), a = Math.abs(dx) / portée
    E.tactile.volant = a < 0.04 ? 0 : -Math.sign(dx) * Math.min(1, ((a - 0.04) / 0.8) ** 1.05); placerPouce(dx)
  }
  const tenir = (k, v) => { const E = entréesRef.current; if (!E) return; if (k === 'objet') { if (v) E.tactile.objet = true } else E.tactile[k] = v; if (v) sonRef.current?.activer() }

  const portrait = dim.h > dim.l, court = dim.h < 520, u = Math.max(0.8, Math.min(1.35, portrait ? dim.l / 390 : Math.min(dim.h / 390, dim.l / 800)))
  const s = hud, feux = s && s.phase === 'grille', taillePlan = court ? 100 : portrait ? 108 : 140
  const panneau = { position: 'absolute', inset: 0, background: 'rgba(14,8,34,.84)', color: TXT, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14, zIndex: 30, overflowY: 'auto', fontFamily: police }
  const btn = (primaire = false) => ({ minHeight: 46, minWidth: 150, padding: '0 18px', borderRadius: 14, border: `2px solid ${OR}`, background: primaire ? OR : 'transparent', color: primaire ? '#2a1a00' : OR, fontWeight: 800, fontSize: 15, cursor: 'pointer', fontFamily: police })
  const côté = court || portrait ? 38 : 42, tailleGaz = portrait ? [100 * u, 150 * u] : [120 * u, 170 * u], rond = (portrait ? 84 : 98) * u
  // classement de la coupe : points cumulés
  const totaux = bilan ? bilan.résultats.map(r => ({ ...r, total: (coupe?.totaux?.[r.id] || 0) + r.points })).sort((a, b) => b.total - a.total) : null

  return (
    <div ref={zone} data-kart style={{ position: 'relative', width: '100%', height: '100%', background: '#1a1030', overflow: 'hidden', ...SANS_SÉLECTION }} onPointerDown={() => sonRef.current?.activer()}>
      <canvas key={passe} ref={cv} aria-label="Course de kart en 3D" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
      {s && !erreur && (
        <div data-hud style={{ position: 'absolute', inset: 0, pointerEvents: 'none', fontFamily: police, color: TXT }}>
          <div style={{ position: 'absolute', top: 'max(8px, env(safe-area-inset-top))', left: 'max(8px, env(safe-area-inset-left))', display: 'grid', gap: 5 }}>
            <div ref={rChrono} data-chrono style={{ ...puce(), padding: '4px 12px', fontSize: court || portrait ? 17 : 22, fontWeight: 800, fontVariantNumeric: 'tabular-nums', minWidth: 104, textAlign: 'center' }} />
            <div data-tour style={{ ...puce(), padding: '3px 10px', fontSize: 15, fontWeight: 900, letterSpacing: '.05em' }}>TOUR <span style={{ fontSize: 22, color: OR }}>{s.tour}</span>/{s.tours}</div>
            <div style={{ display: 'grid', gap: 4, marginTop: 4 }} aria-label="Classement">{s.classement.slice(0, court ? 4 : 6).map(q => <div key={q.id} style={{ display: 'flex', alignItems: 'center', gap: 5, opacity: q.humain ? 1 : 0.9 }}><span style={{ width: 24, height: 24, borderRadius: 12, background: hex(q.couleur), border: `2px solid ${q.humain ? OR : '#000'}`, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 900, color: '#fff', textShadow: '0 1px 2px #000' }}>{q.position}</span>{!court && <span style={{ fontSize: 12, fontWeight: q.humain ? 800 : 500, textShadow: '0 1px 3px #000' }}>{q.nom}</span>}</div>)}</div>
          </div>
          <div data-position style={{ position: 'absolute', left: 'max(10px, env(safe-area-inset-left))', bottom: tactile ? (court ? '46%' : '38%') : 'max(14px, env(safe-area-inset-bottom))', fontSize: court || portrait ? 56 : 84, fontWeight: 900, fontStyle: 'italic', lineHeight: 1, color: '#ff7a1a', WebkitTextStroke: '3px #3a1400', textShadow: '0 4px 0 #3a1400', pointerEvents: 'none' }}>{s.position}<span style={{ fontSize: '.4em', WebkitTextStroke: '1px #3a1400', verticalAlign: 'top' }}>{s.position === 1 ? 'er' : 'e'}</span></div>
          <div style={{ position: 'absolute', top: 'max(8px, env(safe-area-inset-top))', left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
            <div data-objet aria-label={s.objet ? NOMS_OBJETS[s.objet] : 'Aucun objet'} style={{ ...puce({ borderRadius: 16, border: `3px solid ${s.objet ? OR : CADRE}` }), width: 58, height: 58, display: 'grid', placeItems: 'center', fontSize: 32 }}>{s.objet ? ICÔNES[s.objet] : <span style={{ opacity: 0.35, fontSize: 18 }}>?</span>}</div>
            <div style={{ ...puce(), padding: '4px 10px', fontSize: 18, fontWeight: 900 }}>🍊 ×{s.fruits}{s.fruits >= 10 ? ' MAX' : ''}</div>
          </div>
          <div style={{ position: 'absolute', top: 'max(8px, env(safe-area-inset-top))', right: 'max(8px, env(safe-area-inset-right))', display: 'grid', gap: 6, justifyItems: 'end' }}>
            <button type="button" aria-label="Pause" onClick={() => définirPause(!pauseRef.current)} style={{ ...puce(), width: côté, height: côté, fontSize: 15, fontWeight: 800, cursor: 'pointer', pointerEvents: 'auto', padding: 0 }}>{pause ? '▶' : 'Ⅱ'}</button>
            <canvas ref={carte} width={taillePlan * 2} height={taillePlan * 2} aria-label="Plan du circuit" style={{ ...puce({ borderRadius: 14 }), width: taillePlan, height: taillePlan }} />
          </div>
          <div style={{ position: 'absolute', top: portrait ? '24%' : '18%', left: 0, right: 0, display: 'grid', justifyItems: 'center', gap: 8 }}>
            {(feux || (s.phase === 'course' && s.chrono < 1.2)) && <div data-feux role="img" aria-label={`Feux : ${s.feux} sur 3`} style={{ display: 'flex', gap: 12 }}>{[0, 1, 2, 3].map(i => i === 3 ? <span key={i} style={{ width: 34, height: 34, borderRadius: 17, background: s.phase === 'course' ? '#2aff5a' : '#0c3a14', border: '3px solid #000', boxShadow: s.phase === 'course' ? '0 0 22px #2aff5a' : 'none' }} /> : <span key={i} style={{ width: 34, height: 34, borderRadius: 17, background: i < s.feux ? '#ff2a1a' : '#401010', border: '3px solid #000', boxShadow: i < s.feux ? '0 0 20px #ff2a1a' : 'none' }} />)}</div>}
            {feux && <div style={{ ...puce(), padding: '5px 14px', fontSize: 14, fontWeight: 700, textAlign: 'center', maxWidth: '88%' }}>{tactile ? 'Appuie sur GAZ pile quand les feux s\'éteignent : départ turbo !' : 'Accélère (↑) pile au départ : départ turbo !'}</div>}
            {s.messages.map(m => <div key={m.texte} data-message style={{ padding: '7px 20px', borderRadius: 16, fontSize: m.ton === 'dernier' ? 'clamp(30px, 8vw, 56px)' : undefined, fontStyle: m.ton === 'dernier' ? 'italic' : undefined, background: m.ton === 'dernier' ? 'rgba(255,110,20,.95)' : m.ton === 'bien' ? 'rgba(30,170,90,.92)' : m.ton === 'mal' ? 'rgba(210,50,50,.92)' : FOND, color: '#fff', fontWeight: 900, border: `1px solid ${CADRE}`, ...(m.ton === 'dernier' ? { fontSize: 'clamp(30px, 8vw, 56px)' } : { fontSize: 'clamp(18px, 4.5vw, 30px)' }) }}>{m.texte}</div>)}
          </div>
          <div style={{ position: 'absolute', bottom: `calc(max(10px, env(safe-area-inset-bottom)) + ${tactile && portrait ? Math.round(rond * 2 + 40) : 6}px)`, left: 0, right: 0, display: 'grid', justifyItems: 'center', gap: 5 }}>
            <div style={{ width: 150, height: 9, borderRadius: 5, background: 'rgba(255,255,255,.15)', overflow: 'hidden', opacity: 0, transition: 'opacity .15s' }}><div ref={rCharge} style={{ height: '100%', width: 0 }} /></div>
            <div style={{ ...puce(), padding: '3px 16px', display: 'flex', alignItems: 'baseline', gap: 8 }}><span ref={rVitesse} data-vitesse style={{ fontSize: court || portrait ? 28 : 36, fontWeight: 900, fontVariantNumeric: 'tabular-nums', minWidth: 60, textAlign: 'right' }} /><span style={{ fontSize: 12, opacity: 0.85 }}>km/h</span></div>
          </div>
        </div>
      )}
      {tactile && s && !pause && !bilan && !erreur && (
        <div ref={antiAppuiLong} data-tactile style={{ position: 'absolute', inset: 0, pointerEvents: 'none', ...SANS_SÉLECTION }}>
          <div ref={volantRef} role="group" aria-label="Volant : pose le doigt dans la moitié gauche de l'écran et glisse" data-commande="volant"
            onPointerDown={e => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); sonRef.current?.activer(); surVolant(e) }} onPointerMove={e => { if (e.buttons || e.pointerType === 'touch') surVolant(e) }} onPointerUp={surVolant} onPointerCancel={surVolant} onLostPointerCapture={surVolant} onContextMenu={e => e.preventDefault()}
            style={{ pointerEvents: 'auto', position: 'absolute', left: 0, top: '28%', bottom: 0, width: '50%', touchAction: 'none', ...SANS_SÉLECTION }}>
            <div ref={bagueRef} aria-hidden="true" style={{ position: 'absolute', left: '26%', top: '68%', width: 150 * u, height: 150 * u, marginLeft: -75 * u, marginTop: -75 * u, borderRadius: '50%', border: `3px solid ${CADRE}`, background: 'rgba(20,14,40,.35)', opacity: 0.55, pointerEvents: 'none' }}>
              <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', fontSize: 22, opacity: 0.85 }}>◀</span><span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', fontSize: 22, opacity: 0.85 }}>▶</span>
              <span ref={pouceRef} style={{ position: 'absolute', left: '50%', top: '50%', width: 62 * u, height: 62 * u, borderRadius: '50%', transform: 'translate(-50%, -50%)', background: OR, border: '3px solid #3a2400', boxShadow: '0 3px 10px rgba(0,0,0,.5)' }} />
            </div>
          </div>
          <div style={{ position: 'absolute', right: 'max(10px, env(safe-area-inset-right))', bottom: 'max(10px, env(safe-area-inset-bottom))', display: 'flex', gap: 12, alignItems: 'flex-end', pointerEvents: 'auto' }}>
            <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
              <Bouton k="objet" lib="Objet" couleur="#ffd23a" taille={[rond, rond]} rond tenir={tenir} extra={{ fontSize: 34 }}>{s.objet ? ICÔNES[s.objet] : 'OBJET'}</Bouton>
              <Bouton k="dérive" lib="Dérapage" couleur="#3aa8ff" taille={[rond, rond]} rond tenir={tenir} extra={{ fontSize: 13 }}>DÉRAPAGE</Bouton>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              <Bouton k="frein" lib="Frein" couleur="#ff4a3a" taille={[tailleGaz[0], 70 * u]} tenir={tenir} />
              {!autoGaz && <Bouton k="gaz" lib="Gaz" couleur="#3ddc84" taille={[tailleGaz[0], tailleGaz[1] - 80 * u]} tenir={tenir} extra={{ fontSize: 20 }} />}
              {autoGaz && <div aria-hidden="true" style={{ width: tailleGaz[0], height: tailleGaz[1] - 80 * u, display: 'grid', placeItems: 'center', borderRadius: 20, border: '3px dashed rgba(61,220,132,.6)', color: '#7dffb0', fontWeight: 800, fontSize: 13, textAlign: 'center' }}>GAZ<br />AUTO</div>}
            </div>
          </div>
        </div>
      )}
      {chargement && !erreur && <div style={{ ...panneau, flexDirection: 'column', gap: 10, background: 'linear-gradient(160deg,#2a1450,#d0603a)', zIndex: 40 }} role="status" aria-label="Chargement du circuit"><div style={{ fontSize: 50 }}>🏁</div><div style={{ fontWeight: 800, fontSize: 20 }}>Chargement du circuit…</div></div>}
      {erreur && <div style={{ ...panneau, flexDirection: 'column', gap: 12, textAlign: 'center', zIndex: 40 }} role="alert"><div style={{ fontSize: 40 }}>⚠️</div><div style={{ fontWeight: 800, fontSize: 18 }}>La 3D n'a pas pu démarrer</div><div style={{ maxWidth: 380, opacity: 0.85, fontSize: 14 }}>{erreur}. Essaie un autre navigateur ou active l'accélération matérielle.</div><button type="button" onClick={quitter(onMenu)} style={btn(true)}>Retour</button></div>}
      {pause && !bilan && (
        <div style={panneau} role="dialog" aria-label="Pause"><div style={{ display: 'grid', gap: 10, justifyItems: 'center', margin: 'auto 0', textAlign: 'center' }}>
          <div style={{ fontSize: 26, fontWeight: 900 }}>Pause</div>
          <div style={{ display: 'grid', gap: 8, fontSize: 14, textAlign: 'left', minWidth: 250 }}>
            <label style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>Volume <input type="range" min="0" max="1" step="0.05" value={vol.volume} onChange={e => { sonRef.current?.réglerVolume(+e.target.value); setVol(v => ({ ...v, volume: +e.target.value })) }} style={{ accentColor: OR, width: 140 }} aria-label="Volume" /></label>
            <label style={{ display: 'flex', gap: 10, alignItems: 'center' }}><input type="checkbox" checked={vol.muet} onChange={e => { sonRef.current?.régler(e.target.checked); setVol(v => ({ ...v, muet: e.target.checked })) }} style={{ accentColor: OR, width: 18, height: 18 }} /> Couper le son (M)</label>
            {tactile && <label style={{ display: 'flex', gap: 10, alignItems: 'center' }}><input type="checkbox" checked={autoGaz} onChange={e => setAutoGaz(e.target.checked)} style={{ accentColor: OR, width: 18, height: 18 }} /> Accélération automatique</label>}
          </div>
          <button type="button" autoFocus data-action="reprendre" onClick={() => définirPause(false)} style={btn(true)}>Reprendre</button>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}><button type="button" data-action="recommencer" onClick={rejouer} style={btn()}>Recommencer</button><button type="button" data-action="quitter" onClick={quitter(onMenu)} style={btn()}>Menu</button></div>
          <div style={{ fontSize: 12, opacity: 0.75, maxWidth: 360, lineHeight: 1.5 }}>Clavier : ← → volant · ↑ gaz · ↓ frein/recul · Espace dérapage (maintiens en tournant, relâche pour le turbo) · E objet (frein tenu : lâché derrière) · P pause · M son.</div>
        </div></div>
      )}
      {bilan && (
        <div style={panneau} role="dialog" aria-label="Résultats" data-resultats><div style={{ display: 'grid', gap: 10, justifyItems: 'center', margin: 'auto 0', textAlign: 'center', width: 'min(100%, 480px)' }}>
          <div style={{ fontSize: 'clamp(22px, 5vw, 32px)', fontWeight: 900, color: OR }}>{bilan.position === 1 ? '🏆 Victoire !' : bilan.position <= 3 ? `🥉 Podium : ${ordinal(bilan.position)}` : `${ordinal(bilan.position)} place`}</div>
          {coupe && <div style={{ fontSize: 13, opacity: 0.85 }}>Coupe Aventure · course {coupe.numéro}/{coupe.total}</div>}
          <div style={{ width: '100%', display: 'grid', gap: 3, fontSize: 14, textAlign: 'left' }}>
            {(coupe ? totaux : bilan.résultats).map((r, i) => (
              <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '26px 1fr auto', gap: 8, padding: '5px 10px', borderRadius: 8, background: r.humain ? 'rgba(255,210,58,.22)' : 'rgba(255,255,255,.08)', fontWeight: r.humain ? 800 : 500, fontVariantNumeric: 'tabular-nums' }}>
                <span>{i + 1}</span><span>{r.nom}</span><span>{coupe ? `${r.total} pts (+${r.points})` : r.arrivé ? formaterTemps(r.temps) : 'En course'}</span>
              </div>
            ))}
          </div>
          {!coupe && <div style={{ fontSize: 14 }}>Ton meilleur tour : <b style={{ color: OR }}>{formaterTemps(bilan.meilleurTour)}</b>{bilan.record ? ' — nouveau record !' : ''}</div>}
          {coupe && coupe.numéro === coupe.total && <div style={{ fontSize: 18, fontWeight: 900 }}>{totaux[0].humain ? '🏆 Trophée d\'or !' : totaux[1]?.humain ? '🥈 Trophée d\'argent' : totaux[2]?.humain ? '🥉 Trophée de bronze' : 'Pas de trophée cette fois'}</div>}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginTop: 4 }}>
            {coupe && coupe.numéro < coupe.total ? <button type="button" autoFocus data-action="suivant" onClick={quitter(onSuivant)} style={btn(true)}>Course suivante ▶</button> : <button type="button" autoFocus data-action="rejouer" onClick={rejouer} style={btn(true)}>Rejouer</button>}
            <button type="button" data-action="menu" onClick={quitter(onMenu)} style={btn()}>Menu</button>
          </div>
        </div></div>
      )}
    </div>
  )
}

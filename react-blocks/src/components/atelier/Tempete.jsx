// La tempête : plein écran, un chrono, un champ. On ne peut ni corriger ni supprimer : c'est voulu.
// Vingt secondes sans idée → un « déclic », une question pour repartir.
import { useEffect, useRef, useState } from 'react'
import Dictée from '../Dictee'
import { DÉCLICS } from '../../lib/atelier/idees'

const SILENCE = 20000
const TOUR = 2 * Math.PI * 66
const mélanger = l => { const r = [...l]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] } return r }

export default function Tempete({ ctx, minutes, ajouter, fermer }) {
  const [saisie, setSaisie] = useState('')
  const [idées, setIdées] = useState([])
  const [prévu, setPrévu] = useState(minutes)
  const [reste, setReste] = useState(minutes * 60000)
  const [déclics] = useState(() => mélanger(DÉCLICS))
  const [rang, setRang] = useState(-1)          // -1 : pas de question affichée
  const champ = useRef(null)
  const fin = useRef(0), silence = useRef(0)
  const fini = reste <= 0

  useEffect(() => {
    fin.current = Date.now() + minutes * 60000; silence.current = Date.now()
    champ.current?.focus()
    const t = setInterval(() => {
      const r = fin.current - Date.now()
      setReste(avant => { if (avant > 0 && r <= 0) navigator.vibrate?.(200); return Math.max(0, r) })
      if (r > 0 && Date.now() - silence.current > SILENCE) { silence.current = Date.now(); setRang(n => n + 1) }
    }, 250)
    const avant = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { clearInterval(t); document.body.style.overflow = avant }
  }, [minutes])

  const envoyer = e => {
    e.preventDefault()
    if (!saisie.trim()) return
    const i = ajouter(saisie)
    setIdées(l => [i, ...l]); setSaisie(''); silence.current = Date.now(); champ.current?.focus()
  }
  const terminer = () => fermer(idées.length, prévu)
  const prolonger = () => { fin.current = Date.now() + 120000; silence.current = Date.now(); setPrévu(p => p + 2); setReste(120000); champ.current?.focus() }
  const s = Math.ceil(reste / 1000)

  return (
    <div className="at-tempete" role="dialog" aria-modal="true" aria-label="Tempête d'idées" onKeyDown={e => { if (e.key === 'Escape') terminer() }}>
      <div>
        <div className="at-ligne at-entre" style={{ width: '100%', flexWrap: 'nowrap' }}>
          <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 20, lineHeight: 1.2 }}>{ctx.sujet.titre}</span>
          <button className="at-btn" style={{ background: 'none', borderColor: '#4a3e2e', flex: 'none' }} onClick={terminer}>{fini ? 'Fermer' : 'Arrêter'}</button>
        </div>
        <div className="at-horloge" role="timer" aria-label={`Il reste ${Math.floor(s / 60)} minutes et ${s % 60} secondes`}>
          <svg viewBox="0 0 148 148" aria-hidden="true"><circle cx="74" cy="74" r="66" /><circle cx="74" cy="74" r="66" strokeDasharray={TOUR} strokeDashoffset={TOUR * (1 - Math.min(1, reste / (minutes * 60000)))} /></svg>
          <div>{fini ? idées.length : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`}<small>{fini ? `idée${idées.length > 1 ? 's' : ''}` : `${idées.length} idée${idées.length > 1 ? 's' : ''}`}</small></div>
        </div>
        {fini ? (
          <>
            <p className="at-declic">C'est fini. Tout est gardé.</p>
            <div className="at-ligne" style={{ justifyContent: 'center' }}>
              <button className="at-btn" style={{ background: 'none', borderColor: '#4a3e2e' }} onClick={prolonger}>Encore 2 minutes</button>
              {idées.length > 0 && <button className="at-btn plein" onClick={() => { terminer(); ctx.aller('tri') }}>Trier mes idées →</button>}
            </div>
          </>
        ) : (
          <>
            <form onSubmit={envoyer} className="at-ligne" style={{ width: '100%', flexWrap: 'nowrap' }}>
              <input ref={champ} className="at-champ" value={saisie} onChange={e => { setSaisie(e.target.value); silence.current = Date.now() }} placeholder="Écris, puis Entrée" aria-label="Idée" autoComplete="off" enterKeyHint="send" />
              <Dictée T={ctx.T} obtenirInput={() => champ.current} setValeur={setSaisie} />
              <button className="at-btn plein" style={{ minHeight: 56 }} aria-label="Ajouter l'idée">＋</button>
            </form>
            <p className="at-declic" aria-live="polite">{rang < 0 ? '' : déclics[rang % déclics.length]}</p>
            <button className="at-btn nu" style={{ color: '#b7a88d', marginTop: -10 }} onClick={() => { silence.current = Date.now(); setRang(n => n + 1); champ.current?.focus() }}>{rang < 0 ? 'Je bloque : une question' : 'Une autre question'}</button>
          </>
        )}
        <div className="at-nuage" aria-label="Idées de cette tempête">{idées.map(i => <span key={i.id}>{i.texte}</span>)}</div>
      </div>
    </div>
  )
}

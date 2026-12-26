import { useEffect, useRef } from 'react'

// Une feuille qui monte du bas. Elle se ferme d'un toucher à côté, avec Échap, ou en la tirant vers le bas.
export default function Feuille({ titre, fermer, children }) {
  const ref = useRef(null), geste = useRef(null), fermerRef = useRef(fermer)
  useEffect(() => { fermerRef.current = fermer })
  useEffect(() => {
    const avant = document.activeElement, clavier = e => {
      if (e.key === 'Escape') { e.stopPropagation(); fermerRef.current() }
      if (e.key !== 'Tab') return
      const l = [...ref.current.querySelectorAll('button:not(:disabled), input, [href]')], i = l.indexOf(document.activeElement)
      if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l.at(e.shiftKey ? -1 : 0)?.focus() }
    }
    document.addEventListener('keydown', clavier); ref.current?.focus({ preventScroll: true })
    return () => { document.removeEventListener('keydown', clavier); avant?.focus?.({ preventScroll: true }) }
  }, [])
  const bouger = e => { if (!geste.current) return; const d = Math.max(0, e.clientY - geste.current.y); geste.current.d = d; ref.current.style.transform = `translateY(${d}px)` }
  const lâcher = () => { const g = geste.current; geste.current = null; if (!g) return; if (g.d > 90) fermer(); else ref.current.style.transform = '' }
  return (
    <div className="bo-voile" onPointerDown={e => { if (e.target === e.currentTarget) fermer() }}>
      <section ref={ref} className="bo-feuille" role="dialog" aria-modal="true" aria-label={titre} tabIndex={-1}>
        <header onPointerDown={e => { if (e.target.closest('button')) return; geste.current = { y: e.clientY, d: 0 }; e.currentTarget.setPointerCapture(e.pointerId) }} onPointerMove={bouger} onPointerUp={lâcher} onPointerCancel={lâcher}>
          <i aria-hidden="true" /><h2>{titre}</h2><button onClick={fermer} aria-label="Fermer">✕</button>
        </header>
        <div className="bo-contenu">{children}</div>
      </section>
    </div>
  )
}

// La bougie graduée : sa hauteur est le temps qui reste. On la tire pour la régler, elle fond pendant la séance.
import { useEffect, useRef, useState } from 'react'
import { géométrie } from '../../lib/timer/geometrie'
import { étiquette, règle as règlePour, règleDuRang, pasDuDoigt } from '../../lib/timer/moteur'
import Flamme from './Flamme'

const calme = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
// Une valeur qui rejoint sa cible en douceur (changement de règle, durée choisie dans la liste).
function useDoux(cible, direct) {
  const [v, setV] = useState(cible), vRef = useRef(cible)
  useEffect(() => {
    if (direct || calme() || Math.abs(cible - vRef.current) < 1e-3) { vRef.current = cible; const f = requestAnimationFrame(() => setV(cible)); return () => cancelAnimationFrame(f) }
    const de = vRef.current, t0 = performance.now(); let f
    const pas = t => { const x = Math.min(1, (t - t0) / 420), e = 1 - (1 - x) ** 3; vRef.current = de + (cible - de) * e; setV(vRef.current); if (x < 1) f = requestAnimationFrame(pas) }
    f = requestAnimationFrame(pas)
    return () => cancelAnimationFrame(f)
  }, [cible, direct])
  return direct ? cible : v
}

// `minutes` : hauteur de cire. `total` : durée de départ (elle fixe la règle). `inverse` : chrono et heure, on lit le temps écoulé.
export default function Bougie({ taille: [L, H], minutes, total, flamme, inverse, onRégler }) {
  const [rang, setRang] = useState(null), geste = useRef(null), tirée = rang !== null
  const r = inverse ? { montre: 60 / .86, grand: 10, petit: 2 } : tirée ? règleDuRang(rang) : règlePour(total)
  const but = géométrie(L, H, r.montre), px = useDoux(but.px, false), { k, g, cx, bas } = but, m = useDoux(minutes, tirée || !onRégler)
  const y = bas - Math.max(6 * k, m * px), G = cx - g, D = cx + g, lit = flamme === 'allumee', traits = []

  const fin = inverse ? 60 : onRégler ? r.montre : total
  for (let i = 0; i * r.petit <= fin + 1e-6; i++) {
    const t = i * r.petit, Y = bas - t * px, grand = Math.abs(t / r.grand - Math.round(t / r.grand)) < 1e-6, brûlé = t > m + 1e-6
    if (Y < 4 || (brûlé && !grand)) continue
    if (!brûlé) traits.push(<path key={`t${i}`} d={`M${G + 1} ${Y}h${(grand ? 34 : 15) * k}`} stroke="#7a5226" strokeOpacity={grand ? .95 : .5} strokeWidth={grand ? 2.2 : 1.2} />)
    const dit = inverse ? 60 - t : t
    if (grand && dit > 0 && t > 0) traits.push(<g key={`n${i}`} opacity={brûlé ? .72 : 1}><text x={G - 15 * k} y={Y + 7 * k} textAnchor="end" fontSize={Math.max(15, 21 * k)} fill="#ffdca6">{étiquette(dit)}</text>{brûlé && <path d={`M${G - 8 * k} ${Y}h${14 * k}`} stroke="#a57c50" strokeWidth="1.500" />}</g>)
  }

  // ---------- régler au doigt : on tire vers le haut ou vers le bas, à partir de la durée affichée ----------
  const poser = (min, rg) => { const pas = pasDuDoigt(rg); onRégler(Math.max(pas, Math.round(min / pas) * pas)) }
  const prendre = e => { if (!onRégler || (e.pointerType === 'mouse' && e.button)) return; try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* rien à retenir */ } const rg = règlePour(minutes); geste.current = { y: e.clientY, min: minutes, rang: rg.rang }; setRang(rg.rang) }
  const tirer = e => {
    const d = geste.current
    if (!d) return
    const rg = règleDuRang(d.rang), parPx = 1 / géométrie(L, H, rg.montre).px
    d.min += (d.y - e.clientY) * parPx; d.y = e.clientY
    if (d.min > rg.jusqua && d.rang < 7) { d.rang++; setRang(d.rang) } // plus haut que la règle : elle s'allonge
    d.min = Math.max(0, d.min); poser(d.min, règleDuRang(d.rang))
  }
  const lâcher = () => { geste.current = null; setRang(null) }
  const clavier = e => { const pas = pasDuDoigt(règlePour(minutes)), d = { ArrowUp: pas, ArrowRight: pas, ArrowDown: -pas, ArrowLeft: -pas, PageUp: 5 * pas, PageDown: -5 * pas }[e.key]; if (d && onRégler) { e.preventDefault(); onRégler(Math.max(pas, minutes + d)) } }
  const curseur = onRégler ? { role: 'slider', tabIndex: 0, 'aria-label': 'Durée : tire la bougie', 'aria-orientation': 'vertical', 'aria-valuemin': 1, 'aria-valuemax': 5999, 'aria-valuenow': Math.round(minutes), 'aria-valuetext': étiquette(minutes) + (minutes < 60 ? ' minutes' : ''), onKeyDown: clavier } : { 'aria-hidden': true }

  return (
    <div className={`bo-bougie${onRégler ? ' reglable' : ''}`} {...curseur} onPointerDown={prendre} onPointerMove={tirer} onPointerUp={lâcher} onPointerCancel={lâcher}>
      <svg width={L} height={H} viewBox={`0 0 ${L} ${H}`} aria-hidden="true">
        <defs>
          <linearGradient id="bo-cire"><stop offset="0" stopColor={lit ? '#b98a4d' : '#a8946f'} /><stop offset=".22" stopColor={lit ? '#f3d7a0' : '#dccdaa'} /><stop offset=".5" stopColor={lit ? '#fff1d2' : '#eee3c8'} /><stop offset=".8" stopColor={lit ? '#e8c388' : '#cdbb95'} /><stop offset="1" stopColor={lit ? '#8f6330' : '#8b7852'} /></linearGradient>
          <linearGradient id="bo-lueur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb045" stopOpacity=".85" /><stop offset=".3" stopColor="#ff9a30" stopOpacity=".25" /><stop offset="1" stopColor="#2a1406" stopOpacity=".62" /></linearGradient>
          <linearGradient id="bo-laiton"><stop offset="0" stopColor="#6d4a1c" /><stop offset=".3" stopColor="#e3b765" /><stop offset=".55" stopColor="#8e6226" /><stop offset="1" stopColor="#4a3010" /></linearGradient>
        </defs>
        <ellipse cx={cx} cy={bas + 15 * k} rx={112 * k} ry={14 * k} fill="#000" opacity=".5" />
        <path d={`M${cx - 104 * k} ${bas - 2}h${208 * k}c0 ${20 * k}-${46 * k} ${25 * k}-${104 * k} ${25 * k}s-${104 * k}-${5 * k}-${104 * k}-${25 * k}z`} fill="url(#bo-laiton)" />
        <ellipse cx={cx} cy={bas - 2} rx={104 * k} ry={11 * k} fill="#d6a857" /><ellipse cx={cx} cy={bas - 2} rx={92 * k} ry={8 * k} fill="#7d5820" />
        <g className="bo-corps-cire">
          {[...(lit ? ['bo-cire', 'bo-lueur'] : ['bo-cire'])].map(f => <path key={f} d={`M${G} ${y + 8 * k}V${bas}c0 ${7 * k} ${g * .5} ${9 * k} ${g} ${9 * k}s${g}-${2 * k} ${g}-${9 * k}V${y + 8 * k}z`} fill={`url(#${f})`} />)}
          {flamme !== 'neuve' && bas - y > 88 * k && <><path d={`M${D - 30 * k} ${y + 6 * k}c${2 * k} ${26 * k} ${-k} ${52 * k} ${4 * k} ${66 * k}c${3 * k} ${9 * k} ${12 * k} ${9 * k} ${14 * k} 0c${3 * k}-${14 * k} ${k}-${22 * k} ${3 * k}-${34 * k}c${k}-${12 * k} ${9 * k}-${12 * k} ${9 * k}-${32 * k}z`} fill={lit ? '#ffe7b8' : '#e9dcbd'} /><path d={`M${G + 2} ${y + 6 * k}c0 ${14 * k} ${2 * k} ${26 * k} ${6 * k} ${36 * k}c${3 * k} ${7 * k} ${10 * k} ${6 * k} ${11 * k}-${k}c${k}-${12 * k} ${2 * k}-${22 * k} ${8 * k}-${35 * k}z`} fill={lit ? '#ffe2ab' : '#e4d6b4'} /></>}
          <ellipse cx={cx} cy={y + 7 * k} rx={g} ry={10 * k} fill={lit ? '#ffe9bd' : '#f3ead3'} /><ellipse cx={cx} cy={y + 8 * k} rx={g * .74} ry={6.4 * k} fill={lit ? '#ffc766' : '#e3d6b6'} />
          <path d={`M${cx} ${y + 9 * k}q${-2 * k} ${-12 * k} ${1.5 * k} ${-24 * k}`} stroke="#2a1a0c" strokeWidth={4 * k} fill="none" strokeLinecap="round" />
        </g>
        <g fontFamily="Marcellus, Fraunces, Georgia, serif">{traits}</g>
        {onRégler && <g className="bo-poignee" transform={`translate(${Math.min(L - 30, D + 48 * k)} ${Math.max(46, y + 6 * k)})`}><circle r="21" /><path d="M0-34l-6 8h12zM0 34l-6-8h12z" /></g>}
      </svg>
      <div className="bo-place-flamme" style={{ transform: `translate(${cx + k}px, ${y - 6 * k}px) scale(${k})` }}><Flamme état={flamme} /></div>
    </div>
  )
}

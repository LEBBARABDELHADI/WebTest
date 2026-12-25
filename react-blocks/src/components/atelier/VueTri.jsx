// Étape 2 : la carte effort × impact. Placer une idée, c'est régler sa durée (gauche → droite) et son impact
// (bas → haut). Puis le sujet devient un objectif, et les idées cochées ses tâches.
import { useEffect, useMemo, useRef, useState } from 'react'
import { placer, placée, xDe, réglerDurée, réglerImpact, zoneDe, ZONES, minutesDe, impactDe, désempiler, ordreConseillé, créerObjectif } from '../../lib/atelier/idees'
import { météo } from '../../lib/atelier/calendrier'
import { heures, dateCourte, ajouter, TYPES_OBJECTIF } from '../../lib/plan/moteur'
import { ChampDuree } from '../plan/commun'
import { styles } from '../plan/outils'
import { majuscule } from './outils'

const BANDE = 34   // hauteur des bandes qui portent les noms de zones : aucune bulle n'y va
const COINS = [['pépite', { left: 0, top: 0 }], ['chantier', { right: 0, top: 0, textAlign: 'right' }], ['bonus', { left: 0, bottom: 0 }], ['trou', { right: 0, bottom: 0, textAlign: 'right' }]]

function Carte({ idées, choisie, setChoisie, poser }) {
  const cadre = useRef(null)
  const [taille, setTaille] = useState({ l: 340, h: 360 })
  const [prise, setPrise] = useState(null)          // { id, x, y } pendant le glissé (0..1)
  const départ = useRef(null)
  useEffect(() => {
    const o = new ResizeObserver(([e]) => setTaille({ l: e.contentRect.width, h: e.contentRect.height - 2 * BANDE }))
    o.observe(cadre.current)
    return () => o.disconnect()
  }, [])
  const sur = idées.filter(placée), réserve = idées.filter(i => !placée(i))
  const places = useMemo(() => désempiler(sur, taille.l, taille.h), [sur, taille])
  const enAttente = réserve.find(i => i.id === choisie)
  const point = e => { const r = cadre.current.getBoundingClientRect(); return { x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, 1 - (e.clientY - r.top - BANDE) / (r.height - 2 * BANDE))), dedans: e.clientX > r.left - 20 && e.clientX < r.right + 20 && e.clientY > r.top - 20 && e.clientY < r.bottom + 20 } }
  const gestes = i => ({
    onPointerDown: e => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); départ.current = { id: i.id, cx: e.clientX, cy: e.clientY, bouge: false } },
    onPointerMove: e => {
      const d = départ.current
      if (!d || d.id !== i.id) return
      if (!d.bouge && Math.hypot(e.clientX - d.cx, e.clientY - d.cy) < 6) return
      d.bouge = true; setPrise({ id: i.id, ...point(e) })
    },
    onPointerUp: e => {
      const d = départ.current; départ.current = null; setPrise(null)
      if (!d) return
      if (!d.bouge) {
        // une idée attend sa place et on touche une bulle déjà posée : on pose là, on ne change pas de sélection
        if (enAttente && enAttente.id !== i.id && placée(i)) { const p = point(e); poser(enAttente, p.x, p.y) } else setChoisie(c => (c === i.id ? null : i.id))
        return
      }
      const p = point(e); if (p.dedans) { poser(i, p.x, p.y); setChoisie(i.id) }
    },
    onPointerCancel: () => { départ.current = null; setPrise(null) },
    // clavier : Entrée choisit, les flèches déplacent d'un cran
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setChoisie(c => (c === i.id ? null : i.id)); return }
      const pas = { ArrowLeft: [-1 / 11, 0], ArrowRight: [1 / 11, 0], ArrowUp: [0, 0.25], ArrowDown: [0, -0.25] }[e.key]
      if (!pas) return
      e.preventDefault(); poser(i, Math.max(0, Math.min(1, (i.x ?? 0.3) + pas[0])), Math.max(0, Math.min(1, (i.y ?? 0.5) + pas[1]))); setChoisie(i.id)
    },
  })
  return (
    <div className="at-pile" style={{ gap: 10 }}>
      {réserve.length > 0 && (
        <div className="at-pile" style={{ gap: 8 }}>
          <p className="at-doux">{enAttente ? <b style={{ color: 'var(--text)' }}>Touche la carte là où tu places « {enAttente.texte} ».</b> : réserve.length > 1 ? `${réserve.length} idées à placer : fais-les glisser sur la carte, ou touche une idée puis la carte.` : '1 idée à placer : fais-la glisser sur la carte, ou touche-la puis touche la carte.'}</p>
          <div className="at-reserve">{réserve.map(i => <button key={i.id} className="at-puce" aria-pressed={choisie === i.id} {...gestes(i)}><span>{i.texte}</span></button>)}</div>
        </div>
      )}
      <div>
        <div ref={cadre} className={`at-plan${enAttente ? ' vise' : ''}`} role="group" aria-label="Carte : la durée de gauche à droite, l'impact de bas en haut"
          onClick={e => { if (e.target.closest('.at-bulle')) return; if (enAttente) { const p = point(e); poser(enAttente, p.x, p.y) } else setChoisie(null) }}>
          {COINS.map(([z, pos]) => <div key={z} className="at-zone" style={pos}>{ZONES[z].emoji} {ZONES[z].nom}</div>)}
          {sur.map(i => {
            const tenue = prise?.id === i.id, p = places.get(i.id)
            return (
              <button key={i.id} className={`at-bulle${tenue ? ' prise' : ''}${i.tâcheId ? ' liee' : ''}`} aria-pressed={choisie === i.id} aria-label={`${i.texte}, ${heures(i.minutes)}, impact ${i.impact} sur 5`} title={i.texte}
                style={tenue ? { left: prise.x * taille.l, top: BANDE + (1 - prise.y) * taille.h } : { left: p.cx, top: BANDE + p.cy }} {...gestes(i)}>{i.tâcheId ? '✓ ' : ''}{i.texte}</button>
            )
          })}
          {prise && <div className="at-lecture">≈ {heures(minutesDe(prise.x))} · impact {impactDe(prise.y)}/5</div>}
          {prise && réserve.some(i => i.id === prise.id) && <div className="at-bulle prise" style={{ left: prise.x * taille.l, top: BANDE + (1 - prise.y) * taille.h, lineHeight: '28px' }}>{réserve.find(i => i.id === prise.id).texte}</div>}
        </div>
        <div className="at-axe" aria-hidden="true">{[15, 60, 180, 480, 1200].map((m, k) => <span key={m} style={{ left: `${xDe(m) * 100}%`, transform: `translateX(${[0, -50, -50, -50, -100][k]}%)` }}>{heures(m)}</span>)}</div>
      </div>
    </div>
  )
}

function Reglages({ ctx, i, fermer }) {
  const { majIdée, annoncer } = ctx
  const z = zoneDe(i)
  return (
    <section className="at-carte at-pile" aria-label="Régler l'idée">
      <input className="at-champ" aria-label="Texte de l'idée" value={i.texte} onChange={e => majIdée(i.id, { texte: e.target.value })} />
      {z && <p className="at-doux">{ZONES[z].emoji} {ZONES[z].nom}. {majuscule(ZONES[z].aide)}.</p>}
      <ChampDuree ctx={{ T: ctx.T, S: styles(ctx.T) }} minutes={i.minutes ?? 60} id={`idee-${i.id}`} onChange={m => { const n = réglerDurée(i, m); majIdée(i.id, { minutes: n.minutes, impact: n.impact, x: n.x, y: n.y }) }} />
      <div className="at-ligne" role="radiogroup" aria-label="Impact" style={{ gap: 6 }}>
        <span className="at-doux" style={{ minWidth: 52 }}>Impact</span>
        {[1, 2, 3, 4, 5].map(n => <button key={n} role="radio" aria-checked={i.impact === n} aria-label={`Impact ${n} sur 5`} className="at-puce" style={{ minWidth: 44, justifyContent: 'center', padding: 0 }} onClick={() => { const r = réglerImpact(i, n); majIdée(i.id, { impact: r.impact, minutes: r.minutes, x: r.x, y: r.y }) }}>{n}</button>)}
      </div>
      <label className="at-ligne" style={{ gap: 8 }}><span className="at-doux">À finir avant le</span><input type="date" className="at-champ" style={{ width: 'auto' }} min={ctx.auj} value={i.date || ''} onChange={e => majIdée(i.id, { date: e.target.value || null })} /></label>
      <div className="at-ligne at-entre">
        {!i.tâcheId ? <button className="at-btn" onClick={() => { majIdée(i.id, { état: 'écartée' }); fermer(); annoncer('Idée écartée', () => majIdée(i.id, { état: 'active' })) }}>Écarter</button> : <span className="at-doux">Déjà une tâche de l'objectif : elle suit tes réglages.</span>}
        <button className="at-btn plein" onClick={fermer}>OK</button>
      </div>
    </section>
  )
}

function VersObjectif({ ctx }) {
  const { sujet, idées, plan, auj, atelier, majPlan, majAtelier, annoncer, aller } = ctx
  const existant = plan.objectifs.find(o => o.id === sujet.objectifId)
  const actives = ordreConseillé(idées.filter(i => i.état === 'active'))
  const [f, setF] = useState({ titre: existant?.titre || sujet.titre, échéance: existant?.échéance || '', type: existant?.type || 'projet', enchaîner: false })
  const [décochées, setDécochées] = useState({})
  const [rangs, setRangs] = useState(null)            // ordre choisi à la main (ids), sinon l'ordre conseillé
  const set = c => setF(x => ({ ...x, ...c }))
  const libres = actives.filter(i => !i.tâcheId), liées = actives.length - libres.length
  const ordre = rangs ? [...libres].sort((a, b) => (rangs.indexOf(a.id) + 1 || 999) - (rangs.indexOf(b.id) + 1 || 999)) : libres
  // « À laisser » (long, petit effet) : décoché par défaut, on peut toujours le cocher
  const cochée = i => décochées[i.id] ?? zoneDe(i) !== 'trou'
  const choisies = ordre.filter(cochée)
  const total = choisies.reduce((n, i) => n + (i.minutes ?? 60), 0)
  const bouger = (k, sens) => { const ids = ordre.map(i => i.id); [ids[k], ids[k + sens]] = [ids[k + sens], ids[k]]; setRangs(ids) }
  const essai = créerObjectif(plan, sujet, choisies, f, auj)
  const temps = météo(essai.plan, essai.objectifId, { semaine: atelier.rythme, auj })
  const changé = existant && (f.titre.trim() !== existant.titre || f.échéance !== existant.échéance || f.type !== existant.type)
  const créer = () => {
    const r = créerObjectif(plan, sujet, choisies, f, auj)
    majPlan(() => r.plan)
    majAtelier(d => ({ ...d, sujets: d.sujets.map(s => (s.id === sujet.id ? { ...s, objectifId: r.objectifId } : s)), idées: d.idées.map(i => (r.liens[i.id] ? { ...i, tâcheId: r.liens[i.id] } : i)) }))
    annoncer(existant ? (r.créées ? `${r.créées} tâche${r.créées > 1 ? 's' : ''} de plus dans l'objectif` : 'Objectif mis à jour') : `Objectif créé avec ${r.créées} tâche${r.créées > 1 ? 's' : ''} : pose-les sur le calendrier`)
    aller('calendrier', { objectifId: r.objectifId })
  }
  return (
    <section className="at-carte at-pile" aria-label="Objectif">
      <div>
        <h2>{existant ? 'L\'objectif' : 'En faire un objectif'}</h2>
        {existant && <p className="at-doux">{liées} tâche{liées > 1 ? 's' : ''} dans Mon plan.</p>}
      </div>
      <label className="at-pile" style={{ gap: 5 }}><span className="at-doux">Ce que tu vises</span><input className="at-champ" value={f.titre} maxLength={90} onChange={e => set({ titre: e.target.value })} /></label>
      <div className="at-pile" style={{ gap: 7 }}>
        <label className="at-pile" style={{ gap: 5 }}><span className="at-doux">Date d'arrivée</span><input type="date" className="at-champ" min={auj} value={f.échéance} onChange={e => set({ échéance: e.target.value })} /></label>
        <div className="at-ligne" style={{ gap: 6 }}>{[['2 semaines', 14], ['1 mois', 30], ['3 mois', 91]].map(([n, j]) => <button key={n} className="at-puce" aria-pressed={f.échéance === ajouter(auj, j)} onClick={() => set({ échéance: ajouter(auj, j) })}>{n}</button>)}</div>
      </div>
      <div className="at-ligne" role="radiogroup" aria-label="Type d'objectif" style={{ gap: 6 }}>
        {TYPES_OBJECTIF.filter(t => t.id !== 'certification').map(t => <button key={t.id} role="radio" aria-checked={f.type === t.id} className="at-puce" onClick={() => set({ type: t.id })}>{t.emoji} {t.nom}</button>)}
      </div>
      {ordre.length > 0 && (
        <div>
          <p className="at-doux" style={{ marginBottom: 6 }}>{existant ? 'Idées pas encore dans l\'objectif' : 'Dans cet ordre : ce qui rapporte le plus par heure d\'abord'}</p>
          <ol className="at-ordre">
            {ordre.map((i, k) => (
              <li key={i.id}>
                <label><input type="checkbox" checked={cochée(i)} onChange={() => setDécochées(d => ({ ...d, [i.id]: !cochée(i) }))} /><span style={{ opacity: cochée(i) ? 1 : 0.55 }}>{zoneDe(i) ? ZONES[zoneDe(i)].emoji : '❔'} {i.texte} <span className="at-doux">· {i.minutes ? heures(i.minutes) : '1 h par défaut'}{i.date ? ` · avant ${dateCourte(i.date)}` : ''}</span></span></label>
                <button className="at-btn nu petit" disabled={!k} aria-label={`Monter « ${i.texte} »`} onClick={() => bouger(k, -1)}>↑</button>
                <button className="at-btn nu petit" disabled={k === ordre.length - 1} aria-label={`Descendre « ${i.texte} »`} onClick={() => bouger(k, 1)}>↓</button>
              </li>
            ))}
          </ol>
          <label className="at-ligne" style={{ minHeight: 48, borderTop: '1px solid var(--border)', paddingTop: 6 }}><input type="checkbox" checked={f.enchaîner} onChange={e => set({ enchaîner: e.target.checked })} /> <span style={{ flex: 1 }}>Une étape après l'autre <span className="at-doux">(chaque tâche attend la précédente)</span></span></label>
        </div>
      )}
      {choisies.length > 0 && <p style={{ fontSize: 14 }}><b>{choisies.length} tâche{choisies.length > 1 ? 's' : ''}, {heures(total)}.</b> {temps.emoji} {temps.texte}</p>}
      <button className="at-btn plein" disabled={!f.titre.trim() || (!choisies.length && !changé)} onClick={créer}>
        {existant ? (choisies.length ? `Ajouter ${choisies.length} tâche${choisies.length > 1 ? 's' : ''}` : 'Mettre à jour l\'objectif') : `Créer l'objectif${choisies.length ? ` et ${choisies.length > 1 ? `ses ${choisies.length} tâches` : 'sa tâche'}` : ''}`}
      </button>
      {existant && <button className="at-btn" onClick={() => aller('calendrier', { objectifId: existant.id })}>Voir au calendrier →</button>}
    </section>
  )
}

export default function VueTri({ ctx }) {
  const { sujet, idées, majIdée, aller } = ctx
  const [choisie, setChoisie] = useState(null)
  const actives = idées.filter(i => i.état === 'active'), écartées = idées.filter(i => i.état === 'écartée')
  if (!actives.length && !écartées.length) return (
    <div className="at-carte at-pile"><h2>Rien à trier pour l'instant</h2><p className="at-doux">Note d'abord quelques idées{sujet ? ` pour « ${sujet.titre} »` : ''}.</p><div><button className="at-btn plein" onClick={() => aller('idees')}>← Aux idées</button></div></div>
  )
  const i = actives.find(x => x.id === choisie)
  const poser = (idée, x, y) => { const n = placer(idée, x, y); majIdée(idée.id, { x: n.x, y: n.y, minutes: n.minutes, impact: n.impact }) }
  return (
    <div className="at-tri">
      <div className="at-pile">
        <p style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 22, lineHeight: 1.25 }}>{sujet.titre}</p>
        {actives.length > 0 && <Carte idées={actives} choisie={choisie} setChoisie={setChoisie} poser={poser} />}
        {i && placée(i) && <Reglages ctx={ctx} i={i} fermer={() => setChoisie(null)} />}
        {écartées.length > 0 && (
          <details className="at-carte"><summary style={{ cursor: 'pointer', minHeight: 32, fontFamily: 'var(--grotesk)', fontWeight: 700 }}>Idées écartées ({écartées.length})</summary>
            {écartées.map(x => <div key={x.id} className="at-ligne at-entre" style={{ flexWrap: 'nowrap', borderTop: '1px solid var(--border)', padding: '4px 0' }}><span>{x.texte}</span><button className="at-btn nu" onClick={() => majIdée(x.id, { état: 'active' })}>Reprendre</button></div>)}
          </details>
        )}
      </div>
      <VersObjectif ctx={ctx} />
    </div>
  )
}

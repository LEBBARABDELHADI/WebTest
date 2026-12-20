// Vue « Ma semaine » (jour par jour, déplacement manuel) et « Mon mois » (charge de chaque jour).
import { useState } from 'react'
import { grotesk } from '../../lib/theme'
import { parId, ajouter, lundi, jour, iso, heures, dateCourte, capacité, déplacer, répartition, bilanSemaine, JOURS } from '../../lib/plan/moteur'
import { Barre, Pastille } from './commun'
import { horizon } from './outils'
import { Replanification } from './VueAujourdhui'

function Jour({ ctx, date, placements, proposés }) {
  const { T, S, data, maj, auj, annoncer, ouvrirTâche } = ctx
  const idx = parId(data.tâches)
  const cap = capacité(data.dispo, date)
  const prévu = placements.reduce((n, p) => n + p.minutes, 0)
  const fait = data.sessions.filter(s => s.date === date).reduce((n, s) => n + s.minutes, 0)
  const passé = date < auj
  const bouger = (p, n) => {
    let cible = ajouter(date, n)
    while (cible >= auj && capacité(data.dispo, cible) === 0 && Math.abs(n) < 14) cible = ajouter(cible, n > 0 ? 1 : -1)
    if (cible < auj) return
    maj(d => déplacer(d, p.id, cible))
    annoncer(`📌 Déplacée au ${dateCourte(cible)} (épinglée)`)
  }
  const liste = placements.length ? placements : proposés
  return (
    <div style={{ padding: '10px 0', borderTop: `1px solid ${T.border}`, opacity: passé ? 0.7 : 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
        <b style={{ fontFamily: grotesk, fontSize: 14.5, color: date === auj ? T.accent : T.text, textTransform: 'capitalize' }}>{dateCourte(date)}</b>
        <span style={{ ...S.méta, color: prévu > cap ? '#e2574c' : T.textMuted }}>{heures(prévu)} / {heures(cap)}{fait ? ` · fait ${heures(fait)}` : ''}</span>
      </div>
      <div style={{ margin: '6px 0' }}><Barre T={T} valeur={prévu} max={Math.max(cap, prévu)} couleur={prévu > cap ? '#e2574c' : T.accent} hauteur={5} label={`Charge du ${dateCourte(date)}`} /></div>
      {!liste.length && <div style={{ ...S.méta }}>{cap ? 'Libre' : 'Pas de créneau'}</div>}
      {liste.map((p, i) => {
        const t = idx.get(p.tâcheId); if (!t) return null
        const proposé = !placements.length
        return (
          <div key={p.id || `${p.tâcheId}-${i}`} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '3px 0', fontSize: 14, lineHeight: 1.35 }}>
            <Pastille couleur={horizon(t.horizon).couleur} />
            <button onClick={() => ouvrirTâche(t.id)} style={{ flex: 1, minWidth: 0, textAlign: 'left', background: 'none', border: 'none', color: T.text, cursor: 'pointer', padding: '6px 0', fontSize: 14, textDecoration: p.fait ? 'line-through' : 'none', fontStyle: proposé ? 'italic' : 'normal' }}>
              {p.fait ? '✓ ' : p.état === 'manqué' || (passé && !p.fait) ? '⏭️ ' : ''}{t.titre}<span style={S.méta}> · {heures(p.minutes)}{p.épinglé ? ' · 📌' : ''}{proposé ? ' · proposée' : ''}</span>
            </button>
            {!proposé && !p.fait && !passé && (
              <span style={{ display: 'flex', gap: 4, flex: 'none' }}>
                <button onClick={() => bouger(p, -1)} aria-label={`Avancer ${t.titre} d'un jour`} title="La veille" style={{ ...S.petit, minWidth: 40 }}>←</button>
                <button onClick={() => bouger(p, 1)} aria-label={`Reporter ${t.titre} d'un jour`} title="Le lendemain" style={{ ...S.petit, minWidth: 40 }}>→</button>
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

function Mois({ ctx }) {
  const { T, S, data, auj, prop } = ctx
  const [mois, setMois] = useState(auj.slice(0, 7))
  const [choisi, setChoisi] = useState(auj)
  const premier = jour(`${mois}-01`)
  const nb = new Date(premier.getFullYear(), premier.getMonth() + 1, 0).getDate()
  const cases = [...Array((premier.getDay() + 6) % 7).fill(null), ...Array.from({ length: nb }, (_, i) => ajouter(`${mois}-01`, i))]
  const source = data.placements.length ? data.placements : prop.placements
  const parJour = new Map()
  for (const p of source) parJour.set(p.date, [...(parJour.get(p.date) || []), p])
  const échéances = new Set(data.objectifs.map(o => o.échéance).filter(Boolean))
  const changer = n => { const d = new Date(premier.getFullYear(), premier.getMonth() + n, 1); setMois(iso(d).slice(0, 7)) }
  const sel = parJour.get(choisi) || []
  return (
    <section aria-label="Mon mois" style={S.carte}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <button onClick={() => changer(-1)} aria-label="Mois précédent" style={S.petit}>‹</button>
        <b style={{ fontFamily: grotesk, textTransform: 'capitalize' }}>{premier.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</b>
        <button onClick={() => changer(1)} aria-label="Mois suivant" style={S.petit}>›</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 4 }}>
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((x, i) => <div key={i} style={{ textAlign: 'center', fontSize: 11, color: T.textMuted, fontFamily: grotesk, fontWeight: 800 }}>{x}</div>)}
        {cases.map((d, i) => {
          if (!d) return <div key={`v${i}`} />
          const l = parJour.get(d) || [], m = l.reduce((n, p) => n + p.minutes, 0), cap = capacité(data.dispo, d)
          return (
            <button key={d} onClick={() => setChoisi(d)} aria-pressed={d === choisi} aria-label={`${dateCourte(d)}, ${heures(m)} prévues${échéances.has(d) ? ', échéance' : ''}`}
              style={{ position: 'relative', minHeight: 44, aspectRatio: '1 / 1.05', borderRadius: 10, padding: 3, cursor: 'pointer', border: `${d === choisi ? 2 : 1}px solid ${d === choisi ? T.accent : d === auj ? T.text : T.border}`, background: échéances.has(d) ? '#e2574c' : T.bg, color: échéances.has(d) ? '#fff' : T.text, opacity: d < auj ? 0.5 : 1 }}>
              <span style={{ fontFamily: grotesk, fontSize: 12.5, fontWeight: d === auj ? 800 : 600 }}>{Number(d.slice(8))}</span>
              {échéances.has(d) && <span style={{ display: 'block', fontSize: 11 }}>🎯</span>}
              {cap > 0 && <span style={{ position: 'absolute', left: 3, right: 3, bottom: 3, height: 3, borderRadius: 2, background: T.surface2 }}><span style={{ display: 'block', height: '100%', width: `${Math.min(100, (m / cap) * 100)}%`, background: m > cap ? '#e2574c' : T.accent, borderRadius: 2 }} /></span>}
            </button>
          )
        })}
      </div>
      <div style={{ marginTop: 12 }}>
        <b style={{ fontFamily: grotesk, fontSize: 14, textTransform: 'capitalize' }}>{dateCourte(choisi)}</b>
        {!sel.length && <div style={S.méta}>Rien de prévu.</div>}
        {sel.map((p, i) => { const t = data.tâches.find(x => x.id === p.tâcheId); return t && <div key={i} style={{ display: 'flex', gap: 8, fontSize: 14, padding: '3px 0' }}><Pastille couleur={horizon(t.horizon).couleur} /><span style={{ flex: 1 }}>{t.titre}</span><span style={S.méta}>{heures(p.minutes)}</span></div> })}
      </div>
    </section>
  )
}

export default function VueSemaine({ ctx }) {
  const { T, S, data, auj, prop } = ctx
  const [vue, setVue] = useState('semaine')
  const [décalage, setDécalage] = useState(0)
  const début = ajouter(lundi(auj), 7 * décalage)
  const dates = Array.from({ length: 7 }, (_, i) => ajouter(début, i))
  const accepté = data.placements.filter(p => p.date >= début && p.date <= dates[6])
  const proposés = data.placements.length ? [] : prop.placements.filter(p => p.date >= début && p.date <= dates[6])
  const b = bilanSemaine(data, début)
  const rép = répartition(data, accepté.length ? accepté : proposés, auj)
  return (
    <>
      <div role="tablist" aria-label="Période" style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {[['semaine', 'Ma semaine'], ['mois', 'Mon mois']].map(([id, nom]) => <button key={id} role="tab" aria-selected={vue === id} onClick={() => setVue(id)} style={S.puce(vue === id)}>{nom}</button>)}
      </div>
      <Replanification ctx={ctx} />
      {vue === 'mois' ? <Mois ctx={ctx} /> : (
        <>
          <section aria-label="Bilan de la semaine" style={S.carte}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <button onClick={() => setDécalage(x => x - 1)} aria-label="Semaine précédente" style={S.petit}>‹</button>
              <b style={{ fontFamily: grotesk, fontSize: 15, textAlign: 'center' }}>{décalage === 0 ? 'Cette semaine' : `Semaine du ${dateCourte(début)}`}</b>
              <button onClick={() => setDécalage(x => x + 1)} aria-label="Semaine suivante" style={S.petit}>›</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, marginTop: 10, textAlign: 'center' }}>
              {[['Disponible', b.capacité], ['Planifié', b.prévu || proposés.reduce((n, p) => n + p.minutes, 0)], ['Réalisé', b.fait]].map(([n, m]) => (
                <div key={n} style={{ padding: 8, borderRadius: 10, background: T.surface2 }}><div style={{ fontFamily: grotesk, fontWeight: 800, fontSize: 18 }}>{heures(m)}</div><div style={S.méta}>{n}</div></div>
              ))}
            </div>
            <div style={{ marginTop: 10 }}>
              <div style={{ display: 'flex', height: 12, borderRadius: 6, overflow: 'hidden', background: T.surface2 }} role="img" aria-label={rép.map(h => `${h.nom} ${Math.round(h.part * 100)} % (objectif ${Math.round(h.objectif * 100)} %)`).join(', ')}>
                {rép.map(h => <span key={h.id} style={{ width: `${h.part * 100}%`, background: h.couleur }} />)}
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 6, fontSize: 12.5 }}>
                {rép.map(h => <span key={h.id}>{h.emoji} {Math.round(h.part * 100)} % <span style={{ color: T.textMuted }}>(objectif {Math.round(h.objectif * 100)} %)</span></span>)}
              </div>
            </div>
          </section>
          <section aria-label="Jours de la semaine" style={S.carte}>
            <p style={{ ...S.étiquette, margin: 0 }}>{JOURS[1]}. → {JOURS[0]}. · ← → déplace une séance (elle est alors épinglée)</p>
            {dates.map(d => <Jour key={d} ctx={ctx} date={d} placements={accepté.filter(p => p.date === d)} proposés={proposés.filter(p => p.date === d)} />)}
          </section>
        </>
      )}
    </>
  )
}

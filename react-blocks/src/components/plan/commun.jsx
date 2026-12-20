// Briques communes des vues du plan unifié.
import { useEffect, useState } from 'react'
import { grotesk } from '../../lib/theme'
import { STATUTS, PRIORITÉS, priorité, heures, appliquerArbitrage, arrêter, pause, reprendre } from '../../lib/plan/moteur'

export const Pastille = ({ couleur, taille = 9 }) => <span aria-hidden="true" style={{ flex: 'none', display: 'inline-block', width: taille, height: taille, borderRadius: 2, background: couleur, transform: 'translateY(-1px)' }} />
export const Statut = ({ statut }) => <span title={STATUTS[statut]?.[1]}>{STATUTS[statut]?.[0]}</span>

export function Barre({ T, valeur, max, couleur, hauteur = 8, label }) {
  const p = max ? Math.min(100, (valeur / max) * 100) : 0
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(valeur)} aria-valuemax={Math.round(max)} style={{ height: hauteur, borderRadius: hauteur / 2, background: T.surface2, overflow: 'hidden' }}>
      <div style={{ width: `${p}%`, height: '100%', background: couleur || T.accent, transition: 'width .3s' }} />
    </div>
  )
}

// Alertes du planificateur, avec leurs arbitrages : rien n'est appliqué sans un geste.
export function Alertes({ ctx, alertes, max = 4 }) {
  const { T, S, maj, annoncer } = ctx
  const [tout, setTout] = useState(false)
  if (!alertes.length) return null
  const triées = [...alertes].sort((a, b) => (a.gravité === 'erreur' ? -1 : 1) - (b.gravité === 'erreur' ? -1 : 1))
  const vues = tout ? triées : triées.slice(0, max)
  const appliquer = (a, arb) => {
    if (arb.type === 'retirer' && !window.confirm(`Abandonner ces tâches ?\n\n${arb.texte}`)) return
    maj(d => appliquerArbitrage(d, arb, a.objectifId))
    annoncer('✓ Arbitrage appliqué : valide ensuite le nouveau planning')
  }
  return (
    <section aria-label="Alertes" style={{ ...S.carte, borderColor: triées[0].gravité === 'erreur' ? '#e2574c' : T.border }}>
      <p style={S.étiquette}>⚠️ À arbitrer ({alertes.length})</p>
      {vues.map((a, i) => (
        <div key={i} style={{ padding: '8px 0', borderTop: i ? `1px solid ${T.border}` : 'none' }}>
          <div style={{ fontSize: 14, lineHeight: 1.45 }}>{a.gravité === 'erreur' ? '🔴' : '🟠'} {a.texte}</div>
          {a.arbitrages?.length > 0 && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
              {a.arbitrages.map((arb, k) => <button key={k} onClick={() => appliquer(a, arb)} style={{ ...S.bouton(), minHeight: 40, fontSize: 12.5, textAlign: 'left' }}>{arb.texte}</button>)}
            </div>
          )}
        </div>
      ))}
      {triées.length > max && <button onClick={() => setTout(x => !x)} style={{ ...S.petit, marginTop: 6 }}>{tout ? 'Moins' : `Voir les ${triées.length - max} autres`}</button>}
    </section>
  )
}

// Bandeau du minuteur en cours (sessions réelles : démarrer, pause, reprendre, arrêter).
export function Minuteur({ ctx }) {
  const { T, S, data, maj, annoncer } = ctx
  const [maintenant, setMaintenant] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => setMaintenant(Date.now()), 1000); return () => clearInterval(t) }, [])
  const e = data.enCours
  if (!e) return null
  const t = data.tâches.find(x => x.id === e.tâcheId)
  const écoulé = e.pause || !e.début ? 0 : Math.max(0, maintenant - new Date(e.début).getTime())
  const mm = String(Math.floor(écoulé / 60000)).padStart(2, '0'), ss = String(Math.floor((écoulé % 60000) / 1000)).padStart(2, '0')
  const maintenantIso = () => new Date().toISOString()
  return (
    <section aria-label="Minuteur" style={{ ...S.carte, borderColor: T.accent, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <div style={{ fontFamily: grotesk, fontWeight: 800, fontSize: 30, minWidth: 92, color: e.pause ? T.textMuted : T.accent }}>{e.pause ? '⏸' : `${mm}:${ss}`}</div>
      <div style={{ flex: '1 1 160px', minWidth: 0 }}>
        <div style={{ fontSize: 12, color: T.textMuted, fontFamily: grotesk, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em' }}>{e.pause ? 'En pause' : 'Session en cours'}</div>
        <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.35 }}>{t?.titre || 'Tâche supprimée'}</div>
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        {e.pause
          ? <button onClick={() => maj(d => reprendre(d, maintenantIso()))} style={S.bouton()}>▶ Reprendre</button>
          : <button onClick={() => maj(d => pause(d, maintenantIso()))} style={S.bouton()}>⏸ Pause</button>}
        <button onClick={() => { maj(d => arrêter(d, maintenantIso())); annoncer('✓ Session enregistrée') }} style={S.bouton(true, '#2e9e6b')}>■ Arrêter</button>
      </div>
    </section>
  )
}

// Petit sélecteur pour ajouter du temps réalisé à la main.
export function AjoutTemps({ ctx, onAjouter }) {
  const { S } = ctx
  const [ouvert, setOuvert] = useState(false)
  if (!ouvert) return <button onClick={() => setOuvert(true)} title="Ajouter du temps réalisé" aria-label="Ajouter du temps réalisé" style={{ ...S.petit, flex: 'none' }}>＋⏱</button>
  return (
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {[15, 30, 45, 60, 90].map(m => <button key={m} onClick={() => { onAjouter(m); setOuvert(false) }} style={{ ...S.petit, minWidth: 48 }}>{heures(m)}</button>)}
      <button onClick={() => setOuvert(false)} aria-label="Annuler" style={S.petit}>✕</button>
    </div>
  )
}

// Durée libre : heures + minutes, avec des raccourcis.
export function ChampDuree({ ctx, minutes, onChange, id = 'duree' }) {
  const { S, T } = ctx
  const h = Math.floor(minutes / 60), m = minutes % 60
  const régler = (hh, mm) => onChange(Math.max(5, hh * 60 + mm))
  const heuresListe = [...new Set([...Array.from({ length: 13 }, (_, i) => i), 15, 20, 25, 30, 40, 50, 60, 80, 100, h])].sort((a, b) => a - b)
  return (
    <div style={{ display: 'grid', gap: 6 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <select id={`${id}-h`} aria-label="Heures" value={h} onChange={e => régler(Number(e.target.value), m)} style={{ ...S.champ, width: 92 }}>{heuresListe.map(x => <option key={x} value={x}>{x} h</option>)}</select>
        <select id={`${id}-m`} aria-label="Minutes" value={m - (m % 5)} onChange={e => régler(h, Number(e.target.value))} style={{ ...S.champ, width: 100 }}>{Array.from({ length: 12 }, (_, i) => i * 5).map(x => <option key={x} value={x}>{String(x).padStart(2, '0')} min</option>)}</select>
        <span style={{ ...S.méta, fontWeight: 700, color: T.text }}>= {heures(minutes)}</span>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {[15, 30, 60, 90, 120, 240].map(x => <button key={x} type="button" onClick={() => onChange(x)} aria-pressed={minutes === x} style={{ ...S.petit, minHeight: 36, background: minutes === x ? T.accent : T.surface, color: minutes === x ? T.accentText : T.text }}>{heures(x)}</button>)}
      </div>
    </div>
  )
}

// Priorité choisie par l'utilisateur (passe avant le calcul automatique).
export function ChoixPriorite({ ctx, valeur, onChange }) {
  const { S } = ctx
  return (
    <div>
      <div role="radiogroup" aria-label="Priorité" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {PRIORITÉS.map(p => <button key={p.id} type="button" role="radio" aria-checked={valeur === p.id} onClick={() => onChange(p.id)} style={S.puce(valeur === p.id)}>{p.emoji} {p.nom}</button>)}
      </div>
      <p style={{ ...S.méta, margin: '6px 0 0' }}>{priorité(valeur).aide}</p>
    </div>
  )
}

// Vue « Mes objectifs » : objectifs → tâches (ordre stable : rien ne saute pendant l'édition), dépendances,
// statut, temps prévu / réalisé / restant, et l'édition complète d'une tâche.
import { useEffect, useRef, useState } from 'react'
import { grotesk } from '../../lib/theme'
import {
  HORIZONS, TYPES_OBJECTIF, parId, réalisés, avancement, statutEffectif, bloquantes, créeraitCycle, nouvelleTâche, nouvelObjectif,
  terminer, ajouterSession, démarrer, heures, dateCourte, prérequisManquants,
} from '../../lib/plan/moteur'
import { MODÈLES, migrerPlanification } from '../../lib/plan/certification'
import { Barre, Statut, AjoutTemps } from './commun'
import { horizon } from './outils'

function Champ({ S, label, children }) { return <label style={S.label}>{label}{children}</label> }

function Note({ S, T, valeur, onChange, label }) {
  return (
    <div role="radiogroup" aria-label={label} style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map(n => <button key={n} role="radio" aria-checked={valeur === n} aria-label={`${label} ${n} sur 5`} onClick={() => onChange(n)} style={{ ...S.petit, minWidth: 40, padding: 0, background: valeur === n ? T.accent : T.surface, color: valeur === n ? T.accentText : T.text }}>{n}</button>)}
    </div>
  )
}

export function EditionTache({ ctx, t }) {
  const { T, S, data, maj, annoncer, auj } = ctx
  const idx = parId(data.tâches), réal = réalisés(data.sessions)
  const a = avancement(t, réal)
  const set = champs => maj(d => ({ ...d, tâches: d.tâches.map(x => (x.id === t.id ? { ...x, ...champs } : x)) }))
  const [score, setScore] = useState('')
  const candidats = data.tâches.filter(x => x.id !== t.id && !t.prérequis.includes(x.id) && x.statut !== 'abandonnée')
  const ajouterPré = id => {
    if (!id) return
    if (créeraitCycle(data.tâches, t.id, id)) { annoncer('⛔ Refusé : ce prérequis dépend déjà de cette tâche (cycle).'); return }
    set({ prérequis: [...t.prérequis, id] })
  }
  const manquants = prérequisManquants(t, idx)
  const fin = () => { const r = terminer(data, t.id, { résultat: score === '' ? null : score, auj }); if (!r.ok) { annoncer(r.raison); return } maj(() => r.data); annoncer('✓ Tâche terminée') }
  return (
    <div style={{ marginTop: 8, padding: 12, borderRadius: 12, background: T.surface2, display: 'grid', gap: 12 }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', ...S.méta }}><span>Réalisé {heures(a.réalisé)} sur {heures(a.estimé)}</span><span>Reste {heures(a.restant)} · {a.pourcent} %{a.écart > 0 ? ` · +${heures(a.écart)} au-delà de l'estimation` : ''}</span></div>
        <div style={{ marginTop: 4 }}><Barre T={T} valeur={a.réalisé} max={Math.max(a.estimé, a.réalisé)} label="Avancement" couleur="#2e9e6b" /></div>
        {data.sessions.some(s => s.tâcheId === t.id) && <details style={{ marginTop: 6 }}><summary style={{ cursor: 'pointer', ...S.méta, minHeight: 32 }}>Historique des sessions ({data.sessions.filter(s => s.tâcheId === t.id).length})</summary>{data.sessions.filter(s => s.tâcheId === t.id).slice().reverse().map(s => <div key={s.id} style={S.méta}>{dateCourte(s.date)} · {heures(s.minutes)} · {s.origine}</div>)}</details>}
      </div>
      <Champ S={S} label="Titre"><input value={t.titre} onChange={e => set({ titre: e.target.value })} style={S.champ} /></Champ>
      <Champ S={S} label="Description"><textarea value={t.description} onChange={e => set({ description: e.target.value })} rows={2} style={{ ...S.champ, resize: 'vertical' }} /></Champ>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <Champ S={S} label="Objectif"><select value={t.objectifId} onChange={e => set({ objectifId: e.target.value })} style={S.champ}><option value="">Sans objectif</option>{data.objectifs.map(o => <option key={o.id} value={o.id}>{o.titre}</option>)}</select></Champ>
        <Champ S={S} label="Horizon"><select value={t.horizon} onChange={e => set({ horizon: e.target.value })} style={S.champ}>{HORIZONS.map(h => <option key={h.id} value={h.id}>{h.emoji} {h.nom}</option>)}</select></Champ>
        <Champ S={S} label="Temps estimé"><select value={t.estimation} onChange={e => set({ estimation: Number(e.target.value) })} style={S.champ}>{[...new Set([15, 30, 45, 60, 90, 120, 130, 180, 240, 300, 360, 420, 480, 600, 900, 1200, 1800, 3000, t.estimation])].sort((x, y) => x - y).map(m => <option key={m} value={m}>{heures(m)}</option>)}</select></Champ>
        <Champ S={S} label="Confiance"><select value={t.confiance} onChange={e => set({ confiance: e.target.value })} style={S.champ}>{['faible', 'moyenne', 'haute'].map(c => <option key={c} value={c}>{c}</option>)}</select></Champ>
        <Champ S={S} label="Difficulté"><select value={t.difficulté} onChange={e => set({ difficulté: Number(e.target.value) })} style={S.champ}>{[[1, 'facile'], [2, 'moyenne'], [3, 'difficile']].map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></Champ>
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}><span style={{ fontSize: 13.5 }}>Valeur stratégique</span><Note S={S} T={T} valeur={t.valeur} onChange={v => set({ valeur: v })} label="Valeur" /></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}><span style={{ fontSize: 13.5 }}>Importance dans l'objectif</span><Note S={S} T={T} valeur={t.importance} onChange={v => set({ importance: v })} label="Importance" /></div>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'end' }}>
        <Champ S={S} label="Début possible"><input type="date" value={t.débutPossible} onChange={e => set({ débutPossible: e.target.value })} style={S.champ} /></Champ>
        <Champ S={S} label="Date limite"><input type="date" value={t.échéance} onChange={e => set({ échéance: e.target.value })} style={S.champ} /></Champ>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', minHeight: 44, fontSize: 13.5 }}><input type="checkbox" checked={!t.fractionnable} onChange={e => set({ fractionnable: !e.target.checked })} style={{ width: 20, height: 20 }} /> D'un seul bloc (insécable)</label>
        {t.fractionnable && <Champ S={S} label="Séance max."><select value={t.blocMax || 0} onChange={e => set({ blocMax: Number(e.target.value) })} style={S.champ}><option value={0}>par défaut</option>{[30, 45, 60, 90, 120].map(m => <option key={m} value={m}>{heures(m)}</option>)}</select></Champ>}
      </div>
      <div>
        <div style={{ fontSize: 13.5, marginBottom: 4 }}>Prérequis {t.prérequis.length ? `(${t.prérequis.length})` : ''}</div>
        {t.prérequis.map(p => (
          <div key={p} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13.5, padding: '2px 0' }}>
            <span style={{ flex: 1, minWidth: 0 }}>{idx.has(p) ? <><Statut statut={statutEffectif(idx.get(p), idx, réal)} /> {idx.get(p).titre}</> : <span style={{ color: '#e2574c' }}>⚠️ prérequis introuvable</span>}</span>
            <button onClick={() => set({ prérequis: t.prérequis.filter(x => x !== p) })} aria-label="Retirer ce prérequis" style={{ ...S.petit, minWidth: 40 }}>✕</button>
          </div>
        ))}
        {manquants.length > 0 && <p style={{ ...S.méta, color: '#e2574c' }}>{manquants.length} prérequis n'existe plus : retire-le.</p>}
        <select value="" onChange={e => ajouterPré(e.target.value)} aria-label="Ajouter un prérequis" style={{ ...S.champ, width: '100%', marginTop: 4 }}>
          <option value="">＋ Ajouter un prérequis…</option>
          {candidats.map(x => <option key={x.id} value={x.id} disabled={créeraitCycle(data.tâches, t.id, x.id)}>{x.titre}{créeraitCycle(data.tâches, t.id, x.id) ? ' (créerait un cycle)' : ''}</option>)}
        </select>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
        {t.statut === 'terminée' || t.statut === 'abandonnée'
          ? <button onClick={() => set({ statut: 'en cours' })} style={S.bouton()}>↺ Rouvrir</button>
          : <>
              <button onClick={() => maj(d => démarrer(d, t.id, new Date().toISOString()))} disabled={bloquantes(t, idx).length > 0} style={{ ...S.bouton(), opacity: bloquantes(t, idx).length ? 0.5 : 1 }}>▶ Démarrer</button>
              <AjoutTemps ctx={ctx} onAjouter={m => { maj(d => ajouterSession(d, t.id, m, { date: auj })); annoncer(`✓ ${heures(m)} ajoutées`) }} />
              {t.validation?.type === 'score' && <input inputMode="numeric" placeholder={`score % (≥ ${t.validation.min})`} value={score} onChange={e => setScore(e.target.value.replace(/\D/g, '').slice(0, 3))} style={{ ...S.champ, width: 140 }} aria-label="Score" />}
              <button onClick={fin} style={S.bouton(true, '#2e9e6b')}>✓ Terminer</button>
              <button onClick={() => set({ statut: 'abandonnée' })} style={{ ...S.bouton(), color: '#e2574c' }}>Abandonner</button>
            </>}
      </div>
    </div>
  )
}

function LigneTâche({ ctx, t, ouverte, basculer }) {
  const { T, S, data } = ctx
  const idx = parId(data.tâches), réal = réalisés(data.sessions)
  const st = statutEffectif(t, idx, réal), a = avancement(t, réal), b = bloquantes(t, idx)
  const ref = useRef(null)
  useEffect(() => { if (ouverte) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, [ouverte])
  return (
    <div ref={ref} style={{ borderTop: `1px solid ${T.border}`, padding: '6px 0', opacity: st === 'abandonnée' ? 0.5 : 1 }}>
      <button onClick={basculer} aria-expanded={ouverte} style={{ display: 'flex', gap: 10, width: '100%', alignItems: 'center', background: 'none', border: 'none', color: T.text, textAlign: 'left', cursor: 'pointer', padding: '4px 0', minHeight: 44 }}>
        <Statut statut={st} />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontSize: 14.5, fontWeight: 600, lineHeight: 1.35, textDecoration: st === 'terminée' ? 'line-through' : 'none' }}>{t.titre}</span>
          <span style={{ display: 'block', ...S.méta }}>{horizon(t.horizon).emoji} {heures(a.réalisé)} / {heures(t.estimation)}{!t.fractionnable ? ' · d\'un bloc' : ''}{t.échéance ? ` · avant le ${dateCourte(t.échéance)}` : ''}{st === 'bloquée' ? ` · attend « ${b[0].titre}${b.length > 1 ? ` » +${b.length - 1}` : ' »'}` : ''}</span>
        </span>
        <span style={{ width: 44, flex: 'none' }}><Barre T={T} valeur={a.pourcent} max={100} hauteur={5} couleur="#2e9e6b" label="Avancement" /></span>
      </button>
      {ouverte && <EditionTache ctx={ctx} t={t} />}
    </div>
  )
}

function NouvelObjectif({ ctx, fermer }) {
  const { S, maj, annoncer } = ctx
  const [o, setO] = useState({ titre: '', type: 'formation', horizon: 'moyen', valeur: 3, échéance: '' })
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <Champ S={S} label="Objectif"><input value={o.titre} onChange={e => setO(x => ({ ...x, titre: e.target.value }))} placeholder="Ex. : Projet portfolio AWS" style={S.champ} /></Champ>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <Champ S={S} label="Type"><select value={o.type} onChange={e => setO(x => ({ ...x, type: e.target.value }))} style={S.champ}>{TYPES_OBJECTIF.map(t => <option key={t.id} value={t.id}>{t.emoji} {t.nom}</option>)}</select></Champ>
        <Champ S={S} label="Horizon"><select value={o.horizon} onChange={e => setO(x => ({ ...x, horizon: e.target.value }))} style={S.champ}>{HORIZONS.map(h => <option key={h.id} value={h.id}>{h.emoji} {h.nom}</option>)}</select></Champ>
        <Champ S={S} label="Valeur (1-5)"><select value={o.valeur} onChange={e => setO(x => ({ ...x, valeur: Number(e.target.value) }))} style={S.champ}>{[1, 2, 3, 4, 5].map(v => <option key={v}>{v}</option>)}</select></Champ>
        <Champ S={S} label="Échéance"><input type="date" value={o.échéance} onChange={e => setO(x => ({ ...x, échéance: e.target.value }))} style={S.champ} /></Champ>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button disabled={!o.titre.trim()} onClick={() => { maj(d => ({ ...d, objectifs: [...d.objectifs, nouvelObjectif({ ...o, titre: o.titre.trim() })] })); annoncer('✓ Objectif créé'); fermer() }} style={{ ...S.bouton(true), opacity: o.titre.trim() ? 1 : 0.5 }}>Créer l'objectif</button>
        <button onClick={fermer} style={S.bouton()}>Annuler</button>
      </div>
    </div>
  )
}

export default function VueObjectifs({ ctx, tâcheOuverte, setTâcheOuverte, ancienne }) {
  const { T, S, data, maj, annoncer, prop } = ctx
  const [formObj, setFormObj] = useState(false)
  const [titre, setTitre] = useState('')
  const [objDeTâche, setObjDeTâche] = useState('')
  const [repliés, setRepliés] = useState({})
  const réal = réalisés(data.sessions)
  const groupes = [...data.objectifs.map(o => ({ o, tâches: data.tâches.filter(t => t.objectifId === o.id) })), { o: null, tâches: data.tâches.filter(t => !t.objectifId || !data.objectifs.some(o => o.id === t.objectifId)) }].filter(g => g.o || g.tâches.length)
  const créer = () => {
    if (!titre.trim()) return
    const t = nouvelleTâche({ titre: titre.trim(), objectifId: objDeTâche, horizon: data.objectifs.find(o => o.id === objDeTâche)?.horizon || 'court' })
    maj(d => ({ ...d, tâches: [...d.tâches, t] })); setTitre(''); setTâcheOuverte(t.id); annoncer('✓ Tâche créée : complète-la ci-dessous')
  }
  const modèlesRestants = MODÈLES.filter(m => !data.tâches.some(t => t.id === m.id))
  return (
    <>
      <section aria-label="Nouvelle tâche" style={S.carte}>
        <p style={S.étiquette}>Nouvelle tâche</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input value={titre} onChange={e => setTitre(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') créer() }} placeholder="Ex. : Lab VPC Flow Logs" aria-label="Titre de la tâche" style={{ ...S.champ, flex: '1 1 200px' }} />
          <select value={objDeTâche} onChange={e => setObjDeTâche(e.target.value)} aria-label="Objectif" style={{ ...S.champ, flex: '1 1 140px' }}><option value="">Sans objectif</option>{data.objectifs.map(o => <option key={o.id} value={o.id}>{o.titre}</option>)}</select>
          <button onClick={créer} disabled={!titre.trim()} style={{ ...S.bouton(true), opacity: titre.trim() ? 1 : 0.5 }}>Ajouter</button>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
          <button onClick={() => setFormObj(x => !x)} style={S.bouton()}>＋ Objectif</button>
          {ancienne > 0 && !data.migré.planification && <button onClick={() => { maj(d => migrerPlanification(d, JSON.parse(localStorage.getItem(ctx.cléAncienne) || '{}'))); annoncer(`✓ ${ancienne} tâches reprises de l'ancienne Planification`) }} style={S.bouton()}>Reprendre mes {ancienne} tâches de l'ancienne Planification</button>}
        </div>
        {formObj && <div style={{ marginTop: 12 }}><NouvelObjectif ctx={ctx} fermer={() => setFormObj(false)} /></div>}
      </section>

      {!groupes.length && <p style={{ ...S.carte, fontSize: 14, color: T.textMuted }}>Aucun objectif pour l'instant. Importe ta certification (onglet Certifications) ou crée un objectif.</p>}
      {groupes.map(({ o, tâches }) => {
        const tot = tâches.filter(t => t.statut !== 'abandonnée').reduce((n, t) => n + t.estimation, 0)
        const fait = tâches.filter(t => t.statut !== 'abandonnée').reduce((n, t) => n + (t.statut === 'terminée' ? t.estimation : Math.min(t.estimation, réal.get(t.id) || 0)), 0)
        const clé = o?.id || 'sans', replié = repliés[clé] ?? (tâches.length > 12 && !tâches.some(t => t.id === tâcheOuverte))
        const alerte = o && prop.alertes.find(a => a.objectifId === o.id)
        const type = TYPES_OBJECTIF.find(t => t.id === o?.type)
        return (
          <section key={clé} aria-label={o?.titre || 'Sans objectif'} style={{ ...S.carte, borderLeft: `4px solid ${horizon(o?.horizon || 'court').couleur}` }}>
            <button onClick={() => setRepliés(r => ({ ...r, [clé]: !replié }))} aria-expanded={!replié} style={{ width: '100%', background: 'none', border: 'none', color: T.text, textAlign: 'left', cursor: 'pointer', padding: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
                <h2 style={{ fontFamily: grotesk, fontSize: 17, margin: 0 }}>{type?.emoji || '🗂️'} {o?.titre || 'Sans objectif'}</h2>
                <span style={{ ...S.méta, whiteSpace: 'nowrap' }}>{tot ? Math.round((fait / tot) * 100) : 0} %</span>
              </div>
              <div style={{ ...S.méta, margin: '2px 0 6px' }}>{tâches.length} tâche{tâches.length > 1 ? 's' : ''} · {heures(fait)} / {heures(tot)}{o?.échéance ? ` · échéance ${dateCourte(o.échéance)}` : ''}</div>
              <Barre T={T} valeur={fait} max={tot} couleur="#2e9e6b" label={`Avancement ${o?.titre || ''}`} />
            </button>
            {alerte && <p style={{ fontSize: 13, color: '#e2574c', margin: '8px 0 0' }}>🔴 {alerte.texte} Arbitrages dans Aujourd'hui ou Certifications.</p>}
            {!replié && [...tâches].sort((a, b) => a.ordre - b.ordre).map(t => <LigneTâche key={t.id} ctx={ctx} t={t} ouverte={tâcheOuverte === t.id} basculer={() => setTâcheOuverte(x => (x === t.id ? null : t.id))} />)}
          </section>
        )
      })}

      {modèlesRestants.length > 0 && (
        <details style={S.carte}>
          <summary style={{ cursor: 'pointer', fontFamily: grotesk, fontWeight: 800, fontSize: 14, minHeight: 36 }}>💡 Idées de tâches hors certification ({modèlesRestants.length})</summary>
          {modèlesRestants.map(m => (
            <div key={m.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '6px 0', borderTop: `1px solid ${T.border}` }}>
              <span style={{ flex: 1, fontSize: 14 }}>{horizon(m.horizon).emoji} {m.titre} <span style={S.méta}>· {heures(m.estimation)}</span></span>
              <button onClick={() => { maj(d => ({ ...d, tâches: [...d.tâches, nouvelleTâche({ ...m, ordre: 5000 })] })); annoncer('✓ Ajoutée (sans objectif)') }} aria-label={`Ajouter ${m.titre}`} style={S.petit}>＋</button>
            </div>
          ))}
        </details>
      )}
    </>
  )
}

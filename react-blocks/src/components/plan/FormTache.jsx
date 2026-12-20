// Nouvelle tâche : libellé, description, durée, date de fin, priorité choisie, objectif.
// Après l'ajout, on montre tout de suite où le moteur la place et quand elle finira, puis on valide.
import { useEffect, useRef, useState } from 'react'
import { grotesk } from '../../lib/theme'
import { HORIZONS, nouvelleTâche, valider, heures, dateCourte } from '../../lib/plan/moteur'
import { ChampDuree, ChoixPriorite, Alertes } from './commun'

const VIDE = { titre: '', description: '', estimation: 60, échéance: '', priorité: 'auto', horizon: 'court', débutPossible: '', insécable: false }

function Résultat({ ctx, id, encore, fermer }) {
  const { T, S, data, prop, maj, auj, annoncer, ouvrirTâche } = ctx
  const t = data.tâches.find(x => x.id === id)
  if (!t) return null
  const séances = prop.placements.filter(p => p.tâcheId === id)
  const fin = prop.finLe.get(id)
  const alertes = prop.alertes.filter(a => a.tâches?.[0] === id || a.tâches?.includes(id))
  const autres = prop.changements.filter(c => c.tâcheId !== id).length
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ padding: 12, borderRadius: 12, background: T.surface2 }}>
        <div style={{ fontFamily: grotesk, fontWeight: 800, fontSize: 16, lineHeight: 1.3 }}>✓ « {t.titre} » ajoutée</div>
        {séances.length > 0
          ? <>
              <p style={{ fontSize: 14, margin: '8px 0 4px', lineHeight: 1.5 }}>📅 Le moteur la place en {séances.length} séance{séances.length > 1 ? 's' : ''} :</p>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.55 }}>
                {séances.slice(0, 6).map((p, i) => <li key={i}>{dateCourte(p.date)} · {heures(p.minutes)}</li>)}
                {séances.length > 6 && <li>… et {séances.length - 6} autres</li>}
              </ul>
              <p style={{ fontSize: 14, margin: '8px 0 0', fontWeight: 700 }}>Fin prévue : {dateCourte(fin)}{t.échéance ? (fin <= t.échéance ? ' ✓ avant ta date de fin' : ` ⚠️ après ta date de fin (${dateCourte(t.échéance)})`) : ''}</p>
            </>
          : <p style={{ fontSize: 14, margin: '8px 0 0' }}>Pas encore de créneau : regarde l'alerte ci-dessous.</p>}
      </div>
      {alertes.length > 0 && <Alertes ctx={ctx} alertes={alertes} />}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {!prop.àJour && <button onClick={() => { maj(d => valider(d, prop, auj)); annoncer('✓ Planning validé'); fermer() }} style={S.bouton(true)}>✓ Valider le planning</button>}
        <button onClick={encore} style={S.bouton()}>＋ Une autre tâche</button>
        <button onClick={() => { ouvrirTâche(id); fermer() }} style={S.bouton()}>Voir la tâche</button>
      </div>
      {!prop.àJour && <p style={{ ...S.méta, margin: 0 }}>Rien ne change dans ton planning tant que tu ne valides pas.{autres ? ` La validation applique aussi ${autres} autre${autres > 1 ? 's' : ''} changement${autres > 1 ? 's' : ''} en attente.` : ''}</p>}
    </div>
  )
}

export default function FormTache({ ctx, fermer, objectifDéfaut = '' }) {
  const { T, S, data, maj } = ctx
  const [f, setF] = useState({ ...VIDE, objectifId: objectifDéfaut, horizon: data.objectifs.find(o => o.id === objectifDéfaut)?.horizon || 'court' })
  const [créée, setCréée] = useState(null)
  const champTitre = useRef(null)
  const set = champs => setF(x => ({ ...x, ...champs }))
  useEffect(() => { champTitre.current?.focus() }, [créée])
  useEffect(() => { const k = e => { if (e.key === 'Escape') fermer() }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [fermer])
  const ok = f.titre.trim().length > 0
  const ajouter = () => {
    if (!ok) return
    const t = nouvelleTâche({
      titre: f.titre.trim(), description: f.description.trim(), estimation: f.estimation, échéance: f.échéance, priorité: f.priorité,
      objectifId: f.objectifId, horizon: f.horizon, débutPossible: f.débutPossible, fractionnable: !f.insécable, source: { type: 'perso' },
    })
    maj(d => ({ ...d, tâches: [...d.tâches, t] }))
    setCréée(t.id)
  }
  return (
    <div role="presentation" onClick={e => { if (e.target === e.currentTarget) fermer() }} style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(0,0,0,.55)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <div role="dialog" aria-modal="true" aria-label="Nouvelle tâche" style={{ background: T.surface, color: T.text, width: '100%', maxWidth: 640, maxHeight: '92dvh', overflowY: 'auto', borderRadius: '20px 20px 0 0', padding: '16px 16px max(20px, env(safe-area-inset-bottom))', boxSizing: 'border-box', borderTop: `1px solid ${T.border}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <h2 style={{ fontFamily: grotesk, fontSize: 19, margin: 0 }}>{créée ? 'Tâche planifiée' : '＋ Nouvelle tâche'}</h2>
          <button onClick={fermer} aria-label="Fermer" style={S.petit}>✕</button>
        </div>
        {créée
          ? <Résultat ctx={ctx} id={créée} fermer={fermer} encore={() => { setCréée(null); setF(x => ({ ...VIDE, objectifId: x.objectifId, horizon: x.horizon })) }} />
          : (
            <form onSubmit={e => { e.preventDefault(); ajouter() }} style={{ display: 'grid', gap: 14 }}>
              <label style={S.label}>Libellé *<input ref={champTitre} value={f.titre} onChange={e => set({ titre: e.target.value })} placeholder="Ex. : Mettre à jour mon CV" maxLength={140} style={S.champ} /></label>
              <label style={S.label}>Description<textarea value={f.description} onChange={e => set({ description: e.target.value })} rows={3} placeholder="Ce qu'il faut faire, liens, critères de fin…" style={{ ...S.champ, resize: 'vertical' }} /></label>
              <div style={S.label}><span>Temps que ça va prendre</span><ChampDuree ctx={ctx} minutes={f.estimation} onChange={m => set({ estimation: m })} id="nouvelle" /></div>
              <label style={S.label}>Date de fin (à finir au plus tard le)
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <input type="date" value={f.échéance} min={ctx.auj} onChange={e => set({ échéance: e.target.value })} style={S.champ} />
                  {f.échéance && <button type="button" onClick={() => set({ échéance: '' })} style={S.petit}>Sans date</button>}
                </div>
              </label>
              <div style={S.label}><span>Priorité</span><ChoixPriorite ctx={ctx} valeur={f.priorité} onChange={p => set({ priorité: p })} /></div>
              <label style={S.label}>Objectif
                <select value={f.objectifId} onChange={e => set({ objectifId: e.target.value, horizon: data.objectifs.find(o => o.id === e.target.value)?.horizon || f.horizon })} style={S.champ}>
                  <option value="">Sans objectif (tâche perso)</option>
                  {data.objectifs.map(o => <option key={o.id} value={o.id}>{o.titre}</option>)}
                </select>
              </label>
              <details>
                <summary style={{ cursor: 'pointer', fontFamily: grotesk, fontWeight: 700, fontSize: 13.5, minHeight: 36, display: 'flex', alignItems: 'center' }}>Plus d'options</summary>
                <div style={{ display: 'grid', gap: 12, marginTop: 8 }}>
                  <label style={S.label}>Ça rapporte surtout à
                    <select value={f.horizon} onChange={e => set({ horizon: e.target.value })} style={S.champ}>{HORIZONS.map(h => <option key={h.id} value={h.id}>{h.emoji} {h.nom}</option>)}</select>
                  </label>
                  <label style={S.label}>Pas avant le<input type="date" value={f.débutPossible} min={ctx.auj} onChange={e => set({ débutPossible: e.target.value })} style={S.champ} /></label>
                  <label style={{ display: 'flex', gap: 8, alignItems: 'center', minHeight: 44, fontSize: 14 }}><input type="checkbox" checked={f.insécable} onChange={e => set({ insécable: e.target.checked })} style={{ width: 20, height: 20 }} /> À faire d'un seul bloc (ne pas découper)</label>
                </div>
              </details>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="submit" disabled={!ok} style={{ ...S.bouton(true), opacity: ok ? 1 : 0.5, flex: '1 1 auto' }}>Ajouter et planifier</button>
                <button type="button" onClick={fermer} style={S.bouton()}>Annuler</button>
              </div>
            </form>
          )}
      </div>
    </div>
  )
}

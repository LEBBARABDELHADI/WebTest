// Planification : organiser sa formation de certification et prioriser ses tâches selon ce qu'elles rapportent à
// court, moyen et long terme. Les notes de chaque tâche, le mode (poids des horizons) et le temps disponible par
// semaine donnent un classement, puis des semaines remplies dans l'ordre. Données synchronisées comme les autres outils.
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon'
import PanneauSync from '../components/PanneauSync'
import { BoutonIcone } from '../components/UI'
import { grotesk, serif, useTheme, useThemeMode } from '../lib/theme'
import { FOYERS, foyerDeLEspace } from '../lib/foyers'
import { useDonnéesSynchronisées } from '../lib/synchro'
import {
  HORIZONS, MODES, NOTES, NOMS_NOTES, CATÉGORIES, DURÉES, SUGGESTIONS, nouvelleTâche, compléter, poidsDuMode,
  classer, raison, planSemaines, répartition, heures, aujourdhui,
} from '../lib/planification'

const HEURES_SEMAINE = [3.5, 5, 7, 10, 14, 20]
const horizon = id => HORIZONS.find(h => h.id === id)
const catégorie = id => CATÉGORIES.find(c => c.id === id) || CATÉGORIES[1]
const résumeNotes = t => HORIZONS.map(h => `${h.emoji}${NOTES[t[h.id]]}`).join(' ')

export default function Planification() {
  const { espace } = useParams()
  const foyer = FOYERS[foyerDeLEspace(espace)]
  const T = useTheme()
  const { mode, basculer } = useThemeMode()
  const config = useMemo(() => ({ id: espace, stockage: `react-blocs-planification-${espace}`, chemin: `react-blocks/src/data/planification-${espace}.json`, données: {} }), [espace])
  const { data, setData, token, statut, erreur, connecter, déconnecter } = useDonnéesSynchronisées(config, compléter)
  const [onglet, setOnglet] = useState('priorités')
  const [ouverte, setOuverte] = useState(null)
  const [auj] = useState(aujourdhui)

  const classées = useMemo(() => classer(data.tâches, data.poids, auj), [data.tâches, data.poids, auj])
  const faites = useMemo(() => data.tâches.filter(t => t.fait).sort((a, b) => (a.fait < b.fait ? 1 : -1)), [data.tâches])
  const majTâche = (id, champs) => setData(d => ({ ...d, tâches: d.tâches.map(t => (t.id === id ? { ...t, ...champs } : t)) }))
  const ajouter = champs => setData(d => ({ ...d, tâches: [...d.tâches, nouvelleTâche(champs)] }))
  const supprimer = id => { setData(d => ({ ...d, tâches: d.tâches.filter(t => t.id !== id) })); setOuverte(null) }
  const terminer = id => majTâche(id, { fait: auj })
  const choisirMode = id => setData(d => ({ ...d, mode: id, poids: poidsDuMode(id) }))
  const régler = (h, v) => setData(d => ({ ...d, mode: 'perso', poids: { ...d.poids, [h]: v } }))

  const S = {
    carte: { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 16, marginBottom: 14 },
    bouton: (plein = false, couleur) => ({ minHeight: 44, padding: '0 14px', borderRadius: 12, border: `1px solid ${plein ? couleur || T.accent : T.border}`, background: plein ? couleur || T.accent : T.surface, color: plein ? (couleur ? '#fff' : T.accentText) : T.text, fontFamily: grotesk, fontWeight: 800, fontSize: 13.5, cursor: 'pointer' }),
    petit: { minHeight: 44, minWidth: 44, padding: '0 10px', borderRadius: 10, border: `1px solid ${T.border}`, background: T.surface, color: T.text, fontFamily: grotesk, fontWeight: 700, fontSize: 13, cursor: 'pointer' },
    étiquette: { fontFamily: grotesk, fontSize: 11, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: T.textMuted, margin: '0 0 8px' },
    champ: { minHeight: 44, padding: '6px 10px', borderRadius: 10, border: `1px solid ${T.border}`, background: T.bg, color: T.text, fontSize: 15, fontFamily: grotesk, boxSizing: 'border-box', maxWidth: '100%' },
    puce: actif => ({ minHeight: 40, padding: '0 14px', borderRadius: 20, border: `1px solid ${actif ? T.accent : T.border}`, background: actif ? T.accent : T.surface, color: actif ? T.accentText : T.text, fontFamily: grotesk, fontWeight: 700, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }),
  }
  const autre = espace.endsWith('pro') ? espace.replace(/pro$/, 'perso') : espace.replace(/perso$/, 'pro')
  const accès = { T, S }

  return (
    <div style={{ background: T.bg, minHeight: '100dvh', color: T.text, padding: 'max(18px, env(safe-area-inset-top)) 16px 70px', overflowWrap: 'anywhere' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
          <Link to={foyer.accueil} style={{ display: 'flex', alignItems: 'center', gap: 6, color: T.textMuted, fontSize: 13, fontFamily: grotesk, minHeight: 44, textDecoration: 'none' }}><Icon nom="fleche" taille={13} style={{ transform: 'rotate(180deg)' }} /> Accueil</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex', background: T.surface, border: `1px solid ${T.border}`, borderRadius: 9, padding: 3 }}>
              {[espace.endsWith('pro') ? autre : espace, espace.endsWith('pro') ? espace : autre].map(e => (
                <Link key={e} to={`/plan/${e}`} style={{ fontSize: 12, fontFamily: grotesk, fontWeight: 600, padding: '9px 12px', borderRadius: 6, textDecoration: 'none', background: e === espace ? T.accent : 'transparent', color: e === espace ? T.accentText : T.textMuted }}>{e.endsWith('pro') ? 'Pro' : 'Perso'}</Link>
              ))}
            </div>
            <BoutonIcone icon={mode === 'sombre' ? 'soleil' : 'lune'} title={mode === 'sombre' ? 'Thème clair' : 'Thème sombre'} onClick={basculer} />
          </div>
        </div>
        <h1 style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(26px, 6vw, 36px)', margin: '0 0 4px', lineHeight: 1.1 }}>🧭 Planification</h1>
        <p style={{ color: T.textMuted, fontSize: 14, margin: '0 0 12px', lineHeight: 1.5 }}>Note chaque tâche de ta formation selon ce qu'elle te rapporte à court, moyen et long terme : le classement te dit quoi faire en premier, puis semaine par semaine.</p>
        <PanneauSync statut={statut} erreur={erreur} token={token} connecter={connecter} déconnecter={déconnecter} nomFichier={`planification-${espace}.json`} marginBottom="12px" />

        <div role="tablist" aria-label="Vue" style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4, marginBottom: 12 }}>
          {[['priorités', `🎯 Priorités${classées.length ? ` (${classées.length})` : ''}`], ['semaines', '🗓️ Semaines'], ['tâches', '➕ Tâches']].map(([id, nom]) => (
            <button key={id} role="tab" aria-selected={onglet === id} onClick={() => setOnglet(id)} style={S.puce(onglet === id)}>{nom}</button>
          ))}
        </div>

        {onglet === 'priorités' && <Priorités {...accès} data={data} classées={classées} ouverte={ouverte} setOuverte={setOuverte} majTâche={majTâche} supprimer={supprimer} terminer={terminer} choisirMode={choisirMode} régler={régler} aller={setOnglet} />}
        {onglet === 'semaines' && <Semaines {...accès} data={data} classées={classées} setData={setData} aller={setOnglet} />}
        {onglet === 'tâches' && <Tâches {...accès} data={data} faites={faites} ajouter={ajouter} majTâche={majTâche} supprimer={supprimer} auj={auj} />}
      </div>
    </div>
  )
}

// ---------- priorités ----------
function Priorités({ T, S, data, classées, ouverte, setOuverte, majTâche, supprimer, terminer, choisirMode, régler, aller }) {
  const modeActuel = MODES.find(m => m.id === data.mode)
  if (!data.tâches.length) return <Vide T={T} S={S} aller={aller} />
  return (
    <>
      <div style={S.carte}>
        <p style={S.étiquette}>Ce qui compte pour toi en ce moment</p>
        <div role="radiogroup" aria-label="Mode" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {MODES.map(m => <button key={m.id} role="radio" aria-checked={data.mode === m.id} onClick={() => choisirMode(m.id)} style={S.puce(data.mode === m.id)}>{m.nom}</button>)}
          {data.mode === 'perso' && <button role="radio" aria-checked="true" style={S.puce(true)}>Mes poids</button>}
        </div>
        <p style={{ fontSize: 13, color: T.textMuted, margin: '8px 0 0', lineHeight: 1.5 }}>{modeActuel ? `${modeActuel.nom} : ${modeActuel.aide}.` : 'Poids réglés à la main.'}</p>
        <details style={{ marginTop: 6 }}>
          <summary style={{ cursor: 'pointer', fontFamily: grotesk, fontWeight: 800, fontSize: 13.5, minHeight: 44, display: 'flex', alignItems: 'center' }}>🎚️ Affiner les poids</summary>
          {HORIZONS.map(h => (
            <label key={h.id} style={{ display: 'grid', gridTemplateColumns: '112px 1fr 24px', alignItems: 'center', gap: 10, minHeight: 44, fontSize: 13.5 }}>
              <span>{h.emoji} {h.nom}</span>
              <input type="range" min="0" max="5" step="1" value={data.poids[h.id]} onChange={e => régler(h.id, Number(e.target.value))} aria-label={`Poids ${h.nom}`} style={{ width: '100%', minWidth: 0 }} />
              <b style={{ fontFamily: grotesk, textAlign: 'right' }}>{data.poids[h.id]}</b>
            </label>
          ))}
          <p style={{ fontSize: 12.5, color: T.textMuted, margin: '4px 0 0', lineHeight: 1.5 }}>0 = cet horizon ne compte pas, 5 = il compte beaucoup. Score = valeur pondérée ÷ √(heures) + bonus d'urgence (en retard +25, sous 3 j +20, 7 j +12, 14 j +6).</p>
        </details>
      </div>

      {classées.length > 0 && (
        <div style={{ ...S.carte, borderColor: T.accent }}>
          <p style={S.étiquette}>🏁 À faire en premier</p>
          {classées.slice(0, 3).map((t, i) => (
            <div key={t.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0', borderTop: i ? `1px solid ${T.border}` : 'none' }}>
              <button onClick={() => terminer(t.id)} aria-label={`Terminer ${t.titre}`} title="Terminé" style={{ ...S.petit, background: '#2e9e6b', borderColor: '#2e9e6b', color: '#fff', flex: 'none' }}>✓</button>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.35 }}>{i + 1}. {t.titre}</div>
                <div style={{ fontSize: 12.5, color: T.textMuted, marginTop: 2 }}>{horizon(t.horizon).emoji} {raison(t)}</div>
              </div>
              <span title="Score de priorité" style={{ fontFamily: grotesk, fontWeight: 800, fontSize: 18, color: T.accent, flex: 'none' }}>{t.score}</span>
            </div>
          ))}
        </div>
      )}

      {HORIZONS.map(h => {
        const l = classées.filter(t => t.horizon === h.id)
        return (
          <section key={h.id} style={{ ...S.carte, borderLeft: `4px solid ${h.couleur}` }} aria-label={h.nom}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
              <h2 style={{ fontFamily: grotesk, fontSize: 17, margin: 0 }}>{h.emoji} {h.nom} <span style={{ fontSize: 12.5, color: T.textMuted, fontWeight: 600 }}>· {h.durée}</span></h2>
              <span style={{ fontSize: 12.5, color: T.textMuted }}>{l.length} tâche{l.length > 1 ? 's' : ''}{l.length ? ` · ${heures(l.reduce((n, t) => n + t.minutes, 0))}` : ''}</span>
            </div>
            <p style={{ fontSize: 12.5, color: T.textMuted, margin: '2px 0 4px' }}>Ex. : {h.exemple}.</p>
            {l.length === 0 && <p style={{ fontSize: 13.5, color: T.textMuted, margin: '8px 0 0' }}>Rien ici : aucune tâche ne rapporte surtout à cet horizon avec ces poids.</p>}
            {l.map(t => <CarteTâche key={t.id} T={T} S={S} t={t} ouverte={ouverte === t.id} onToggle={() => setOuverte(o => (o === t.id ? null : t.id))} majTâche={majTâche} supprimer={supprimer} terminer={terminer} />)}
          </section>
        )
      })}
    </>
  )
}

function Vide({ T, S, aller }) {
  return (
    <div style={S.carte}>
      <h2 style={{ fontFamily: grotesk, fontSize: 18, margin: '0 0 6px' }}>Commence par ajouter des tâches</h2>
      <p style={{ fontSize: 14, color: T.textMuted, lineHeight: 1.55, margin: '0 0 12px' }}>Pour chaque tâche (un cours, un lab, un examen blanc, un projet…), tu donnes sa durée et ce qu'elle te rapporte à court, moyen et long terme. Le site les classe et les répartit sur tes semaines. Tu peux partir des 15 suggestions pour ta certification, puis les ajuster.</p>
      <button onClick={() => aller('tâches')} style={{ ...S.bouton(true), width: '100%' }}>➕ Ajouter des tâches</button>
    </div>
  )
}

function Notes({ T, S, label, valeur, onChange }) {
  return (
    <div role="radiogroup" aria-label={label} style={{ display: 'flex', gap: 4 }}>
      {NOTES.map((n, i) => (
        <button key={i} role="radio" aria-checked={valeur === i} aria-label={`${label} : ${NOMS_NOTES[i]}`} onClick={() => onChange(i)}
          style={{ ...S.petit, minWidth: 44, padding: 0, background: valeur === i ? T.accent : T.surface, color: valeur === i ? T.accentText : T.text, borderColor: valeur === i ? T.accent : T.border }}>{n}</button>
      ))}
    </div>
  )
}

function CarteTâche({ T, S, t, ouverte, onToggle, majTâche, supprimer, terminer }) {
  const c = catégorie(t.cat)
  return (
    <div style={{ borderTop: `1px solid ${T.border}`, padding: '8px 0' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button onClick={() => terminer(t.id)} aria-label={`Terminer ${t.titre}`} title="Terminé" style={{ ...S.petit, flex: 'none' }}>✓</button>
        <button onClick={onToggle} aria-expanded={ouverte} style={{ flex: 1, minWidth: 0, textAlign: 'left', background: 'none', border: 'none', color: T.text, cursor: 'pointer', padding: '4px 0', minHeight: 44 }}>
          <span style={{ display: 'block', fontSize: 14.5, fontWeight: 600, lineHeight: 1.35 }}>{c.emoji} {t.titre}</span>
          <span style={{ display: 'block', fontSize: 12, color: T.textMuted, marginTop: 2 }}>⏱️ {heures(t.minutes)} · {résumeNotes(t)}{t.urg.texte ? ` · 📅 ${t.urg.texte}` : ''}</span>
        </button>
        <span title="Score de priorité" style={{ fontFamily: grotesk, fontWeight: 800, fontSize: 16, color: T.accent, flex: 'none' }}>{t.score}</span>
      </div>
      {ouverte && <Édition T={T} S={S} t={t} majTâche={majTâche} supprimer={supprimer} />}
    </div>
  )
}

function Édition({ T, S, t, majTâche, supprimer }) {
  const durées = [...new Set([...DURÉES, t.minutes])].sort((a, b) => a - b)
  return (
    <div style={{ marginTop: 8, padding: 12, borderRadius: 12, background: T.surface2, display: 'grid', gap: 10 }}>
      <label style={{ display: 'grid', gap: 4, fontSize: 12.5, color: T.textMuted, fontFamily: grotesk }}>Titre
        <input value={t.titre} onChange={e => majTâche(t.id, { titre: e.target.value })} style={S.champ} />
      </label>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <label style={{ display: 'grid', gap: 4, fontSize: 12.5, color: T.textMuted, fontFamily: grotesk }}>Durée
          <select value={t.minutes} onChange={e => majTâche(t.id, { minutes: Number(e.target.value) })} style={S.champ}>{durées.map(m => <option key={m} value={m}>{heures(m)}</option>)}</select>
        </label>
        <label style={{ display: 'grid', gap: 4, fontSize: 12.5, color: T.textMuted, fontFamily: grotesk }}>Type
          <select value={t.cat} onChange={e => majTâche(t.id, { cat: e.target.value })} style={S.champ}>{CATÉGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.nom}</option>)}</select>
        </label>
        <label style={{ display: 'grid', gap: 4, fontSize: 12.5, color: T.textMuted, fontFamily: grotesk }}>Échéance
          <input type="date" value={t.échéance} onChange={e => majTâche(t.id, { échéance: e.target.value })} style={S.champ} />
        </label>
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        <span style={{ fontSize: 12.5, color: T.textMuted, fontFamily: grotesk }}>Ce que ça me rapporte</span>
        {HORIZONS.map(h => (
          <div key={h.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 13.5 }}>{h.emoji} {h.nom}</span>
            <Notes T={T} S={S} label={h.nom} valeur={t[h.id]} onChange={v => majTâche(t.id, { [h.id]: v })} />
          </div>
        ))}
      </div>
      <button onClick={() => { if (window.confirm(`Supprimer « ${t.titre} » ?`)) supprimer(t.id) }} style={{ ...S.bouton(), color: '#e2574c', justifySelf: 'start' }}>🗑️ Supprimer</button>
    </div>
  )
}

// ---------- semaines ----------
function Semaines({ T, S, data, classées, setData, aller }) {
  const plan = useMemo(() => planSemaines(classées, data.heuresSemaine, 4), [classées, data.heuresSemaine])
  const rép = répartition(plan.semaines)
  const total = Object.values(rép).reduce((a, b) => a + b, 0)
  if (!classées.length) return <Vide T={T} S={S} aller={aller} />
  return (
    <>
      <div style={S.carte}>
        <p style={S.étiquette}>Temps disponible par semaine</p>
        <div role="radiogroup" aria-label="Heures par semaine" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {HEURES_SEMAINE.map(h => <button key={h} role="radio" aria-checked={data.heuresSemaine === h} onClick={() => setData(d => ({ ...d, heuresSemaine: h }))} style={S.puce(data.heuresSemaine === h)}>{heures(h * 60)}</button>)}
        </div>
        <p style={{ fontSize: 12.5, color: T.textMuted, margin: '8px 0 0', lineHeight: 1.5 }}>7 h = 1 h par jour. Les semaines se remplissent dans l'ordre du classement ; une grosse tâche déborde sur la semaine suivante.</p>
      </div>

      {total > 0 && (
        <div style={S.carte}>
          <p style={S.étiquette}>Où va ton temps (4 semaines)</p>
          <div style={{ display: 'flex', height: 14, borderRadius: 7, overflow: 'hidden', background: T.surface2 }} role="img" aria-label={HORIZONS.map(h => `${h.nom} ${Math.round((rép[h.id] / total) * 100)} %`).join(', ')}>
            {HORIZONS.map(h => <span key={h.id} style={{ width: `${(rép[h.id] / total) * 100}%`, background: h.couleur }} />)}
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8, fontSize: 12.5 }}>
            {HORIZONS.map(h => <span key={h.id}>{h.emoji} {h.nom} <b>{Math.round((rép[h.id] / total) * 100)} %</b> · {heures(rép[h.id])}</span>)}
          </div>
        </div>
      )}

      {plan.semaines.map((s, i) => (
        <section key={i} style={S.carte} aria-label={`Semaine ${i + 1}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
            <h2 style={{ fontFamily: grotesk, fontSize: 16, margin: 0 }}>{i === 0 ? 'Cette semaine' : `Semaine ${i + 1}`}</h2>
            <span style={{ fontSize: 12.5, color: T.textMuted }}>{heures(s.minutes)} / {heures(plan.capacité)}</span>
          </div>
          <div style={{ height: 6, borderRadius: 3, background: T.surface2, margin: '8px 0' }}><div style={{ width: `${Math.min(100, (s.minutes / plan.capacité) * 100)}%`, height: '100%', borderRadius: 3, background: T.accent }} /></div>
          {s.tâches.length === 0 && <p style={{ fontSize: 13.5, color: T.textMuted, margin: 0 }}>Rien de prévu : tout est déjà placé plus tôt.</p>}
          {s.tâches.map(x => (
            <div key={`${x.id}-${i}`} style={{ display: 'flex', gap: 8, alignItems: 'baseline', padding: '5px 0', fontSize: 14, lineHeight: 1.4 }}>
              <span aria-hidden="true" style={{ flex: 'none', width: 9, height: 9, borderRadius: 2, background: horizon(x.horizon).couleur, transform: 'translateY(-1px)' }} />
              <span style={{ flex: 1, minWidth: 0 }}>{x.titre}{!x.début ? ' (suite)' : ''}{!x.fin ? ' (à suivre)' : ''}</span>
              <span style={{ color: T.textMuted, fontSize: 12.5, flex: 'none' }}>{heures(x.minutes)}</span>
            </div>
          ))}
        </section>
      ))}

      <section style={S.carte} aria-label="Plus tard">
        <h2 style={{ fontFamily: grotesk, fontSize: 16, margin: '0 0 6px' }}>Plus tard {plan.plusTard.length ? `(${plan.plusTard.length})` : ''}</h2>
        {plan.plusTard.length === 0 && <p style={{ fontSize: 13.5, color: T.textMuted, margin: 0 }}>Tout tient dans les 4 semaines.</p>}
        {plan.plusTard.map(t => (
          <div key={t.id} style={{ display: 'flex', gap: 8, alignItems: 'baseline', padding: '5px 0', fontSize: 14, lineHeight: 1.4 }}>
            <span aria-hidden="true" style={{ flex: 'none', width: 9, height: 9, borderRadius: 2, background: horizon(t.horizon).couleur, transform: 'translateY(-1px)' }} />
            <span style={{ flex: 1, minWidth: 0 }}>{t.titre}</span>
            <span style={{ color: T.textMuted, fontSize: 12.5, flex: 'none' }}>{heures(t.minutes)}{t.minutes < t.total ? ' restantes' : ''}</span>
          </div>
        ))}
      </section>
    </>
  )
}

// ---------- tâches : ajouter, suggestions, terminées ----------
function Tâches({ T, S, data, faites, ajouter, majTâche, supprimer, auj }) {
  const vide = { titre: '', cat: 'cours', minutes: 60, court: 1, moyen: 1, long: 1, échéance: '' }
  const [f, setF] = useState(vide)
  const [message, setMessage] = useState('')
  const déjà = new Set(data.tâches.map(t => t.modèle).filter(Boolean))
  const restantes = SUGGESTIONS.filter(s => !déjà.has(s.modèle))
  const annoncer = m => { setMessage(m); setTimeout(() => setMessage(x => (x === m ? '' : x)), 3000) }
  const créer = () => {
    if (!f.titre.trim()) return
    ajouter({ ...f, titre: f.titre.trim() }); setF(vide); annoncer('✓ Tâche ajoutée : voir Priorités')
  }
  return (
    <>
      <div style={S.carte}>
        <p style={S.étiquette}>Nouvelle tâche</p>
        <div style={{ display: 'grid', gap: 10 }}>
          <label style={{ display: 'grid', gap: 4, fontSize: 12.5, color: T.textMuted, fontFamily: grotesk }}>Titre
            <input value={f.titre} onChange={e => setF(x => ({ ...x, titre: e.target.value }))} onKeyDown={e => { if (e.key === 'Enter') créer() }} placeholder="Ex. : Lab VPC Flow Logs" style={S.champ} />
          </label>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <label style={{ display: 'grid', gap: 4, fontSize: 12.5, color: T.textMuted, fontFamily: grotesk }}>Durée
              <select value={f.minutes} onChange={e => setF(x => ({ ...x, minutes: Number(e.target.value) }))} style={S.champ}>{DURÉES.map(m => <option key={m} value={m}>{heures(m)}</option>)}</select>
            </label>
            <label style={{ display: 'grid', gap: 4, fontSize: 12.5, color: T.textMuted, fontFamily: grotesk }}>Type
              <select value={f.cat} onChange={e => setF(x => ({ ...x, cat: e.target.value }))} style={S.champ}>{CATÉGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.nom}</option>)}</select>
            </label>
            <label style={{ display: 'grid', gap: 4, fontSize: 12.5, color: T.textMuted, fontFamily: grotesk }}>Échéance (facultatif)
              <input type="date" min={auj} value={f.échéance} onChange={e => setF(x => ({ ...x, échéance: e.target.value }))} style={S.champ} />
            </label>
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12.5, color: T.textMuted, fontFamily: grotesk }}>Ce que ça me rapporte (— rien, + un peu, ++ beaucoup, +++ énormément)</span>
            {HORIZONS.map(h => (
              <div key={h.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13.5 }}>{h.emoji} {h.nom} <span style={{ color: T.textMuted, fontSize: 12 }}>· {h.durée}</span></span>
                <Notes T={T} S={S} label={h.nom} valeur={f[h.id]} onChange={v => setF(x => ({ ...x, [h.id]: v }))} />
              </div>
            ))}
          </div>
          <button onClick={créer} disabled={!f.titre.trim()} style={{ ...S.bouton(true), opacity: f.titre.trim() ? 1 : 0.5 }}>Ajouter la tâche</button>
        </div>
      </div>

      {restantes.length > 0 && (
        <div style={S.carte}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
            <p style={{ ...S.étiquette, margin: 0 }}>Suggestions pour ta certification</p>
            <button onClick={() => { restantes.forEach(s => ajouter(s)); annoncer(`✓ ${restantes.length} suggestions ajoutées`) }} style={S.bouton()}>Tout ajouter ({restantes.length})</button>
          </div>
          <p style={{ fontSize: 12.5, color: T.textMuted, margin: '0 0 6px', lineHeight: 1.5 }}>Notes de départ : mon estimation, à ajuster selon ton objectif (touche une tâche pour la modifier).</p>
          {restantes.map(s => (
            <div key={s.modèle} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0', borderTop: `1px solid ${T.border}` }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.35 }}>{catégorie(s.cat).emoji} {s.titre}</div>
                <div style={{ fontSize: 12, color: T.textMuted, marginTop: 2 }}>⏱️ {heures(s.minutes)} · {résumeNotes(s)}</div>
              </div>
              <button onClick={() => ajouter(s)} aria-label={`Ajouter ${s.titre}`} style={{ ...S.petit, flex: 'none' }}>＋</button>
            </div>
          ))}
        </div>
      )}

      {faites.length > 0 && (
        <div style={S.carte}>
          <p style={S.étiquette}>Terminées ({faites.length})</p>
          {faites.map(t => (
            <div key={t.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '6px 0', borderTop: `1px solid ${T.border}` }}>
              <span style={{ flex: 1, minWidth: 0, fontSize: 14, textDecoration: 'line-through', color: T.textMuted }}>{catégorie(t.cat).emoji} {t.titre}</span>
              <button onClick={() => majTâche(t.id, { fait: '' })} aria-label={`Rouvrir ${t.titre}`} title="Rouvrir" style={{ ...S.petit, flex: 'none' }}>↺</button>
              <button onClick={() => { if (window.confirm(`Supprimer « ${t.titre} » ?`)) supprimer(t.id) }} aria-label={`Supprimer ${t.titre}`} title="Supprimer" style={{ ...S.petit, flex: 'none' }}>🗑️</button>
            </div>
          ))}
        </div>
      )}
      {message && <div role="status" style={{ position: 'fixed', left: '50%', bottom: 'max(18px, env(safe-area-inset-bottom))', transform: 'translateX(-50%)', background: T.text, color: T.bg, padding: '10px 16px', borderRadius: 12, fontFamily: grotesk, fontWeight: 700, fontSize: 14, zIndex: 50, maxWidth: 'calc(100vw - 32px)' }}>{message}</div>}
    </>
  )
}

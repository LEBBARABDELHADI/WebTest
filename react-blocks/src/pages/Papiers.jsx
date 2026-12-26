// Papiers et échéances (/papiers/:espace) : les dates de « Mon année », avec les pièces à préparer et les alertes à mettre dans
// le calendrier du téléphone. Même fichier que Mon année et Aujourd'hui : rien n'est saisi deux fois.
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import EnTetePilotage from '../components/EnTetePilotage'
import PanneauSync from '../components/PanneauSync'
import { stylesPilotage } from '../lib/stylesPilotage'
import { grotesk, useTheme } from '../lib/theme'
import { FOYERS, foyerDeLEspace } from '../lib/foyers'
import { TYPES_ÉCHÉANCE, compte, dateCourte, uid, urgence, usePilotage } from '../lib/pilotage'
import { aujourdhui } from '../lib/plan/moteur'
import { ALERTES, MODÈLES_PAPIERS, PAR_DÉFAUT, alertesÀVenir, icsPapiers, manquantes, pièces } from '../lib/quotidien/papiers'
import { donnerCalendrier } from '../lib/quotidien/partager'

function Papier({ T, S, e, auj, modifier, supprimer }) {
  const [ouvert, setOuvert] = useState(false), [pièce, setPièce] = useState('')
  const passé = e.date < auj, u = passé ? 'forte' : urgence(e.date, auj), couleur = u === 'forte' ? T.danger : u === 'moyenne' ? '#a86a00' : T.textMuted
  const l = pièces(e), reste = manquantes(e).length, alertes = Array.isArray(e.alertes) ? e.alertes : PAR_DÉFAUT, prochaine = alertesÀVenir(e, auj)[0]
  return (
    <section style={{ ...S.carte, borderColor: u === 'forte' ? T.danger : T.border }} aria-label={e.titre}>
      <button onClick={() => setOuvert(o => !o)} aria-expanded={ouvert} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, minHeight: 48, border: 'none', background: 'none', color: T.text, textAlign: 'left', cursor: 'pointer', padding: 0 }}>
        <span style={{ fontSize: 26 }} aria-hidden="true">{e.emoji || TYPES_ÉCHÉANCE[e.type]?.emoji || '📌'}</span>
        <span style={{ flex: 1, minWidth: 0 }}><strong style={{ display: 'block', fontSize: 16.5, overflowWrap: 'anywhere' }}>{e.titre}</strong><span style={{ fontSize: 13.5, color: T.textMuted }}>{dateCourte(e.date)} {e.date.slice(0, 4)}{l.length ? ` · ${l.length - reste}/${l.length} pièces prêtes` : ''}</span></span>
        <strong style={{ fontFamily: grotesk, color: couleur, fontSize: 16, whiteSpace: 'nowrap' }}>{passé ? 'Dépassé' : compte(e.date, auj)}</strong>
      </button>
      {ouvert && (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 14, marginTop: 12 }}>
          <div>
            <p style={S.titre}>Pièces à préparer</p>
            {l.map(p => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', borderTop: `1px solid ${T.border}` }}>
                <label style={{ flex: 1, minWidth: 0, minHeight: 48, display: 'flex', alignItems: 'center', gap: 12, fontSize: 15.5, cursor: 'pointer', color: p.fait ? T.textMuted : T.text, textDecoration: p.fait ? 'line-through' : 'none' }}><input type="checkbox" checked={!!p.fait} onChange={() => modifier({ pièces: l.map(x => (x.id === p.id ? { ...x, fait: !x.fait } : x)) })} style={{ width: 24, height: 24, flexShrink: 0, accentColor: '#237a52' }} />{p.texte}</label>
                <button onClick={() => modifier({ pièces: l.filter(x => x.id !== p.id) })} aria-label={`Retirer ${p.texte}`} style={{ width: 44, height: 44, border: 'none', background: 'none', color: T.textMuted, cursor: 'pointer', fontSize: 15 }}>✕</button>
              </div>
            ))}
            <form onSubmit={x => { x.preventDefault(); if (pièce.trim()) { modifier({ pièces: [...l, { id: uid(), texte: pièce.trim(), fait: false }] }); setPièce('') } }} style={{ display: 'flex', gap: 6, marginTop: 8 }}><input value={pièce} onChange={x => setPièce(x.target.value)} aria-label="Nouvelle pièce" placeholder="＋ Une pièce" style={{ ...S.champ, flex: 1, minWidth: 0 }} /><button type="submit" disabled={!pièce.trim()} style={{ ...S.bouton(false), minHeight: 46 }}>Ajouter</button></form>
          </div>
          <div>
            <p style={S.titre}>Me prévenir avant</p>
            <div role="group" aria-label="Alertes" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{ALERTES.map(([id, nom]) => <button key={id} aria-pressed={alertes.includes(id)} onClick={() => modifier({ alertes: alertes.includes(id) ? alertes.filter(a => a !== id) : [...alertes, id] })} style={{ ...S.puce(alertes.includes(id)), minHeight: 44 }}>{nom}</button>)}</div>
            <p style={{ ...S.discret, marginTop: 8 }}>{prochaine ? `Prochaine alerte : ${dateCourte(prochaine.date)}.` : 'Aucune alerte à venir avant cette date.'}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8, alignItems: 'end' }}>
            <label style={{ fontSize: 13, color: T.textMuted }}>Date<input type="date" value={e.date} onChange={x => x.target.value && modifier({ date: x.target.value })} style={{ ...S.champ, marginTop: 4 }} /></label>
            <button onClick={supprimer} style={{ ...S.bouton(false), minHeight: 46, color: T.danger }}>Supprimer</button>
          </div>
        </div>
      )}
    </section>
  )
}

export default function Papiers() {
  const { espace } = useParams(), foyer = FOYERS[foyerDeLEspace(espace)], T = useTheme(), S = stylesPilotage(T), auj = aujourdhui()
  const { data, setData, token, statut, erreur, connecter, déconnecter } = usePilotage(foyer)
  const [titre, setTitre] = useState(''), [date, setDate] = useState(''), [type, setType] = useState('document'), [modèle, setModèle] = useState(null), [message, setMessage] = useState('')
  const l = [...data.échéances].sort((a, b) => a.date.localeCompare(b.date)), àVenir = l.filter(e => e.date >= auj)
  const maj = fn => setData(d => ({ ...d, échéances: fn(d.échéances || []) }))
  const ajouter = x => {
    x.preventDefault()
    if (!titre.trim() || !date) return
    maj(d => [...d, { id: uid(), titre: titre.trim(), date, type, ...(modèle ? { emoji: modèle.emoji, alertes: modèle.alertes, pièces: modèle.pièces.map((t, i) => ({ id: `${uid()}${i}`, texte: t, fait: false })) } : {}) }])
    setTitre(''); setDate(''); setModèle(null)
  }
  const exporter = async () => {
    const r = await donnerCalendrier('mes-papiers.ics', icsPapiers(àVenir, auj))
    if (r !== 'annulé') setMessage(r === 'partagé' ? 'Choisis « Calendrier », puis « Tout ajouter ».' : 'Fichier « mes-papiers.ics » téléchargé : ouvre-le, puis touche « Tout ajouter ».')
  }
  return (
    <div style={S.page}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <EnTetePilotage T={T} foyer={foyer} actif="papiers" titre="🪪 Papiers et échéances" sousTitre="Les dates à ne pas manquer, et ce qu'il faut préparer." />
        {l.map(e => <Papier key={e.id} T={T} S={S} e={e} auj={auj} modifier={c => maj(d => d.map(x => (x.id === e.id ? { ...x, ...c } : x)))} supprimer={() => { if (window.confirm(`Supprimer « ${e.titre} » ?`)) maj(d => d.filter(x => x.id !== e.id)) }} />)}
        {àVenir.length > 0 && (
          <section style={{ ...S.carte, borderColor: T.accent }} aria-label="Alertes sur le téléphone">
            <button onClick={exporter} style={{ ...S.bouton(true), width: '100%', minHeight: 50, fontSize: 15 }}>🔔 Mettre les alertes dans mon calendrier</button>
            <p style={{ ...S.discret, marginTop: 8 }}>{message || 'Ton téléphone te préviendra à 9 h, même app fermée. Refais-le si tu changes une date.'}</p>
          </section>
        )}
        <section style={S.carte} aria-labelledby="t-nouveau">
          <h2 id="t-nouveau" style={S.titre}>Ajouter</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>{MODÈLES_PAPIERS.map(m => <button key={m.titre} aria-pressed={modèle === m} onClick={() => { setModèle(m); setTitre(m.titre); setType('document') }} style={{ ...S.puce(modèle === m), minHeight: 44 }}>{m.emoji} {m.titre}</button>)}</div>
          <form onSubmit={ajouter} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))', gap: 8 }}>
            <input value={titre} onChange={x => { setTitre(x.target.value) }} aria-label="Nom du papier ou du rendez-vous" placeholder="Permis, bail, rendez-vous…" style={{ ...S.champ, gridColumn: '1 / -1' }} />
            <label style={{ fontSize: 13, color: T.textMuted }}>Date limite<input type="date" value={date} onChange={x => setDate(x.target.value)} style={{ ...S.champ, marginTop: 4 }} /></label>
            <label style={{ fontSize: 13, color: T.textMuted }}>Type<select value={type} onChange={x => setType(x.target.value)} style={{ ...S.champ, marginTop: 4 }}>{Object.entries(TYPES_ÉCHÉANCE).map(([id, t]) => <option key={id} value={id}>{t.emoji} {t.nom}</option>)}</select></label>
            <button type="submit" disabled={!titre.trim() || !date} style={{ ...S.bouton(true), gridColumn: '1 / -1', minHeight: 48, opacity: titre.trim() && date ? 1 : 0.5 }}>Ajouter</button>
          </form>
          <p style={{ ...S.discret, marginTop: 10 }}>Les listes de pièces sont une aide pour démarrer. Vérifie toujours les délais et les pièces sur le site officiel.</p>
        </section>
        <PanneauSync statut={statut} erreur={erreur} token={token} connecter={connecter} déconnecter={déconnecter} nomFichier={`pilotage-${foyer.id}.json`} />
      </div>
    </div>
  )
}

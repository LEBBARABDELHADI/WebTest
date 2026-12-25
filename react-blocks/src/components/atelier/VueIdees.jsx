// Étape 1 : vider sa tête. Une ligne = une idée ; une tempête chronométrée pour ne pas juger en écrivant.
import { useRef, useState } from 'react'
import Dictée from '../Dictee'
import { nouveauSujet, nouvelleIdée, lireIdée, découper } from '../../lib/atelier/idees'
import { heures, dateCourte } from '../../lib/plan/moteur'
import { heureFr } from '../../lib/atelier/seances'
import Tempete from './Tempete'

// Ce que l'Atelier a compris dans la phrase tapée.
export function Compris({ i }) {
  if (!i.minutes && !i.date && !i.impact && !i.heure) return null
  return (
    <span className="at-ligne" style={{ gap: 5 }}>
      {i.minutes ? <span className="at-info">⏱ {heures(i.minutes)}</span> : null}
      {i.date ? <span className="at-info">📅 {dateCourte(i.date)}</span> : null}
      {i.heure ? <span className="at-info">🕒 {heureFr(i.heure)}</span> : null}
      {i.impact ? <span className="at-info">⚡ impact {i.impact}/5</span> : null}
    </span>
  )
}

function PremierSujet({ ctx, créer }) {
  const [t, setT] = useState('')
  return (
    <form className="at-carte at-pile" onSubmit={e => { e.preventDefault(); if (t.trim()) créer(t) }}>
      <label htmlFor="premier" style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 24, lineHeight: 1.25 }}>Qu'est-ce que tu veux faire avancer ?</label>
      <input id="premier" className="at-champ" value={t} onChange={e => setT(e.target.value)} placeholder="Changer de poste, préparer un voyage, lancer un projet…" maxLength={90} />
      <div className="at-ligne">
        <button className="at-btn plein" disabled={!t.trim()}>Commencer</button>
        <span className="at-doux" style={{ flex: '1 1 200px' }}>Tu notes tout ce qui te passe par la tête, tu tries, puis tu poses des séances sur ton calendrier{ctx.plan.objectifs.length ? ', à côté de ce qui est déjà dans Mon plan' : ''}.</span>
      </div>
    </form>
  )
}

export default function VueIdees({ ctx }) {
  const { atelier, sujet, idées, auj, majAtelier, majIdée, annoncer, aller, choisirSujet } = ctx
  const [saisie, setSaisie] = useState('')
  const [durée, setDurée] = useState(5)
  const [tempête, setTempête] = useState(null)
  const [neuf, setNeuf] = useState(false)
  const champ = useRef(null)
  const créer = titre => { const s = nouveauSujet(titre, auj); majAtelier(d => ({ ...d, sujets: [...d.sujets, s] })); choisirSujet(s.id); setNeuf(false) }
  if (!sujet) return <PremierSujet ctx={ctx} créer={créer} />

  const ajouter = (textes, extra) => { const n = textes.map(t => nouvelleIdée(t, sujet.id, auj, extra)); majAtelier(d => ({ ...d, idées: [...d.idées, ...n] })); return n }
  const envoyer = e => { e?.preventDefault(); if (!saisie.trim()) return; ajouter([saisie]); setSaisie('') }
  const coller = e => {
    const l = découper(e.clipboardData.getData('text'))
    if (l.length < 2) return
    e.preventDefault(); const n = ajouter(l)
    annoncer(`${n.length} idées ajoutées`, () => majAtelier(d => ({ ...d, idées: d.idées.filter(i => !n.some(x => x.id === i.id)) })))
  }
  const supprimer = i => {
    const brute = atelier.idées.find(x => x.id === i.id)
    majAtelier(d => ({ ...d, idées: d.idées.filter(x => x.id !== i.id) }))
    annoncer(i.tâcheId ? 'Idée retirée ; sa tâche reste dans Mon plan' : 'Idée supprimée', () => majAtelier(d => ({ ...d, idées: [...d.idées, brute] })))
  }
  const supprimerSujet = () => {
    const les = atelier.idées.filter(i => i.sujetId === sujet.id)
    majAtelier(d => ({ ...d, sujets: d.sujets.filter(s => s.id !== sujet.id), idées: d.idées.filter(i => i.sujetId !== sujet.id) }))
    annoncer(`« ${sujet.titre} » supprimé${sujet.objectifId ? ' ; son objectif reste dans Mon plan' : ''}`, () => majAtelier(d => ({ ...d, sujets: [...d.sujets, sujet], idées: [...d.idées, ...les] })))
  }
  const actives = idées.filter(i => i.état === 'active').sort((a, b) => String(b.créée).localeCompare(String(a.créée)))
  const aperçu = lireIdée(saisie, auj)
  const dernière = atelier.tempêtes.filter(t => t.sujetId === sujet.id).at(-1)

  return (
    <div className="at-pile">
      <div className="at-defile" role="group" aria-label="Sujets">
        {atelier.sujets.map(s => <button key={s.id} className="at-puce" aria-pressed={s.id === sujet.id && !neuf} onClick={() => { setNeuf(false); choisirSujet(s.id) }}>{s.titre || 'Sans titre'}</button>)}
        <button className="at-puce" aria-pressed={neuf} onClick={() => setNeuf(true)}>＋ Sujet</button>
      </div>
      {neuf ? <PremierSujet ctx={ctx} créer={créer} /> : (
        <>
          <input className="at-sujet" aria-label="Titre du sujet" value={sujet.titre} maxLength={90} onChange={e => majAtelier(d => ({ ...d, sujets: d.sujets.map(s => (s.id === sujet.id ? { ...s, titre: e.target.value } : s)) }))} />

          <section className="at-carte at-lance" aria-label="Tempête d'idées">
            <div>
              <h2>Tempête d'idées</h2>
              <p className="at-doux">Écris sans trier ni juger. Si tu bloques, une question te relance.{dernière ? ` La dernière : ${dernière.idées} idée${dernière.idées > 1 ? 's' : ''} en ${dernière.minutes} min.` : ''}</p>
            </div>
            <div className="at-ligne">
              <div className="at-ligne" role="radiogroup" aria-label="Durée de la tempête" style={{ gap: 6 }}>
                {[3, 5, 10].map(m => <button key={m} role="radio" aria-checked={durée === m} className="at-puce" onClick={() => setDurée(m)}>{m} min</button>)}
              </div>
              <button className="at-btn plein" onClick={() => setTempête({ minutes: durée })}>Lancer</button>
            </div>
          </section>

          <form onSubmit={envoyer} className="at-pile" style={{ gap: 8 }}>
            <div className="at-ligne" style={{ flexWrap: 'nowrap' }}>
              <input ref={champ} className="at-champ" value={saisie} onChange={e => setSaisie(e.target.value)} onPaste={coller} placeholder="Une idée, puis Entrée" aria-label="Nouvelle idée" enterKeyHint="done" />
              <Dictée T={ctx.T} obtenirInput={() => champ.current} setValeur={setSaisie} />
              <button className="at-btn plein petit" style={{ flex: 'none' }} disabled={!saisie.trim()} aria-label="Ajouter l'idée">＋</button>
            </div>
            {saisie.trim() && (aperçu.minutes || aperçu.date || aperçu.impact || aperçu.heure)
              ? <div className="at-ligne"><span className="at-doux">Compris : « {aperçu.texte} »</span><Compris i={aperçu} /></div>
              : <p className="at-doux">Tu peux tout dire d'un trait : « Appeler le notaire 30 min vendredi !! ». Coller une liste crée une idée par ligne.</p>}
          </form>

          {actives.length > 0 && (
            <ul className="at-idees" aria-label="Idées">
              {actives.map(i => (
                <li key={i.id} className="at-idee">
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <input value={i.texte} aria-label="Modifier l'idée" style={{ width: '100%' }} onChange={e => majIdée(i.id, { texte: e.target.value })} onBlur={e => { if (!e.target.value.trim()) supprimer(i) }} />
                    {(i.minutes || i.date || i.tâcheId) && <span className="at-ligne" style={{ gap: 5, paddingBottom: 9 }}>{i.tâcheId && <span className="at-info" style={{ background: '#4a9d9433' }}>{i.faite ? '✓ faite' : '✓ dans l\'objectif'}</span>}<Compris i={{ ...i, impact: null }} /></span>}
                  </span>
                  <button className="at-btn nu petit" aria-label={`Supprimer « ${i.texte} »`} onClick={() => supprimer(i)}>✕</button>
                </li>
              ))}
            </ul>
          )}
          <div className="at-ligne at-entre">
            {actives.length > 0 ? <button className="at-btn plein" onClick={() => aller('tri')}>Trier {actives.length > 1 ? `mes ${actives.length} idées` : 'mon idée'} →</button> : <span />}
            <button className="at-btn nu" style={{ color: 'var(--muted)' }} onClick={supprimerSujet}>Supprimer ce sujet</button>
          </div>
        </>
      )}
      {tempête && (
        <Tempete ctx={ctx} minutes={tempête.minutes} ajouter={t => ajouter([t], { origine: 'tempête' })[0]}
          fermer={(n, min) => {
            setTempête(null)
            if (n) majAtelier(d => ({ ...d, tempêtes: [...d.tempêtes, { id: `${sujet.id}-${d.tempêtes.length + 1}-${auj}`, sujetId: sujet.id, date: auj, minutes: min, idées: n }] }))
          }} />
      )}
    </div>
  )
}

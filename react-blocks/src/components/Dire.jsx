// « Dire » : on parle ou on écrit, l'app montre où elle va ranger chaque phrase, on valide. Rien n'est écrit avant.
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Dictée from './Dictee'
import { grotesk } from '../lib/theme'
import { modifierOutil, lireLocal } from '../lib/donneesFoyer'
import { normaliser } from '../lib/motsCles'
import { compléterPlan, aujourdhui, dateCourte, heures, uid } from '../lib/plan/moteur'
import { heureFr, poserNouvelle } from '../lib/atelier/seances'
import { ajouterArticles, compléterCourses } from '../lib/quotidien/courses'
import { DESTINATIONS, comprendre, découperPhrases } from '../lib/quotidien/dire'

const heureIci = () => new Date().toTimeString().slice(0, 5)
const sansId = (l, id) => (l || []).filter(x => x.id !== id)

// Prépare un élément : l'outil touché, de quoi l'écrire et de quoi le défaire. Les identifiants sont tirés avant : l'appareil et GitHub ont les mêmes.
function préparer(x, espace, espaceCourses) {
  if (x.dest === 'courses') {
    const avant = new Set(compléterCourses(lireLocal('courses', espaceCourses)).articles.map(a => a.id)), ids = x.articles.map(uid)
    return { outil: 'courses', espace: espaceCourses, faire: () => modifierOutil('courses', espaceCourses, d => ajouterArticles(compléterCourses(d), x.articles, ids)), défaire: () => modifierOutil('courses', espaceCourses, d => { const c = compléterCourses(d); return { ...c, articles: c.articles.filter(a => avant.has(a.id) || !ids.includes(a.id)) } }) }
  }
  if (x.dest === 'calendrier') {
    const r = poserNouvelle(compléterPlan(lireLocal('plan', espace)), { titre: x.texte, minutes: x.minutes, heure: x.heure, date: x.date }), t = r.plan.tâches.at(-1), p = r.plan.placements.at(-1)
    return { outil: 'plan', espace, faire: () => modifierOutil('plan', espace, d => { const c = compléterPlan(d); return { ...c, tâches: [...sansId(c.tâches, t.id), t], placements: [...sansId(c.placements, p.id), p] } }), défaire: () => modifierOutil('plan', espace, d => ({ ...d, tâches: sansId(d.tâches, t.id), placements: sansId(d.placements, p.id) })) }
  }
  if (x.dest === 'note') {
    const n = { id: uid(), titre: x.texte.slice(0, 80), couleur: '#f0a839', catégorie: 'autres', blocs: [{ id: `${uid()}b`, type: 'texte', contenu: x.texte.length > 80 ? x.texte : '' }] }
    return { outil: 'notes', espace, faire: () => modifierOutil('notes', espace, d => ({ ...d, notes: [n, ...sansId(d.notes, n.id)] })), défaire: () => modifierOutil('notes', espace, d => ({ ...d, notes: sansId(d.notes, n.id) })) }
  }
  const id = uid(), col = `${id}c`, auj = aujourdhui()
  const faire = () => modifierOutil('taches', espace, d => {
    const colonnes = d.colonnes?.length ? d.colonnes : [{ id: col, titre: 'À faire', couleur: '#fbbf24' }], c = (x.date === auj && colonnes.find(k => normaliser(k.titre).includes('aujourd'))) || colonnes.find(k => /faire|venir|todo|tard/.test(normaliser(k.titre))) || colonnes[0]
    return { ...d, colonnes, cartes: [...sansId(d.cartes, id), { id, colonneId: c.id, texte: x.texte, étiquettes: [], ...(x.date ? { échéance: x.date } : {}) }] }
  })
  return { outil: 'taches', espace, faire, défaire: () => modifierOutil('taches', espace, d => ({ ...d, cartes: sansId(d.cartes, id) })) }
}

const LIEN = { calendrier: 'atelier', tâche: 'taches', courses: 'courses', note: 'notes' }
const résumé = x => (x.dest === 'courses' ? x.articles.map(a => `${a.qté ? `${a.qté} ` : ''}${a.nom}`).join(', ') : x.texte)
const détail = x => (x.dest === 'calendrier' ? `${dateCourte(x.date)}${x.heure ? ` à ${heureFr(x.heure)}` : ''}, ${heures(x.minutes)}` : x.dest === 'tâche' && x.date ? `pour le ${dateCourte(x.date)}` : '')

export default function Dire({ T, espace, espaceCourses, fermer, changé }) {
  const [texte, setTexte] = useState(''), [vers, setVers] = useState({}), [envoi, setEnvoi] = useState(false), [faits, setFaits] = useState(null), [erreur, setErreur] = useState('')
  const champ = useRef(null), auj = aujourdhui()
  const phrases = découperPhrases(texte), lus = phrases.map((p, i) => comprendre(p, auj, { maintenant: heureIci(), vers: vers[i] })).filter(Boolean)
  const vides = lus.some(x => (x.dest === 'courses' ? !x.articles.length : !x.texte))
  useEffect(() => { const k = e => { if (e.key === 'Escape') fermer() }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [fermer])
  const valider = async () => {
    setEnvoi(true); setErreur('')
    // Hors ligne, l'écriture reste sur l'appareil si l'outil y a déjà ses données ; sinon la phrase reste dans le champ.
    const l = [], restent = []
    let raison = ''
    for (const [i, x] of lus.entries()) {
      const p = préparer(x, espace, espaceCourses)
      let copie = false
      try { copie = !!localStorage.getItem(`react-blocs-${p.outil}-${p.espace}`) } catch { /* stockage indisponible */ }
      try { await p.faire(); l.push({ x, ...p }) } catch (e) { raison = e.message; if (copie) l.push({ x, ...p }); else restent.push(phrases[i]) }
    }
    setTexte(restent.join('\n')); setVers({})
    if (raison) setErreur(`${restent.length ? 'Pas encore rangé, réessaie' : 'Gardé sur cet appareil, envoyé dès que tu ouvriras la page'} : ${raison}`)
    if (l.length) setFaits(l)
    setEnvoi(false); changé()
  }
  const annuler = async () => { setEnvoi(true); try { for (const f of faits) await f.défaire(); setFaits(null) } catch (e) { setErreur(e.message) } setEnvoi(false); changé() }
  const bouton = plein => ({ minHeight: 48, padding: '0 16px', borderRadius: 12, border: `1px solid ${plein ? T.accent : T.border}`, background: plein ? T.accent : T.surface, color: plein ? T.accentText : T.text, fontFamily: grotesk, fontWeight: 700, fontSize: 15, cursor: 'pointer' })
  const puce = actif => ({ minHeight: 40, padding: '0 11px', borderRadius: 20, border: `1px solid ${actif ? T.accent : T.border}`, background: actif ? `${T.accent}26` : T.surface, color: T.text, fontFamily: grotesk, fontWeight: 650, fontSize: 13, cursor: 'pointer' })
  return (
    <div onClick={e => { if (e.target === e.currentTarget) fermer() }} style={{ position: 'fixed', inset: 0, zIndex: 1200, background: 'rgba(0,0,0,.5)', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: 'max(12px, env(safe-area-inset-top)) 12px 12px', overflowY: 'auto' }}>
      <div role="dialog" aria-modal="true" aria-label="Dire ou écrire" style={{ width: '100%', maxWidth: 560, background: T.bg, color: T.text, borderRadius: 20, padding: 16, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><h2 style={{ flex: 1, margin: 0, fontFamily: grotesk, fontSize: 19 }}>🎤 Dis ce que tu as en tête</h2><button onClick={fermer} aria-label="Fermer" style={{ ...bouton(false), width: 48, padding: 0 }}>✕</button></div>
        <textarea ref={champ} autoFocus rows={3} value={texte} onChange={e => { setTexte(e.target.value); setFaits(null) }} aria-label="Ce que tu veux ranger" placeholder={'Dentiste mardi à 14 h\nAcheter du lait et des œufs'} style={{ width: '100%', boxSizing: 'border-box', padding: 12, borderRadius: 12, border: `1px solid ${T.border}`, background: T.surface, color: T.text, fontSize: 17, lineHeight: 1.45, fontFamily: 'inherit', resize: 'vertical' }} />
        <Dictée T={T} obtenirInput={() => champ.current} setValeur={v => { setTexte(v); setFaits(null) }} taille={50} />
        <p style={{ margin: 0, fontSize: 13, color: T.textMuted, lineHeight: 1.45 }}>Si le micro ne démarre pas, touche celui du clavier. Une phrase par ligne, ou séparées par un point.</p>
        {lus.map((x, i) => (
          <div key={i} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 14, padding: 12 }}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 650, overflowWrap: 'anywhere' }}>{résumé(x) || '…'}</p>
            {détail(x) && <p style={{ margin: '2px 0 0', fontSize: 14, color: T.textMuted }}>{détail(x)}</p>}
            <div role="radiogroup" aria-label="Où le ranger" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 9 }}>{DESTINATIONS.map(([id, nom]) => <button key={id} role="radio" aria-checked={x.dest === id} onClick={() => setVers(v => ({ ...v, [i]: id }))} style={puce(x.dest === id)}>{nom}</button>)}</div>
          </div>
        ))}
        {lus.length > 0 && <button onClick={valider} disabled={envoi || vides} style={{ ...bouton(true), opacity: envoi || vides ? 0.55 : 1 }}>{envoi ? 'Rangement…' : lus.length > 1 ? `Ranger les ${lus.length}` : 'Ranger'}</button>}
        {faits && (
          <div role="status" style={{ background: T.surface, border: '1px solid #2e9e6b', borderRadius: 14, padding: 12, display: 'grid', gap: 6 }}>
            {faits.map(({ x }, i) => <p key={i} style={{ margin: 0, fontSize: 15 }}>✓ {résumé(x)} <Link to={`/${LIEN[x.dest]}/${x.dest === 'courses' ? espaceCourses : espace}`} style={{ color: T.accent, fontWeight: 700 }}>{DESTINATIONS.find(d => d[0] === x.dest)[1]}</Link></p>)}
            <button onClick={annuler} disabled={envoi} style={bouton(false)}>Annuler</button>
          </div>
        )}
        {erreur && <p role="alert" style={{ margin: 0, fontSize: 14, color: T.danger }}>{erreur}</p>}
      </div>
    </div>
  )
}

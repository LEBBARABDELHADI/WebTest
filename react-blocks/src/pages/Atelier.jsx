// Atelier (/atelier/:espace), ouvert depuis Programme : brainstormer, trier par effort et impact, puis planifier au
// calendrier. Les idées sont dans atelier-<espace>.json ; l'objectif, ses tâches et ses séances dans le plan partagé
// avec « Mon plan » (plan-<espace>.json). Logique : lib/atelier/.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import '../components/atelier/atelier.css'
import Icon from '../components/Icon'
import PanneauSync from '../components/PanneauSync'
import { BoutonIcone } from '../components/UI'
import { grotesk, serif, useTheme, useThemeMode } from '../lib/theme'
import { useDonnéesSynchronisées } from '../lib/synchro'
import { compléterAtelier } from '../lib/atelier/idees'
import { suivreTâches } from '../components/atelier/outils'
import { compléterPlan, aujourdhui } from '../lib/plan/moteur'
import { configPlan } from '../lib/plan/stockage'
import VueIdees from '../components/atelier/VueIdees'
import VueTri from '../components/atelier/VueTri'
import VueCalendrier from '../components/atelier/VueCalendrier'

const ÉTAPES = [['idees', 'Idées'], ['tri', 'Trier'], ['calendrier', 'Calendrier']]
const lire = (clé, défaut) => { try { return sessionStorage.getItem(clé) || défaut } catch { return défaut } }
const garder = (clé, v) => { try { sessionStorage.setItem(clé, v) } catch { /* stockage indisponible */ } }

export default function Atelier() {
  const { espace } = useParams()
  const T = useTheme()
  const { mode, basculer } = useThemeMode()
  const config = useMemo(() => ({ id: `atelier-${espace}`, stockage: `react-blocs-atelier-${espace}`, chemin: `react-blocks/src/data/atelier-${espace}.json`, données: {}, créerSiAbsent: true }), [espace])
  const configDuPlan = useMemo(() => configPlan(espace), [espace])
  const { data: atelier, setData: setAtelier, token, statut, erreur, connecter, déconnecter } = useDonnéesSynchronisées(config, compléterAtelier)
  const { data: plan, setData: setPlan, connecter: connecterPlan, déconnecter: déconnecterPlan } = useDonnéesSynchronisées(configDuPlan, compléterPlan)
  const [étape, setÉtape] = useState(() => lire('react-blocs-atelier-etape', 'idees'))
  const [sujetId, setSujetId] = useState(() => lire('react-blocs-atelier-sujet', ''))
  const [objectifId, setObjectifId] = useState(() => lire('react-blocs-atelier-objectif', '*'))
  const [auj, setAuj] = useState(aujourdhui)
  const [message, setMessage] = useState(null)
  const minuteur = useRef(null)
  useEffect(() => { const t = setInterval(() => setAuj(aujourdhui()), 60000); return () => { clearInterval(t); clearTimeout(minuteur.current) } }, [])

  const idées = useMemo(() => suivreTâches(atelier.idées, plan), [atelier.idées, plan])
  const sujet = atelier.sujets.find(s => s.id === sujetId) || atelier.sujets[0] || null
  const siennes = sujet ? idées.filter(i => i.sujetId === sujet.id) : []
  const àPlacer = siennes.filter(i => i.état === 'active' && (i.x == null || i.y == null)).length

  // message en bas d'écran, avec « Annuler » quand l'action peut être défaite
  const annoncer = (texte, annuler) => { clearTimeout(minuteur.current); setMessage({ texte, annuler }); minuteur.current = setTimeout(() => setMessage(null), annuler ? 7000 : 3500) }
  const aller = (id, extra = {}) => {
    setÉtape(id); garder('react-blocs-atelier-etape', id)
    if (extra.objectifId != null) { setObjectifId(extra.objectifId); garder('react-blocs-atelier-objectif', extra.objectifId) }
    window.scrollTo({ top: 0 })
  }
  const majAtelier = fn => setAtelier(d => fn(compléterAtelier(d)))
  const majPlan = fn => setPlan(d => fn(compléterPlan(d)))
  // modifier une idée ; si elle est déjà une tâche du plan, la tâche suit
  const majIdée = (id, champs) => {
    majAtelier(d => ({ ...d, idées: d.idées.map(i => (i.id === id ? { ...i, ...champs } : i)) }))
    const tâcheId = idées.find(i => i.id === id)?.tâcheId
    if (!tâcheId) return
    const t = {}
    if (champs.texte?.trim()) t.titre = champs.texte.trim()
    if (champs.minutes) t.estimation = champs.minutes
    if (champs.impact) { t.valeur = champs.impact; t.importance = champs.impact }
    if ('date' in champs) t.échéance = champs.date || ''
    if (Object.keys(t).length) majPlan(d => ({ ...d, tâches: d.tâches.map(x => (x.id === tâcheId ? { ...x, ...t } : x)) }))
  }
  const ctx = {
    T, espace, auj, atelier, plan, idées: siennes, toutes: idées, sujet, objectifId, majAtelier, majPlan, majIdée, annoncer, taire: () => setMessage(null), aller,
    choisirSujet: id => { setSujetId(id); garder('react-blocs-atelier-sujet', id) },
    choisirObjectif: id => { setObjectifId(id); garder('react-blocs-atelier-objectif', id) },
  }
  const autre = espace.endsWith('pro') ? espace.replace(/pro$/, 'perso') : espace.replace(/perso$/, 'pro')
  const perso = espace.endsWith('pro') ? autre : espace, pro = espace.endsWith('pro') ? espace : autre
  const variables = {
    '--bg': T.bg, '--surface': T.surface, '--surface2': T.surface2, '--border': T.border, '--text': T.text, '--muted': T.textMuted,
    '--accent': T.accent, '--accent-texte': T.accentText, '--danger': T.danger, '--grotesk': grotesk, '--serif': serif,
  }
  const compte = { idees: siennes.filter(i => i.état === 'active').length, tri: àPlacer }

  return (
    <div className="at" style={variables}>
      <div className="at-page">
        <div className="at-ligne at-entre" style={{ marginBottom: 8, flexWrap: 'nowrap' }}>
          <Link to={`/taches/${espace}`} style={{ display: 'flex', alignItems: 'center', gap: 6, color: T.textMuted, fontSize: 14, fontFamily: grotesk, minHeight: 44, textDecoration: 'none' }}>
            <Icon nom="fleche" taille={13} style={{ transform: 'rotate(180deg)' }} /> Programme
          </Link>
          <div className="at-ligne" style={{ gap: 4, flexWrap: 'nowrap' }}>
            <div style={{ display: 'flex', background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: 3 }}>
              {[[perso, 'Perso'], [pro, 'Pro']].map(([id, nom]) => (
                <Link key={id} to={`/atelier/${id}`} aria-current={id === espace ? 'page' : undefined} style={{ fontSize: 12.5, fontFamily: grotesk, fontWeight: 650, padding: '9px 12px', borderRadius: 7, textDecoration: 'none', background: id === espace ? T.accent : 'transparent', color: id === espace ? T.accentText : T.textMuted }}>{nom}</Link>
              ))}
            </div>
            <BoutonIcone icon={mode === 'sombre' ? 'soleil' : 'lune'} title={mode === 'sombre' ? 'Thème clair' : 'Thème sombre'} onClick={basculer} />
          </div>
        </div>
        <h1 style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(28px, 6.5vw, 40px)', margin: '0 0 2px', lineHeight: 1.1 }}>Atelier</h1>
        <p className="at-doux" style={{ marginBottom: 6 }}>De l'idée en vrac à la séance dans ton calendrier.</p>
        <div role="tablist" aria-label="Étapes" className="at-etapes">
          {ÉTAPES.map(([id, nom]) => (
            <button key={id} role="tab" aria-selected={étape === id} onClick={() => aller(id)}>{nom}{compte[id] ? <small aria-label={id === 'tri' ? `${compte[id]} à placer` : `${compte[id]} idées`}>{compte[id]}</small> : null}</button>
          ))}
        </div>
        {étape === 'idees' && <VueIdees key={sujet?.id || 'aucun'} ctx={ctx} />}
        {étape === 'tri' && <VueTri key={sujet?.id || 'aucun'} ctx={ctx} />}
        {étape === 'calendrier' && <VueCalendrier ctx={ctx} />}
        <div style={{ marginTop: 26 }}>
          <PanneauSync statut={statut} erreur={erreur} token={token} connecter={t => { connecter(t); connecterPlan(t) }} déconnecter={() => { déconnecter(); déconnecterPlan() }} nomFichier={`atelier-${espace}.json`} />
        </div>
      </div>
      {message && (
        <div role="status" className="at-message">
          <span>{message.texte}</span>
          {message.annuler && <button onClick={() => { message.annuler(); setMessage(null) }}>Annuler</button>}
        </div>
      )}
    </div>
  )
}

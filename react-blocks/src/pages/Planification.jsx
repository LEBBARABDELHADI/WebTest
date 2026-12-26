// Plan unifié (/plan) : une seule source de vérité pour les objectifs, les tâches, le temps passé et le planning.
// Deux vues : les objectifs et leurs tâches, le suivi et les réglages. La journée est dans « Aujourd'hui », le calendrier dans
// l'Atelier, la revue dans « Ma semaine », les certifications dans leur page. Logique : lib/plan/moteur.js.
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon'
import PanneauSync from '../components/PanneauSync'
import { BoutonIcone, BandeBarreEtat } from '../components/UI'
import { grotesk, serif, useTheme, useThemeMode } from '../lib/theme'
import { FOYERS, foyerDeLEspace } from '../lib/foyers'
import { useDonnéesSynchronisées } from '../lib/synchro'
import { compléterPlan, proposition, priorités, aujourdhui, parId } from '../lib/plan/moteur'
import { configPlan } from '../lib/plan/stockage'
import { styles } from '../components/plan/outils'
import { Replanification } from '../components/plan/VueAujourdhui'
import { Alertes } from '../components/plan/commun'
import VueObjectifs from '../components/plan/VueObjectifs'
import VuePilotage from '../components/plan/VuePilotage'
import FormTache from '../components/plan/FormTache'

const ONGLETS = [['objectifs', '🎯 Objectifs et tâches'], ['pilotage', '⚙️ Suivi et réglages']]
const lireAncienne = clé => { try { return (JSON.parse(localStorage.getItem(clé) || '{}').tâches || []).filter(t => t && t.id && t.titre).length } catch { return 0 } }

export default function Planification() {
  const { espace } = useParams()
  const foyer = FOYERS[foyerDeLEspace(espace)]
  const T = useTheme()
  const { mode, basculer } = useThemeMode()
  const config = useMemo(() => configPlan(espace), [espace])
  const { data, setData, token, statut, erreur, connecter, déconnecter } = useDonnéesSynchronisées(config, compléterPlan)
  const [onglet, setOnglet] = useState(() => { try { return sessionStorage.getItem('react-blocs-plan-onglet') === 'pilotage' ? 'pilotage' : 'objectifs' } catch { return 'objectifs' } })
  const [tâcheOuverte, setTâcheOuverte] = useState(null)
  const [auj, setAuj] = useState(aujourdhui)
  const [message, setMessage] = useState('')
  const [formulaire, setFormulaire] = useState(null) // null, ou { objectifId }
  const cléAncienne = `react-blocs-planification-${espace}`
  const [ancienne] = useState(() => lireAncienne(cléAncienne))
  // le jour change à minuit : le planning bascule tout seul
  useEffect(() => { const t = setInterval(() => setAuj(aujourdhui()), 60000); return () => clearInterval(t) }, [])
  const choisir = id => { setOnglet(id); try { sessionStorage.setItem('react-blocs-plan-onglet', id) } catch { /* ignore */ } }
  const prop = useMemo(() => proposition(data, auj), [data, auj])
  const prios = useMemo(() => priorités(data, auj), [data, auj])
  const annoncer = t => { setMessage(t); setTimeout(() => setMessage(m => (m === t ? '' : m)), 3500) }
  const ctx = {
    T, S: styles(T), data, auj, prop, prios, espace, annoncer, cléAncienne,
    maj: fn => setData(d => fn(compléterPlan(d))),
    ouvrirTâche: id => { setTâcheOuverte(id); choisir('objectifs') },
    nouvelleTâche: (objectifId = '') => setFormulaire({ objectifId }),
  }
  const S = ctx.S
  const autre = espace.endsWith('pro') ? espace.replace(/pro$/, 'perso') : espace.replace(/perso$/, 'pro')
  const idx = parId(data.tâches)
  return (
    <div style={{ background: T.bg, minHeight: '100dvh', color: T.text, padding: 'max(18px, env(safe-area-inset-top)) 16px 96px', overflowWrap: 'anywhere' }}>
      <BandeBarreEtat T={T} />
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
        <h1 style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(26px, 6vw, 36px)', margin: '0 0 4px', lineHeight: 1.1 }}>🧭 Mon plan</h1>
        <p style={{ color: T.textMuted, fontSize: 14, margin: '0 0 12px', lineHeight: 1.5 }}>Tâches, formations et certifications au même endroit : ce qui mérite ton temps, dans quel ordre et quand. Les prérequis sont respectés, le temps passé est suivi, et rien ne change sans ta validation.</p>
        <PanneauSync statut={statut} erreur={erreur} token={token} connecter={connecter} déconnecter={déconnecter} nomFichier={`plan-${espace}.json`} marginBottom="12px" />
        <div role="tablist" aria-label="Vue" style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4, marginBottom: 12, position: 'sticky', top: 'env(safe-area-inset-top, 0px)', zIndex: 5, background: T.bg, paddingTop: 6 }}>
          {ONGLETS.map(([id, nom]) => (
            <button key={id} role="tab" aria-selected={onglet === id} onClick={() => choisir(id)} style={S.puce(onglet === id)}>
              {nom}
            </button>
          ))}
        </div>
        {!data.tâches.length && (
          <div style={S.carte}>
            <h2 style={{ fontFamily: grotesk, fontSize: 18, margin: '0 0 6px' }}>Ton plan est vide</h2>
            <p style={{ fontSize: 14, color: T.textMuted, lineHeight: 1.55, margin: '0 0 12px' }}>Commence par importer ta certification : ses formations deviennent des tâches avec leurs prérequis, et ta date d'examen devient l'échéance. Tu peux aussi ajouter tes propres tâches : libellé, durée, date de fin et priorité.</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
<Link to={`/certification/${espace}`} style={{ ...S.bouton(true), display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>🎓 Importer ma certification</Link>
              <button onClick={() => setFormulaire({ objectifId: '' })} style={S.bouton()}>＋ Ajouter une tâche</button>
            </div>
          </div>
        )}
        {data.tâches.length > 0 && <><Replanification ctx={ctx} /><Alertes ctx={ctx} alertes={prop.alertes} /></>}
        {onglet === 'pilotage' ? <VuePilotage ctx={ctx} /> : <VueObjectifs ctx={ctx} tâcheOuverte={idx.has(tâcheOuverte) ? tâcheOuverte : null} setTâcheOuverte={setTâcheOuverte} ancienne={ancienne} />}
        <nav aria-label="Ailleurs" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
          {[[`/journee/${foyer.préfixe}perso`, '🌅 Aujourd\'hui'], [`/atelier/${espace}`, '🗓️ Calendrier'], [`/semaine/${foyer.préfixe}perso`, '📝 Ma semaine'], [`/certification/${espace}`, '🎓 Certification']].map(([to, nom]) => <Link key={to} to={to} style={{ ...S.bouton(), display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>{nom}</Link>)}
        </nav>
      </div>
      {!formulaire && (
        <button onClick={() => setFormulaire({ objectifId: '' })} aria-label="Ajouter une tâche" style={{ position: 'fixed', right: 16, bottom: 'calc(max(18px, env(safe-area-inset-bottom)) + var(--pastille, 0px))', zIndex: 30, minHeight: 54, padding: '0 20px', borderRadius: 27, border: 'none', background: T.accent, color: T.accentText, fontFamily: grotesk, fontWeight: 800, fontSize: 15, cursor: 'pointer', boxShadow: '0 6px 20px rgba(0,0,0,.35)' }}>＋ Tâche</button>
      )}
      {formulaire && <FormTache ctx={ctx} objectifDéfaut={formulaire.objectifId} fermer={() => setFormulaire(null)} />}
      {message && <div role="status" style={{ position: 'fixed', left: '50%', bottom: 'calc(max(18px, env(safe-area-inset-bottom)) + 66px + var(--pastille, 0px))', transform: 'translateX(-50%)', background: T.text, color: T.bg, padding: '10px 16px', borderRadius: 12, fontFamily: grotesk, fontWeight: 700, fontSize: 14, zIndex: 50, maxWidth: 'calc(100vw - 32px)' }}>{message}</div>}
    </div>
  )
}

import GuideOutil from '../components/devops/GuideOutil'
import { GUIDES } from '../lib/guidesDevops'
import { useState, useMemo, useEffect, useRef, lazy, Suspense } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon'
import BlocCode from '../components/BlocCode'
import PanneauSync from '../components/PanneauSync'
import { BoutonIcone } from '../components/UI'
import { grotesk, serif, useTheme, useThemeMode } from '../lib/theme'
import { FOYERS, foyerDeLEspace } from '../lib/foyers'
import { useDonnéesSynchronisées } from '../lib/synchro'
import { variablesDe, remplir, EXEMPLES_COMMANDES } from '../lib/outilsDevops'
import OutilCidr from '../components/devops/outils/Cidr'
import OutilCron from '../components/devops/outils/Cron'
import OutilChmod from '../components/devops/outils/Chmod'
import OutilBase64 from '../components/devops/outils/Base64'
import OutilJwt from '../components/devops/outils/Jwt'
import OutilTemps from '../components/devops/outils/Temps'
import OutilJson from '../components/devops/outils/Json'
import OutilHelm from '../components/devops/outils/Helm'
import OutilDns from '../components/devops/outils/Dns'
import OutilK8s from '../components/devops/outils/K8s'
import OutilTerraform from '../components/devops/outils/Terraform'
import OutilDocker from '../components/devops/outils/Docker'
import OutilGitlab from '../components/devops/outils/Gitlab'
import OutilLogs from '../components/devops/outils/Logs'
import { useStyles } from '../components/devops/outils/styles'

// Outils DevOps : boîte à outils (calculs dans le navigateur, rien n'est
// envoyé) et coffre de commandes à variables (synchronisé avec le dépôt
// privé, par espace).

// Validation Terraform avant plan (moteur local tfpv) : chargée à la demande.
const TerraformPrePlan = lazy(() => import('../components/devops/TerraformPrePlan'))
function OutilTfpv({ T, S }) {
  return <Suspense fallback={<div style={S.carte}>Chargement…</div>}><TerraformPrePlan T={T} S={S} /></Suspense>
}

// Query Generator (JSON → jq et JMESPath, exécutés localement) : chargé à la demande.
const QueryGenerator = lazy(() => import('../components/devops/QueryGenerator'))
function OutilQuery({ T, S }) {
  return <Suspense fallback={<div style={S.carte}>Chargement…</div>}><QueryGenerator T={T} S={S} /></Suspense>
}

// Règle IAM (assistant, constructeur, validation, simulation, exports) : chargée à la demande.
const IamBuilder = lazy(() => import('../components/devops/IamBuilder'))
const Entrainement = lazy(() => import('../components/devops/Entrainement'))
// Analyse de logs « intelligente » (motifs, pics, cause probable, problèmes connus) : chargée à la demande.
const Telechargements = lazy(() => import('../components/devops/Telechargements'))
const AnalyseLogs = lazy(() => import('../components/devops/AnalyseLogs'))
function OutilAnalyse({ T, S, exemple }) {
  return <Suspense fallback={<div style={S.carte}>Chargement…</div>}><AnalyseLogs T={T} S={S} exemple={exemple} /></Suspense>
}
function OutilIam({ T, S }) {
  return <Suspense fallback={<div style={S.carte}>Chargement…</div>}><IamBuilder T={T} S={S} /></Suspense>
}

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
const OUTILS = [['k8s', '☸️ YAML Kubernetes'], ['helm', '⎈ Helm'], ['tfplan', '🏗️ Plan Terraform'], ['tfpv', '🛡️ Terraform · TFLint'], ['query', '🧮 Query Generator'], ['iam', '🔑 Règle IAM'], ['docker', '🐳 Dockerfile'], ['gitlab', '🦊 GitLab CI'], ['analyse', '🧠 Analyse de logs'], ['logs', '🔎 Logs (regex / grok)'], ['dns', '🌍 DNS (dig)'], ['cidr', '🌐 CIDR'], ['cron', '⏰ Cron'], ['chmod', '🔐 chmod'], ['base64', '🔤 Base64'], ['jwt', '🎫 JWT'], ['temps', '🕒 Horodatage'], ['json', '🧾 JSON / YAML']]
const compléterCommandes = d => ({
  commandes: Array.isArray(d?.commandes) ? d.commandes : [],
  profils: Array.isArray(d?.profils) && d.profils.length ? d.profils : [{ id: 'dev', nom: 'dev', valeurs: {} }, { id: 'prod', nom: 'prod', valeurs: {} }],
  profilActif: d?.profilActif || 'dev',
})

// ---------- Coffre de commandes ----------
function Commandes({ T, S, data, setData }) {
  const [q, setQ] = useState('')
  const [tag, setTag] = useState('')
  const [formulaire, setFormulaire] = useState(null) // { id?, titre, commande, tags }
  const [locales, setLocales] = useState({}) // valeurs saisies sans les enregistrer
  const [copiée, setCopiée] = useState(null)
  const profil = data.profils.find(p => p.id === data.profilActif) || data.profils[0]
  const valeurs = { ...profil.valeurs, ...locales }
  const tags = [...new Set(data.commandes.flatMap(c => c.tags || []))].sort()
  const toutesVariables = [...new Set(data.commandes.flatMap(c => variablesDe(c.commande)))].sort()
  const liste = data.commandes.filter(c => (!tag || (c.tags || []).includes(tag)) && (!q.trim() || `${c.titre} ${c.commande} ${(c.tags || []).join(' ')}`.toLowerCase().includes(q.trim().toLowerCase())))
  const majProfil = (id, ch) => setData(d => ({ ...d, profils: d.profils.map(p => (p.id === id ? { ...p, ...ch } : p)) }))
  const enregistrerValeur = (v, val) => { majProfil(profil.id, { valeurs: { ...profil.valeurs, [v]: val } }); setLocales(l => { const x = { ...l }; delete x[v]; return x }) }
  const enregistrer = f => {
    if (!f.titre.trim() || !f.commande.trim()) return
    const c = { id: f.id || uid(), titre: f.titre.trim(), commande: f.commande.trim(), tags: f.tags.split(',').map(x => x.trim()).filter(Boolean) }
    setData(d => ({ ...d, commandes: f.id ? d.commandes.map(x => (x.id === f.id ? c : x)) : [c, ...d.commandes] }))
    setFormulaire(null)
  }
  const copier = c => { navigator.clipboard?.writeText(remplir(c.commande, valeurs)); setCopiée(c.id); setTimeout(() => setCopiée(x => (x === c.id ? null : x)), 1500) }
  return (
    <>
      <div style={S.carte}>
        <p style={S.étiquette}>Profil actif (remplit les variables)</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          {data.profils.map(p => <button key={p.id} onClick={() => setData(d => ({ ...d, profilActif: p.id }))} aria-pressed={p.id === profil.id} style={S.puce(p.id === profil.id)}>{p.nom}</button>)}
          <button onClick={() => { const nom = window.prompt('Nom du profil (ex. staging, eu-west-1)'); if (nom?.trim()) { const id = uid(); setData(d => ({ ...d, profils: [...d.profils, { id, nom: nom.trim(), valeurs: { ...profil.valeurs } }], profilActif: id })) } }} style={S.puce(false)}>＋ Profil</button>
          {data.profils.length > 1 && <button onClick={() => { if (window.confirm(`Supprimer le profil « ${profil.nom} » ?`)) setData(d => ({ ...d, profils: d.profils.filter(p => p.id !== profil.id), profilActif: d.profils.find(p => p.id !== profil.id).id })) }} style={{ ...S.puce(false), color: T.danger }}>Supprimer</button>}
        </div>
        {toutesVariables.length > 0 && (
          <details style={{ marginTop: 10 }}>
            <summary style={{ cursor: 'pointer', fontFamily: grotesk, fontWeight: 700, fontSize: 14, minHeight: 32 }}>Variables du profil « {profil.nom} » ({toutesVariables.filter(v => profil.valeurs[v]).length}/{toutesVariables.length} remplies)</summary>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))', gap: 8, marginTop: 8 }}>
              {toutesVariables.map(v => (
                <label key={v} style={{ fontSize: 13, color: T.textMuted }}>&lt;{v}&gt;
                  <input value={profil.valeurs[v] || ''} onChange={e => majProfil(profil.id, { valeurs: { ...profil.valeurs, [v]: e.target.value } })} style={{ ...S.champ, minHeight: 36, fontSize: 14, marginTop: 2 }} />
                </label>
              ))}
            </div>
          </details>
        )}
        <p style={{ fontSize: 12.5, color: '#b07400', margin: '10px 0 0' }}>⚠️ N'enregistre ni mot de passe ni clé secrète : ces valeurs sont synchronisées dans ton dépôt GitHub.</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher une commande…" aria-label="Rechercher une commande" style={{ ...S.champ, flex: '1 1 200px', width: 'auto', fontFamily: 'inherit' }} />
        <button onClick={() => setFormulaire({ titre: '', commande: '', tags: '' })} style={S.puce(true)}>＋ Commande</button>
      </div>
      {tags.length > 0 && <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4, marginBottom: 10 }}><button onClick={() => setTag('')} style={S.puce(!tag)}>Toutes</button>{tags.map(t => <button key={t} onClick={() => setTag(x => (x === t ? '' : t))} style={S.puce(tag === t)}>#{t}</button>)}</div>}

      {formulaire && (
        <div style={{ ...S.carte, borderColor: T.accent }}>
          <p style={S.étiquette}>{formulaire.id ? 'Modifier la commande' : 'Nouvelle commande'}</p>
          <input value={formulaire.titre} onChange={e => setFormulaire(f => ({ ...f, titre: e.target.value }))} placeholder="Titre (ex. Session SSM)" aria-label="Titre" style={{ ...S.champ, fontFamily: 'inherit', marginBottom: 8 }} />
          <textarea value={formulaire.commande} onChange={e => setFormulaire(f => ({ ...f, commande: e.target.value }))} rows={3} spellCheck={false} placeholder="aws ssm start-session --target <instance-id>" aria-label="Commande" style={{ ...S.champ, resize: 'vertical', marginBottom: 4 }} />
          <p style={{ fontSize: 12.5, color: T.textMuted, margin: '0 0 8px' }}>Écris les variables entre chevrons : <code>&lt;instance-id&gt;</code>, <code>&lt;region&gt;</code>… {variablesDe(formulaire.commande).length > 0 && `Variables : ${variablesDe(formulaire.commande).join(', ')}`}</p>
          <input value={formulaire.tags} onChange={e => setFormulaire(f => ({ ...f, tags: e.target.value }))} placeholder="Étiquettes séparées par des virgules (aws, ssm)" aria-label="Étiquettes" style={{ ...S.champ, fontFamily: 'inherit', marginBottom: 10 }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setFormulaire(null)} style={S.puce(false)}>Annuler</button>
            <button onClick={() => enregistrer(formulaire)} disabled={!formulaire.titre.trim() || !formulaire.commande.trim()} style={S.puce(true)}>Enregistrer</button>
          </div>
        </div>
      )}

      {data.commandes.length === 0 && !formulaire && (
        <div style={{ ...S.carte, textAlign: 'center' }}>
          <p style={{ margin: '0 0 10px', fontSize: 14.5 }}>Aucune commande pour l'instant.</p>
          <button onClick={() => setData(d => ({ ...d, commandes: EXEMPLES_COMMANDES.map(([titre, commande, t]) => ({ id: uid() + Math.random().toString(36).slice(2, 4), titre, commande, tags: t })) }))} style={S.puce(true)}>Ajouter {EXEMPLES_COMMANDES.length} commandes d'exemple (AWS, kubectl, Terraform…)</button>
        </div>
      )}

      {liste.map(c => {
        const vars = variablesDe(c.commande)
        const manquantes = vars.filter(v => !valeurs[v])
        return (
          <div key={c.id} style={S.carte}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <strong style={{ flex: 1, fontFamily: grotesk, fontSize: 15.5 }}>{c.titre}</strong>
              {(c.tags || []).map(t => <span key={t} style={{ fontSize: 11.5, padding: '2px 8px', borderRadius: 10, background: T.surface2, color: T.textMuted }}>#{t}</span>)}
              <BoutonIcone icon="crayon" title="Modifier" taille={14} onClick={() => setFormulaire({ id: c.id, titre: c.titre, commande: c.commande, tags: (c.tags || []).join(', ') })} />
              <BoutonIcone icon="corbeille" title="Supprimer" couleur={T.danger} taille={14} onClick={() => { if (window.confirm(`Supprimer « ${c.titre} » ?`)) setData(d => ({ ...d, commandes: d.commandes.filter(x => x.id !== c.id) })) }} />
            </div>
            {vars.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 6, marginBottom: 8 }}>
                {vars.map(v => (
                  <label key={v} style={{ fontSize: 12.5, color: valeurs[v] ? T.textMuted : '#b07400' }}>&lt;{v}&gt;
                    <span style={{ display: 'flex', gap: 4, marginTop: 2 }}>
                      <input value={valeurs[v] || ''} onChange={e => setLocales(l => ({ ...l, [v]: e.target.value }))} aria-label={`Valeur de ${v}`} style={{ ...S.champ, minHeight: 34, fontSize: 13.5, padding: '4px 8px' }} />
                      {locales[v] !== undefined && locales[v] !== (profil.valeurs[v] || '') && <button onClick={() => enregistrerValeur(v, locales[v])} title={`Enregistrer dans le profil ${profil.nom}`} aria-label={`Enregistrer ${v} dans le profil`} style={{ minWidth: 34, borderRadius: 8, border: `1px solid ${T.border}`, background: T.surface, cursor: 'pointer' }}>💾</button>}
                    </span>
                  </label>
                ))}
              </div>
            )}
            <BlocCode code={remplir(c.commande, valeurs)} langage="bash" numéros={false} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
              <span style={{ flex: 1, fontSize: 12.5, color: manquantes.length ? '#b07400' : '#2e9e6b' }}>{manquantes.length ? `À remplir : ${manquantes.join(', ')}` : '✓ Prête à lancer'}</span>
              <button onClick={() => copier(c)} style={{ ...S.puce(true), background: copiée === c.id ? '#2e9e6b' : T.accent, borderColor: copiée === c.id ? '#2e9e6b' : T.accent }}>{copiée === c.id ? '✓ Copiée' : '📋 Copier'}</button>
            </div>
          </div>
        )
      })}
    </>
  )
}

export default function OutilsDevops() {
  const { espace: espaceParam } = useParams()
  const foyer = FOYERS[foyerDeLEspace(espaceParam || 'perso')]
  const espace = espaceParam || `${foyer.préfixe}perso`
  const T = useTheme()
  const S = useStyles(T)
  const { mode, basculer } = useThemeMode()
  const config = useMemo(() => ({ id: espace, stockage: `react-blocs-commandes-${espace}`, chemin: `react-blocks/src/data/commandes-${espace}.json`, données: {} }), [espace])
  const { data, setData, token, statut, erreur, connecter, déconnecter } = useDonnéesSynchronisées(config, compléterCommandes)
  const [onglet, setOnglet] = useState(() => { try { return localStorage.getItem('react-blocs-outils-onglet') || 'outils' } catch { return 'outils' } })
  const [paramsUrl] = useSearchParams()
  const outilUrl = paramsUrl.get('outil')
  const [outil, setOutil] = useState(() => (OUTILS.some(([id]) => id === outilUrl) ? outilUrl : 'k8s'))
  // ?outil=… dans l'adresse (lien de tfpv serve) : choisit l'outil, même page ouverte.
  const [outilUrlVu, setOutilUrlVu] = useState(outilUrl)
  // exemple guidé chargé : { id de l'outil, n } (n change à chaque chargement pour réinitialiser l'outil)
  const [chargé, setChargé] = useState({ id: null, n: 0 })
  const zoneOutil = useRef(null)
  const chargerExemple = () => { setChargé(c => ({ id: outil, n: c.n + 1 })); setTimeout(() => zoneOutil.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60) }
  const barreOutils = useRef(null)
  // L'outil choisi reste visible dans la barre (téléphone : barre défilante).
  useEffect(() => {
    const actif = barreOutils.current?.querySelector('[aria-selected="true"]')
    const barre = barreOutils.current
    if (actif && barre) barre.scrollLeft = Math.max(0, actif.offsetLeft - barre.offsetLeft - 16)
  }, [outil, onglet])
  if (outilUrl !== outilUrlVu) {
    setOutilUrlVu(outilUrl)
    if (OUTILS.some(([id]) => id === outilUrl)) setOutil(outilUrl)
  }
  const choisirOnglet = o => { setOnglet(o); try { localStorage.setItem('react-blocs-outils-onglet', o) } catch { /* ignore */ } }
  const Outil = { k8s: OutilK8s, helm: OutilHelm, tfplan: OutilTerraform, tfpv: OutilTfpv, query: OutilQuery, iam: OutilIam, docker: OutilDocker, gitlab: OutilGitlab, analyse: OutilAnalyse, logs: OutilLogs, dns: OutilDns, cidr: OutilCidr, cron: OutilCron, chmod: OutilChmod, base64: OutilBase64, jwt: OutilJwt, temps: OutilTemps, json: OutilJson }[outil]
  return (
    <div style={{ background: T.bg, minHeight: '100dvh', padding: '20px 16px 60px', color: T.text }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <Link to={foyer.accueil} style={{ display: 'flex', alignItems: 'center', gap: 6, color: T.textMuted, fontSize: 13, fontFamily: grotesk, minHeight: 36 }}><Icon nom="fleche" taille={13} style={{ transform: 'rotate(180deg)' }} /> Accueil</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', background: T.surface, border: `1px solid ${T.border}`, borderRadius: 9, padding: 3 }}>
              {['perso', 'pro'].map(t => { const e = `${foyer.préfixe}${t}`; return <Link key={t} to={`/outils/${e}`} style={{ fontSize: 12, fontFamily: grotesk, fontWeight: 600, padding: '7px 12px', borderRadius: 6, background: e === espace ? T.accent : 'transparent', color: e === espace ? T.accentText : T.textMuted }}>{t === 'perso' ? 'Perso' : 'Pro'}</Link> })}
            </div>
            <BoutonIcone icon={mode === 'sombre' ? 'soleil' : 'lune'} title={mode === 'sombre' ? 'Thème clair' : 'Thème sombre'} onClick={basculer} />
          </div>
        </div>
        <h1 style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: 32, margin: '0 0 12px', lineHeight: 1.1 }}>🧰 Outils DevOps</h1>
        <div role="tablist" style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
          {[['outils', '🧰 Boîte à outils'], ['commandes', `⌨️ Commandes (${data.commandes.length})`], ['entrainement', '🎓 S\'entraîner'], ['telecharger', '📦 Télécharger']].map(([id, nom]) => <button key={id} role="tab" aria-selected={onglet === id} onClick={() => choisirOnglet(id)} style={{ ...S.puce(onglet === id), minHeight: 44, fontSize: 14.5 }}>{nom}</button>)}
        </div>
        {onglet === 'outils' && (
          <>
            <div ref={barreOutils} role="tablist" aria-label="Outil" style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 6, marginBottom: 10 }}>
              {OUTILS.map(([id, nom]) => <button key={id} role="tab" aria-selected={outil === id} onClick={() => setOutil(id)} style={{ ...S.puce(outil === id), flexShrink: 0 }}>{nom}</button>)}
            </div>
            <GuideOutil key={outil} id={outil} guide={GUIDES[outil]} T={T} S={S} onCharger={chargerExemple} />
            <div ref={zoneOutil} style={{ scrollMarginTop: 12 }}><Outil key={`${outil}-${chargé.id === outil ? chargé.n : 0}`} T={T} S={S} exemple={chargé.id === outil ? GUIDES[outil]?.valeurs : null} /></div>
          </>
        )}
        {onglet === 'entrainement' && (
          <>
            <GuideOutil id="entrainement" guide={GUIDES.entrainement} T={T} S={S} />
            <Suspense fallback={<div style={S.carte}>Chargement…</div>}><Entrainement T={T} S={S} espace={espace} /></Suspense>
          </>
        )}
        {onglet === 'telecharger' && <Suspense fallback={<div style={S.carte}>Chargement…</div>}><Telechargements T={T} S={S} /></Suspense>}
        {onglet === 'commandes' && (
          <>
            <PanneauSync statut={statut} erreur={erreur} token={token} connecter={connecter} déconnecter={déconnecter} nomFichier={`commandes-${espace}.json`} marginBottom="12px" />
            <GuideOutil id="commandes" guide={GUIDES.commandes} T={T} S={S} />
            <Commandes T={T} S={S} data={data} setData={setData} />
          </>
        )}
      </div>
    </div>
  )
}

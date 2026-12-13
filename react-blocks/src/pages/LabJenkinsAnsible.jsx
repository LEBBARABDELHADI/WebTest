// Lab Jenkins + Ansible : un lab complet à lancer sur sa machine (Docker), étape par étape. Les fichiers sont dans
// react-blocks/labs/jenkins-ansible/ (zip créé à la construction du site) ; les sorties et captures du guide viennent
// d'un vrai passage du lab. La progression reste dans ce navigateur.
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon'
import BlocCode from '../components/BlocCode'
import CommandeColoree from '../components/devops/CommandeColoree'
import { BoutonIcone } from '../components/UI'
import { grotesk, serif, useTheme, useThemeMode } from '../lib/theme'
import { FOYERS, foyerDeLEspace } from '../lib/foyers'
import { LAB, ÉTAPES, DÉPANNAGE, ALLER_PLUS_LOIN } from '../lib/labs/jenkinsAnsible'

const CLÉ = 'react-blocs-lab-jenkins-ansible'
const ROUGE = '#d24939'
const BASE = import.meta.env.BASE_URL
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
const OÙ = { machine: ['💻', 'Sur ta machine, dans le dossier du lab'], agent: ['🐳', 'Dans l\'agent (docker compose exec -u jenkins agent bash)'], infra: ['📂', 'Sur ta machine, dans le dossier infra/'], navigateur: ['🌐', 'Dans ton navigateur'] }
// Les fichiers du lab, lus à la demande (explorateur en bas de page). Les exclusions suivent celles du zip
// (outils/labs/generer.mjs) : rien de ce que le lab génère ne doit entrer dans le site.
const FICHIERS = import.meta.glob(['/labs/jenkins-ansible/**/*', '!**/secrets/**', '!**/.env', '!**/infra/known_hosts', '!**/infra/group_vars/all/vault.yml', '!**/certs/*.crt', '!**/certs/*.pem'], { query: '?raw', import: 'default' })
const lireProgrès = () => { try { return JSON.parse(localStorage.getItem(CLÉ) || '{}') } catch { return {} } }

// Couleurs d'une sortie de terminal : celles d'Ansible et de Jenkins.
function couleur(l) {
  const r = l.match(/^\S+\s*:\s*ok=\d+\s+changed=(\d+)\s+unreachable=(\d+)\s+failed=(\d+)/)
  if (r) return +r[2] || +r[3] ? '#fca5a5' : +r[1] ? '#fcd34d' : '#86efac'
  if (/^(#|…)/.test(l)) return '#64748b'
  if (/^(changed: |.* \| CHANGED)/.test(l)) return '#fcd34d'
  if (/^(ok: |.* \| SUCCESS|✅|Finished: SUCCESS|Agent successfully|.*matches key)/.test(l)) return '#86efac'
  if (/^skipping: /.test(l)) return '#67e8f9'
  if (/^(fatal: |\[ERROR\]|.*UNREACHABLE!|Finished: FAILURE|Échec)/.test(l)) return '#fca5a5'
  if (/^\+ \S/.test(l)) return '#7dd3fc' // trace du shell : + commande
  if (/^-(?!--)/.test(l)) return '#fca5a5' // diff : ligne retirée
  if (/^\+(?!\+\+)/.test(l)) return '#86efac' // diff : ligne ajoutée
  if (/^(TASK|PLAY|RUNNING HANDLER) |^Déployer|^Approved|^Validé/.test(l)) return '#f1f5f9'
  return '#cbd5e1'
}
const langageDe = chemin => (/\.ya?ml$/.test(chemin) ? 'yaml' : /Jenkinsfile$/.test(chemin) ? 'groovy' : /(Dockerfile|\.sh)$/.test(chemin) ? 'bash' : /index\.html\.j2$/.test(chemin) ? 'html' : 'texte')

export default function LabJenkinsAnsible() {
  const { espace } = useParams()
  const foyer = FOYERS[foyerDeLEspace(espace)]
  const T = useTheme()
  const { mode, basculer } = useThemeMode()
  const [progrès, setProgrès] = useState(lireProgrès)
  const faites = ÉTAPES.filter(e => progrès[e.id]).length
  const [ouverte, setOuverte] = useState(() => (ÉTAPES.find(e => !lireProgrès()[e.id]) ?? ÉTAPES[0]).id)
  const marquer = id => setProgrès(p => {
    const n = { ...p, [id]: p[id] ? undefined : new Date().toISOString().slice(0, 10) }
    try { localStorage.setItem(CLÉ, JSON.stringify(n)) } catch { /* stockage indisponible */ }
    return n
  })
  const terminer = id => {
    if (!progrès[id]) marquer(id)
    const i = ÉTAPES.findIndex(e => e.id === id)
    const suivante = ÉTAPES[i + 1]
    if (suivante) { setOuverte(suivante.id); setTimeout(() => document.getElementById(`etape-${suivante.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60) }
  }
  const durée = ÉTAPES.reduce((n, e) => n + e.durée, 0)
  const S = {
    carte: { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 16, marginBottom: 14 },
    titre: { fontFamily: grotesk, fontSize: 11.5, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: T.textMuted, margin: '0 0 10px' },
    bouton: (plein = false) => ({ minHeight: 44, padding: '0 16px', borderRadius: 12, border: `1px solid ${plein ? T.accent : T.border}`, background: plein ? T.accent : T.surface, color: plein ? T.accentText : T.text, fontFamily: grotesk, fontWeight: 700, fontSize: 14.5, cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }),
  }
  const autre = espace.endsWith('pro') ? espace.replace(/pro$/, 'perso') : espace.replace(/perso$/, 'pro')

  return (
    <div style={{ background: T.bg, minHeight: '100dvh', color: T.text, padding: 'max(18px, env(safe-area-inset-top)) 16px 70px', overflowWrap: 'anywhere' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
          <Link to={foyer.accueil} style={{ display: 'flex', alignItems: 'center', gap: 6, color: T.textMuted, fontSize: 13, fontFamily: grotesk, minHeight: 36, textDecoration: 'none' }}><Icon nom="fleche" taille={13} style={{ transform: 'rotate(180deg)' }} /> Accueil</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex', background: T.surface, border: `1px solid ${T.border}`, borderRadius: 9, padding: 3 }}>
              {[espace.endsWith('pro') ? autre : espace, espace.endsWith('pro') ? espace : autre].map(e => (
                <Link key={e} to={`/lab-jenkins-ansible/${e}`} style={{ fontSize: 12, fontFamily: grotesk, fontWeight: 600, padding: '7px 12px', borderRadius: 6, textDecoration: 'none', background: e === espace ? T.accent : 'transparent', color: e === espace ? T.accentText : T.textMuted }}>{e.endsWith('pro') ? 'Pro' : 'Perso'}</Link>
              ))}
            </div>
            <BoutonIcone icon={mode === 'sombre' ? 'soleil' : 'lune'} title={mode === 'sombre' ? 'Thème clair' : 'Thème sombre'} onClick={basculer} />
          </div>
        </div>

        <h1 style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(28px, 6vw, 38px)', margin: '0 0 4px', lineHeight: 1.1 }}>🧪 Lab Jenkins + Ansible</h1>
        <p style={{ color: T.textMuted, fontSize: 14.5, margin: '0 0 12px', lineHeight: 1.55 }}>Un lab complet sur ta machine : un Jenkins configuré par du code, un agent avec Ansible, un serveur Git et quatre serveurs. Tu pousses une modification, le pipeline la vérifie, la déploie en préproduction, attend ta validation, puis met la production à jour sans coupure.</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div style={{ flex: 1, height: 8, borderRadius: 4, background: T.surface2 ?? T.surface }} role="progressbar" aria-valuenow={faites} aria-valuemin={0} aria-valuemax={ÉTAPES.length} aria-label="Étapes faites"><div style={{ width: `${(faites / ÉTAPES.length) * 100}%`, height: '100%', borderRadius: 4, background: ROUGE, transition: 'width .4s' }} /></div>
          <span style={{ fontFamily: grotesk, fontWeight: 800, fontSize: 13 }}>{faites}/{ÉTAPES.length} étapes · ≈ {Math.round(durée / 10) * 10} min</span>
        </div>

        <section style={S.carte} aria-labelledby="t-lab">
          <h2 id="t-lab" style={S.titre}>Le lab</h2>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 12 }}>
            <a href={`${BASE}${LAB.zip}`} download style={S.bouton(true)}>⬇️ Télécharger le lab (.zip, 23 Ko)</a>
            <a href="#fichiers" style={S.bouton(false)}>📂 Voir les fichiers</a>
          </div>
          <p style={{ margin: '0 0 10px', fontSize: 14, lineHeight: 1.55, padding: '8px 12px', borderRadius: 10, borderLeft: '4px solid #2e9e6b', background: '#2e9e6b14' }}>
            <strong>Testé en vrai le {LAB.testéLe}</strong> : le lab a été joué deux fois de bout en bout, la seconde à partir de ce zip et dans l'ordre du guide. Les sorties et les captures viennent de ces passages ; chez toi, seuls les mots de passe, les heures et les numéros changent.
          </p>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
            {LAB.versions.map(([n, v]) => <span key={n} style={{ fontSize: 12.5, fontFamily: grotesk, padding: '4px 10px', borderRadius: 999, border: `1px solid ${T.border}`, background: T.surface2 ?? T.bg }}><b>{n}</b> {v}</span>)}
          </div>
          <Architecture T={T} />
          <p style={{ margin: '12px 0 0', fontSize: 13.5, color: T.textMuted, lineHeight: 1.55 }}>Il te faut Docker avec Compose v2, git, bash, curl et ssh-keygen ; environ 2 Go de mémoire libre et 4 Go de disque. Sous Windows, dans WSL 2.</p>
        </section>

        <h2 style={{ ...S.titre, margin: '18px 0 10px' }}>Les étapes</h2>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 10 }}>
          {ÉTAPES.map((e, k) => <Étape key={e.id} e={e} k={k} T={T} S={S} ouverte={ouverte === e.id} faite={!!progrès[e.id]} basculer={() => setOuverte(o => (o === e.id ? null : e.id))} marquer={() => marquer(e.id)} terminer={() => terminer(e.id)} />)}
        </ol>

        <section style={{ ...S.carte, marginTop: 18 }} aria-labelledby="t-depannage">
          <h2 id="t-depannage" style={S.titre}>🆘 Dépannage</h2>
          <dl style={{ margin: 0, display: 'grid', gap: 10 }}>
            {DÉPANNAGE.map(([q, r]) => (
              <div key={q}>
                <dt style={{ fontWeight: 700, fontSize: 14.5, lineHeight: 1.45 }}>{q}</dt>
                <dd style={{ margin: '2px 0 0', fontSize: 14, color: T.textMuted, lineHeight: 1.55 }}>{r}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section style={S.carte} aria-labelledby="t-plus-loin">
          <h2 id="t-plus-loin" style={S.titre}>🚀 Pour aller plus loin</h2>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8, fontSize: 14.5, lineHeight: 1.55 }}>
            {ALLER_PLUS_LOIN.map(([t, d]) => <li key={t}><strong>{t}.</strong> {d}</li>)}
          </ul>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
            <Link to={`/ansible/${espace}?etape=video`} style={S.bouton(false)}>🎬 Vidéo Learning Ansible</Link>
            <Link to={`/jenkins/${espace}?vue=m10`} style={S.bouton(false)}>📘 Learning Jenkins, module 10</Link>
          </div>
        </section>

        <Explorateur T={T} S={S} />
      </div>
    </div>
  )
}

function Architecture({ T }) {
  const boîte = (icône, nom, détail, c) => (
    <div style={{ flex: '1 1 140px', padding: '8px 10px', borderRadius: 12, border: `2px solid ${c}`, background: `${c}14`, textAlign: 'center' }}>
      <div style={{ fontFamily: grotesk, fontWeight: 800, fontSize: 14 }}>{icône} {nom}</div>
      <div style={{ fontSize: 12, color: T.textMuted, lineHeight: 1.35 }}>{détail}</div>
    </div>
  )
  const flèche = t => <div style={{ textAlign: 'center', fontSize: 12, color: T.textMuted, lineHeight: 1.3, padding: '2px 0' }}>↓ {t}</div>
  return (
    <div role="img" aria-label="Architecture du lab : git push vers Gitea, Jenkins lit Gitea, l'agent lance Ansible en SSH vers la préproduction et la production" style={{ display: 'grid', gap: 2 }}>
      {boîte('👩‍💻', 'Toi', 'tu modifies infra/ et tu fais git push', '#64748b')}
      {flèche('git push')}
      {boîte('🍵', 'Gitea · :3000', 'le dépôt lab/infra', '#609926')}
      {flèche('Jenkins regarde Git toutes les 2 minutes')}
      {boîte('🤵', 'Jenkins · :8080', 'le contrôleur, 0 exécuteur, configuré par casc.yaml', ROUGE)}
      {flèche('SSH, clé de l\'agent épinglée')}
      {boîte('🛠️', 'Agent', 'Ansible 2.22, ansible-lint, git, curl', '#2563eb')}
      {flèche('SSH vers l\'utilisateur deploy, empreintes dans known_hosts')}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {boîte('🟧', 'stg-web1 · :8001', 'la préproduction', '#d97706')}
        {boîte('🟩', 'lb1 · :8000', 'la production : web1 et web2, un serveur à la fois', '#16a34a')}
      </div>
    </div>
  )
}

function Étape({ e, k, T, S, ouverte, faite, basculer, marquer, terminer }) {
  return (
    <li id={`etape-${e.id}`} style={{ ...S.carte, marginBottom: 0, padding: 0, borderLeft: `4px solid ${faite ? '#2e9e6b' : ROUGE}`, scrollMarginTop: 12 }}>
      <button type="button" onClick={basculer} aria-expanded={ouverte} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '14px 16px', border: 'none', background: 'transparent', color: T.text, cursor: 'pointer', textAlign: 'left' }}>
        <span style={{ flex: '0 0 32px', height: 32, borderRadius: 16, background: faite ? '#2e9e6b' : T.accent, color: faite ? '#fff' : T.accentText, fontFamily: grotesk, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{faite ? '✓' : k}</span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: grotesk, fontWeight: 800, fontSize: 16 }}>{e.titre}</span>
          <span style={{ display: 'block', fontSize: 13, color: T.textMuted, lineHeight: 1.45 }}>{e.but} · ⏱️ {e.durée} min</span>
        </span>
        <span aria-hidden="true" style={{ color: T.textMuted, transform: ouverte ? 'rotate(90deg)' : 'none', transition: 'transform .2s' }}>›</span>
      </button>
      {ouverte && (
        <div style={{ padding: '0 16px 16px' }}>
          {e.texte?.map(p => <p key={p} style={{ margin: '0 0 10px', fontSize: 14.5, lineHeight: 1.6 }}>{p}</p>)}
          {e.commandes?.map(c => <Commande key={c.code} c={c} T={T} />)}
          {e.sortie && (
            <div style={{ margin: '12px 0' }}>
              <p style={{ ...S.titre, margin: '0 0 6px' }}>Ce que tu dois voir</p>
              <pre style={{ margin: 0, padding: '10px 12px', borderRadius: 10, background: '#05070b', border: '1px solid #1f2433', fontFamily: MONO, fontSize: 12, lineHeight: 1.5, whiteSpace: 'pre-wrap', wordBreak: 'break-word', maxHeight: 360, overflow: 'auto' }}>
                {e.sortie.split('\n').map((l, i) => <div key={i} style={{ color: couleur(l) }}>{l || ' '}</div>)}
              </pre>
              {e.noteSortie && <p style={{ margin: '6px 0 0', fontSize: 12.5, color: T.textMuted }}>{e.noteSortie}</p>}
            </div>
          )}
          {e.captures?.map(([fichier, légende]) => (
            <figure key={fichier} style={{ margin: '12px 0' }}>
              <a href={`${BASE}${LAB.captures}${fichier}`} target="_blank" rel="noreferrer"><img src={`${BASE}${LAB.captures}${fichier}`} alt={légende} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 10, border: `1px solid ${T.border}`, display: 'block' }} /></a>
              <figcaption style={{ fontSize: 12.5, color: T.textMuted, marginTop: 4 }}>📸 Capture réelle · {légende}</figcaption>
            </figure>
          ))}
          {e.ok && <p style={{ margin: '12px 0 0', fontSize: 14, lineHeight: 1.55, padding: '8px 12px', borderRadius: 10, background: '#2e9e6b18', borderLeft: '4px solid #2e9e6b' }}><strong>✅ C'est bon si</strong> : {e.ok}</p>}
          {e.pièges?.length > 0 && (
            <details style={{ marginTop: 10 }}>
              <summary style={{ cursor: 'pointer', fontFamily: grotesk, fontWeight: 800, fontSize: 14 }}>🆘 Si ça ne marche pas ({e.pièges.length})</summary>
              <ul style={{ margin: '8px 0 0', paddingLeft: 20, display: 'grid', gap: 6, fontSize: 14, lineHeight: 1.5 }}>
                {e.pièges.map(([q, r]) => <li key={q}><strong>{q}</strong> : {r}</li>)}
              </ul>
            </details>
          )}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
            <button type="button" onClick={terminer} style={S.bouton(!faite)}>{faite ? 'Étape suivante →' : '✓ Fait, étape suivante'}</button>
            {faite && <button type="button" onClick={marquer} style={S.bouton(false)}>Marquer comme non faite</button>}
          </div>
        </div>
      )}
    </li>
  )
}

function Commande({ c, T }) {
  const [copié, setCopié] = useState(false)
  const [icône, où] = OÙ[c.où]
  const copier = () => {
    navigator.clipboard?.writeText(c.code.replace(/^#.*\n/gm, '')).then(() => { setCopié(true); setTimeout(() => setCopié(false), 1500) }, () => {})
  }
  return (
    <div style={{ margin: '10px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
        <span style={{ fontSize: 12.5, color: T.textMuted, fontFamily: grotesk, fontWeight: 700 }}>{icône} {où}</span>
        {c.où !== 'navigateur' && <button type="button" onClick={copier} style={{ padding: '4px 10px', borderRadius: 8, fontSize: 12, cursor: 'pointer', fontFamily: grotesk, fontWeight: 700, background: copié ? '#4ade8033' : T.surface, color: copié ? '#16a34a' : T.text, border: `1px solid ${copié ? '#4ade80' : T.border}` }}>{copié ? '✓ Copié' : '📋 Copier'}</button>}
      </div>
      {c.où === 'navigateur'
        // texte brut : la coloration « texte » prendrait le // d'une adresse pour un commentaire
        ? <pre style={{ margin: 0, padding: '8px 10px', borderRadius: 8, background: '#0d0f14', border: '1px solid #1f2433', color: '#e2e8f0', fontFamily: MONO, fontSize: 12.5, lineHeight: 1.5, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{c.code}</pre>
        : <CommandeColoree code={c.code} langage="bash" taille={12.5} />}
    </div>
  )
}

function Explorateur({ T, S }) {
  const chemins = useMemo(() => Object.keys(FICHIERS).sort(), [])
  const [choisi, setChoisi] = useState(null)
  const [contenu, setContenu] = useState('')
  const ouvrir = chemin => {
    if (choisi === chemin) { setChoisi(null); return }
    setChoisi(chemin); setContenu('⏳ Chargement…')
    FICHIERS[chemin]().then(setContenu, () => setContenu('Fichier illisible.'))
  }
  const court = c => c.replace('/labs/jenkins-ansible/', '')
  return (
    <section id="fichiers" style={{ ...S.carte, scrollMarginTop: 12 }} aria-labelledby="t-fichiers">
      <h2 id="t-fichiers" style={S.titre}>📂 Les fichiers du lab</h2>
      <p style={{ margin: '0 0 10px', fontSize: 14, color: T.textMuted, lineHeight: 1.5 }}>Touche un fichier pour le lire (les fichiers cachés .gitignore et .dockerignore sont dans le zip).</p>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 2 }}>
        {chemins.map(c => (
          <li key={c}>
            <button type="button" onClick={() => ouvrir(c)} aria-expanded={choisi === c} style={{ width: '100%', textAlign: 'left', padding: '7px 8px', borderRadius: 8, border: 'none', cursor: 'pointer', background: choisi === c ? (T.surface2 ?? T.bg) : 'transparent', color: T.text, fontFamily: MONO, fontSize: 13 }}>
              {choisi === c ? '▾' : '▸'} {court(c)}
            </button>
            {choisi === c && <div style={{ margin: '4px 0 10px' }}><BlocCode code={contenu} langage={langageDe(c)} taille={12} /></div>}
          </li>
        ))}
      </ul>
    </section>
  )
}

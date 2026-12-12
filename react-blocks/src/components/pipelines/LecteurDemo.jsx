// Lecteur « vidéo » des démos et des vidéos complètes des formations (Pipelines CI/CD, Jenkins Basics,
// Learning Jenkins) : un écran Jenkins / GitLab / terminal / éditeur / schéma / supervision simulé, animé par un
// scénario. Lecture, pause, avance, vitesse, chapitres et sommaire, sous-titres, voix off (synthèse vocale du
// navigateur, la lecture attend la fin de chaque phrase), reprise là où on s'était arrêté et plein écran.
// Ce n'est pas une capture réelle.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { grotesk } from '../../lib/theme'
import { DEMOS } from '../../lib/pipelines/demos'
import { compiler, étatÀ, minSec, prochainDit, durDit } from '../../lib/pipelines/demoMoteur'
import { colorerCode, COULEURS_CODE } from '../../lib/coloration'

const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
const OUTILS = { jenkins: ['🤵', 'Jenkins', '#d24939'], gitlab: ['🦊', 'GitLab', '#fc6d26'], terminal: ['⌨️', 'Terminal', '#4ade80'], fichier: ['📝', 'Éditeur', '#82aaff'], tableau: ['🤵', 'Jenkins', '#d24939'], notes: ['💡', 'Explication', '#f0a839'], schéma: ['🧭', 'Schéma', '#a78bfa'], graphe: ['📈', 'Supervision', '#38bdf8'] }
// Textes visibles selon la langue de la formation
const TEXTES = {
  fr: { lecture: '▶ Appuie sur lecture', éditeur: 'Éditeur', explication: 'Explication', schéma: 'Schéma', supervision: 'Supervision', statuts: {}, reprendre: 'Reprendre à', àToi: '🤔 À toi de jouer', réponse: 'Réponse', sommaire: 'Sommaire', prod: 'PROD' },
  en: { lecture: '▶ Press play', éditeur: 'Editor', explication: 'Explanation', schéma: 'Diagram', supervision: 'Monitoring', statuts: { 'EN COURS': 'RUNNING', 'EN PAUSE': 'PAUSED', BLOQUÉ: 'BLOCKED' }, reprendre: 'Resume at', àToi: '🤔 Your turn', réponse: 'Answer', sommaire: 'Contents', prod: 'PROD' },
}
const ÉTATS = { attente: ['○', '#3a4150', '#8a94ad'], cours: ['◌', '#2563eb', '#bfdbfe'], ok: ['✓', '#16a34a', '#bbf7d0'], ko: ['✕', '#dc2626', '#fecaca'], ignoré: ['⤼', '#2a2f3a', '#6b7280'], pause: ['⏸', '#d97706', '#fde68a'], instable: ['!', '#ca8a04', '#fde68a'] }
const STATUTS = { RUNNING: '#2563eb', PAUSED: '#d97706', BLOCKED: '#d97706', ABORTED: '#64748b', SUCCESS: '#16a34a', FAILURE: '#dc2626', 'EN COURS': '#2563eb', 'EN PAUSE': '#d97706', BLOQUÉ: '#d97706', UNSTABLE: '#ca8a04' }
const VITESSES = [1, 1.25, 1.5, 2]
// Couleurs d'Ansible : changed en jaune, ok en vert, skipping en cyan, fatal / UNREACHABLE en rouge ; la ligne du
// PLAY RECAP prend la couleur de son pire résultat ; « +ligne » / « -ligne » d'un --diff en vert / rouge.
function couleurAnsible(l) {
  const r = l.match(/^\S+\s*:\s*ok=\d+\s+changed=(\d+)\s+unreachable=(\d+)\s+failed=(\d+)/)
  if (r) return +r[2] || +r[3] ? '#fca5a5' : +r[1] ? '#fcd34d' : '#86efac'
  if (/^(changed: |.* \| CHANGED)/.test(l)) return '#fcd34d'
  if (/^(ok: |.* \| SUCCESS)/.test(l)) return '#86efac'
  if (/^skipping: /.test(l)) return '#67e8f9'
  if (/^(fatal: |.*UNREACHABLE!|ERROR! )/.test(l)) return '#fca5a5'
  if (/^(PLAY|TASK|RUNNING HANDLER) \[|^PLAY RECAP/.test(l)) return '#f1f5f9'
  if (/^(\+\+\+|---) /.test(l)) return '#94a3b8'
  if (/^\+[^+ ]/.test(l)) return '#86efac'
  if (/^-[^- ]/.test(l)) return '#fca5a5'
  return null
}
const couleurLigne = l => couleurAnsible(l) ?? (/ERROR|FAILURE|failed|Failed|❌|exit code [1-9]|CRITICAL: [1-9]|HIGH: [1-9]|FATAL|OOMKilled|CrashLoopBackOff|refused|denied|No space left|Exception/.test(l) ? '#fca5a5' : /SUCCESS|succeeded|Succeeded|Approved|successfully|Passed|'OK'|Total: 0|✅|healthy|Healthy|rolled back|Running/.test(l) ? '#86efac' : /^(\+|\$)/.test(l.replace(/^\d\d:\d\d:\d\d\s+/, '')) ? '#7dd3fc' : /^\[Pipeline\]|^Running with|^Using Docker|^Getting source|^Checking out|^Cleaning up/.test(l.replace(/^\d\d:\d\d:\d\d\s+/, '')) ? '#64748b' : /WARN|Warning|skipped|Pending|Waiting/.test(l) ? '#fcd34d' : '#e2e8f0')

// Ce que la synthèse vocale lit mal : sigles, noms de fichiers, flèches (le sous-titre, lui, reste inchangé).
const PRONONCIATION = {
  fr: [[/CI\/CD/g, 'C I C D'], [/\bCI\b/g, 'C I'], [/\bCD\b/g, 'C D'], [/Jenkinsfile/g, 'Jenkins file'], [/kubectl/g, 'kube control'], [/\bYAML\b/g, 'yamel'], [/JCasC/g, 'configuration as code'], [/JENKINS_HOME/g, 'Jenkins home'], [/\bSCM\b/g, 'S C M'], [/\bJUnit\b/g, 'J unit'], [/\bURL\b/g, 'U R L'], [/\bnpm\b/g, 'N P M'], [/\bMR\b/g, 'merge request'], [/\bPR\b/g, 'pull request'], [/5xx/g, 'cinq cents'], [/→/g, ', puis '], [/[`*_]/g, ' '], [/\.gitlab-ci\.yml/g, 'gitlab C I point yamel'], [/\bk8s\b/gi, 'kubernetes'], [/\bRBAC\b/g, 'R back'], [/\bSSH\b/g, 'S S H'], [/\bJVM\b/g, 'J V M'], [/\bAPI\b/g, 'A P I'], [/\bOOM\b/g, 'out of memory'], [/\bnginx\b/gi, 'engine X'], [/Jinja ?2?/g, 'Jinja'], [/\bsudo\b/g, 'soudou'], [/\bJSON\b/g, 'jayzone'], [/\bINI\b/g, 'I N I']],
  en: [[/Jenkinsfile/g, 'Jenkins file'], [/kubectl/g, 'kube control'], [/JCasC/g, 'configuration as code'], [/→/g, ', then '], [/[`*_]/g, ' ']],
}
const prononcer = (texte, langue) => (PRONONCIATION[langue] || []).reduce((t, [re, r]) => t.replace(re, r), texte)

const CLÉ_POSITION = id => `react-blocs-video-position-${id}`
const lirePosition = id => { if (!id) return 0; try { return Number(localStorage.getItem(CLÉ_POSITION(id))) || 0 } catch { return 0 } }
const écrirePosition = (id, t) => { if (!id) return; try { if (t > 0) localStorage.setItem(CLÉ_POSITION(id), String(Math.round(t))); else localStorage.removeItem(CLÉ_POSITION(id)) } catch { /* stockage indisponible */ } }

const ANIMS = `@keyframes demo-pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(37,99,235,.55) } 50% { box-shadow: 0 0 0 6px rgba(37,99,235,0) } }
@keyframes demo-clignote { 50% { opacity: 0 } }
@keyframes demo-entree { from { opacity: 0; transform: translateY(8px) scale(.98) } to { opacity: 1; transform: none } }
@keyframes demo-alarme { 0%,100% { box-shadow: 0 0 0 0 rgba(220,38,38,.7) } 50% { box-shadow: 0 0 0 10px rgba(220,38,38,0) } }`

function Popup({ p }) {
  const sombre = p.type === 'alerte' || p.type === 'incident'
  const erreur = p.erreur || p.lignes?.some(l => l.includes('❌'))
  const accent = { validation: '#d24939', paramètres: '#d24939', manuel: '#fc6d26', slack: '#4a154b', sonar: erreur ? '#dc2626' : '#16a34a', rapport: erreur ? '#dc2626' : '#16a34a', alerte: '#d97706', incident: '#dc2626' }[p.type] || '#2563eb'
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(5,7,12,.55)', padding: 12, zIndex: 3 }}>
      <div style={{ width: 'min(92%, 440px)', background: p.type === 'incident' ? '#1f0d0d' : sombre ? '#1f1a10' : '#fff', color: p.type === 'incident' ? '#fecaca' : sombre ? '#fde68a' : '#111827', borderRadius: 12, borderTop: `5px solid ${accent}`, padding: '12px 14px', boxShadow: '0 12px 40px rgba(0,0,0,.5)', animation: p.type === 'incident' ? 'demo-entree .25s ease-out, demo-alarme 1.4s 3' : 'demo-entree .25s ease-out' }}>
        <p style={{ margin: '0 0 8px', fontFamily: grotesk, fontWeight: 900, fontSize: 15, color: p.type === 'slack' ? '#4a154b' : p.type === 'incident' ? '#f87171' : undefined }}>{p.type === 'slack' ? `💬 Slack · ${p.titre}` : p.titre}</p>
        {p.lignes?.map((l, k) => (
          <p key={k} style={{ margin: '4px 0', fontSize: sombre || p.type === 'rapport' ? 12.5 : 13.5, fontFamily: sombre || p.type === 'rapport' || p.type === 'paramètres' ? MONO : 'inherit', lineHeight: 1.45, fontWeight: p.type === 'slack' && k === 0 ? 800 : p.type === 'sonar' && k === 0 ? 900 : 400, color: p.type === 'sonar' && k === 0 ? accent : undefined, wordBreak: 'break-word' }}>{l}</p>
        ))}
        {p.boutons && (
          <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            {p.boutons.map((b, k) => {
              const survolé = p.survol === k, cliqué = p.cliqué === k
              return (
                <span key={b} style={{ position: 'relative', padding: '7px 14px', borderRadius: 8, fontFamily: grotesk, fontWeight: 800, fontSize: 13, background: k === 0 ? (cliqué ? '#1e3a8a' : '#2563eb') : '#e5e7eb', color: k === 0 ? '#fff' : '#111827', outline: survolé ? '3px solid #93c5fd' : 'none', transform: cliqué ? 'scale(.95)' : 'none', transition: 'all .15s' }}>
                  {b}
                  {survolé && <span aria-hidden="true" style={{ position: 'absolute', right: -10, bottom: -16, fontSize: 22, transform: cliqué ? 'scale(.85)' : 'none', transition: 'transform .15s' }}>👆</span>}
                </span>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

function Question({ q, tx }) {
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(5,7,12,.7)', padding: 10, zIndex: 4 }}>
      <div style={{ width: 'min(94%, 460px)', background: '#0f172a', color: '#e2e8f0', borderRadius: 14, border: '1px solid #334155', borderTop: '5px solid #a78bfa', padding: '12px 14px', boxShadow: '0 12px 40px rgba(0,0,0,.6)', animation: 'demo-entree .25s ease-out' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span style={{ fontFamily: grotesk, fontWeight: 900, fontSize: 13, color: '#c4b5fd' }}>{tx.àToi}</span>
          {!q.révélée && <span style={{ fontFamily: grotesk, fontWeight: 900, fontSize: 13, color: '#fcd34d' }}>⏳ {q.reste}</span>}
        </div>
        <p style={{ margin: '0 0 8px', fontSize: 14.5, lineHeight: 1.4, fontWeight: 700 }}>{q.texte}</p>
        <div style={{ display: 'grid', gap: 5 }}>
          {q.choix.map((c, k) => {
            const bonne = q.révélée && k === q.bonne, fausse = q.révélée && k !== q.bonne
            return <div key={c} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '6px 9px', borderRadius: 9, fontSize: 13, lineHeight: 1.35, background: bonne ? '#14532d' : '#1e293b', border: `1px solid ${bonne ? '#22c55e' : '#334155'}`, opacity: fausse ? 0.5 : 1, transition: 'all .3s' }}><b style={{ fontFamily: grotesk, color: bonne ? '#86efac' : '#94a3b8' }}>{bonne ? '✓' : String.fromCharCode(65 + k)}</b><span>{c}</span></div>
          })}
        </div>
        {q.révélée && q.explication && <p style={{ margin: '8px 0 0', fontSize: 12.5, lineHeight: 1.45, color: '#cbd5e1', animation: 'demo-entree .3s ease-out' }}><b style={{ color: '#86efac' }}>{tx.réponse} :</b> {q.explication}</p>}
      </div>
    </div>
  )
}

// Code coloré avec numéros de ligne, lignes surlignées et diff (« + » ajouté, « - » retiré). Si le fichier est plus
// long que l'écran, on montre la zone surlignée ou les dernières lignes écrites.
function Code({ code, langage, diff, surlignées, visibles = 17 }) {
  const brutes = code.split('\n')
  const signes = diff ? brutes.map(l => (l.startsWith('+') ? '+' : l.startsWith('-') ? '-' : ' ')) : null
  const source = diff ? brutes.map(l => (/^[+\- ]/.test(l) ? l.slice(1) : l)).join('\n') : code
  const colorées = colorerCode(source, langage)
  const début = brutes.length <= visibles ? 0 : surlignées.length ? Math.max(0, Math.min(brutes.length - visibles, Math.min(...surlignées) - 4)) : Math.max(0, brutes.length - visibles)
  return (
    <pre style={{ margin: 0, height: '100%', boxSizing: 'border-box', padding: '6px 0', borderRadius: 8, background: '#0d0f14', border: '1px solid #1f2433', color: COULEURS_CODE.texte, fontFamily: MONO, fontSize: 11.5, lineHeight: 1.5, overflow: 'hidden', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
      <code>
        {début > 0 && <div style={{ paddingLeft: 34, color: '#475569' }}>⋯</div>}
        {colorées.slice(début, début + visibles + 2).map((l, j) => {
          const i = début + j, n = i + 1
          const signe = signes?.[i], marquée = surlignées.includes(n)
          const fond = signe === '+' ? 'rgba(34,197,94,.16)' : signe === '-' ? 'rgba(239,68,68,.16)' : marquée ? 'rgba(250,204,21,.13)' : 'transparent'
          const bord = signe === '+' ? '#22c55e' : signe === '-' ? '#ef4444' : marquée ? '#facc15' : 'transparent'
          return (
            <div key={i} style={{ display: 'flex', background: fond, borderLeft: `3px solid ${bord}`, transition: 'background .3s' }}>
              <span style={{ width: 28, flex: 'none', textAlign: 'right', paddingRight: 6, color: signe === '+' ? '#4ade80' : signe === '-' ? '#f87171' : '#475569', userSelect: 'none' }}>{signe && signe !== ' ' ? signe : n}</span>
              <span style={{ flex: 1, minWidth: 0, paddingRight: 8, textDecoration: signe === '-' ? 'line-through' : 'none', opacity: signe === '-' ? 0.75 : 1 }}>
                {l.length ? l.map((m, k) => <span key={k} style={{ color: COULEURS_CODE[m.type], fontStyle: m.type === 'commentaire' ? 'italic' : 'normal' }}>{m.texte}</span>) : ' '}
              </span>
            </div>
          )
        })}
      </code>
    </pre>
  )
}

function Graphe({ sc, courbe, repères }) {
  const L = 300, H = 140, m = { g: 6, d: 6, h: 10, b: 14 }
  const max = sc.max ?? Math.max(1, ...courbe) * 1.15
  const n = Math.max(sc.largeur ?? 60, courbe.length)
  const x = i => m.g + (i / Math.max(1, n - 1)) * (L - m.g - m.d)
  const y = v => H - m.b - (Math.min(v, max) / max) * (H - m.h - m.b)
  const chemin = courbe.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const dernier = courbe[courbe.length - 1] ?? 0
  const alerte = sc.seuil != null && (sc.basEstMauvais ? dernier < sc.seuil : dernier >= sc.seuil)   // ex. taux de réussite : trop bas = alerte
  return (
    <div style={{ flex: 1, minHeight: 0, padding: 10, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ fontSize: 12, color: '#94a3b8', fontFamily: grotesk, fontWeight: 700 }}>{sc.légende || sc.titre}</span>
        <span style={{ fontFamily: grotesk, fontWeight: 900, fontSize: 22, color: alerte ? '#f87171' : '#86efac', animation: alerte ? 'demo-clignote 1.2s steps(1) infinite' : 'none' }}>{Math.round(dernier * 10) / 10}{sc.unité ? ` ${sc.unité}` : ''}</span>
      </div>
      <svg viewBox={`0 0 ${L} ${H}`} preserveAspectRatio="none" style={{ flex: 1, minHeight: 0, width: '100%', marginTop: 4, background: '#05070b', border: '1px solid #1f2433', borderRadius: 8 }} aria-hidden="true">
        {[0.25, 0.5, 0.75].map(k => <line key={k} x1={m.g} x2={L - m.d} y1={y(max * k)} y2={y(max * k)} stroke="#1f2433" strokeWidth="0.6" />)}
        {sc.seuil != null && <><line x1={m.g} x2={L - m.d} y1={y(sc.seuil)} y2={y(sc.seuil)} stroke="#ef4444" strokeWidth="0.9" strokeDasharray="4 3" /><text x={L - m.d - 2} y={y(sc.seuil) - 3} fontSize="7" fill="#f87171" textAnchor="end">seuil {sc.seuil}{sc.unité ? ` ${sc.unité}` : ''}</text></>}
        {repères.map((r, k) => <g key={k}><line x1={x(r.i)} x2={x(r.i)} y1={m.h - 4} y2={H - m.b} stroke="#a78bfa" strokeWidth="0.8" strokeDasharray="2 2" /><text x={Math.min(L - 40, x(r.i) + 2)} y={m.h + 3 + (k % 3) * 9} fontSize="7" fill="#c4b5fd">{r.texte}</text></g>)}
        <path d={chemin} fill="none" stroke={alerte ? '#f87171' : '#38bdf8'} strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {courbe.length > 0 && <circle cx={x(courbe.length - 1)} cy={y(dernier)} r="2.4" fill={alerte ? '#ef4444' : '#38bdf8'} />}
      </svg>
    </div>
  )
}

function Schéma({ sc, actifs, marques }) {
  const COUL = { ok: '#16a34a', ko: '#dc2626', cours: '#2563eb', alerte: '#d97706' }
  return (
    <div style={{ flex: 1, minHeight: 0, padding: '10px 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '10px 4px', maxWidth: 620 }}>
        {sc.boîtes.map((b, k) => {
          const actif = actifs.includes(b.id), m = marques[b.id], c = COUL[m]
          return (
            <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {k > 0 && !b.seul && <span style={{ color: '#64748b', fontSize: 16, fontWeight: 900 }}>→</span>}
              <div style={{ minWidth: 70, maxWidth: 128, padding: '7px 8px', borderRadius: 10, textAlign: 'center', background: c ? `${c}2b` : actif ? '#1e3a8a' : '#151924', border: `2px solid ${c || (actif ? '#60a5fa' : '#2d3448')}`, transform: actif ? 'scale(1.06)' : 'none', transition: 'all .3s', animation: m === 'cours' ? 'demo-pulse 1.2s infinite' : m === 'ko' ? 'demo-alarme 1.4s infinite' : 'none', opacity: actifs.length && !actif && !m ? 0.55 : 1 }}>
                <div style={{ fontSize: 12.5, fontFamily: grotesk, fontWeight: 800, color: '#f1f5f9', lineHeight: 1.2 }}>{m === 'ok' ? '✓ ' : m === 'ko' ? '✕ ' : ''}{b.texte}</div>
                {b.sous && <div style={{ fontSize: 10.5, color: '#94a3b8', marginTop: 2, lineHeight: 1.25 }}>{b.sous}</div>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Notes({ sc, points }) {
  return (
    <div style={{ flex: 1, minHeight: 0, padding: '12px 14px', overflow: 'hidden' }}>
      {sc.sousTitre && <p style={{ margin: '0 0 8px', fontSize: 12.5, color: '#94a3b8' }}>{sc.sousTitre}</p>}
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 7 }}>
        {points.map((p, k) => (
          <li key={k} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 14, lineHeight: 1.4, color: '#e2e8f0', animation: 'demo-entree .35s ease-out' }}>
            {!/^\p{Extended_Pictographic}/u.test(p) && <span style={{ color: '#f0a839', fontWeight: 900, flex: 'none' }}>•</span>}
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Écran({ é, langue }) {
  const tx = TEXTES[langue] || TEXTES.fr
  const sc = é.scène
  if (!sc) return <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontFamily: grotesk }}>{tx.lecture}</div>
  const outil = sc.type === 'pipeline' ? sc.outil : sc.type
  const [icône, nom0, couleur] = OUTILS[outil] || OUTILS.notes
  const nom = { fichier: tx.éditeur, notes: tx.explication, schéma: tx.schéma, graphe: tx.supervision }[outil] || nom0
  const statut = tx.statuts[é.statut] || é.statut
  const langage = sc.langage || (/\.ya?ml\b|values|chart/i.test(sc.nom || '') ? 'yaml' : /Dockerfile|\.sh\b|crontab|\.conf\b/i.test(sc.nom || '') ? 'bash' : 'groovy')
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', background: sc.prod ? '#2a0f12' : '#151924', borderBottom: `2px solid ${sc.prod ? '#dc2626' : couleur}` }}>
        <span style={{ fontSize: 16 }}>{sc.type === 'notes' && sc.icône ? sc.icône : icône}</span>
        <span style={{ fontFamily: grotesk, fontWeight: 900, fontSize: 13, color: couleur, flex: 'none' }}>{nom}</span>
        <span style={{ flex: 1, minWidth: 0, fontSize: 12.5, color: '#cbd5e1', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: sc.type === 'fichier' ? MONO : 'inherit', fontWeight: sc.type === 'notes' ? 800 : 400 }}>{sc.type === 'fichier' ? sc.nom : sc.titre}</span>
        {sc.prod && <span style={{ fontSize: 10, fontFamily: grotesk, fontWeight: 900, padding: '2px 7px', borderRadius: 999, background: '#dc2626', color: '#fff' }}>{tx.prod}</span>}
        {sc.type === 'pipeline' && é.statut && <span style={{ fontSize: 10.5, fontFamily: grotesk, fontWeight: 900, padding: '2px 8px', borderRadius: 999, background: STATUTS[statut] || STATUTS[é.statut] || '#475569', color: '#fff' }}>{statut}</span>}
      </div>
      {sc.type === 'pipeline' && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, rowGap: 6, padding: '10px 10px 6px', flexWrap: 'wrap' }} aria-label="Stages">
            {é.ordre.map((s, k) => {
              const [ic, fond, texte] = ÉTATS[é.stages[s]] || ÉTATS.attente
              const gitlab = sc.outil === 'gitlab'
              return (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                  {k > 0 && <span style={{ width: 12, height: 2, background: '#3a4150' }} />}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: gitlab ? '4px 10px 4px 4px' : '6px 10px', borderRadius: gitlab ? 999 : 8, background: é.stages[s] === 'attente' || é.stages[s] === 'ignoré' ? '#1c212c' : `${fond}33`, border: `1.5px ${é.stages[s] === 'ignoré' ? 'dashed' : 'solid'} ${fond === '#2a2f3a' ? '#3a4150' : fond}`, animation: é.stages[s] === 'cours' ? 'demo-pulse 1.2s infinite' : 'none' }}>
                    <span style={{ width: 18, height: 18, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 900, background: fond, color: '#fff' }}>{ic}</span>
                    <span style={{ fontSize: 12, fontFamily: grotesk, fontWeight: 700, color: texte, textDecoration: é.stages[s] === 'ignoré' ? 'line-through' : 'none' }}>{s}</span>
                  </div>
                </div>
              )
            })}
          </div>
          {é.artefacts.length > 0 && <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', padding: '0 10px 6px' }}>{é.artefacts.map(a => <span key={a} style={{ fontSize: 11.5, padding: '2px 8px', borderRadius: 999, background: '#1e293b', color: '#fcd34d', fontFamily: MONO }}>📦 {a}</span>)}</div>}
          <div style={{ flex: 1, minHeight: 0, margin: '0 10px 10px', padding: '6px 8px', borderRadius: 8, background: '#05070b', border: '1px solid #1f2433', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
            {é.job && <div style={{ fontSize: 10.5, color: '#64748b', fontFamily: grotesk, fontWeight: 800, marginBottom: 2 }}>JOB « {é.job} »</div>}
            {é.log.slice(-16).map((l, k) => <div key={`${é.log.length}-${k}`} style={{ fontFamily: MONO, fontSize: 11.5, lineHeight: 1.45, color: couleurLigne(l), whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{l}</div>)}
          </div>
        </>
      )}
      {sc.type === 'terminal' && (
        <div style={{ flex: 1, minHeight: 0, padding: '8px 10px', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          {é.term.slice(-18).map((l, k) => l.type === 'cmd'
            ? <div key={k} style={{ fontFamily: MONO, fontSize: 12, lineHeight: 1.5, color: '#e2e8f0', wordBreak: 'break-word' }}><span style={{ color: sc.prod ? '#f87171' : '#4ade80' }}>{l.invite || 'labo@ci:~$'} </span>{l.texte}{l.enCours && <span style={{ animation: 'demo-clignote 1s steps(1) infinite' }}>▋</span>}</div>
            : <div key={k} style={{ fontFamily: MONO, fontSize: 11.5, lineHeight: 1.45, color: couleurLigne(l.texte), whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{l.texte}</div>)}
        </div>
      )}
      {sc.type === 'tableau' && (
        <div style={{ flex: 1, minHeight: 0, padding: 10, overflow: 'hidden' }}>
          {sc.menu && <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>{sc.menu.map((m, k) => <span key={m} style={{ fontSize: 11.5, padding: '3px 8px', borderRadius: 6, background: é.surligne === `m${k}` ? '#2563eb' : '#1c212c', color: é.surligne === `m${k}` ? '#fff' : '#cbd5e1', outline: é.surligne === `m${k}` ? '2px solid #93c5fd' : 'none' }}>{m}</span>)}</div>}
          <div style={{ border: '1px solid #1f2433', borderRadius: 8, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '28px 28px 1fr 1fr', gap: 6, padding: '6px 8px', background: '#151924', fontSize: 10.5, color: '#8a94ad', fontFamily: grotesk, fontWeight: 800 }}><span>S</span><span>W</span><span>Name</span><span>Last result</span></div>
            {sc.lignes.map((l, k) => <div key={l.nom} style={{ display: 'grid', gridTemplateColumns: '28px 28px 1fr 1fr', gap: 6, padding: '7px 8px', borderTop: '1px solid #1f2433', fontSize: 12, color: '#e2e8f0', background: é.surligne === k ? '#1e3a8a66' : 'transparent', outline: é.surligne === k ? '2px solid #3b82f6' : 'none', outlineOffset: -2 }}><span>{l.statut === 'ok' ? '✅' : l.statut === 'ko' ? '❌' : l.statut === 'unstable' ? '🟡' : l.statut === 'cours' ? '🔵' : '⚪'}</span><span>{l.météo}</span><span style={{ fontFamily: MONO, color: '#7dd3fc' }}>{l.nom}</span><span style={{ color: '#94a3b8' }}>{l.dernier}</span></div>)}
          </div>
          {sc.file && <div style={{ display: 'flex', gap: 8, marginTop: 8, fontSize: 11.5, color: '#94a3b8', flexWrap: 'wrap' }}><span style={{ padding: '4px 8px', borderRadius: 6, background: '#1c212c' }}>Build Queue: {sc.file}</span><span style={{ padding: '4px 8px', borderRadius: 6, background: '#1c212c' }}>Build Executor Status: {sc.exécuteurs}</span></div>}
        </div>
      )}
      {sc.type === 'fichier' && <div style={{ flex: 1, minHeight: 0, padding: 10, overflow: 'hidden' }}><Code code={sc.code} langage={langage} diff={sc.diff} surlignées={é.lignes} /></div>}
      {sc.type === 'notes' && <Notes sc={sc} points={é.points} />}
      {sc.type === 'schéma' && <Schéma sc={sc} actifs={é.actifs} marques={é.marques} />}
      {sc.type === 'graphe' && <Graphe sc={sc} courbe={é.courbe} repères={é.repères} />}
    </div>
  )
}

function Sommaire({ chapitres, t, aller, tx }) {
  // à l'ouverture, la liste défile jusqu'au chapitre en cours
  const auMontage = useCallback(el => { const a = el?.querySelector('[data-actif="true"]'); if (a) el.scrollTop = Math.max(0, a.offsetTop - 60) }, [])
  return (
    <ol ref={auMontage} style={{ listStyle: 'none', margin: '8px 0 0', padding: 0, maxHeight: 260, overflowY: 'auto', display: 'grid', gap: 2, border: '1px solid #1f2433', borderRadius: 8 }} aria-label={tx.sommaire}>
      {chapitres.map((c, k) => {
        const actif = t >= c.t && t < c.fin, vu = t >= c.fin
        return (
          <li key={c.t} data-actif={actif}>
            <button type="button" onClick={() => aller(c.t)} style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', textAlign: 'left', padding: '8px 10px', border: 'none', background: actif ? '#1e293b' : 'transparent', color: actif ? '#f0a839' : '#e2e8f0', cursor: 'pointer', fontSize: 13, lineHeight: 1.3 }}>
              <span style={{ width: 20, flex: 'none', fontFamily: grotesk, fontWeight: 800, color: vu ? '#4ade80' : '#64748b' }}>{vu ? '✓' : k + 1}</span>
              <span style={{ flex: 1, minWidth: 0 }}>{c.prod && <span style={{ fontSize: 9.5, fontFamily: grotesk, fontWeight: 900, padding: '1px 5px', borderRadius: 999, background: '#dc2626', color: '#fff', marginRight: 6 }}>🚨 {tx.prod}</span>}{c.titre}</span>
              <span style={{ fontFamily: MONO, fontSize: 11, color: '#94a3b8', flex: 'none' }}>{minSec(c.t)}</span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

export default function LecteurDemo({ id, scénario, langue = 'fr', auto = false, onFin, reprise = false }) {
  const tx = TEXTES[langue] || TEXTES.fr
  const compilé = useMemo(() => compiler(scénario || DEMOS[id] || []), [id, scénario])
  // Reprise : la position est gardée dans ce navigateur (vidéos longues seulement).
  const [repriseÀ] = useState(() => { const p = reprise ? lirePosition(id) : 0; return p > 2000 && p < compilé.durée - 4000 ? p : 0 })
  const [t, setT] = useState(repriseÀ)
  const [lecture, setLecture] = useState(auto)
  const [démarré, setDémarré] = useState(auto)
  const [vitesse, setVitesse] = useState(1)
  const [voix, setVoix] = useState(false)
  const [plein, setPlein] = useState(false)
  const [sommaire, setSommaire] = useState(false)
  const dernierDit = useRef(-1)
  const tRef = useRef(repriseÀ)                 // position courante, lue par l'horloge
  const attente = useRef(null)                  // { limite, depuis, max } : la lecture attend la fin de la phrase lue
  const sauvée = useRef(repriseÀ)
  const é = étatÀ(compilé, t)
  const fini = t >= compilé.durée
  const chapitres = compilé.chapitres
  const iChap = fini ? chapitres.length - 1 : chapitres.findIndex(c => t >= c.t && t < c.fin)

  // horloge de lecture
  useEffect(() => {
    if (!lecture) return undefined
    let avant = performance.now(), cadre
    const tic = maintenant => {
      const dt = (maintenant - avant) * vitesse; avant = maintenant
      let n = Math.min(compilé.durée, tRef.current + dt)
      const a = attente.current
      const parle = window.speechSynthesis?.speaking || window.speechSynthesis?.pending
      if (voix && a && parle && n >= a.limite - 40 && maintenant - a.depuis < a.max) n = Math.max(tRef.current, a.limite - 40)
      tRef.current = n
      setT(n)
      if (reprise && Math.abs(n - sauvée.current) > 3000) { sauvée.current = n; écrirePosition(id, n) }
      if (n >= compilé.durée) { setLecture(false); if (reprise) écrirePosition(id, 0); if (onFin) setTimeout(onFin, 900); return }
      cadre = requestAnimationFrame(tic)
    }
    cadre = requestAnimationFrame(tic)
    return () => cancelAnimationFrame(cadre)
  }, [lecture, vitesse, compilé, onFin, voix, reprise, id])

  // voix off : chaque nouveau sous-titre est lu (si activée) ; la lecture attend la fin de la phrase.
  useEffect(() => {
    const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
    if (!synth) return
    if (!lecture || !voix) { synth.cancel(); attente.current = null; dernierDit.current = -1; return }
    if (é.idDit === dernierDit.current || !é.sousTitre) return
    dernierDit.current = é.idDit
    synth.cancel()
    const u = new SpeechSynthesisUtterance(prononcer(é.sousTitre, langue))
    u.lang = langue === 'en' ? 'en-US' : 'fr-FR'; u.rate = Math.min(2, 1.05 * vitesse)
    const v = synth.getVoices().find(x => x.lang?.startsWith(langue))
    if (v) u.voice = v
    const fin = () => { if (attente.current?.u === u) attente.current = null }
    u.onend = fin; u.onerror = fin
    attente.current = { u, limite: prochainDit(compilé, é.idDit), depuis: performance.now(), max: (durDit(é.sousTitre) / vitesse) * 2.2 + 4000 }
    synth.speak(u)
  }, [é.idDit, é.sousTitre, lecture, voix, vitesse, langue, compilé])
  useEffect(() => () => window.speechSynthesis?.cancel(), [])

  const aller = ms => { const n = Math.max(0, Math.min(compilé.durée, ms)); tRef.current = n; setT(n); dernierDit.current = -1; attente.current = null; window.speechSynthesis?.cancel(); if (reprise) { sauvée.current = n; écrirePosition(id, n) } }
  const basculer = () => {
    setDémarré(true)
    if (fini) { aller(0); setLecture(true); return }
    if (lecture && reprise) écrirePosition(id, tRef.current)
    setLecture(!lecture)
  }
  const activerVoix = () => {
    // iOS : la synthèse vocale doit démarrer pendant un geste de l'utilisateur
    if (!voix) try { window.speechSynthesis?.speak(new SpeechSynthesisUtterance(' ')) } catch { /* pas de synthèse vocale */ }
    setVoix(!voix)
  }
  const bouton = { minWidth: 34, minHeight: 36, padding: '0 8px', borderRadius: 8, flex: 'none', border: '1px solid #2d3448', background: '#151924', color: '#e2e8f0', fontFamily: grotesk, fontWeight: 800, fontSize: 13, cursor: 'pointer' }
  const repriseVisible = !lecture && !démarré && repriseÀ > 0 && t === repriseÀ

  return (
    <div style={plein ? { position: 'fixed', inset: 0, zIndex: 1000, background: '#000', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'env(safe-area-inset-top) 8px 8px', overflowY: 'auto' } : {}}>
      <style>{ANIMS}</style>
      <div style={{ borderRadius: plein ? 0 : 14, overflow: 'hidden', background: '#0b0d12', border: '1px solid #1f2433', maxWidth: plein ? 1100 : 'none', width: '100%', margin: '0 auto' }}>
        <div onClick={basculer} style={{ position: 'relative', height: plein ? 'min(66vh, 620px)' : 'clamp(330px, 52vw, 460px)', cursor: 'pointer', userSelect: 'none' }} aria-label="Écran de la démo" role="img">
          <Écran é={é} langue={langue} />
          {é.popup && <Popup p={é.popup} />}
          {é.question && <Question q={é.question} tx={tx} />}
          <span style={{ position: 'absolute', top: 40, right: 8, fontSize: 9.5, fontFamily: grotesk, fontWeight: 900, letterSpacing: '.12em', color: '#475569', zIndex: 2 }}>SIMULATION</span>
          {!lecture && (t === 0 || fini || repriseVisible) && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center', justifyContent: 'center', zIndex: 5, pointerEvents: 'none', background: repriseVisible ? 'rgba(0,0,0,.45)' : 'transparent' }}>
              <span style={{ width: 64, height: 64, borderRadius: 32, background: 'rgba(0,0,0,.6)', color: '#fff', fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(255,255,255,.6)' }}>{fini ? '↻' : '▶'}</span>
              {repriseVisible && <span style={{ fontFamily: grotesk, fontWeight: 800, fontSize: 14, color: '#fff', background: 'rgba(0,0,0,.6)', padding: '4px 10px', borderRadius: 8 }}>{tx.reprendre} {minSec(repriseÀ)}</span>}
            </div>
          )}
        </div>
        <div aria-live="polite" style={{ minHeight: 46, padding: '8px 12px', background: '#000', color: '#fff', fontSize: 14, lineHeight: 1.4, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{é.sousTitre || '\u00a0'}</div>
        <div style={{ padding: '8px 10px 10px', background: '#0e1117', borderTop: '1px solid #1f2433' }}>
          <div style={{ position: 'relative', height: 18, display: 'flex', alignItems: 'center' }}>
            <input type="range" min={0} max={compilé.durée} step={50} value={t} onChange={e => aller(+e.target.value)} aria-label="Position dans la démo" style={{ width: '100%', accentColor: '#f0a839' }} />
            {chapitres.map(c => <span key={c.t} title={c.titre} style={{ position: 'absolute', left: `${(c.t / compilé.durée) * 100}%`, top: 2, width: 2, height: 6, background: c.prod ? '#ef4444' : '#f0a839', pointerEvents: 'none' }} />)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 4 }}>
            <button type="button" onClick={basculer} aria-label={lecture ? 'Pause' : 'Lecture'} style={{ ...bouton, background: '#f0a839', color: '#221806', border: '1px solid #f0a839' }}>{lecture ? '⏸' : fini ? '↻' : '▶'}</button>
            <button type="button" onClick={() => aller(0)} aria-label="Revenir au début" style={bouton}>⏮</button>
            <span style={{ fontFamily: MONO, fontSize: 11.5, color: '#cbd5e1', whiteSpace: 'nowrap', overflow: 'hidden', minWidth: 0 }}>{minSec(t)} / {minSec(compilé.durée)}</span>
            <span style={{ flex: 1, minWidth: 0 }} />
            <button type="button" onClick={() => setVitesse(v => VITESSES[(VITESSES.indexOf(v) + 1) % VITESSES.length])} aria-label="Vitesse" style={bouton}>×{vitesse}</button>
            <button type="button" onClick={activerVoix} aria-pressed={voix} aria-label={voix ? 'Couper la voix off' : 'Activer la voix off'} title="Voix off (synthèse vocale)" style={{ ...bouton, ...(voix ? { border: '1px solid #f0a839', color: '#f0a839' } : {}) }}>{voix ? '🔊' : '🔇'}</button>
            <button type="button" onClick={() => setPlein(p => !p)} aria-label={plein ? 'Quitter le plein écran' : 'Plein écran'} style={bouton}>{plein ? '✕' : '⛶'}</button>
          </div>
          {compilé.explicites ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                <button type="button" onClick={() => aller(chapitres[Math.max(0, iChap - (t - (chapitres[iChap]?.t ?? 0) > 3000 ? 0 : 1))]?.t ?? 0)} aria-label="Chapitre précédent" style={{ ...bouton, minHeight: 32 }}>⏪</button>
                <button type="button" onClick={() => setSommaire(o => !o)} aria-expanded={sommaire} style={{ ...bouton, flex: 1, minWidth: 0, minHeight: 32, textAlign: 'left', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', ...(chapitres[iChap]?.prod ? { border: '1px solid #dc2626' } : {}) }}>
                  📑 {iChap >= 0 ? `${iChap + 1}/${chapitres.length} · ${chapitres[iChap].prod ? '🚨 ' : ''}${chapitres[iChap].titre}` : tx.sommaire}
                </button>
                <button type="button" onClick={() => { const s = chapitres[iChap + 1]; if (s) aller(s.t) }} disabled={iChap >= chapitres.length - 1} aria-label="Chapitre suivant" style={{ ...bouton, minHeight: 32, opacity: iChap >= chapitres.length - 1 ? 0.4 : 1 }}>⏩</button>
              </div>
              {sommaire && <Sommaire chapitres={chapitres} t={t} aller={ms => { aller(ms); setDémarré(true) }} tx={tx} />}
            </>
          ) : chapitres.length > 1 && (
            <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginTop: 8, paddingBottom: 2 }} aria-label="Chapitres">
              {chapitres.map((c, k) => {
                const actif = t >= c.t && t < c.fin
                return <button key={c.t} type="button" onClick={() => aller(c.t)} style={{ ...bouton, minHeight: 30, fontSize: 11.5, fontWeight: 700, flexShrink: 0, ...(actif ? { border: '1px solid #f0a839', color: '#f0a839' } : {}) }}>{k + 1}. {c.titre}</button>
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

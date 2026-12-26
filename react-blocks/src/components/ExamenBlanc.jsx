// Examen blanc sur le Set de questions : chronométré, sans correction pendant l'épreuve. Il se garde sur l'appareil : on peut
// quitter et revenir, mais le temps continue, comme à l'examen.
import { useEffect, useState } from 'react'
import { grotesk } from '../lib/theme'
import { FORMATS, SEUIL, corriger, tirer } from '../lib/examenBlanc'

const CLÉ = 'react-blocs-examen-soa'
const lire = () => { try { return JSON.parse(localStorage.getItem(CLÉ)) } catch { return null } }
const garder = e => { try { if (e) localStorage.setItem(CLÉ, JSON.stringify(e)); else localStorage.removeItem(CLÉ) } catch { /* stockage indisponible */ } }
const heureActuelle = () => Date.now()
const deux = n => String(n).padStart(2, '0')
const chrono = s => `${s >= 3600 ? `${Math.floor(s / 3600)} h ` : ''}${deux(Math.floor((s % 3600) / 60))}:${deux(s % 60)}`

export default function ExamenBlanc({ T, questions, progrès, historique, domaines, terminer, revoir }) {
  const [e, setE] = useState(lire), [résultat, setRésultat] = useState(null), [sûr, setSûr] = useState(false), [maintenant, setMaintenant] = useState(() => Date.now())
  const maj = x => { garder(x); setE(x) }
  const tirées = e ? e.nums.map(n => questions.find(q => q.n === n)).filter(Boolean) : []
  const reste = e ? Math.max(0, Math.ceil((e.fin - maintenant) / 1000)) : 0

  const finir = () => {
    const r = corriger(tirées, e.réponses), minutes = Math.max(1, Math.round((Math.min(Date.now(), e.fin) - e.début) / 60000))
    const bilan = { id: e.id, date: new Date(e.début).toISOString(), minutes, format: e.format, ...r }
    maj(null); setSûr(false); setRésultat({ ...bilan, fausses: r.ratées.filter(n => e.réponses[n]?.length).sort((a, b) => a - b) }); terminer(bilan, tirées, e.réponses); window.scrollTo({ top: 0 })
  }
  // une seconde après l'autre ; temps écoulé (même page fermée entre-temps), l'examen se termine seul
  useEffect(() => {
    if (!e || !tirées.length) return
    const t = setTimeout(() => { if (Date.now() >= e.fin) finir(); else setMaintenant(Date.now()) }, 500)
    return () => clearTimeout(t)
  })

  const commencer = f => {
    const début = heureActuelle()
    setRésultat(null); setMaintenant(début)
    maj({ id: `ex-${début.toString(36)}`, format: f.id, début, fin: début + f.minutes * 60000, nums: tirer(questions, progrès, f.questions), réponses: {}, marquées: [], i: 0 })
  }
  const bloc = { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 14, padding: 16, marginBottom: 12 }
  const bouton = (plein = false) => ({ minHeight: 46, padding: '0 16px', borderRadius: 12, border: `1px solid ${plein ? T.accent : T.border}`, background: plein ? T.accent : T.surface, color: plein ? T.accentText : T.text, fontFamily: grotesk, fontWeight: 700, fontSize: 14.5, cursor: 'pointer' })
  const couleur = p => (p >= SEUIL ? '#2e9e6b' : T.danger)

  if (e && tirées.length) {
    const i = Math.min(e.i, tirées.length - 1), q = tirées[i], choix = e.réponses[q.n] || [], nb = q.réponse.length, faites = tirées.filter(x => e.réponses[x.n]?.length).length
    const aller = n => { maj({ ...e, i: n }); setSûr(false) }
    const choisir = l => {
      const c = nb === 1 ? [l] : choix.includes(l) ? choix.filter(x => x !== l) : choix.length < nb ? [...choix, l] : choix
      maj({ ...e, réponses: { ...e.réponses, [q.n]: c } })
    }
    const marquée = e.marquées.includes(q.n)
    return (
      <section aria-label="Examen en cours">
        <div style={{ position: 'sticky', top: 0, zIndex: 5, background: T.bg, padding: 'max(8px, env(safe-area-inset-top)) 0 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, fontFamily: grotesk, fontWeight: 800 }}>
          <span>Question {i + 1}/{tirées.length}</span>
          <span role="timer" style={{ fontVariantNumeric: 'tabular-nums', color: reste < 600 ? T.danger : T.text }}>⏱ {chrono(reste)}</span>
        </div>
        <div style={bloc}>
          <p lang="en" style={{ margin: '0 0 12px', fontSize: 16, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>{q.question}</p>
          {nb > 1 && <p style={{ margin: '0 0 8px', fontSize: 13.5, color: T.accent, fontFamily: grotesk, fontWeight: 700 }}>Choisis {nb} réponses</p>}
          <div role={nb === 1 ? 'radiogroup' : 'group'} aria-label="Réponses" style={{ display: 'grid', gap: 8 }}>
            {q.choix.map(c => (
              <button key={c.l} lang="en" role={nb === 1 ? 'radio' : 'checkbox'} aria-checked={choix.includes(c.l)} onClick={() => choisir(c.l)}
                style={{ display: 'flex', gap: 10, textAlign: 'left', padding: '11px 12px', borderRadius: 10, minHeight: 48, border: `2px solid ${choix.includes(c.l) ? T.accent : T.border}`, background: choix.includes(c.l) ? `${T.accent}18` : T.bg, color: T.text, fontSize: 15, lineHeight: 1.45, cursor: 'pointer' }}>
                <strong style={{ fontFamily: grotesk, color: T.accent }}>{c.l}.</strong><span style={{ flex: 1 }}>{c.t}</span>
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 8, marginBottom: 12 }}>
          <button onClick={() => aller(i - 1)} disabled={!i} style={{ ...bouton(), opacity: i ? 1 : 0.4 }}>◀ Avant</button>
          <button onClick={() => maj({ ...e, marquées: marquée ? e.marquées.filter(n => n !== q.n) : [...e.marquées, q.n] })} aria-pressed={marquée} aria-label="Marquer pour y revenir" style={{ ...bouton(), borderColor: marquée ? '#e0a100' : T.border }}>{marquée ? '⭐' : '☆'}</button>
          <button onClick={() => aller(i + 1)} disabled={i === tirées.length - 1} style={{ ...bouton(true), opacity: i < tirées.length - 1 ? 1 : 0.4 }}>Après ▶</button>
        </div>
        <details style={bloc}>
          <summary style={{ cursor: 'pointer', fontFamily: grotesk, fontWeight: 700, minHeight: 28 }}>{faites}/{tirées.length} répondues{e.marquées.length ? ` · ${e.marquées.length} ⭐` : ''}</summary>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(44px, 1fr))', gap: 5, marginTop: 10 }}>
            {tirées.map((x, k) => <button key={x.n} onClick={() => aller(k)} aria-label={`Question ${k + 1}${e.réponses[x.n]?.length ? ', répondue' : ''}`} aria-current={k === i || undefined} style={{ minHeight: 44, borderRadius: 8, border: `2px solid ${k === i ? T.accent : e.marquées.includes(x.n) ? '#e0a100' : T.border}`, background: e.réponses[x.n]?.length ? T.surface2 : T.surface, color: T.text, fontFamily: grotesk, fontWeight: 700, cursor: 'pointer' }}>{k + 1}</button>)}
          </div>
        </details>
        {sûr ? (
          <div style={bloc}>
            <p style={{ margin: '0 0 10px' }}>{faites < tirées.length ? `${tirées.length - faites} question${tirées.length - faites > 1 ? 's' : ''} sans réponse : elles comptent comme fausses.` : 'Toutes les questions ont une réponse.'}</p>
            <div style={{ display: 'flex', gap: 8 }}><button onClick={finir} style={bouton(true)}>Terminer</button><button onClick={() => setSûr(false)} style={bouton()}>Continuer</button></div>
          </div>
        ) : <button onClick={() => setSûr(true)} style={{ ...bouton(), width: '100%' }}>Terminer l'examen</button>}
      </section>
    )
  }

  return (
    <section aria-label="Examen blanc">
      {résultat && (
        <div style={bloc} role="status">
          <p style={{ margin: 0, fontFamily: grotesk, fontWeight: 800, fontSize: 34, color: couleur(résultat.pourcent) }}>{résultat.pourcent} %</p>
          <p style={{ margin: '2px 0 12px' }}>{résultat.justes} justes sur {résultat.total}, en {résultat.minutes} min. {résultat.pourcent >= SEUIL ? 'Au-dessus' : 'En dessous'} du repère de {SEUIL} %.</p>
          {Object.entries(domaines).filter(([d]) => résultat.domaines[d]).map(([d, nom]) => {
            const x = résultat.domaines[d], p = Math.round((x.justes / x.total) * 100)
            return <div key={d} style={{ marginBottom: 9 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 3 }}><span>{nom}</span><span>{x.justes}/{x.total}</span></div><div style={{ height: 8, borderRadius: 4, background: T.surface2 }}><div style={{ height: '100%', borderRadius: 4, width: `${p}%`, background: couleur(p) }} /></div></div>
          })}
          {résultat.fausses.length > 0 && <button onClick={() => revoir(résultat.fausses[0])} style={{ ...bouton(true), width: '100%', marginTop: 6 }}>Voir la correction de mes erreurs ({résultat.fausses.length})</button>}
        </div>
      )}
      <div style={bloc}>
        <p style={{ margin: '0 0 12px', lineHeight: 1.5 }}>Dans les conditions de l'examen : temps limité, aucune correction avant la fin, et les domaines dans les proportions officielles. Les questions jamais faites passent d'abord.</p>
        <div style={{ display: 'grid', gap: 8 }}>
          {FORMATS.map((f, k) => <button key={f.id} onClick={() => commencer(f)} style={{ ...bouton(!k), width: '100%' }}>{f.nom} · {Math.min(f.questions, questions.length)} questions, {f.minutes >= 60 ? `${Math.floor(f.minutes / 60)} h ${deux(f.minutes % 60)}` : `${f.minutes} min`}</button>)}
        </div>
      </div>
      {historique.length > 0 && (
        <div style={bloc}>
          <p style={{ margin: '0 0 8px', fontFamily: grotesk, fontWeight: 800 }}>Mes examens</p>
          {[...historique].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10).map(x => <p key={x.id} style={{ margin: 0, padding: '8px 0', borderTop: `1px solid ${T.border}`, display: 'flex', justifyContent: 'space-between', fontSize: 14.5 }}><span>{new Date(x.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} · {x.total} questions · {x.minutes} min</span><strong style={{ color: couleur(x.pourcent) }}>{x.pourcent} %</strong></p>)}
        </div>
      )}
      <p style={{ fontSize: 12.5, color: T.textMuted, lineHeight: 1.5 }}>Le repère de {SEUIL} % est indicatif : l'examen réel demande 720 sur 1000 et AWS ne publie pas son barème.</p>
    </section>
  )
}

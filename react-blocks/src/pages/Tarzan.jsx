import { useCallback, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon'
import Jungle from '../components/tarzan/Jungle'
import { BoutonIcone } from '../components/UI'
import { grotesk, serif, useTheme, useThemeMode } from '../lib/theme'
import { FOYERS, foyerDeLEspace } from '../lib/foyers'
import { NIVEAUX } from '../lib/tarzan/niveaux'

const CLÉ = 'react-blocs-tarzan'
const VERT = '#2f8e3a', OR = '#ffd24a'

function lire() {
  try {
    const brut = localStorage.getItem(CLÉ)
    if (!brut) return { version: 1, niveaux: {}, succès: {} }
    try { const p = JSON.parse(brut); return { niveaux: {}, succès: {}, ...p, version: 1 } } catch {
      localStorage.setItem(CLÉ + '.sauvegarde', brut)
      return { version: 1, niveaux: {}, succès: {}, avertissement: true }
    }
  } catch { return { version: 1, niveaux: {}, succès: {} } }
}
const écrire = p => { try { localStorage.setItem(CLÉ, JSON.stringify(p)) } catch { /* stockage indisponible */ } }

const SUCCÈS = [
  ['premier', '🌴', 'Premier pas dans la jungle', 'Terminer un niveau', b => b.statut === 'gagné'],
  ['mot', '🔤', 'T-A-R-Z-A-N', 'Trouver les 6 lettres dans un niveau', b => b.nbLettres === 6],
  ['croquis', '🖼️', 'Carnet de Jane', 'Retrouver tous les croquis d\'un niveau', b => b.croquisTot > 0 && b.nbCroquis === b.croquisTot],
  ['intact', '🛡️', 'Intouchable', 'Terminer un niveau sans perdre de vie', b => b.statut === 'gagné' && b.morts === 0],
  ['chasseur', '🥭', 'Lanceur de fruits', 'Vaincre 5 ennemis dans un niveau', b => b.ennemis >= 5],
  ['bananes', '🍌', 'Gros appétit', 'Ramasser 60 bananes dans un niveau', b => b.bananes >= 60],
  ['parfait', '🌟', 'Roi de la jungle', 'Obtenir 3 étoiles sur un niveau', b => b.statut === 'gagné' && b.étoiles === 3],
]
const CRITÈRES = [['terminé', 'Terminer le niveau'], ['lettres', 'Les 6 lettres T-A-R-Z-A-N'], ['croquis', 'Tous les croquis de Jane']]
const FONDS = ['linear-gradient(135deg,#1f6a3a,#58b86a)', 'linear-gradient(135deg,#a8501f,#f0a850)', 'linear-gradient(135deg,#3a2f66,#d4705a)']

export default function Tarzan() {
  const { espace } = useParams()
  const foyer = FOYERS[foyerDeLEspace(espace)]
  const T = useTheme()
  const { mode, basculer } = useThemeMode()
  const [params, setParams] = useSearchParams()
  const [profil, setProfil] = useState(lire)
  const n = Math.max(1, Math.min(NIVEAUX.length, parseInt(params.get('niveau'), 10) || 1)) - 1
  const jouer = params.get('jeu') === 'jungle'
  const niveaux = profil.niveaux || {}
  const débloqué = i => i === 0 || (niveaux[i - 1]?.étoiles || 0) > 0
  const fin = useCallback(b => {
    setProfil(p => {
      const sucs = { ...(p.succès || {}) }
      const jour = new Date().toISOString().slice(0, 10)
      for (const [id, , , , test] of SUCCÈS) if (test(b)) sucs[id] = sucs[id] || jour
      const anc = (p.niveaux || {})[b.niveau] || {}
      const gagné = b.statut === 'gagné'
      const crit = { ...(anc.crit || {}) }
      if (gagné) for (const k of ['terminé', 'lettres', 'croquis']) crit[k] = crit[k] || b.critères[k]
      const maj = { ...(p.niveaux || {}), [b.niveau]: { ...anc, étoiles: Math.max(anc.étoiles || 0, gagné ? b.étoiles : 0), meilleur: Math.max(anc.meilleur || 0, b.score), temps: gagné ? Math.min(anc.temps || Infinity, b.temps) : anc.temps, crit } }
      const nv = { ...p, version: 1, parties: (p.parties || 0) + 1, meilleur: Math.max(p.meilleur || 0, b.score), succès: sucs, niveaux: maj }
      if (Object.values(maj).reduce((a, x) => a + (x.étoiles || 0), 0) >= NIVEAUX.length * 3) nv.succès.maître = nv.succès.maître || jour
      écrire(nv)
      return nv
    })
  }, [])
  const carte = { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 16, marginBottom: 14 }
  const titre = { fontFamily: grotesk, fontSize: 11.5, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: T.textMuted, margin: '0 0 10px' }
  const totalÉtoiles = Object.values(niveaux).reduce((a, x) => a + (x.étoiles || 0), 0)
  const TOUS = [...SUCCÈS, ['maître', '👑', 'Légende de la jungle', 'Obtenir les 9 étoiles']]
  const lancer = i => setParams({ jeu: 'jungle', niveau: String(i + 1) })
  const menu = () => setParams({}, { replace: true })
  return (
    <div style={{ background: T.bg, minHeight: '100dvh', color: T.text, padding: 'max(18px, env(safe-area-inset-top)) 16px 70px' }}>
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
          {jouer
            ? <button type="button" onClick={menu} style={{ display: 'flex', alignItems: 'center', gap: 6, color: T.textMuted, fontSize: 13, fontFamily: grotesk, minHeight: 36, background: 'none', border: 'none', cursor: 'pointer' }}><Icon nom="fleche" taille={13} style={{ transform: 'rotate(180deg)' }} /> Mes niveaux</button>
            : <Link to={foyer.accueil} style={{ display: 'flex', alignItems: 'center', gap: 6, color: T.textMuted, fontSize: 13, fontFamily: grotesk, minHeight: 36, textDecoration: 'none' }}><Icon nom="fleche" taille={13} style={{ transform: 'rotate(180deg)' }} /> Accueil</Link>}
          <BoutonIcone icon={mode === 'sombre' ? 'soleil' : 'lune'} title={mode === 'sombre' ? 'Thème clair' : 'Thème sombre'} onClick={basculer} />
        </div>
        <h1 style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(28px, 6vw, 38px)', margin: '0 0 12px', lineHeight: 1.1 }}>🌴 {jouer ? `Tarzan · ${NIVEAUX[n].nom}` : 'Tarzan'}</h1>
        {profil.avertissement && !jouer && <div role="alert" style={{ ...carte, borderColor: '#d97706', fontSize: 13 }}>Ta sauvegarde n'a pas pu être lue. Elle n'a pas été supprimée : une copie est conservée dans ce navigateur (clé « {CLÉ}.sauvegarde »).</div>}
        {jouer ? (
          <Jungle key={n} niveau={n} aSuivant={n < NIVEAUX.length - 1} meilleur={niveaux[n]} onFin={fin} onSuivant={() => lancer(n + 1)} onMenu={menu} />
        ) : (
          <>
            <div style={{ ...carte, display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ width: 52, height: 52, borderRadius: 26, background: VERT, display: 'grid', placeItems: 'center', fontSize: 26 }}>🌴</div>
              <div style={{ flex: '1 1 200px' }}>
                <div style={{ fontFamily: grotesk, fontWeight: 800, fontSize: 17 }}>Aventure dans la jungle</div>
                <div style={{ color: T.textMuted, fontSize: 13 }}>Jeu d'action-plateforme en 2,5D inspiré des jeux d'aventure PlayStation de la fin des années 90 : balance-toi de liane en liane, glisse sur les troncs, lance des fruits, retrouve les lettres T-A-R-Z-A-N et les croquis.</div>
                <div style={{ color: T.textMuted, fontSize: 12, marginTop: 4 }}>Graphismes, personnages et sons 100 % originaux, dessinés et synthétisés dans le navigateur (aucun élément repris d'un jeu ou d'un film).</div>
              </div>
              <div style={{ textAlign: 'right', fontFamily: grotesk, fontWeight: 800, color: VERT, lineHeight: 1.5 }}>⭐ {totalÉtoiles}/{NIVEAUX.length * 3}<br />🏆 {Object.keys(profil.succès || {}).length}/{TOUS.length}</div>
            </div>
            <h2 style={titre}>Choisis un niveau</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginBottom: 18 }}>
              {NIVEAUX.map((nv, i) => {
                const ok = débloqué(i), d = niveaux[i] || {}, st = d.étoiles || 0, crit = d.crit
                return (
                  <div key={nv.nom} style={{ borderRadius: 16, overflow: 'hidden', background: FONDS[nv.thème], color: '#fff', opacity: ok ? 1 : 0.6, boxShadow: '0 4px 14px rgba(0,0,0,.18)' }}>
                    <button type="button" disabled={!ok} onClick={() => lancer(i)} aria-label={ok ? `Lancer le niveau ${i + 1}, ${nv.nom}` : `Niveau ${i + 1} verrouillé : termine le niveau ${i} d'abord`}
                      style={{ all: 'unset', cursor: ok ? 'pointer' : 'not-allowed', display: 'block', width: '100%', boxSizing: 'border-box', padding: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: grotesk, fontWeight: 800, fontSize: 16 }}>
                        <span>{ok ? '' : '🔒 '}{i + 1}. {nv.nom}</span>
                        <span aria-label={`${st} étoiles sur 3`} style={{ letterSpacing: 3 }}>{[1, 2, 3].map(k => <span key={k} style={{ color: k <= st ? OR : 'rgba(255,255,255,.4)' }}>★</span>)}</span>
                      </div>
                      <div style={{ fontSize: 13, marginTop: 4, opacity: 0.95 }}>{nv.sous}</div>
                      <div style={{ fontSize: 12, marginTop: 6, opacity: 0.9 }}>{ok ? (d.meilleur ? `Record ${d.meilleur}${d.temps ? ` · ${Math.floor(d.temps / 60)} s` : ''}` : 'Pas encore joué') : `Termine le niveau ${i} pour débloquer`}</div>
                    </button>
                    {ok && (
                      <ul style={{ listStyle: 'none', margin: 0, padding: '0 14px 14px', fontSize: 12.5, lineHeight: 1.7 }}>
                        {CRITÈRES.map(([k, txt]) => <li key={k} style={{ opacity: crit?.[k] ? 1 : 0.75 }}>{crit?.[k] ? '★' : '☆'} {txt}</li>)}
                      </ul>
                    )}
                  </div>
                )
              })}
            </div>
            <h2 style={titre}>Commandes</h2>
            <div style={{ ...carte, fontSize: 13.5, lineHeight: 1.8 }}>
              <div><strong>Clavier</strong> : ← → (ou Q/D) courir · Espace sauter (maintiens pour sauter plus haut) · X lancer un fruit · ↓ plongeon en l'air / descendre d'une branche · P pause · F grand écran · M son</div>
              <div><strong>Tactile</strong> : croix gauche/droite, A sauter, B lancer, ↓ plongeon · <strong>Manette</strong> : stick ou croix, A sauter, X lancer, bas plongeon, Start pause</div>
              <div style={{ color: T.textMuted }}>Saute vers une liane pour t'y accrocher, penche-toi dans le sens du balancier pour prendre de l'élan, puis Espace pour lâcher. Casse les caisses d'un plongeon ou d'un fruit.</div>
            </div>
            <h2 style={titre}>Succès</h2>
            <div style={carte}>
              {TOUS.map(([id, emoji, nom, desc], k) => {
                const date = profil.succès?.[id]
                return (
                  <div key={id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '9px 0', borderBottom: k < TOUS.length - 1 ? `1px solid ${T.border}` : 'none', opacity: date ? 1 : 0.5 }}>
                    <span style={{ fontSize: 24, width: 32, textAlign: 'center', filter: date ? 'none' : 'grayscale(1)' }}>{emoji}</span>
                    <span style={{ flex: 1 }}><strong style={{ fontSize: 14.5 }}>{nom}</strong><br /><span style={{ color: T.textMuted, fontSize: 13 }}>{desc}</span></span>
                    <span style={{ fontSize: 12, color: VERT, fontWeight: 700 }}>{date ? `✓ ${date}` : '🔒'}</span>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

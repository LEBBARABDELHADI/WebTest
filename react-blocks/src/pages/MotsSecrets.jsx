import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon'
import Partie from '../components/motssecrets/Partie'
import Regles from '../components/motssecrets/Regles'
import { BoutonIcone } from '../components/UI'
import { grotesk, serif, useTheme, useThemeMode } from '../lib/theme'
import { JETONS, ajouter, débutDePartie, rejouer } from '../lib/motssecrets/moteur'
import { lire, terminerPartie, écrire } from '../lib/motssecrets/sauvegarde'

// « Mots secrets » : jeu d'indices et de déduction. Un espion connaît les mots à faire trouver, il donne un indice d'un seul mot, son équipier devine.
// Cette page gère les écrans (accueil, réglages, règles, partie), la sauvegarde locale et le passage d'un événement au moteur.
const DIFFICULTÉS = [['facile', 'Facile', JETONS.facile], ['normal', 'Normal', JETONS.normal], ['difficile', 'Difficile', JETONS.difficile]]

// Nettoie un prénom saisi : espaces propres, 14 caractères au plus, valeur par défaut si vide
const nettoyer = (texte, défaut) => (String(texte ?? '').replace(/\s+/g, ' ').trim().slice(0, 14) || défaut)

function vibrer(s) {
  const d = s.dernier
  if (!d) return
  try {
    if (d.res === 'piège') navigator.vibrate?.([60, 40, 120])
    else if (s.fin && (s.mode === 'classique' || s.fin.victoire)) navigator.vibrate?.([30, 40, 60])
    else if (d.res === 'passant' || d.res === 'autre') navigator.vibrate?.([25, 30, 25])
    else if (d.res === 'ok') navigator.vibrate?.(15)
  } catch { /* vibration non prise en charge */ }
}

// Résumé d'une partie sauvegardée pour la carte « Reprendre » (renvoie null si la sauvegarde est inutilisable)
function résumé(partie) {
  try {
    const s = rejouer(partie.journal).état
    if (s.mode === 'duo') return { titre: 'Duo coopératif', détail: `Tour ${s.tour} · ${s.vertes.filter(Boolean).length}/${s.agentsTotal} agents · ${s.jetons} jeton${s.jetons > 1 ? 's' : ''}` }
    return { titre: 'Rouge contre Bleu', détail: `Tour ${s.tour} · Rouge ${s.reste.R} · Bleu ${s.reste.B}` }
  } catch { return null }
}

export default function MotsSecrets() {
  const { espace } = useParams()
  const T = useTheme()
  const { mode, basculer } = useThemeMode()
  const [sauv, setSauv] = useState(() => lire())
  const [écran, setÉcran] = useState('accueil')            // 'accueil' | 'duo' | 'classique' | 'règles' | 'partie'
  const [retourRègles, setRetourRègles] = useState('accueil')
  const [noms, setNoms] = useState(() => ({ A: sauv.préférences?.noms?.A || '', B: sauv.préférences?.noms?.B || '' }))
  const [difficulté, setDifficulté] = useState(() => (DIFFICULTÉS.some(d => d[0] === sauv.préférences?.difficulté) ? sauv.préférences.difficulté : 'normal'))
  const [abandon, setAbandon] = useState(false)

  const enregistrer = p => { écrire(p); setSauv(p) }
  const partie = sauv.partie && !sauv.partie.finie ? sauv.partie : null
  const reprise = partie ? résumé(partie) : null

  const lancer = réglages => {
    const début = débutDePartie(réglages)
    enregistrer({ ...sauv, partie: { journal: [début], finie: false } })
    setAbandon(false); setÉcran('partie')
  }
  const lancerDuo = () => {
    const A = nettoyer(noms.A, 'Joueur 1')
    let B = nettoyer(noms.B, 'Joueur 2')
    if (B.toLowerCase() === A.toLowerCase()) B = `${B.slice(0, 12)} 2`          // deux prénoms identiques seraient confondus
    const début = débutDePartie({ mode: 'duo', jetons: JETONS[difficulté], noms: { A, B } })
    enregistrer({ ...sauv, préférences: { ...sauv.préférences, noms: { A: noms.A.trim(), B: noms.B.trim() }, difficulté }, partie: { journal: [début], finie: false } })
    setÉcran('partie')
  }
  const relancer = () => {
    const d = sauv.partie?.journal?.[0]
    if (!d) { setÉcran('accueil'); return }
    lancer(d.mode === 'duo' ? { mode: 'duo', jetons: d.jetons, noms: d.noms } : { mode: 'classique', noms: d.noms })
  }
  const surÉvénement = e => {
    if (!sauv.partie) return false
    const r = ajouter(sauv.partie.journal, e)
    if (!r) return false
    let suivant = { ...sauv, partie: { ...sauv.partie, journal: r.journal } }
    if (r.état.fin && !sauv.partie.finie) suivant = terminerPartie(suivant, r.état.mode === 'duo' ? r.état.fin.victoire : null)
    enregistrer(suivant)
    vibrer(r.état)
    return true
  }
  const abandonner = () => {
    if (!abandon) { setAbandon(true); return }
    enregistrer({ ...sauv, partie: null }); setAbandon(false)
  }
  const ouvrirRègles = depuis => { setRetourRègles(depuis); setÉcran('règles') }

  // Les règles ouvertes depuis la partie s'affichent à sa place sans la démonter : un indice en cours de saisie et l'écran de passage déjà validé sont conservés
  if (sauv.partie && (écran === 'partie' || (écran === 'règles' && retourRègles === 'partie'))) {
    return (
      <>
        <div style={{ display: écran === 'partie' ? 'block' : 'none' }}>
          <Partie key={sauv.partie.journal[0].code} journal={sauv.partie.journal} T={T} onÉvénement={surÉvénement} onQuitter={() => setÉcran('accueil')} onRejouer={relancer} onRègles={() => ouvrirRègles('partie')} />
        </div>
        {écran === 'règles' && <Regles T={T} onFermer={() => setÉcran('partie')} />}
      </>
    )
  }
  if (écran === 'règles') return <Regles T={T} onFermer={() => setÉcran(retourRègles)} />

  const page = { background: T.bg, minHeight: '100dvh', color: T.text, padding: 'max(18px, env(safe-area-inset-top)) 16px 70px', boxSizing: 'border-box' }
  const retour = (vers, libellé) => (
    <button type="button" onClick={() => setÉcran(vers)} data-action="retour" style={{ display: 'flex', alignItems: 'center', gap: 6, color: T.textMuted, fontSize: 13, fontFamily: grotesk, minHeight: 36, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
      <Icon nom="fleche" taille={13} style={{ transform: 'rotate(180deg)' }} /> {libellé}
    </button>
  )
  const bouton = (primaire = true) => ({ minHeight: 52, padding: '0 18px', borderRadius: 14, fontWeight: 800, fontSize: 16, cursor: 'pointer', fontFamily: grotesk, boxSizing: 'border-box', border: primaire ? 'none' : `1.5px solid ${T.border}`, background: primaire ? T.accent : T.surface, color: primaire ? T.accentText : T.text })
  const panneau = { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 18, padding: 16, display: 'grid', gap: 14, boxSizing: 'border-box' }

  // ----- réglages du duo -----
  if (écran === 'duo') {
    return (
      <div style={page}>
        <div style={{ maxWidth: 560, margin: '0 auto', display: 'grid', gap: 14 }}>
          {retour('accueil', 'Mots secrets')}
          <h1 style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(28px, 6vw, 36px)', margin: 0, lineHeight: 1.1 }}>🤝 Duo coopératif</h1>
          <p style={{ margin: 0, color: T.textMuted, fontSize: 15, lineHeight: 1.55 }}>Vous êtes deux espions : retrouvez les 15 agents cachés avant la fin du temps, sans toucher un piège. Vous vous passez le téléphone à chaque indice.</p>
          <div style={panneau}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[['A', 'Joueur 1'], ['B', 'Joueur 2']].map(([j, défaut]) => (
                <label key={j} style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 700 }}>
                  {défaut}
                  <input name={`nom-${j}`} value={noms[j]} onChange={e => setNoms({ ...noms, [j]: e.target.value })} maxLength={14} placeholder={défaut} autoComplete="off" autoCorrect="off" spellCheck={false}
                    style={{ minHeight: 48, padding: '0 12px', borderRadius: 12, border: `1.5px solid ${T.border}`, background: T.bg, color: T.text, fontSize: 16, fontFamily: grotesk, boxSizing: 'border-box', width: '100%' }} />
                </label>
              ))}
            </div>
            <div role="radiogroup" aria-label="Difficulté" style={{ display: 'grid', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>Temps disponible</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {DIFFICULTÉS.map(([id, nom, n]) => (
                  <button key={id} type="button" role="radio" aria-checked={difficulté === id} data-difficulté={id} onClick={() => setDifficulté(id)}
                    style={{ minHeight: 58, borderRadius: 12, cursor: 'pointer', fontFamily: grotesk, border: `1.5px solid ${difficulté === id ? T.accent : T.border}`, background: difficulté === id ? T.accent : T.bg, color: difficulté === id ? T.accentText : T.text, display: 'grid', placeItems: 'center', gap: 0, padding: '4px 2px' }}>
                    <b style={{ fontSize: 15 }}>{nom}</b><span style={{ fontSize: 12, opacity: 0.85 }}>{n} jetons</span>
                  </button>
                ))}
              </div>
            </div>
            <button type="button" data-action="lancer" onClick={lancerDuo} style={bouton()}>Lancer la partie</button>
          </div>
          <button type="button" onClick={() => ouvrirRègles('duo')} style={bouton(false)}>Lire les règles</button>
        </div>
      </div>
    )
  }

  // ----- réglages des équipes -----
  if (écran === 'classique') {
    return (
      <div style={page}>
        <div style={{ maxWidth: 560, margin: '0 auto', display: 'grid', gap: 14 }}>
          {retour('accueil', 'Mots secrets')}
          <h1 style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(28px, 6vw, 36px)', margin: 0, lineHeight: 1.1 }}>⚔️ Rouge contre Bleu</h1>
          <p style={{ margin: 0, color: T.textMuted, fontSize: 15, lineHeight: 1.55 }}>À quatre ou plus : formez deux équipes, <b style={{ color: '#c8402f' }}>Rouge</b> et <b style={{ color: '#2f6fc8' }}>Bleu</b>. Chaque équipe choisit un espion ; l'espion donne les indices, les autres devinent.</p>
          <div style={panneau}>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14.5, lineHeight: 1.6 }}>
              <li>Le téléphone circule : l'espion de l'équipe qui joue le prend pour voir la clé et donner un indice.</li>
              <li>Puis il le passe à ses équipiers, qui choisissent les mots.</li>
              <li>L'équipe qui commence est tirée au sort : elle a 9 cibles, l'autre 8.</li>
            </ul>
            <button type="button" data-action="lancer" onClick={() => lancer({ mode: 'classique' })} style={bouton()}>Lancer la partie</button>
          </div>
          <button type="button" onClick={() => ouvrirRègles('classique')} style={bouton(false)}>Lire les règles</button>
        </div>
      </div>
    )
  }

  // ----- accueil -----
  const modes = [
    { id: 'duo', emoji: '🤝', nom: 'Duo coopératif', accroche: 'À deux, sur le même téléphone', détail: 'Deux espions, une seule grille : trouvez les 15 agents avant d\'être à court de temps.', fond: 'linear-gradient(135deg, #1f6a54, #2f9e5e)' },
    { id: 'classique', emoji: '⚔️', nom: 'Rouge contre Bleu', accroche: 'À quatre ou plus, en équipes', détail: 'Un espion par équipe donne les indices : la première équipe qui trouve toutes ses cibles gagne.', fond: 'linear-gradient(135deg, #c8402f, #2f6fc8)' },
  ]
  const { parties, victoires } = sauv.stats
  return (
    <div style={page}>
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
          <Link to={`/jeux/${espace}`} style={{ display: 'flex', alignItems: 'center', gap: 6, color: T.textMuted, fontSize: 13, fontFamily: grotesk, minHeight: 36, textDecoration: 'none' }}><Icon nom="fleche" taille={13} style={{ transform: 'rotate(180deg)' }} /> Jeux</Link>
          <BoutonIcone icon={mode === 'sombre' ? 'soleil' : 'lune'} title={mode === 'sombre' ? 'Thème clair' : 'Thème sombre'} onClick={basculer} />
        </div>
        <h1 style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(28px, 6vw, 38px)', margin: '0 0 6px', lineHeight: 1.1 }}>🕵️ Mots secrets</h1>
        <p style={{ margin: '0 0 18px', color: T.textMuted, fontSize: 15, lineHeight: 1.5 }}>Un mot pour en faire trouver plusieurs : donne le bon indice sans toucher le piège.</p>

        {partie && reprise && (
          <section data-reprise aria-label="Partie en cours" style={{ ...panneau, marginBottom: 16, borderColor: T.accent }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: T.accent, textTransform: 'uppercase', letterSpacing: '.05em' }}>Partie en cours</div>
              <div style={{ fontWeight: 800, fontSize: 18, marginTop: 2 }}>{reprise.titre}</div>
              <div style={{ color: T.textMuted, fontSize: 14, marginTop: 2 }}>{reprise.détail}</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10 }}>
              <button type="button" data-action="reprendre" onClick={() => setÉcran('partie')} style={bouton()}>Reprendre ▶</button>
              <button type="button" data-action="abandonner" onClick={abandonner} style={{ ...bouton(false), color: abandon ? T.danger : T.text, borderColor: abandon ? T.danger : T.border, fontSize: 14 }}>{abandon ? 'Confirmer ?' : 'Abandonner'}</button>
            </div>
          </section>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 16 }}>
          {modes.map(m => (
            <button key={m.id} type="button" data-mode={m.id} aria-label={`${m.nom} : ${m.accroche}`} onClick={() => setÉcran(m.id)}
              style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 18, minHeight: 190, borderRadius: 20, border: '3px solid rgba(255,255,255,.22)', background: m.fond, color: '#fff', textAlign: 'left', cursor: 'pointer', boxShadow: '0 6px 20px rgba(0,0,0,.18)', boxSizing: 'border-box', fontFamily: 'inherit' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span aria-hidden="true" style={{ fontSize: 46, lineHeight: 1 }}>{m.emoji}</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 22, lineHeight: 1.15, fontFamily: grotesk }}>{m.nom}</div>
                  <div style={{ fontSize: 13.5, opacity: 0.95, marginTop: 2 }}>{m.accroche}</div>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, opacity: 0.95 }}>{m.détail}</p>
              <span style={{ marginTop: 'auto', alignSelf: 'flex-end', padding: '9px 18px', borderRadius: 999, fontWeight: 800, fontSize: 14, background: '#ffd24a', color: '#3a2410' }}>Jouer ▶</span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
          <button type="button" data-action="règles" onClick={() => ouvrirRègles('accueil')} style={{ ...bouton(false), minHeight: 44, fontSize: 14 }}>📖 Règles du jeu</button>
          {parties > 0 && <span data-stats style={{ color: T.textMuted, fontSize: 13.5 }}>🏆 {victoires} victoire{victoires > 1 ? 's' : ''} en duo · {parties} partie{parties > 1 ? 's' : ''} jouée{parties > 1 ? 's' : ''}</span>}
        </div>
      </div>
    </div>
  )
}

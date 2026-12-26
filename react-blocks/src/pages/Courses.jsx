// Courses et menus (/courses/:espace) : une liste par rayon à cocher au magasin, les achats habituels, et le menu de la
// semaine qui remplit la liste. Une seule liste par foyer. Logique : lib/quotidien/courses.js.
import { useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import EnTetePilotage from '../components/EnTetePilotage'
import PanneauSync from '../components/PanneauSync'
import Dictée from '../components/Dictee'
import { stylesPilotage } from '../lib/stylesPilotage'
import { useTheme } from '../lib/theme'
import { FOYERS, foyerDeLEspace } from '../lib/foyers'
import { useDonnéesSynchronisées } from '../lib/synchro'
import { ajouter, aujourdhui, jour } from '../lib/plan/moteur'
import { RAYONS, ajouterArticles, changerRayon, cocherArticle, compléterCourses, finirCourses, habituelsProposés, ingrédientsDes, lireArticles, parRayon, recetteDe, réglerIngrédients, réglerMenu } from '../lib/quotidien/courses'

export default function Courses() {
  const { espace } = useParams(), foyer = FOYERS[foyerDeLEspace(espace)], T = useTheme(), S = stylesPilotage(T), base = `${foyer.préfixe}perso`
  const config = useMemo(() => ({ id: `courses-${base}`, stockage: `react-blocs-courses-${base}`, chemin: `react-blocks/src/data/courses-${base}.json`, données: {}, créerSiAbsent: true }), [base])
  const { data, setData, token, statut, erreur, connecter, déconnecter } = useDonnéesSynchronisées(config, compléterCourses)
  const [vue, setVue] = useState('liste'), [saisie, setSaisie] = useState(''), [ouvert, setOuvert] = useState(null), [message, setMessage] = useState(null)
  const champ = useRef(null)
  const maj = fn => setData(d => fn(compléterCourses(d)))
  const dire = (texte, annuler) => { setMessage({ texte, annuler }); setTimeout(() => setMessage(m => (m?.texte === texte ? null : m)), 7000) }
  const ajouterTexte = t => { const l = lireArticles(t); if (l.length) maj(d => ajouterArticles(d, l)); setSaisie('') }
  const àPrendre = data.articles.filter(a => !a.coché), pris = data.articles.filter(a => a.coché), habituels = habituelsProposés(data)
  const finir = () => { const avant = data; maj(finirCourses); dire(`${pris.length} article${pris.length > 1 ? 's' : ''} rangé${pris.length > 1 ? 's' : ''} dans tes achats habituels.`, () => setData(avant)) }
  const envoyer = async () => { const t = parRayon(àPrendre).map(r => `${r.nom}\n${r.articles.map(a => `- ${a.qté ? `${a.qté} ` : ''}${a.nom}`).join('\n')}`).join('\n\n'); try { if (navigator.share) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); dire('Liste copiée.') } } catch { /* partage annulé */ } }

  const ligne = a => (
    <li key={a.id} style={{ borderTop: `1px solid ${T.border}` }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button onClick={() => maj(d => cocherArticle(d, a.id))} role="checkbox" aria-checked={a.coché} aria-label={a.nom} style={{ flex: 1, minWidth: 0, minHeight: 52, display: 'flex', alignItems: 'center', gap: 12, border: 'none', background: 'none', color: a.coché ? T.textMuted : T.text, textAlign: 'left', fontSize: 16.5, cursor: 'pointer', touchAction: 'manipulation', padding: 0 }}>
          <span aria-hidden="true" style={{ width: 26, height: 26, flexShrink: 0, borderRadius: 8, border: '2px solid #237a52', background: a.coché ? '#237a52' : 'transparent', color: '#fff', fontWeight: 800, display: 'grid', placeItems: 'center' }}>{a.coché ? '✓' : ''}</span>
          <span style={{ textDecoration: a.coché ? 'line-through' : 'none', overflowWrap: 'anywhere' }}>{a.nom}{a.qté && <span style={{ color: T.textMuted }}> · {a.qté}</span>}</span>
        </button>
        <button onClick={() => setOuvert(o => (o === a.id ? null : a.id))} aria-expanded={ouvert === a.id} aria-label={`Modifier ${a.nom}`} style={{ width: 44, height: 44, border: 'none', background: 'none', color: T.textMuted, fontSize: 20, cursor: 'pointer' }}>⋯</button>
      </div>
      {ouvert === a.id && (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 90px) minmax(0, 1fr) 48px', gap: 6, paddingBottom: 10 }}>
          <input defaultValue={a.qté} aria-label={`Quantité de ${a.nom}`} placeholder="Quantité" onBlur={e => maj(d => ({ ...d, articles: d.articles.map(x => (x.id === a.id ? { ...x, qté: e.target.value.trim() } : x)) }))} style={S.champ} />
          <select value={a.rayon} aria-label={`Rayon de ${a.nom}`} onChange={e => maj(d => changerRayon(d, a.id, e.target.value))} style={S.champ}>{RAYONS.map(([id, nom]) => <option key={id} value={id}>{nom}</option>)}</select>
          <button onClick={() => { const avant = data; maj(d => ({ ...d, articles: d.articles.filter(x => x.id !== a.id) })); dire(`${a.nom} retiré.`, () => setData(avant)) }} aria-label={`Retirer ${a.nom}`} style={{ ...S.bouton(false), padding: 0, color: T.danger }}>✕</button>
        </div>
      )}
    </li>
  )
  const auj = aujourdhui(), semaine = Array.from({ length: 7 }, (_, i) => ajouter(auj, i)), manque = ingrédientsDes(data, semaine)
  return (
    <div style={S.page}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <EnTetePilotage T={T} foyer={foyer} actif="courses" titre="🛒 Courses" sousTitre={àPrendre.length ? `${àPrendre.length} article${àPrendre.length > 1 ? 's' : ''} à prendre` : 'Rien à acheter pour l\'instant.'} />
        <div role="tablist" aria-label="Vue" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>{[['liste', '🛒 Ma liste'], ['menu', '🍽️ Menu de la semaine']].map(([id, nom]) => <button key={id} role="tab" aria-selected={vue === id} onClick={() => setVue(id)} style={{ ...S.puce(vue === id), minHeight: 46, borderRadius: 12 }}>{nom}</button>)}</div>
        {message && <p role="status" style={{ ...S.carte, display: 'flex', alignItems: 'center', gap: 10, padding: 10, fontSize: 14.5 }}><span style={{ flex: 1 }}>{message.texte}</span>{message.annuler && <button onClick={() => { message.annuler(); setMessage(null) }} style={{ ...S.bouton(false), minHeight: 44 }}>Annuler</button>}</p>}

        {vue === 'liste' ? (
          <>
            <form onSubmit={e => { e.preventDefault(); ajouterTexte(saisie) }} style={{ ...S.carte, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 8 }}>
              <div style={{ display: 'flex', gap: 6 }}><input ref={champ} value={saisie} onChange={e => setSaisie(e.target.value)} enterKeyHint="done" aria-label="Ajouter des articles" placeholder="Lait, 6 œufs, 2 kg de pommes" style={{ ...S.champ, flex: 1, minWidth: 0 }} /><button type="submit" disabled={!saisie.trim()} style={{ ...S.bouton(true), minHeight: 46, opacity: saisie.trim() ? 1 : 0.5 }}>Ajouter</button></div>
              <Dictée T={T} obtenirInput={() => champ.current} setValeur={setSaisie} taille={44} />
              {habituels.length > 0 && <div role="group" aria-label="Achats habituels" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{habituels.map(h => <button key={h.id} type="button" onClick={() => maj(d => ajouterArticles(d, [{ nom: h.nom, rayon: h.rayon }]))} style={{ ...S.puce(false), minHeight: 44 }}>＋ {h.nom}</button>)}</div>}
            </form>
            {parRayon(àPrendre).map(r => <section key={r.id} style={S.carte} aria-label={r.nom}><h2 style={{ ...S.titre, marginBottom: 4 }}>{r.nom}</h2><ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>{r.articles.map(ligne)}</ul></section>)}
            {pris.length > 0 && <section style={{ ...S.carte, opacity: 0.85 }} aria-label="Dans le panier"><h2 style={{ ...S.titre, marginBottom: 4 }}>🧺 Dans le panier ({pris.length})</h2><ul style={{ listStyle: 'none', margin: '0 0 10px', padding: 0 }}>{pris.map(ligne)}</ul><button onClick={finir} style={{ ...S.bouton(true), width: '100%', minHeight: 48 }}>✓ Courses finies</button></section>}
            {àPrendre.length > 0 && <button onClick={envoyer} style={{ ...S.bouton(false), width: '100%', minHeight: 48, marginBottom: 14 }}>📤 Envoyer la liste à quelqu'un</button>}
          </>
        ) : (
          <>
            <datalist id="recettes">{data.recettes.map(r => <option key={r.id} value={r.nom} />)}</datalist>
            {semaine.map(j => {
              const plat = data.menus[j] || '', r = recetteDe(data, plat), nom = j === auj ? 'Aujourd\'hui' : jour(j).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric' }).replace(/^./, c => c.toUpperCase())
              return (
                <section key={j} style={{ ...S.carte, padding: 12, marginBottom: 8 }} aria-label={nom}>
                  <label style={{ display: 'grid', gridTemplateColumns: '104px minmax(0, 1fr)', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14.5 }}>{nom}<input key={plat} defaultValue={plat} list="recettes" placeholder="Un plat…" enterKeyHint="done" onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur() }} onBlur={e => { if (e.target.value.trim() !== plat) maj(d => réglerMenu(d, j, e.target.value)) }} style={S.champ} /></label>
                  {plat && <label style={{ display: 'grid', gap: 4, marginTop: 8, fontSize: 13, color: T.textMuted }}>Ingrédients (gardés pour la prochaine fois)<input key={`${plat}-${r?.ingrédients || ''}`} defaultValue={r?.ingrédients || ''} aria-label={`Ingrédients de ${plat}`} placeholder="500 g de semoule, carottes, poulet" enterKeyHint="done" onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur() }} onBlur={e => { if (e.target.value.trim() !== (r?.ingrédients || '')) maj(d => réglerIngrédients(d, plat, e.target.value)) }} style={S.champ} /></label>}
                </section>
              )
            })}
            <button disabled={!manque.length} onClick={() => { const avant = data; maj(d => ajouterArticles(d, manque)); setVue('liste'); dire(`${manque.length} ingrédient${manque.length > 1 ? 's' : ''} dans ta liste. Retire ce que tu as déjà.`, () => setData(avant)) }} style={{ ...S.bouton(true), width: '100%', minHeight: 50, margin: '6px 0 14px', opacity: manque.length ? 1 : 0.5 }}>🛒 Mettre les ingrédients dans ma liste{manque.length ? ` (${manque.length})` : ''}</button>
          </>
        )}
        <PanneauSync statut={statut} erreur={erreur} token={token} connecter={connecter} déconnecter={déconnecter} nomFichier={`courses-${base}.json`} />
      </div>
    </div>
  )
}

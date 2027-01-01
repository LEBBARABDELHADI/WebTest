// « LE PALAIS DE LA MÉMOIRE » : la salle de cinéma du troisième film, avec toutes ses dates pour réviser.
import { useState } from 'react'
import SalleCommune from './SalleCommune'
import { FILM3, CHAPITRES3, chapitreÀ3, tempsTotal3, datesParSalle, lireReprise3, garderReprise3 } from '../../../lib/livret2026/salle/film3'
import DATES from '../../../lib/livret2026/salle/dates3.json'
import CRÉDITS from '../../../lib/livret2026/salle/credits3.json'

const SALLES = datesParSalle(DATES)
const CSS = `
.pm-salle { border: 1px solid rgba(255,255,255,.12); border-radius: 14px; margin: 0 0 10px; background: #0d0c0b }
.pm-salle > summary { cursor: pointer; min-height: 52px; padding: 6px 14px; display: flex; align-items: center; gap: 10px; font-weight: 700; list-style: none }
.pm-salle > summary::-webkit-details-marker { display: none }
.pm-salle > summary::before { content: '▸'; color: #e6c27a; transition: transform .2s }
.pm-salle[open] > summary::before { transform: rotate(90deg) }
.pm-salle > summary small { margin-left: auto; font-weight: 500; opacity: .7; white-space: nowrap }
.pm-dates { list-style: none; margin: 0; padding: 0 8px 8px }
.pm-dates li { display: grid; grid-template-columns: 1fr 46px; gap: 8px; align-items: center; border-top: 1px solid rgba(255,255,255,.08) }
.pm-carte { min-height: 54px; padding: 8px 6px; border: 0; background: none; color: inherit; text-align: left; display: block; width: 100%; font-size: 15px; line-height: 1.35 }
button.pm-carte { cursor: pointer }
.pm-date { display: block; color: #e6c27a; font-family: Georgia, "Times New Roman", serif; font-size: 18px; margin-bottom: 1px }
.pm-page { opacity: .65; font-size: 13px; white-space: nowrap }
.pm-voir { width: 46px; height: 46px; border-radius: 50%; border: 1px solid rgba(230,194,122,.5); background: none; color: #e6c27a; font-size: 15px; cursor: pointer }
.pm-voir:hover { background: rgba(230,194,122,.14) }
@media (prefers-reduced-motion: reduce) { .pm-salle > summary::before { transition: none } }
`

// Toutes les dates du film : les relire, les cacher pour s'interroger, ou revoir l'instant où elles sont racontées.
function Dates({ aller }) {
  const [cachées, setCachées] = useState(false)
  const [vues, setVues] = useState(() => new Set())
  const montrer = k => setVues(v => new Set(v).add(k))
  return (
    <section aria-label="Les dates du film">
      <style>{CSS}</style>
      <h2 className="sa-h">Les {DATES.length} dates du film</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 12 }}>
        <button type="button" className="sa-b" aria-pressed={cachées} onClick={() => { setCachées(c => !c); setVues(new Set()) }}>{cachées ? '👁 Montrer les dates' : '🙈 Cacher les dates'}</button>
        <span style={{ fontSize: 14, opacity: .75, flex: '1 1 220px' }}>{cachées ? 'Dis la date à voix haute, puis touche la ligne pour vérifier.' : 'Touche ▶ pour revoir l’instant dans le film.'}</span>
      </div>
      {SALLES.map(s => (
        <details key={s.titre} className="pm-salle">
          <summary>{s.num && `${s.num} · `}{s.titre}<small>{cachées ? `${s.dates.filter((_, i) => vues.has(s.titre + i)).length} / ${s.dates.length}` : s.dates.length}</small></summary>
          <ul className="pm-dates">
            {s.dates.map((d, i) => {
              const k = s.titre + i, secret = cachées && !vues.has(k)
              const contenu = <><span className="pm-date">{secret ? '? ? ?' : d.d}</span>{d.q} <span className="pm-page">· p. {d.page}</span></>
              return (
                <li key={k}>
                  {secret ? <button type="button" className="pm-carte" aria-label={`Montrer la date : ${d.q}`} onClick={() => montrer(k)}>{contenu}</button> : <div className="pm-carte">{contenu}</div>}
                  <button type="button" className="pm-voir" aria-label={`Revoir dans le film : ${d.q}`} onClick={() => aller({ p: d.p, t: d.t })}>▶</button>
                </li>
              )
            })}
          </ul>
        </details>
      ))}
    </section>
  )
}

const Lien = ({ href, children }) => (href ? <a href={href} target="_blank" rel="noreferrer">{children}</a> : children)
const Liste = ({ titre, children }) => <><h3 className="sa-h">{titre}</h3><ul style={{ paddingLeft: 18 }}>{children}</ul></>

function Crédits() {
  return (
    <>
      <Liste titre="Là où le livret mérite une précision">{CRÉDITS.precisions.map(f => <li key={f.quoi}>{f.quoi} <Lien href={f.lien}>{f.source}</Lien></li>)}</Liste>
      <h3 className="sa-h">Musique</h3>
      <p style={{ fontSize: 14, lineHeight: 1.55 }}>{CRÉDITS.musiques.map(m => `« ${m} »`).join(', ')} by Scott Buckley – released under <Lien href="https://creativecommons.org/licenses/by/4.0/">CC-BY 4.0</Lien>. <Lien href="https://www.scottbuckley.com.au">www.scottbuckley.com.au</Lien>. Extraits raccourcis et mixés.</p>
      <Liste titre="Scènes : films de fiction muets, mis en couleur">{CRÉDITS.muets.map(f => <li key={f.titre}><Lien href={f.lien}>{f.titre}</Lien>, {f.auteur}, {f.annee}. {f.source}</li>)}</Liste>
      <Liste titre="Films d’archives, en noir et blanc">{CRÉDITS.films.map(f => <li key={f.titre}><Lien href={f.lien}>{f.titre}</Lien>. {f.source}</li>)}</Liste>
      <Liste titre="Peintures, sculptures, estampes et photographies">{CRÉDITS.oeuvres.map(o => <li key={o.titre + o.auteur}><Lien href={o.lien}>{o.titre}</Lien>{o.auteur ? `, ${o.auteur}` : ''}{o.annee ? `, ${o.annee}` : ''}. {o.source}</li>)}</Liste>
      <Liste titre="La galerie, les outils, les polices">{CRÉDITS.donnees.map(d => <li key={d.quoi}><strong>{d.quoi}</strong> : <Lien href={d.lien}>{d.source}</Lien></li>)}</Liste>
    </>
  )
}

const FICHE = {
  ...FILM3, dossier: 'film3/', marque: 'Le troisième film', genre: 'en deux parties · format cinéma · pour apprendre et retenir les événements du Livret du citoyen 2026', fin: 'L’image est sur le mur. La date est à toi.', Crédits, Dates,
  parties: FILM3.parties.map((x, i) => ({ ...x, téléchargement: `PALAIS-DE-LA-MEMOIRE-partie-${i + 1}.mp4` })),
  chapitres: CHAPITRES3, chapitreÀ: chapitreÀ3, temps: tempsTotal3, lireReprise: lireReprise3, garderReprise: garderReprise3,
  àSavoir: 'Comment le regarder : à la fin de chaque salle, le film pose des questions et laisse un silence. Réponds avant que la date s’allume. Les faits viennent du Livret du citoyen ; quelques précisions sont dans « Sources et crédits ». Film personnel : ce n’est pas une publication officielle. Les deux voix sont des voix de synthèse. La galerie est un décor fabriqué par ordinateur, et les scènes en couleur viennent de films de fiction muets, coloriés par ordinateur : ce ne sont pas des images d’époque. Aucun visage n’a été modifié ; seul le fond de quelques portraits a été élargi. Certaines images illustrent une époque sans montrer l’événement exact. Quand aucune image libre n’existait, le nom ou le symbole est gravé dans la pierre.',
}

export default function SallePalais(props) { return <SalleCommune fiche={FICHE} {...props} /> }

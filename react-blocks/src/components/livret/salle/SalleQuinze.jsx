// « QUINZE SIÈCLES » : la salle de cinéma du second film, en deux parties.
import SalleCommune from './SalleCommune'
import { FILM2, CHAPITRES2, chapitreÀ2, tempsTotal, lireReprise2, garderReprise2 } from '../../../lib/livret2026/salle/film2'
import CRÉDITS from '../../../lib/livret2026/salle/credits2.json'

const Lien = ({ href, children }) => (href ? <a href={href} target="_blank" rel="noreferrer">{children}</a> : children)
const Liste = ({ titre, children }) => <><h3 className="sa-h">{titre}</h3><ul style={{ paddingLeft: 18 }}>{children}</ul></>

function Crédits() {
  return (
    <>
      <Liste titre="Les faits : où ils ont été vérifiés">{CRÉDITS.faits.map(f => <li key={f.lien}><Lien href={f.lien}>{f.quoi}</Lien></li>)}</Liste>
      <Liste titre="Scènes : films de fiction muets, mis en couleur">{CRÉDITS.muets.map(f => <li key={f.titre}><Lien href={f.lien}>{f.titre}</Lien>, {f.auteur}, {f.annee}. {f.source}</li>)}</Liste>
      <h3 className="sa-h">Musique</h3>
      <p style={{ fontSize: 14, lineHeight: 1.55 }}>{CRÉDITS.musiques.map(m => `« ${m} »`).join(', ')} by Scott Buckley – released under <Lien href="https://creativecommons.org/licenses/by/4.0/">CC-BY 4.0</Lien>. <Lien href="https://www.scottbuckley.com.au">www.scottbuckley.com.au</Lien>. Extraits raccourcis et mixés.</p>
      <Liste titre="Peintures, estampes et photographies">{CRÉDITS.oeuvres.map(o => <li key={o.titre + o.auteur}><Lien href={o.lien}>{o.titre}</Lien>, {o.auteur}{o.annee ? `, ${o.annee}` : ''}. {o.source}</li>)}</Liste>
      <h3 className="sa-h">Gravures du XIXe siècle, mises en couleur</h3>
      <p style={{ fontSize: 14, lineHeight: 1.55 }}>{CRÉDITS.gravures.source}. {CRÉDITS.gravures.titres.join(' ; ')}. Volumes : {CRÉDITS.gravures.liens.map((l, i) => <span key={l}>{i > 0 && ', '}<Lien href={l}>{i + 1}</Lien></span>)}.</p>
      <Liste titre="Films d’archives, en noir et blanc">{CRÉDITS.films.map(f => <li key={f.titre}><Lien href={f.lien}>{f.titre}</Lien>. {f.source}</li>)}</Liste>
      <Liste titre="Cartes, outils, polices">{CRÉDITS.donnees.map(d => <li key={d.quoi}><strong>{d.quoi}</strong> : <Lien href={d.lien}>{d.source}</Lien></li>)}</Liste>
    </>
  )
}

const FICHE = {
  ...FILM2, dossier: 'film2/', marque: 'Le second film', genre: 'en deux parties · format cinéma · d’après le Livret du citoyen 2026, complété par l’histoire de France', fin: 'Quinze siècles l’ont faite. À toi, maintenant, d’en prendre soin.', Crédits,
  parties: FILM2.parties.map((x, i) => ({ ...x, téléchargement: `QUINZE-SIECLES-partie-${i + 1}.mp4` })),
  chapitres: CHAPITRES2, chapitreÀ: chapitreÀ2, temps: tempsTotal, lireReprise: lireReprise2, garderReprise: garderReprise2,
  àSavoir: 'Les chapitres marqués « dans le Livret » s’appuient sur le Livret du citoyen ; les autres viennent d’autres sources d’histoire, citées plus bas. Film personnel : ce n’est pas une publication officielle. En couleur, des scènes jouées : elles viennent de films de fiction muets, mis en couleur et nettoyés par ordinateur, et les gravures ont été coloriées de la même façon. Ce ne sont donc pas des images d’époque. En noir et blanc, de 1900 à 1960 environ, des archives filmées. Les deux voix sont des voix de synthèse. Les tableaux bougent par un mouvement de caméra ; aucun visage n’a été modifié. Certaines images illustrent une époque sans montrer l’événement exact.',
}

export default function SalleQuinze(props) { return <SalleCommune fiche={FICHE} {...props} /> }

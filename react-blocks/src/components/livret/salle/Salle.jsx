// « FRANCE » : la salle de cinéma du premier film.
import SalleCommune from './SalleCommune'
import { FILM, CHAPITRES, chapitreÀ, lireReprise, garderReprise } from '../../../lib/livret2026/salle/film'
import CRÉDITS from '../../../lib/livret2026/salle/credits.json'

function Crédits() {
  return (
    <>
      <h3 className="sa-h" style={{ marginTop: 10 }}>Musique</h3>
      <p style={{ fontSize: 14, lineHeight: 1.55 }}>{CRÉDITS.musiques.map(m => `« ${m} »`).join(', ')} by Scott Buckley – released under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC-BY 4.0</a>. <a href="https://www.scottbuckley.com.au" target="_blank" rel="noreferrer">www.scottbuckley.com.au</a>. Extraits raccourcis et mixés. {CRÉDITS.marseillaise}.</p>
      <h3 className="sa-h">Peintures, estampes et photographies</h3>
      <ul style={{ paddingLeft: 18 }}>{CRÉDITS.oeuvres.map(o => <li key={o.titre + o.auteur}>{o.lien ? <a href={o.lien} target="_blank" rel="noreferrer">{o.titre}</a> : o.titre}, {o.auteur}{o.annee ? `, ${o.annee}` : ''}. {o.source}</li>)}</ul>
      <h3 className="sa-h">Films d’archives</h3>
      <ul style={{ paddingLeft: 18 }}>{CRÉDITS.films.map(f => <li key={f.titre}><a href={f.lien} target="_blank" rel="noreferrer">{f.titre}</a>{f.note ? ` : ${f.note}` : ''}. {f.source}</li>)}</ul>
      <h3 className="sa-h">Cartes, Terre, dessins, polices</h3>
      <ul style={{ paddingLeft: 18 }}>{CRÉDITS.donnees.map(d => <li key={d.quoi}><strong>{d.quoi}</strong> : <a href={d.lien} target="_blank" rel="noreferrer">{d.source}</a></li>)}</ul>
    </>
  )
}

const FICHE = {
  ...FILM, dossier: 'film/', marque: 'Le film du Livret', genre: 'format cinéma · histoire et géographie, d’après le Livret du citoyen 2026', fin: 'La suite de l’histoire s’écrit avec toi.', Crédits,
  parties: [{ nom: '', secondes: FILM.secondes, fichiers: FILM.fichiers, sousTitres: 'france.vtt', téléchargement: 'FRANCE-le-film.mp4' }],
  chapitres: CHAPITRES.map(c => ({ p: 0, ...c })), chapitreÀ: (p, t) => chapitreÀ(t), temps: (p, t) => t,
  lireReprise: () => { const t = lireReprise(); return t ? { p: 0, t } : null }, garderReprise: (p, t, d) => garderReprise(t, d),
  àSavoir: 'Les faits racontés viennent du Livret du citoyen. Le film est personnel : ce n’est pas une publication officielle. Les deux voix sont des voix de synthèse. Les tableaux et les photos bougent par un mouvement de caméra ; aucun visage n’a été modifié. Certaines images illustrent une époque sans montrer l’événement exact.',
}

export default function Salle(props) { return <SalleCommune fiche={FICHE} {...props} /> }

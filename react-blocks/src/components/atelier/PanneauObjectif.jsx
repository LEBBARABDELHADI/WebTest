// Un objectif ouvert : où il en est, le remplir tout seul, ses tâches (renommer, supprimer, ajouter), le supprimer.
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { dateCourte, heures, réalisés } from '../../lib/plan/moteur'
import { décrire, fileDe, météo, prix, répartir, resteÀPoser, RYTHMES, àVenir } from '../../lib/atelier/calendrier'
import { couleurDe, phrase, pluriel } from './outils'
import ChampRapide from './ChampRapide'
import Tete, { Corbeille } from './Tete'

export function PanneauObjectif({ ctx, objectifId, gestes, titreRef }) {
  const { plan, atelier, auj, espace } = ctx
  const [sûr, setSûr] = useState(false)
  const o = plan.objectifs.find(x => x.id === objectifId), certif = o?.type === 'certification', temps = météo(plan, objectifId, { semaine: atelier.rythme, auj })
  const réal = réalisés(plan.sessions), siennes = fileDe(plan, objectifId), ids = new Set(plan.tâches.filter(t => (t.objectifId || '') === objectifId).map(t => t.id))
  const futures = plan.placements.filter(p => ids.has(p.tâcheId) && àVenir(p, auj)).length, finies = ids.size - siennes.length
  const manquées = plan.placements.filter(p => p.date < auj && !p.fait && p.état !== 'manqué' && siennes.some(t => t.id === p.tâcheId)).length
  const part = m => `${(m / Math.max(1, temps.total)) * 100}%`, couleur = couleurDe(plan, objectifId)
  return (
    <>
      <Tete titreRef={titreRef} retour={gestes.revenir} titre={`${temps.emoji} ${o?.titre || 'Tâches perso'}`} detail={temps.jours == null || temps.jours < 0 ? undefined : temps.jours === 0 ? 'Arrivée aujourd\'hui' : `Arrivée dans ${pluriel(temps.jours, 'jour')}, le ${dateCourte(o.échéance)}`} />
      <p style={{ fontSize: 14.5 }}>{certif && temps.àPoser ? `${heures(temps.fait)} faites sur ${heures(temps.total)}.` : temps.texte}</p>
      {temps.total > 0 && (
        <div>
          <div className="at-jauge" role="img" aria-label={`Fait ${heures(temps.fait)}, posé ${heures(temps.posé)}, à poser ${heures(temps.àPoser)}`}><span style={{ width: part(temps.fait), background: couleur }} /><span style={{ width: part(temps.posé), background: couleur, opacity: 0.45 }} /></div>
          <p className="at-doux" style={{ marginTop: 6 }}>{[[temps.fait, 'faites'], [temps.posé, 'posées'], [temps.àPoser, 'à poser']].filter(([m]) => m).map(([m, n]) => `${heures(m)} ${n}`).join(' · ')}</p>
        </div>
      )}
      {manquées > 0 && !certif && <p className="at-doux">{pluriel(manquées, 'séance passée', 'séances passées')} sans être {manquées > 1 ? 'cochées' : 'cochée'} : ce temps est revenu dans « à poser ».</p>}
      {certif ? <p className="at-doux">Ses séances et ses tâches se gèrent dans <Link to={`/plan/${espace}`} style={{ color: 'var(--accent)', padding: '12px 0' }}>Mon plan</Link>, qui connaît l'ordre des cours.</p> : (
        <>
          {temps.àPoser > 0 && <button className="at-btn plein at-large" onClick={() => gestes.remplir(objectifId)}>✨ Remplir tout seul ({heures(temps.àPoser)} à poser)</button>}
          <div className="at-pile" style={{ gap: 8 }}>
            {siennes.length > 0 && (
              <ul className="at-taches" aria-label="Ses tâches">
                {siennes.map(t => {
                  const reste = resteÀPoser(plan, t, auj, réal)
                  return (
                    <li key={t.id}>
                      <span>
                        <input defaultValue={t.titre} key={t.titre} maxLength={140} aria-label={`Nom de la tâche ${t.titre}`} enterKeyHint="done" onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur() }} onBlur={e => { const v = e.target.value.trim(); if (v && v !== t.titre) gestes.renommer(t, v); else e.target.value = t.titre }} />
                        <span className="at-doux">{reste ? `${heures(reste)} à poser` : 'tout est posé'}{t.échéance ? ` · avant le ${dateCourte(t.échéance)}` : ''}</span>
                      </span>
                      <button className="at-corbeille" aria-label={`Supprimer la tâche ${t.titre}`} onClick={() => gestes.supprimerTâche(t)}><Corbeille /></button>
                    </li>
                  )
                })}
              </ul>
            )}
            <ChampRapide ctx={ctx} nom="Ajouter une tâche" exemple="Ajouter : Lab 3, 1 h" envoyer={v => gestes.ajouterTâche(objectifId, v)} />
          </div>
        </>
      )}
      {(futures > 0 || (o && !certif)) && (sûr ? (
        <div className="at-reglage">
          <p>{ids.size ? `${pluriel(ids.size, 'tâche')}${finies ? ` (dont ${pluriel(finies, 'terminée')})` : ''}${futures ? ` et ${pluriel(futures, 'séance')} à venir` : ''} ${ids.size + futures > 1 ? 'seront supprimées' : 'sera supprimée'}. Le temps déjà fait reste compté.` : 'Supprimer cet objectif ?'} Tes idées restent à l'étape Idées.</p>
          <div className="at-ligne"><button className="at-btn danger rempli" onClick={() => gestes.supprimerObjectif(o)}>Supprimer</button><button className="at-btn" autoFocus onClick={() => { titreRef.current?.focus({ preventScroll: true }); setSûr(false) }}>Garder</button></div>
        </div>
      ) : (
        <div className="at-pile" style={{ gap: 8, borderTop: '1px solid var(--border)', paddingTop: 12 }}>
          {futures > 0 && <button className="at-btn at-large danger" onClick={() => gestes.réinitialiser(objectifId)}>Supprimer ses séances à venir ({futures})</button>}
          {o && !certif && <button className="at-btn at-large danger" onClick={() => setSûr(true)}>Supprimer l'objectif</button>}
        </div>
      ))}
    </>
  )
}

// Remplir tout seul : le calendrier, juste au-dessus, montre le résultat en hachures avant de poser quoi que ce soit.
export function PanneauRemplir({ ctx, objectifId, rythme, devant, proposé, gestes, titreRef }) {
  const { plan, atelier, auj } = ctx
  const o = plan.objectifs.find(x => x.id === objectifId), choisi = RYTHMES.find(r => r.id === rythme)
  // ce que « passer devant » coûterait aux autres objectifs
  const secours = useMemo(() => (proposé.manque && !devant ? répartir(plan, objectifId, { rythme, devant: true, semaine: atelier.rythme, auj }) : null), [proposé, plan, objectifId, rythme, devant, atelier.rythme, auj])
  const coût = useMemo(() => (devant && proposé.séances.length ? prix(plan, proposé.séances, objectifId, auj) : []), [devant, proposé, plan, objectifId, auj])
  const n = proposé.séances.length
  return (
    <>
      <Tete titreRef={titreRef} retour={gestes.revenir} nomRetour="Revenir à l'objectif" titre="Remplir tout seul" detail={o?.titre || 'Tâches perso'} />
      <div className="at-pile" style={{ gap: 6 }}>
        <div className="at-trois egal" role="radiogroup" aria-label="Rythme">
          {RYTHMES.map(r => <button key={r.id} role="radio" aria-checked={r.id === rythme} className="at-puce" disabled={!o?.échéance && r.id !== 'sprint'} onClick={() => gestes.choisirRythme(r.id)}>{r.emoji} {r.nom}</button>)}
        </div>
        <p className="at-doux">{majusculeAide(choisi.aide)}{o?.échéance ? '' : ' Fixe une date d\'arrivée à l\'étape Trier pour les deux autres.'}</p>
      </div>
      <div className="at-pile" style={{ gap: 8 }} aria-live="polite">
        <p style={{ fontSize: 14.5 }}>{phrase(`${décrire(proposé)}${proposé.espacement > 1 && n > 2 ? `, un jour sur ${proposé.espacement}` : ''}${proposé.marge ? `, avec ${pluriel(proposé.marge, 'jour')} de marge` : ''}`)}</p>
        {proposé.manque > 0 && <p style={{ fontSize: 14.5, color: 'var(--danger)' }}>⛈️ {heures(proposé.manque)} ne tiennent pas avant l'arrivée.</p>}
        {devant && <p style={{ fontSize: 14 }}>{coût.length ? <>Le prix : {coût.map(c => `${c.titre} finira ${pluriel(c.jours, 'jour')} plus tard (${dateCourte(c.après)})`).join(' ; ')}.</> : 'Les autres objectifs ne finissent pas plus tard.'}</p>}
      </div>
      <div className="at-ligne">
        {n > 0 && <button className="at-btn plein" onClick={() => gestes.poserProposé(proposé)}>Poser {n > 1 ? `ces ${n} séances` : 'cette séance'}</button>}
        {secours && secours.manque < proposé.manque && <button className="at-btn" onClick={gestes.passerDevant}>Passer devant les autres</button>}
        {proposé.manque > 0 && <button className={n ? 'at-btn' : 'at-btn plein'} onClick={gestes.ouvrirRythme}>Donner plus de temps</button>}
        <button className="at-btn" onClick={gestes.revenir}>Ne rien poser</button>
      </div>
    </>
  )
}
const majusculeAide = a => `${a.charAt(0).toUpperCase()}${a.slice(1)}.`

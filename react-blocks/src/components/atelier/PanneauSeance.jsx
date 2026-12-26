// Une séance ouverte, à la place du jour : la régler, la répéter, la prolonger, la déplacer, la supprimer. Chaque réglage
// vaut pour elle seule ; « Pareil pour les suivantes » est proposé après.
import { useRef, useState } from 'react'
import { ajouter, dateCourte, heures } from '../../lib/plan/moteur'
import { chevauche } from '../../lib/atelier/seances'
import { raccourcir, règleDe, répéter, répétitionDe, rythmeEnMots, suite as suivantes, suitesDe } from '../../lib/atelier/series'
import { ChampDuree } from '../plan/commun'
import { styles } from '../plan/outils'
import { majuscule, nomDuJour, pluriel } from './outils'
import Tete, { Corbeille } from './Tete'

const JOURS = [[1, 'L', 'Lundi'], [2, 'M', 'Mardi'], [3, 'M', 'Mercredi'], [4, 'J', 'Jeudi'], [5, 'V', 'Vendredi'], [6, 'S', 'Samedi'], [0, 'D', 'Dimanche']]
const DURÉES = [15, 30, 45, 60, 90, 120, 180, 240, 360, 480]

// L'heure s'applique quand on quitte le champ (ou avec Entrée) : la roulette de l'iPhone n'enregistre pas chaque cran. Et
// comme l'iPhone écrit l'heure qu'il est dans un champ vide dès qu'on l'ouvre, le refermer sans choisir ne change rien.
const maintenant = () => new Date().toTimeString().slice(0, 5)
function ChampHeure({ heure, nom, changer }) {
  const [v, setV] = useState(heure), [connue, setConnue] = useState(heure)
  const remplie = useRef('')
  if (heure !== connue) { setConnue(heure); setV(heure) }      // changée ailleurs, ou annulée : le champ suit
  const écrire = x => { if (!v && !remplie.current && x === maintenant()) remplie.current = x; setV(x) }
  const valider = () => {
    const seule = v && v === remplie.current
    remplie.current = ''
    if (seule) setV(''); else if (v !== heure) changer(v)
  }
  return (
    <span className={`at-heure${v ? '' : ' vide'}`}>
      <input type="time" className="at-champ" aria-label={nom} value={v} onChange={e => écrire(e.target.value)} onBlur={valider} onKeyDown={e => { if (e.key === 'Enter') valider() }} />
      {!v && <span aria-hidden="true">Heure</span>}
    </span>
  )
}

// La fin d'une répétition, à une date choisie. S'applique en quittant le champ, comme l'heure ; vidé, il reprend sa valeur.
function ChampFin({ fin, min, nom, changer }) {
  const [v, setV] = useState(fin), [connue, setConnue] = useState(fin)
  if (fin !== connue) { setConnue(fin); setV(fin) }
  const valider = () => { setV(fin); if (v && v !== fin) changer(v) }
  return <label className="at-fin"><span>Jusqu'au</span><input type="date" className="at-champ" aria-label={nom} min={min} value={v} onChange={e => setV(e.target.value)} onBlur={valider} onKeyDown={e => { if (e.key === 'Enter') valider() }} /></label>
}

// Répéter : chaque semaine d'un toucher, ou chaque jour jusqu'à une date. On choisit la date, on voit combien de séances cela
// fait, puis on valide ; ce choix prend la place des deux boutons, pour tenir à l'écran avec le calendrier.
function Repeter({ ctx, p, objectif, gestes }) {
  const { plan, auj } = ctx, début = p.date > auj ? p.date : auj, arrivée = objectif?.échéance > début ? objectif.échéance : ''
  const [date, setDate] = useState(null)
  if (date == null) return (
    <>
      <button className="at-btn at-large" onClick={() => gestes.répéter(p)}>🔁 Répéter chaque {nomDuJour(p.date)}</button>
      <button className="at-btn at-large" onClick={() => setDate(ajouter(début, 6))}>🔁 Répéter chaque jour jusqu'au…</button>
    </>
  )
  const essai = répéter(plan, p.id, { jours: [0, 1, 2, 3, 4, 5, 6], jusquau: date }, auj), n = essai.ajoutées.length + 1, sautés = essai.sautés.length, non = !!essai.raison && !sautés
  return (
    <div className="at-pile at-repete" role="group" aria-label="Répéter chaque jour">
      <label className="at-fin"><span>Chaque jour jusqu'au</span><input type="date" className="at-champ" min={ajouter(début, 1)} value={date} onChange={e => setDate(e.target.value)} /></label>
      <p className="at-doux" role="status">{non ? essai.raison : `${pluriel(n, 'séance')} de ${heures(p.minutes)}${sautés ? `. ${pluriel(sautés, 'jour sauté', 'jours sautés')}, faute de place` : ''}.`}</p>
      <div className="at-ligne" style={{ flexWrap: 'nowrap', gap: 8 }}>
        <button className="at-btn plein" style={{ flex: 1 }} disabled={non} onClick={() => gestes.répéter(p, date)}>Répéter</button>
        <button className="at-btn" onClick={() => setDate(null)}>Retour</button>
      </div>
      {arrivée && date !== arrivée && <button className="at-btn at-large" onClick={() => setDate(arrivée)}>🏁 Jusqu'à l'arrivée ({dateCourte(arrivée)})</button>}
    </div>
  )
}

// `suite` : ce qu'on propose après une action (« Pareil pour les 5 suivantes », « Poser quand même »).
export function PanneauSeance({ ctx, p, t, répétée, suite, enVue, gestes, titreRef }) {
  const { plan } = ctx
  const [libre, setLibre] = useState(false)          // durée libre, sous « Autre… »
  const objectif = plan.objectifs.find(o => o.id === t.objectifId), certif = objectif?.type === 'certification'
  const gêne = p.fait ? null : chevauche(plan, p), petite = suite?.id === p.id ? suite : null
  return (
    <>
      <Tete titreRef={titreRef} retour={gestes.revenir} titre={t.titre} detail={`${dateCourte(p.date)} · ${objectif?.titre || 'tâche perso'}${p.fait ? ' · faite' : ''}`}>
        {!p.fait && <button className="at-btn petit danger" onClick={() => gestes.supprimer(p)}>Supprimer</button>}
      </Tete>
      {p.fait ? <p className="at-doux">Temps déjà fait : il reste compté.</p> : (
        <>
          <div className="at-trois">
            <ChampHeure key={p.id} heure={p.heure || ''} nom={`Heure de ${t.titre}`} changer={h => gestes.changerHeure(p, h)} />
            <select className="at-champ" aria-label={`Durée de ${t.titre}`} value={libre ? 'autre' : p.minutes} onChange={e => { if (e.target.value === 'autre') setLibre(true); else { setLibre(false); gestes.changerDurée(p, +e.target.value) } }}>
              {[...new Set([...DURÉES, p.minutes])].sort((a, b) => a - b).map(m => <option key={m} value={m}>{heures(m)}</option>)}
              <option value="autre">Autre…</option>
            </select>
            <button className="at-btn" onClick={() => gestes.déplacer(p)}>Déplacer</button>
          </div>
          {libre && <div className="at-libre"><ChampDuree ctx={{ T: ctx.T, S: styles(ctx.T) }} minutes={p.minutes} id="seance" onChange={m => gestes.changerDurée(p, m)} /></div>}
        </>
      )}
      {certif ? !p.épinglé && !p.fait && <p className="at-doux">Vient de Mon plan : si tu la changes, elle ne bougera plus.</p>
        : répétée ? <Repetition ctx={ctx} p={p} objectif={objectif} suite={petite} enVue={enVue} gestes={gestes} />
          : !p.fait && (
            <>
              <Repeter ctx={ctx} p={p} objectif={objectif} gestes={gestes} />
              {petite?.sorte === 'pleins' && <Pleins suite={petite} />}
            </>
          )}
      {/* tout en bas : apparaître ici ne pousse aucun bouton */}
      {gêne && <p className="at-doux" style={{ color: 'var(--danger)' }}>En même temps que « {gêne} ».</p>}
    </>
  )
}

const Pleins = ({ suite }) => <div className="at-ligne at-entre"><span className="at-doux">{suite.texte}</span><button className="at-btn petit" onClick={suite.agir}>Poser quand même</button></div>

function Repetition({ ctx, p, objectif, suite, enVue, gestes }) {
  const { plan, auj } = ctx
  const r = répétitionDe(plan, p.série, auj), pas = r.toutes, n = r.futures.length
  const essai = raccourcir(plan, p.série, { semaines: pas }, auj)
  const arrivée = objectif?.échéance > r.fin ? suitesDe(plan, p.série, objectif.échéance, auj).at(-1) : null
  const basculer = j => gestes.changerJours(p, r.jours.includes(j) ? r.jours.filter(x => x !== j) : [...r.jours, j], j)
  return (
    <div className="at-pile at-repete" role="group" aria-label="Répétition">
      {/* la proposition prend la place du rythme, à la même hauteur : les boutons dessous ne bougent jamais sous le doigt */}
      <div className="at-rythme">{suite?.sorte === 'pareil'
        ? <button className="at-btn at-large accent" onClick={suite.agir}>{suite.bouton}</button>
        : <p><b>🔁 {majuscule(rythmeEnMots(r))}</b><span className="at-doux">{r.fin >= auj ? `jusqu'au ${dateCourte(r.fin)}` : `finie le ${dateCourte(r.fin)}`} · {n ? `${pluriel(n, 'séance')} à venir` : 'aucune séance à venir'}</span></p>}
      </div>
      <div className="at-trois egal">
        <button className="at-btn" disabled={!!essai.raison} aria-label={`− ${pas} sem., raccourcir de ${pluriel(pas, 'semaine')}`} onClick={() => gestes.raccourcir(p, pas)}>− {pas} sem.</button>
        <button className="at-btn" aria-label={`+ ${pas} sem., prolonger de ${pluriel(pas, 'semaine')}`} onClick={() => gestes.prolonger(p, pas)}>+ {pas} sem.</button>
        <button className="at-btn plein" aria-label="+ 4 sem., prolonger de 4 semaines" onClick={() => gestes.prolonger(p, 4)}>+ 4 sem.</button>
      </div>
      {suite?.sorte === 'pleins' ? <Pleins suite={suite} /> : enVue && <p className="at-doux">ou touche un + sur le calendrier : elle ira jusque-là</p>}
      <ChampFin fin={r.fin} min={auj} nom="Fin de la répétition" changer={d => gestes.finirLe(p, d)} />
      {arrivée && <button className="at-btn at-large" onClick={() => gestes.prolongerIci(p, arrivée)}>🏁 Jusqu'à l'arrivée ({dateCourte(objectif.échéance)})</button>}
      <details className="at-repli">
        <summary>Jours et rythme</summary>
        <div className="at-pile" style={{ gap: 9, paddingTop: 8 }}>
          <div className="at-sept" role="group" aria-label="Jours de la répétition">{JOURS.map(([j, lettre, nom]) => <button key={j} aria-pressed={r.jours.includes(j)} aria-label={nom} onClick={() => basculer(j)}>{lettre}</button>)}</div>
          <div className="at-ligne" role="radiogroup" aria-label="Rythme" style={{ gap: 6 }}>
            {[[1, 'Chaque semaine'], [2, 'Une semaine sur deux']].map(([v, nom]) => <button key={v} role="radio" aria-checked={r.toutes === v} className="at-puce" onClick={() => r.toutes !== v && gestes.changerIntervalle(p, v)}>{nom}</button>)}
          </div>
        </div>
      </details>
    </div>
  )
}

export function PanneauDeplacer({ ctx, p, t, suite, gestes, titreRef }) {
  const avant = ajouter(p.date, -7) < ctx.auj
  return (
    <>
      <Tete titreRef={titreRef} titre={`Déplacer « ${t.titre} »`} detail="Touche le nouveau jour sur le calendrier." />
      <div className="at-trois egal">
        <button className="at-btn" disabled={avant} onClick={() => gestes.déplacerAu(ajouter(p.date, -7))}>← 1 semaine</button>
        <button className="at-btn" onClick={() => gestes.déplacerAu(ajouter(p.date, 7))}>1 semaine →</button>
        <button className="at-btn" onClick={gestes.revenir}>Garder ici</button>
      </div>
      {suite?.sorte === 'tout' && suite.id === p.id && <button className="at-btn at-large accent" onClick={suite.agir}>{suite.bouton}</button>}
    </>
  )
}

// Une seule question, pour une séance répétée : laquelle ? Deux réponses qui feraient la même chose n'en font qu'une.
export function PanneauSupprimer({ ctx, p, t, gestes, titreRef }) {
  const { plan, auj } = ctx
  const suivent = p.date >= auj ? suivantes(plan, p.id, 'suite', auj).length - 1 : 0, toutes = suivantes(plan, p.id, 'toutes', auj).length, faites = répétitionDe(plan, p.série, auj)?.faites || 0
  return (
    <>
      <Tete titreRef={titreRef} titre={`Supprimer « ${t.titre} »\u00a0?`} detail={`${majuscule(rythmeEnMots(règleDe(plan, p.série)))}${faites ? `. ${faites > 1 ? `Les ${faites} séances faites restent` : 'La séance faite reste'}.` : ''}`} />
      <div className="at-pile" style={{ gap: 8 }}>
        <button className="at-btn at-large danger" onClick={() => gestes.supprimerSéance(p, 'une')}><Corbeille taille={18} /> Cette séance ({dateCourte(p.date)})</button>
        {suivent > 0 && suivent + 1 < toutes && <button className="at-btn at-large danger" onClick={() => gestes.supprimerSéance(p, 'suite')}><Corbeille taille={18} /> Celle-ci et {suivent > 1 ? `les ${suivent} suivantes` : 'la suivante'}</button>}
        <button className="at-btn at-large danger" onClick={() => gestes.supprimerSéance(p, 'toutes')}><Corbeille taille={18} /> Toute la répétition ({toutes} à venir)</button>
        <button className="at-btn at-large" onClick={gestes.revenir}>Garder</button>
      </div>
    </>
  )
}

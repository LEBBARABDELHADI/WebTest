// Le jour touché, sous la grille : ses séances (faire, ouvrir, supprimer), les tâches à y poser d'un toucher, un champ pour
// écrire une séance, et les réglages du jour, repliés.
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { capacité, dateCourte, heures, jour, réalisés } from '../../lib/plan/moteur'
import { enRetard, fileDe, libre, occupé, resteÀPoser } from '../../lib/atelier/calendrier'
import { heureFr, poserIci } from '../../lib/atelier/seances'
import { estRépétée, règleDe, rythmeEnMots, séancesDe } from '../../lib/atelier/series'
import { aplatir, avecAccord, couleurDe, jourLong, majuscule, pluriel } from './outils'
import ChampRapide from './ChampRapide'
import Tete, { Corbeille } from './Tete'

const SIGNES = ['', '⭐', '🎉', '✈️', '👨‍👩‍👧', '🏃', '😴']

export default function PanneauJour({ ctx, date, séances, autres, tâcheNommée, gestes, poignée, titreRef }) {
  const { plan, atelier, auj, majAtelier } = ctx
  const [cherche, setCherche] = useState('')
  // pendant qu'on écrit, la rangée du dessus garde sa hauteur : le champ ne bouge pas (s'il n'y en avait pas, elle vient dessous)
  const rangée = useRef(null), [place, setPlace] = useState(0)
  const chercher = v => { if (!cherche && v) setPlace(rangée.current?.offsetHeight || 0); setCherche(v) }
  const perso = atelier.jours[date] || {}, thème = atelier.rythme[jour(date).getDay()], passé = date < auj
  const cap = capacité(plan.dispo, date), habituel = plan.dispo.semaine[jour(date).getDay()], propre = plan.dispo.exceptions[date] != null
  const pris = occupé(plan, date), tâches = new Map(plan.tâches.map(t => [t.id, t])), réservé = thème?.objectifId
  const marquer = champs => majAtelier(d => {
    const j = Object.fromEntries(Object.entries({ ...(d.jours[date] || {}), ...champs }).filter(([, v]) => v))
    const { [date]: _avant, ...reste } = d.jours; void _avant
    return { ...d, jours: Object.keys(j).length ? { ...reste, [date]: j } : reste }
  })
  // À poser : ce qui attend, le dernier objectif ouvert d'abord, puis l'arrivée la plus proche. Dès qu'on écrit : les tâches
  // qui portent ce nom, même posées en entier. C'est ainsi qu'on ajoute une séance de plus.
  const réal = réalisés(plan.sessions), libres = plan.objectifs.filter(o => o.type !== 'certification')
  const rang = id => (id === ctx.objectifId ? '' : libres.find(o => o.id === id)?.échéance || '9999')
  const miennes = [...libres.map(o => o.id), ''].sort((a, b) => rang(a).localeCompare(rang(b))).flatMap(id => fileDe(plan, id)).map(t => ({ t, reste: resteÀPoser(plan, t, auj, réal) }))
  const retards = date === auj ? enRetard(plan, auj) : [], retard = id => retards.filter(p => p.tâcheId === id && p.épinglé).reduce((n, p) => n + Number(p.minutes), 0)   // déjà proposé dans « en retard »
  const mot = aplatir(cherche), puces = mot.length > 1 ? miennes.filter(({ t }) => aplatir(t.titre).includes(mot.split(/\s+/)[0])) : miennes.filter(x => x.reste > retard(x.t.id))
  const résumé = passé ? 'Jour passé' : !cap && !pris ? 'Repos' : pris > cap ? `${avecAccord(pris, 'posée')}, déborde de ${heures(pris - cap)}` : `${pris ? `${avecAccord(pris, 'posée')}, ` : ''}${avecAccord(libre(plan, date), 'libre')}`
  const trouvées = puces.length > 0 ? (
    <div className="at-defile" role="group" aria-label={mot.length > 1 ? 'Déjà dans tes tâches' : 'À poser'}>
      {puces.slice(0, 30).map(({ t, reste }) => <button key={t.id} className="at-puce" onClick={() => { gestes.poser(t.id); setCherche('') }} {...poignée({ tâcheId: t.id, titre: t.titre })}><i className="at-point" style={{ background: couleurDe(plan, t.objectifId) }} /><span>＋ {t.titre}</span>{reste > 0 && <small>{heures(reste)}</small>}</button>)}
    </div>
  ) : mot.length > 1 ? <p className="at-doux">Nouvelle tâche : elle sera créée et posée ce jour-là.</p> : null
  const proposé = [réservé, ctx.objectifId].find(id => libres.some(o => o.id === id)) || ''

  return (
    <>
      <Tete titreRef={titreRef} titre={`${perso.emoji ? `${perso.emoji} ` : ''}${majuscule(jourLong(date))}`} detail={`${thème?.nom ? `${thème.emoji ? `${thème.emoji} ` : ''}${thème.nom} · ` : ''}${résumé}`} />
      {perso.note && <p className="at-note">{perso.note}</p>}

      {séances.length > 0 ? (
        <ul className="at-seances">
          {[...séances].sort((a, b) => (a.heure || '99').localeCompare(b.heure || '99')).map(p => {
            const t = tâches.get(p.tâcheId), o = plan.objectifs.find(x => x.id === t.objectifId), répétée = estRépétée(plan, p)
            const dePlan = !p.épinglé && !p.fait
            const détail = [p.heure && heureFr(p.heure), heures(p.minutes), dePlan ? 'Mon plan' : répétée ? rythmeEnMots(règleDe(plan, p.série)) : o?.titre, répétée && séancesDe(plan, p.série).at(-1).id === p.id && 'dernière'].filter(Boolean).join(' · ')
            return (
              <li key={p.id} data-seance={p.id} className={p.fait ? 'faite' : undefined}>
                <button className="at-rond" disabled={p.fait} aria-label={p.fait ? `Déjà faite : ${t.titre}` : `Séance faite : ${t.titre}`} onClick={() => gestes.cocher(p)}><i>{p.fait ? '✓' : ''}</i></button>
                <button className="at-nu" disabled={p.fait && !répétée} onClick={() => gestes.ouvrir(p)} {...(p.fait || passé ? {} : poignée({ séanceId: p.id, titre: t.titre }))}>
                  <b>{t.titre}</b>
                  <span className="at-doux"><i className="at-point" style={{ background: couleurDe(plan, t.objectifId) }} />{détail}</span>
                </button>
                {!p.fait && <button className="at-corbeille" aria-label={`Supprimer ${t.titre}, ${dateCourte(date)}`} onClick={() => gestes.supprimer(p)}><Corbeille /></button>}
              </li>
            )
          })}
        </ul>
      ) : !autres.length && <p className="at-doux">{passé ? 'Rien n\'était posé.' : miennes.length ? 'Rien de posé.' : 'Rien de posé. Écris une tâche : elle se pose ce jour-là.'}</p>}

      {retards.length > 0 && (
        <details className="at-repli at-retard">
          <summary>{pluriel(retards.length, 'séance en retard', 'séances en retard')}</summary>
          <p className="at-doux">{retards.length > 1 ? 'Faites\u00a0? Coche-les. Sinon, ramène-les à aujourd\'hui.' : 'Faite\u00a0? Coche-la. Sinon, ramène-la à aujourd\'hui.'}</p>
          <ul className="at-seances">
            {retards.map(p => {
              const t = tâches.get(p.tâcheId)
              return (
                <li key={p.id} data-seance={p.id}>
                  <button className="at-rond" aria-label={`Séance faite : ${t.titre}, ${dateCourte(p.date)}`} onClick={() => gestes.cocher(p)}><i /></button>
                  <button className="at-nu" onClick={() => gestes.ouvrir(p)}><b>{t.titre}</b><span className="at-doux"><i className="at-point" style={{ background: couleurDe(plan, t.objectifId) }} />{dateCourte(p.date)} · {heures(p.minutes)}</span></button>
                  <button className="at-btn petit" aria-label={`Ramener ${t.titre} à aujourd'hui`} onClick={() => gestes.ramener(p)}>Aujourd'hui</button>
                </li>
              )
            })}
          </ul>
        </details>
      )}

      {autres.length > 0 && (
        <div>
          <p className="at-doux">Dans Programme</p>
          {autres.map((e, k) => <Link key={k} to={e.lien} className="at-lien" style={{ textDecoration: e.fait ? 'line-through' : 'none' }}>{e.titre}{e.retard ? <span style={{ color: 'var(--danger)', fontSize: 13 }}> · en retard</span> : null}</Link>)}
        </div>
      )}

      {!passé && (
        <div className="at-pile" style={{ gap: 8 }}>
          {(!mot || place > 0) && <div ref={rangée} style={{ minWidth: 0, minHeight: mot ? place : undefined }}>{trouvées}</div>}
          <ChampRapide key={date} ctx={ctx} date={date} nom="Ajouter une séance" exemple="Ajouter : Réviser 30 min à 19 h" objectif={proposé} connue={titre => { const x = titre && tâcheNommée(titre); return x ? { titre: x.titre, minutes: poserIci(plan, x.id, date, { auj }).minutes } : null }} surTexte={chercher} envoyer={gestes.ajouter} />
          {mot && !place && trouvées}
        </div>
      )}

      {!passé && (
        <details className="at-repli">
          <summary>Temps, signe et note</summary>
          <div className="at-pile" style={{ gap: 9, paddingTop: 8 }}>
            <label className="at-ligne at-entre" style={{ flexWrap: 'nowrap' }}><span className="at-doux" style={{ flex: 'none' }}>Temps ce jour-là</span>
              <select className="at-champ" style={{ width: 'auto' }} value={propre ? cap : 'habituel'} onChange={e => gestes.tempsDuJour(date, e.target.value === 'habituel' ? null : +e.target.value)}>
                <option value="habituel">Habituel ({habituel ? heures(habituel) : 'repos'})</option>
                {[...new Set([0, 30, 60, 90, 120, 180, 240, 360, habituel, cap])].sort((a, b) => a - b).map(m => <option key={m} value={m}>{m ? heures(m) : 'Repos'}</option>)}
              </select>
            </label>
            <div className="at-signes" role="radiogroup" aria-label="Signe du jour">
              {SIGNES.map(s => <button key={s || 'aucun'} role="radio" aria-checked={(perso.emoji || '') === s} aria-label={s ? `Signe ${s}` : 'Aucun signe'} onClick={() => marquer({ emoji: s })}>{s || '–'}</button>)}
            </div>
            <input className="at-champ" value={perso.note || ''} maxLength={120} placeholder="Une note pour ce jour" aria-label="Note du jour" onChange={e => marquer({ note: e.target.value })} />
          </div>
        </details>
      )}
    </>
  )
}

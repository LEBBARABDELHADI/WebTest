// Étape 3 : le calendrier en bocaux. Chaque jour est un bocal à la taille du temps disponible ; les séances le
// remplissent, à la couleur de leur objectif. Trois rythmes remplissent tout seuls, en aperçu d'abord.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FOYERS, foyerDeLEspace } from '../../lib/foyers'
import { lireLocal } from '../../lib/donneesFoyer'
import { construireIndex } from '../../lib/agendaIndex'
import { ajouter, capacité, dateCourte, heures, jour, lundi, nouvelleTâche, réalisés } from '../../lib/plan/moteur'
import { répartir, décrire, poser, poserDevant, prix, météo, libre, occupé, fileDe, resteÀPoser, posableLe, réglerSéance, RYTHMES } from '../../lib/atelier/calendrier'
import { couleurDe, jourLong, majuscule, phrase, teinte } from './outils'
import FicheJour from './FicheJour'
import MonRythme from './MonRythme'
import PoserSeance from './PoserSeance'
import Reinitialiser from './Reinitialiser'

const JOURS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']

// Glisser une tâche ou une séance jusqu'à un jour (doigt ou souris). Près d'un bord, la page défile toute seule.
function useGlisser(déposer) {
  const [vol, setVol] = useState(null)              // { quoi, x, y, jour }
  const suivi = useRef(null), boucle = useRef(0)
  useEffect(() => () => cancelAnimationFrame(boucle.current), [])
  const jourSous = (x, y) => document.elementFromPoint(x, y)?.closest('[data-jour]')?.dataset.jour || null
  const défiler = () => {
    const s = suivi.current
    if (!s?.bouge) return
    const v = s.y < 90 ? -11 : s.y > window.innerHeight - 90 ? 11 : 0
    if (v) { window.scrollBy(0, v); setVol(o => o && { ...o, jour: jourSous(s.x, s.y) }) }
    boucle.current = requestAnimationFrame(défiler)
  }
  const finir = () => { suivi.current = null; cancelAnimationFrame(boucle.current); setVol(null) }
  const poignée = (quoi, auToucher) => ({
    onPointerDown: e => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); suivi.current = { quoi, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, bouge: false } },
    onPointerMove: e => {
      const s = suivi.current
      if (!s) return
      s.x = e.clientX; s.y = e.clientY
      if (!s.bouge) { if (Math.hypot(s.x - s.x0, s.y - s.y0) < 7) return; s.bouge = true; boucle.current = requestAnimationFrame(défiler) }
      setVol({ quoi, x: s.x, y: s.y, jour: jourSous(s.x, s.y) })
    },
    onPointerUp: e => {
      const s = suivi.current; finir()
      if (!s) return
      if (!s.bouge) { auToucher?.(); return }
      const d = jourSous(e.clientX, e.clientY)
      if (d) déposer(quoi, d)
    },
    onPointerCancel: finir,
    onKeyDown: e => { if (auToucher && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); auToucher() } },
  })
  return [vol, poignée]
}

function AjoutTache({ ctx, objectifId }) {
  const [t, setT] = useState('')
  const [min, setMin] = useState(60)
  const envoyer = e => {
    e.preventDefault()
    if (!t.trim()) return
    const o = ctx.plan.objectifs.find(x => x.id === objectifId)
    ctx.majPlan(d => ({ ...d, tâches: [...d.tâches, nouvelleTâche({ objectifId, titre: t.trim(), estimation: min, fractionnable: min > 45, horizon: o?.horizon || 'court', source: { type: 'atelier' } })] }))
    setT(''); ctx.annoncer('Tâche ajoutée : elle est dans « À poser »')
  }
  return (
    <form onSubmit={envoyer} className="at-ligne" style={{ flexWrap: 'nowrap', gap: 6 }}>
      <input className="at-champ" value={t} onChange={e => setT(e.target.value)} placeholder="Ajouter une tâche" aria-label="Nouvelle tâche" />
      <select className="at-champ" style={{ width: 100, flex: 'none', padding: '8px 6px' }} aria-label="Durée" value={min} onChange={e => setMin(+e.target.value)}>{[15, 30, 45, 60, 90, 120, 180, 240, 480].map(m => <option key={m} value={m}>{heures(m)}</option>)}</select>
      <button className="at-btn plein petit" disabled={!t.trim()} aria-label="Ajouter la tâche">＋</button>
    </form>
  )
}

export default function VueCalendrier({ ctx }) {
  const { atelier, plan, espace, auj, toutes, objectifId: voulu, choisirObjectif, majPlan, annoncer, aller } = ctx
  const [vue, setVue] = useState('cinq')
  const [repère, setRepère] = useState(auj)
  const [choisi, setChoisi] = useState(auj)
  const [tâcheEnMain, setTâcheEnMain] = useState(null)
  const [aperçu, setAperçu] = useState(null)         // { rythme, devant }
  const [réglages, setRéglages] = useState(false)
  const [pose, setPose] = useState(null)             // formulaire « Poser une séance » : { date, tâcheId }
  const [remise, setRemise] = useState(false)
  const [suivie, setSuivie] = useState(null)         // séance qu'on vient de déplacer : ses réglages restent ouverts
  const fiche = useRef(null)
  const semaine = atelier.rythme
  const sansObjectif = plan.tâches.some(t => !t.objectifId && t.statut !== 'terminée' && t.statut !== 'abandonnée')
  const objectifId = voulu === '' ? (sansObjectif ? '' : '*') : plan.objectifs.some(o => o.id === voulu) ? voulu : '*'
  const tout = objectifId === '*'
  const objectif = plan.objectifs.find(o => o.id === objectifId)
  const parMonPlan = objectif?.type === 'certification'

  const temps = tout ? null : météo(plan, objectifId, { semaine, auj })
  const àPoser = useMemo(() => {
    if (tout || parMonPlan) return []
    const réal = réalisés(plan.sessions)
    return fileDe(plan, objectifId).map(t => ({ t, reste: resteÀPoser(plan, t, auj, réal) })).filter(x => x.reste > 0)
  }, [plan, objectifId, tout, parMonPlan, auj])
  const manquées = tout ? 0 : plan.placements.filter(p => p.date < auj && !p.fait && plan.tâches.some(t => t.id === p.tâcheId && t.objectifId === objectifId && t.statut !== 'terminée')).length
  const proposé = useMemo(() => (aperçu ? répartir(plan, objectifId, { ...aperçu, semaine, auj }) : null), [aperçu, plan, objectifId, semaine, auj])
  // ce que « passer devant » coûterait aux autres objectifs
  const secours = useMemo(() => (proposé?.manque && !aperçu.devant ? répartir(plan, objectifId, { ...aperçu, devant: true, semaine, auj }) : null), [proposé, aperçu, plan, objectifId, semaine, auj])
  const coût = useMemo(() => (aperçu?.devant && proposé?.séances.length ? prix(plan, proposé.séances, objectifId, auj) : []), [aperçu, proposé, plan, objectifId, auj])

  // Programme de cet espace : échéances et tâches planifiées, en lecture seule
  const ailleurs = useMemo(() => {
    const nom = espace.endsWith('pro') ? 'Pro' : 'Perso', m = new Map()
    try { for (const [d, l] of construireIndex(lireLocal, FOYERS[foyerDeLEspace(espace)], auj)) { const x = l.filter(e => e.espace === nom && e.lien.startsWith('/taches') && e.type !== 'quotidienne'); if (x.length) m.set(d, x) } } catch { /* données illisibles : calendrier sans elles */ }
    return m
  }, [espace, auj])

  const tâches = new Map(plan.tâches.map(t => [t.id, t]))
  const séancesDe = d => plan.placements.filter(p => p.date === d && p.état !== 'manqué' && tâches.has(p.tâcheId))
  const enMain = àPoser.find(x => x.t.id === tâcheEnMain)
  const choisirJour = d => { setSuivie(null); setChoisi(d); if (window.innerWidth < 960) setTimeout(() => fiche.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40) }

  // « à 18h30 » écrit dans l'idée : sa séance garde cette heure
  const heureDe = tâcheId => toutes.find(i => i.tâcheId === tâcheId)?.heure || undefined
  const poserTâche = (tâcheId, d) => {
    const x = àPoser.find(y => y.t.id === tâcheId)
    if (!x) return
    if (d < auj) { annoncer('Ce jour est passé'); return }
    const place = libre(plan, d)
    if (!place) { annoncer(capacité(plan.dispo, d) ? 'Ce jour est déjà plein : donne-lui plus de temps, ou choisis-en un autre' : 'Jour de repos : donne-lui d\'abord du temps'); setChoisi(d); return }
    if (!x.t.fractionnable && place < x.reste) { annoncer(`« ${x.t.titre} » se fait d'un bloc (${heures(x.reste)}) : il reste ${heures(place)} ce jour-là`); setChoisi(d); return }
    let m = Math.min(x.reste, place)
    if (x.reste - m > 0 && x.reste - m < 15 && m >= 30) m = x.reste - 15
    const gêne = posableLe(plan, x.t, d, auj)
    const avant = plan.placements
    majPlan(p => poser(p, [{ tâcheId, date: d, minutes: m, heure: heureDe(tâcheId) }]))
    annoncer(`${heures(m)} posée${m >= 120 ? 's' : ''} le ${dateCourte(d)}${gêne ? `. Attention : ${gêne}` : ''}`, () => majPlan(p => ({ ...p, placements: p.placements.filter(q => avant.some(a => a.id === q.id)) })))
    setChoisi(d)
    if (m >= x.reste) setTâcheEnMain(null)
  }
  const déposer = (quoi, d) => {
    if (quoi.tâcheId) { poserTâche(quoi.tâcheId, d); return }
    const p = plan.placements.find(x => x.id === quoi.séanceId)
    if (!p || p.date === d) return
    if (d < auj) { annoncer('Ce jour est passé'); return }
    if (libre(plan, d) < p.minutes) { annoncer(`Pas assez de place le ${dateCourte(d)} : ${heures(libre(plan, d))} libres`); return }
    majPlan(x => réglerSéance(x, p.id, { date: d })); setChoisi(d)
    annoncer(`Déplacée au ${dateCourte(d)}`, () => majPlan(x => réglerSéance(x, p.id, { date: p.date })))
  }
  const [vol, poignée] = useGlisser(déposer)
  const montrer = d => { setChoisi(d); if (d < dates[0] || d > dates.at(-1)) setRepère(d) }
  const ouvrirPose = x => { ctx.taire(); setPose(x) }
  const suivre = (d, id) => { setSuivie(id); montrer(d) }

  const valider = () => {
    const avant = plan.placements, n = proposé.séances.length, séances = proposé.séances.map(s => ({ ...s, heure: heureDe(s.tâcheId) }))
    majPlan(p => (aperçu.devant ? poserDevant(p, séances, auj) : poser(p, séances)))
    setAperçu(null); setTâcheEnMain(null); setChoisi(proposé.séances[0].date); setRepère(proposé.séances[0].date)
    annoncer(`${n} séance${n > 1 ? 's' : ''} sur ton calendrier`, () => majPlan(p => ({ ...p, placements: avant })))
  }
  const changerObjectif = id => { choisirObjectif(id); setAperçu(null); setTâcheEnMain(null); const o = plan.objectifs.find(x => x.id === id); if (o?.échéance && o.échéance < repère) setRepère(auj) }

  // cinq semaines à partir de celle-ci : pour planifier, c'est la suite qui compte, pas le début du mois
  const début = lundi(repère), cinq = vue === 'cinq'
  const dates = Array.from({ length: cinq ? 35 : 7 }, (_, k) => ajouter(début, k))
  const avancer = n => setRepère(ajouter(repère, (cinq ? 28 : 7) * n))
  const nomMois = d => jour(d).toLocaleDateString('fr-FR', { month: 'long' })
  const titre = cinq ? majuscule(nomMois(début) === nomMois(dates.at(-1)) ? nomMois(début) : `${nomMois(début)} – ${nomMois(dates.at(-1))}`) : `Semaine du ${jour(début).getDate()} ${nomMois(début)}`

  // couches d'un jour, du fond vers le haut ; l'aperçu en hachures
  const couches = d => {
    const devant = aperçu?.devant
    const l = séancesDe(d).filter(p => !(devant && !p.épinglé && !p.fait)).map(p => ({ id: p.id, minutes: p.minutes, t: tâches.get(p.tâcheId), fait: p.fait }))
    return [...l, ...(proposé?.séances.filter(s => s.date === d).map((s, k) => ({ id: `a${k}`, minutes: s.minutes, t: tâches.get(s.tâcheId), fantôme: true })) || [])]
  }
  const rendreJour = d => {
    const cap = capacité(plan.dispo, d), l = couches(d), pris = l.reduce((n, c) => n + c.minutes, 0), échelle = Math.max(cap, pris, 30)
    const arrivées = plan.objectifs.filter(o => o.échéance === d), perso = atelier.jours[d], autres = ailleurs.get(d) || []
    const réservé = semaine[jour(d).getDay()]?.objectifId, libreIci = libre(plan, d)
    const étiquette = `${jourLong(d)}, ${heures(pris)} sur ${heures(cap)}${arrivées.length ? `, arrivée de ${arrivées.map(o => o.titre).join(' et ')}` : ''}${autres.length ? `, ${autres.length} dans Programme` : ''}`
    const signe = arrivées.length ? '🏁' : perso?.emoji
    const props = {
      type: 'button', 'data-jour': d, 'aria-label': étiquette, 'aria-pressed': d === choisi,
      onClick: () => (enMain ? poserTâche(enMain.t.id, d) : choisirJour(d)),
    }
    const estompe = c => !tout && !c.fantôme && c.t?.objectifId !== objectifId
    const fond = c => ({ ...teinte(couleurDe(plan, c.t?.objectifId)), opacity: estompe(c) ? 0.28 : c.fait ? 0.5 : 1 })
    if (vue === 'semaine') return (
      <button key={d} {...props} className={`at-rangee${vol?.jour === d ? ' dessus' : ''}`} style={{ opacity: d < auj ? 0.6 : 1 }}>
        <span style={{ font: '700 14px/1.2 var(--grotesk)', color: d === auj ? 'var(--accent)' : undefined }}>{JOURS[jour(d).getDay()]} {jour(d).getDate()} {signe}<br /><span className="at-doux" style={{ fontSize: 12, fontWeight: 600 }}>{enMain && d >= auj ? `${heures(libreIci)} libres` : cap ? heures(cap) : 'repos'}</span></span>
        <span className="verre">{l.map(c => <span key={c.id} className={`couche${c.fantôme ? ' fantome' : ''}`} style={{ width: `${(c.minutes / échelle) * 100}%`, ...fond(c) }}>{c.fait ? '✓ ' : ''}{c.t?.titre}</span>)}</span>
      </button>
    )
    return (
      <button key={d} {...props} className={`at-bocal${d < auj ? ' passe' : ''}${d === auj ? ' auj' : ''}${!cap && !pris ? ' repos' : ''}${pris > cap && d >= auj ? ' plein-a-bord' : ''}${vol?.jour === d ? ' dessus' : ''}`}
        style={réservé && d !== choisi ? { boxShadow: `inset 0 3px 0 ${couleurDe(plan, réservé)}` } : undefined}>
        <span className="verre">{l.map(c => <span key={c.id} className={`couche${c.fantôme ? ' fantome' : ''}`} style={{ height: `${(c.minutes / échelle) * 100}%`, ...fond(c) }} />)}</span>
        <span className="num">{jour(d).getDate()}</span>
        {jour(d).getDate() === 1 && <span className="mois">{jour(d).toLocaleDateString('fr-FR', { month: 'short' })}</span>}
        {signe && <span className="signe">{signe}</span>}
        {autres.length > 0 && <span className="ailleurs">{autres.slice(0, 3).map((_, k) => <i key={k} />)}</span>}
        {l.length > 0 && <span className="titres">{l.slice(0, 3).map(c => <span key={c.id} style={{ opacity: estompe(c) ? 0.5 : 1 }}>{c.t?.titre}</span>)}</span>}
        {enMain && d >= auj && <span className="place">{libreIci ? heures(libreIci).replace(' min', '′') : '—'}</span>}
      </button>
    )
  }
  const pourcent = m => `${(m / Math.max(1, temps.total)) * 100}%`

  const vide = !plan.objectifs.length && !sansObjectif

  return (
    <div className="at-cal">
      {vide ? (
        <div className="at-carte at-pile large">
          <h2>Ton calendrier attend un objectif</h2>
          <p className="at-doux">Trie tes idées et fais-en un objectif : ses tâches arriveront ici. Tu peux aussi poser une séance tout de suite.</p>
          <div><button className="at-btn" onClick={() => aller(ctx.idées.length ? 'tri' : 'idees')}>{ctx.idées.length ? 'Trier mes idées' : 'Noter mes idées'} →</button></div>
        </div>
      ) : <div className="at-defile large" role="group" aria-label="Objectifs">
        <button className="at-puce" aria-pressed={tout} onClick={() => changerObjectif('*')}>Tout</button>
        {plan.objectifs.map(o => <button key={o.id} className="at-puce" aria-pressed={o.id === objectifId} onClick={() => changerObjectif(o.id)}><span className="at-point" style={{ background: couleurDe(plan, o.id) }} />{o.titre}</button>)}
        {sansObjectif && <button className="at-puce" aria-pressed={objectifId === ''} onClick={() => changerObjectif('')}><span className="at-point" style={{ background: couleurDe(plan, '') }} />Tâches perso</button>}
      </div>}

      <div className="at-pile" style={{ minWidth: 0 }}>
        {temps && (
          <section className="at-carte at-pile" aria-label="Météo de l'objectif">
            <div className="at-meteo">
              <span aria-hidden="true">{temps.emoji}</span>
              <h2>{objectif?.titre || 'Tâches perso'}{temps.jours != null && temps.jours >= 0 ? <span className="at-doux" style={{ fontWeight: 600 }}> · {temps.jours === 0 ? 'arrivée aujourd\'hui' : `arrivée dans ${temps.jours} jour${temps.jours > 1 ? 's' : ''}`}</span> : null}</h2>
              <p style={{ fontSize: 14.5 }}>{parMonPlan && temps.àPoser ? `${heures(temps.fait)} faites sur ${heures(temps.total)}.` : temps.texte}</p>
            </div>
            {temps.total > 0 && (
              <div>
                <div className="at-jauge" role="img" aria-label={`Fait ${heures(temps.fait)}, posé ${heures(temps.posé)}, à poser ${heures(temps.àPoser)}`}>
                  <span style={{ width: pourcent(temps.fait), background: couleurDe(plan, objectifId) }} /><span style={{ width: pourcent(temps.posé), background: couleurDe(plan, objectifId), opacity: 0.45 }} />
                </div>
                <p className="at-doux" style={{ marginTop: 6 }}>{[[temps.fait, 'faites'], [temps.posé, 'posées'], [temps.àPoser, 'à poser']].filter(([m]) => m).map(([m, n]) => `${heures(m)} ${n}`).join(' · ')}</p>
              </div>
            )}
            {manquées > 0 && !parMonPlan && <p className="at-doux">{manquées} séance{manquées > 1 ? 's' : ''} passée{manquées > 1 ? 's' : ''} sans être cochée{manquées > 1 ? 's' : ''} : ce temps est revenu dans « à poser ».</p>}
            {parMonPlan ? <p className="at-doux">Ses séances se planifient dans <Link to={`/plan/${espace}`} style={{ color: 'var(--accent)' }}>Mon plan</Link>, qui connaît l'ordre des cours. Elles apparaissent ici en transparence.</p> : (
              <>
                {àPoser.length > 0 && (
                  <div className="at-pile" style={{ gap: 9 }}>
                    <p style={{ font: '700 14px/1.3 var(--grotesk)' }}>Remplir tout seul</p>
                    <div className="at-ligne" role="radiogroup" aria-label="Rythme" style={{ gap: 7 }}>
                      {RYTHMES.map(r => <button key={r.id} role="radio" aria-checked={aperçu?.rythme === r.id} title={r.aide} className="at-puce" disabled={!objectif?.échéance && r.id !== 'sprint'} onClick={() => { setTâcheEnMain(null); setAperçu(a => (a?.rythme === r.id ? null : { rythme: r.id, devant: false })) }}>{r.emoji} {r.nom}</button>)}
                    </div>
                    {!proposé && <p className="at-doux">{objectif?.échéance ? 'Choisis un rythme : tu vois le résultat avant de valider.' : 'Sans date d\'arrivée, seul le sprint est possible. Fixe une date à l\'étape Trier.'}</p>}
                  </div>
                )}
                {proposé && (
                  <div className="at-pile" style={{ gap: 10, borderLeft: `4px solid ${couleurDe(plan, objectifId)}`, paddingLeft: 12 }} aria-live="polite">
                    <p style={{ fontSize: 14.5 }}><b>Aperçu.</b> {phrase(`${décrire(proposé)}${proposé.espacement > 1 ? `, un jour sur ${proposé.espacement}` : ''}${proposé.marge ? `, avec ${proposé.marge} jour${proposé.marge > 1 ? 's' : ''} de marge` : ''}`)}</p>
                    {proposé.manque > 0 && <p style={{ fontSize: 14.5, color: 'var(--danger)' }}>⛈️ {heures(proposé.manque)} ne tiennent pas avant l'arrivée.</p>}
                    {aperçu.devant && <p style={{ fontSize: 14 }}>{coût.length ? <>Le prix : {coût.map(c => `${c.titre} finira ${c.jours} jour${c.jours > 1 ? 's' : ''} plus tard (${dateCourte(c.après)})`).join(' ; ')}.</> : 'Les autres objectifs ne finissent pas plus tard.'}</p>}
                    <div className="at-ligne">
                      <button className="at-btn plein" disabled={!proposé.séances.length} onClick={valider}>Poser {proposé.séances.length > 1 ? `ces ${proposé.séances.length} séances` : 'cette séance'}</button>
                      {secours && secours.manque < proposé.manque && <button className="at-btn" onClick={() => setAperçu(a => ({ ...a, devant: true }))}>Passer devant les autres</button>}
                      {proposé.manque > 0 && <button className="at-btn" onClick={() => setRéglages(true)}>Donner plus de temps</button>}
                      <button className="at-btn nu" onClick={() => setAperçu(null)}>Annuler</button>
                    </div>
                  </div>
                )}
                {!proposé && àPoser.length > 0 && (
                  <div className="at-pile" style={{ gap: 9 }}>
                    <p style={{ font: '700 14px/1.3 var(--grotesk)' }}>Ou à la main <span className="at-doux" style={{ fontWeight: 500 }}>{enMain ? ': touche un jour' : ': choisis une tâche puis un jour, ou fais-la glisser'}</span></p>
                    <div className="at-reserve">
                      {àPoser.slice(0, 14).map(({ t, reste }) => <button key={t.id} className="at-puce" aria-pressed={tâcheEnMain === t.id} {...poignée({ tâcheId: t.id, titre: t.titre }, () => setTâcheEnMain(x => (x === t.id ? null : t.id)))}><span>{t.titre}</span><b style={{ fontWeight: 600, opacity: 0.75 }}>{heures(reste)}</b></button>)}
                      {àPoser.length > 14 && <span className="at-doux">et {àPoser.length - 14} autres</span>}
                    </div>
                  </div>
                )}
                <AjoutTache ctx={ctx} objectifId={objectifId} />
              </>
            )}
          </section>
        )}

        <section className="at-carte" aria-label="Calendrier">
          <div className="at-ligne at-entre" style={{ marginBottom: 10 }}>
            <h2 style={{ flex: '1 1 150px' }}>{titre}</h2>
            <div className="at-ligne" style={{ gap: 5 }}>
              <button className="at-btn petit" aria-label="Précédent" onClick={() => avancer(-1)}>‹</button>
              <button className="at-btn petit" onClick={() => { setRepère(auj); setChoisi(auj) }}>Aujourd'hui</button>
              <button className="at-btn petit" aria-label="Suivant" onClick={() => avancer(1)}>›</button>
            </div>
          </div>
          <div className="at-outils">
            <button className="at-btn plein" onClick={() => ouvrirPose({ date: choisi, tâcheId: enMain?.t.id })}>＋ Poser une séance</button>
            <button className="at-btn" onClick={() => setRéglages(true)}>Mon rythme</button>
            <button className="at-btn" onClick={() => { ctx.taire(); setRemise(true) }}>Réinitialiser</button>
          </div>
          <div className="at-ligne" style={{ marginBottom: 10 }}>
            <div className="at-ligne" role="radiogroup" aria-label="Affichage" style={{ gap: 6 }}>{[['cinq', '5 semaines'], ['semaine', 'Semaine']].map(([id, nom]) => <button key={id} role="radio" aria-checked={vue === id} className="at-puce" onClick={() => setVue(id)}>{nom}</button>)}</div>
          </div>
          {cinq ? (
            <div className="at-mois">
              {[1, 2, 3, 4, 5, 6, 0].map(j => <div key={j} className="at-entete" title={semaine[j]?.nom || undefined}>{JOURS[j]}{semaine[j]?.emoji ? <><br />{semaine[j].emoji}</> : null}</div>)}
              {dates.map(rendreJour)}
            </div>
          ) : <div>{dates.map(rendreJour)}</div>}
          <p className="at-doux" style={{ marginTop: 10 }}>Chaque jour est un bocal : plus il est rempli, moins il reste de temps.{ailleurs.size ? ' Les points sont tes échéances de Programme.' : ''}</p>
        </section>
      </div>

      <div ref={fiche} style={{ scrollMarginBottom: 20, minWidth: 0 }}>
        <FicheJour key={choisi} ctx={ctx} suivre={suivre} ouverteAuDépart={suivie} date={choisi} séances={séancesDe(choisi)} autres={ailleurs.get(choisi) || []} àPoser={àPoser} ouvrirPose={ouvrirPose} poignée={poignée} occupé={occupé(plan, choisi)} />
      </div>
      {vol && <div className="at-vole" style={{ left: vol.x, top: vol.y }}>{vol.quoi.titre}{vol.jour ? ` → ${dateCourte(vol.jour)}` : ''}</div>}
      {réglages && <MonRythme ctx={ctx} fermer={() => setRéglages(false)} />}
      {remise && <Reinitialiser ctx={ctx} objectifId={objectifId} fermer={() => { setRemise(false); setAperçu(null) }} />}
      {pose && (
        <PoserSeance ctx={ctx} départ={{ objectifId, heure: heureDe(pose.tâcheId), ...pose }} fermer={() => setPose(null)}
          après={(d, id) => { setPose(null); setTâcheEnMain(null); setAperçu(null); montrer(d); if (!tout && id !== objectifId) choisirObjectif('*') }} />
      )}
    </div>
  )
}

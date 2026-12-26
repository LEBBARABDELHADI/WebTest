// « Je travaille sur » : les séances du jour, une autre tâche du plan ou du programme, et l'habitude à cocher.
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Feuille from './Feuille'
import { foyersOuverts } from '../../lib/acces'
import { lireLocal, lireOutil } from '../../lib/donneesFoyer'
import { actives, aujourdhuiLocal } from '../../lib/habitudes'
import { normaliser } from '../../lib/normaliser'
import { heures } from '../../lib/plan/moteur'
import { heureFr } from '../../lib/atelier/seances'
import { autresDuPlan, duProgramme, séancesDuJour } from '../../lib/timer/lien'
import { choisirHabitude, choisirLien, compter } from '../../lib/timer/timer'

const cléDe = l => (l ? l.placementId || l.tâcheId || l.carteId : '')
const même = (a, b) => !!a && !!b && a.espace === b.espace && cléDe(a) === cléDe(b)
// D'abord ce qui est sur l'appareil, tout de suite ; puis la version en ligne, si elle est plus récente.
function useSujets() {
  const [espaces] = useState(() => { const f = foyersOuverts(); return f.flatMap(x => ['perso', 'pro'].map(type => ({ espace: `${x.préfixe}${type}`, nom: `${f.length > 1 ? `${x.nom}, ` : ''}${type}` }))) })
  const [données, setDonnées] = useState(() => Object.fromEntries(espaces.flatMap(({ espace: e }) => ['plan', 'taches', 'habitudes'].map(o => [`${o}:${e}`, lireLocal(o, e)]))))
  useEffect(() => {
    let parti = false
    for (const { espace: e } of espaces) for (const o of ['plan', 'taches', 'habitudes']) lireOutil(o, e).then(d => { if (!parti && d) setDonnées(x => ({ ...x, [`${o}:${e}`]: d })) }).catch(() => {})
    return () => { parti = true }
  }, [espaces])
  return useMemo(() => {
    const auj = aujourdhuiLocal(), sûr = (f, vide) => { try { return f() } catch { return vide } }
    return espaces.map(({ espace, nom }) => {
      const p = sûr(() => duProgramme(données[`taches:${espace}`], espace, auj), { jour: [], autres: [] })
      return { espace, nom, séances: sûr(() => séancesDuJour(données[`plan:${espace}`], espace, auj), []), plan: sûr(() => autresDuPlan(données[`plan:${espace}`], espace, auj), []), jour: p.jour, autres: p.autres, habitudes: sûr(() => actives(données[`habitudes:${espace}`] || {}), []) }
    })
  }, [espaces, données])
}
const Choix = ({ actif, titre, détail, choisir }) => <button role="radio" aria-checked={actif} className="bo-ligne" onClick={choisir}><i className="bo-rond" aria-hidden="true" /><span><b>{titre}</b>{détail}</span></button>

export default function FeuilleTravail({ t, minutes, fermer }) {
  const sujets = useSujets(), [cherche, setCherche] = useState(''), [autre, setAutre] = useState(false)
  const plusieurs = sujets.filter(s => s.séances.length + s.plan.length + s.jour.length + s.autres.length).length > 1, où = s => (plusieurs ? `, ${s.nom}` : '')
  const séances = sujets.flatMap(s => s.séances.map(l => [l, `séance du jour, ${heures(l.minutes)}${l.heure ? `, à ${heureFr(l.heure)}` : ''}${où(s)}`]))
  const groupes = [['Dans ton plan', s => s.plan, l => heures(l.minutes)], ['Programme, aujourd\'hui', s => s.jour, () => 'pour aujourd\'hui'], ['Programme', s => s.autres, () => 'en cours']].map(([nom, liste, dit]) => [nom, sujets.flatMap(s => liste(s).map(l => [l, `${dit(l)}${où(s)}`]))])
  const q = normaliser(cherche), trouvés = groupes.map(([nom, l]) => [nom, l.filter(([x]) => !q || normaliser(x.titre).includes(q))]).filter(([, l]) => l.length), total = groupes.reduce((n, [, l]) => n + l.length, 0)
  const habitudes = sujets.flatMap(s => s.habitudes.map(h => ({ espace: s.espace, id: h.id, nom: h.nom, emoji: h.emoji }))), h = t.habitude, fini = t.état === 'fini'
  const prendre = l => { choisirLien(l); if (!habitudes.length && !fini) fermer() }
  const horsListe = t.lien && ![...séances, ...groupes.flatMap(([, l]) => l)].some(([l]) => même(l, t.lien))
  return (
    <Feuille titre={fini ? `Compter ces ${heures(minutes)} pour…` : 'Je travaille sur'} fermer={fermer}>
      {!autre ? (
        <div className="bo-bloc" role="radiogroup" aria-label="Je travaille sur">
          {horsListe && <Choix actif titre={t.lien.titre} détail="choisie avant" choisir={() => {}} />}
          {séances.map(([l, d]) => <Choix key={l.espace + cléDe(l)} actif={même(l, t.lien)} titre={l.titre} détail={d} choisir={() => prendre(l)} />)}
          {total > 0 && <button className="bo-ligne" onClick={() => setAutre(true)}><i className="bo-rond vide" aria-hidden="true">＋</i><span><b>{séances.length ? 'Autre tâche' : 'Choisir une tâche'}</b>{total} dans ton plan et ton programme</span><em aria-hidden="true">›</em></button>}
          {!fini && <Choix actif={!t.lien} titre="Rien de précis" détail="juste le minuteur" choisir={() => prendre(null)} />}
          {!séances.length && !total && <p className="bo-note">Aucune tâche pour l'instant. Pose une séance dans <Link to="/plan">Planification</Link> ou une carte dans <Link to="/taches">Programme</Link> : le temps s'y ajoutera tout seul.</p>}
        </div>
      ) : (
        <>
          <div className="bo-cherche"><button onClick={() => { setAutre(false); setCherche('') }} aria-label="Revenir aux séances du jour">‹</button><input value={cherche} onChange={e => setCherche(e.target.value)} placeholder="Chercher une tâche" aria-label="Chercher une tâche" /></div>
          {trouvés.map(([nom, l]) => <div key={nom}><h3>{nom}</h3><div className="bo-bloc" role="radiogroup" aria-label={nom}>{l.slice(0, q ? 30 : 12).map(([x, d]) => <Choix key={x.espace + cléDe(x)} actif={même(x, t.lien)} titre={x.titre} détail={d} choisir={() => { setAutre(false); prendre(x) }} />)}{!q && l.length > 12 && <p className="bo-note">Et {l.length - 12} autres : cherche-les par leur nom.</p>}</div></div>)}
          {!trouvés.length && <p className="bo-note">Aucune tâche avec « {cherche} ».</p>}
        </>
      )}
      {!autre && habitudes.length > 0 && <>
        <div className="bo-bloc" style={{ marginTop: 12 }}><button role="switch" aria-checked={!!h} className="bo-ligne" onClick={() => choisirHabitude(h ? null : habitudes[0])}><span><b>Compter aussi l'habitude</b>{h ? `${h.emoji || ''} ${h.nom}`.trim() : `${habitudes[0].emoji || ''} ${habitudes[0].nom}${habitudes.length > 1 ? '…' : ''}`.trim()}</span><i className="bo-inter" aria-hidden="true" /></button></div>
        {h && habitudes.length > 1 && <div className="bo-sonneries plie" role="radiogroup" aria-label="Quelle habitude">{habitudes.map(x => <button key={x.espace + x.id} role="radio" aria-checked={x.id === h.id && x.espace === h.espace} onClick={() => choisirHabitude(x)}>{x.emoji} {x.nom}</button>)}</div>}
      </>}
      {fini ? <button className="bo-grand" disabled={!t.lien && !h} onClick={() => { compter(); fermer() }}>Compter {heures(minutes)}</button> : <button className="bo-grand" onClick={fermer}>C'est bon</button>}
    </Feuille>
  )
}

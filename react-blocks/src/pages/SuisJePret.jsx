// « Suis-je prêt ? » (/pret/:espace) : niveau estimé par domaine de l'examen SOA-C03, quoi réviser d'abord, et si la date tient.
// Ne garde rien de nouveau : tout est recalculé depuis le Set, les cartes et le plan. Logique : lib/pret.js.
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import EnTetePilotage from '../components/EnTetePilotage'
import { stylesPilotage } from '../lib/stylesPilotage'
import { grotesk, useTheme } from '../lib/theme'
import { FOYERS, foyerDeLEspace } from '../lib/foyers'
import { useDonnéesSynchronisées } from '../lib/synchro'
import { useDonnéesFoyer } from '../lib/donneesFoyer'
import { SEUIL } from '../lib/examenBlanc'
import { CONFIG_PROGRÈS, DOMAINES, compléterProgrès, lireSet, préparerBase, setEnCache } from '../lib/setSoa'
import { MIN_DOMAINE, bilan, dateTient, domainePlan, parDomaine, àRéviser } from '../lib/pret'
import { configPlan } from '../lib/plan/stockage'
import { idObjectif } from '../lib/plan/certification'
import { aujourdhui, compléterPlan, dateCourte, heures, proposition, restantDe, réalisés } from '../lib/plan/moteur'

const VERT = '#237a52', ORANGE = '#a86a00'
const s = n => (n > 1 ? 's' : '')

export default function SuisJePret() {
  const { espace } = useParams(), foyer = FOYERS[foyerDeLEspace(espace)], T = useTheme(), S = stylesPilotage(T), auj = aujourdhui()
  const [set, setSet] = useState(setEnCache), [erreur, setErreur] = useState(''), [config] = useState(() => configPlan(espace))
  useState(préparerBase)
  const suivi = useDonnéesSynchronisées(CONFIG_PROGRÈS, compléterProgrès).data, plan = useDonnéesSynchronisées(config, compléterPlan).data
  const { lire } = useDonnéesFoyer(foyer), mémoire = lire('memoriser', espace)
  useEffect(() => { let là = true; lireSet().then(d => là && setSet(d), e => là && setErreur(e.message)); return () => { là = false } }, [])
  const domaines = useMemo(() => parDomaine(set?.questions || [], suivi.progrès, mémoire, auj), [set, suivi, mémoire, auj])
  const b = bilan(domaines), ordre = àRéviser(domaines)
  const objectif = plan.objectifs.find(o => o.id === idObjectif('aws-cloudops'))
  const date = useMemo(() => {
    const réal = réalisés(plan.sessions), alerte = objectif && proposition(plan, auj).alertes.find(a => a.type === 'irréalisable' && a.objectifId === objectif.id)
    return { ...dateTient({ objectif, tâches: plan.tâches, sessions: plan.sessions, restantDe: t => restantDe(t, réal), manque: alerte?.manque, auj }), solutions: (alerte?.arbitrages || []).map(o => o.texte).filter(Boolean) }
  }, [plan, objectif, auj])
  const examens = [...(suivi.examens || [])].sort((x, y) => y.date.localeCompare(x.date)).slice(0, 4)
  const lien = (d, filtre) => `/set/soa-c03/${espace}?domaine=${d}&filtre=${filtre}`
  const couleur = d => (!d.mesuré ? T.textMuted : d.niveau >= SEUIL ? VERT : d.haut >= SEUIL ? ORANGE : T.danger)
  const bouton = plein => ({ ...S.bouton(plein), minHeight: 46, display: 'inline-flex', alignItems: 'center', textDecoration: 'none' })
  useEffect(() => { if (b.niveau != null) try { localStorage.setItem(`react-blocs-pret-${espace}`, JSON.stringify({ niveau: b.niveau, le: auj })) } catch { /* simple rappel sur l'accueil */ } }, [b.niveau, espace, auj])

  const VERDICTS = {
    prêt: ['🟢', 'Oui, d\'après tes réponses', `Même le bas de ta fourchette dépasse le repère de ${SEUIL} %.`],
    proche: ['🟡', 'Presque', `Tu passes le repère de ${SEUIL} %, mais de peu : garde une marge.`],
    presque: ['🟡', 'Pas tout à fait', `Tu es juste sous le repère de ${SEUIL} %. Les priorités ci-dessous peuvent suffire.`],
    'pas encore': ['🔴', 'Pas encore', `Tu es sous le repère de ${SEUIL} %. Commence par les priorités ci-dessous.`],
    inconnu: ['⚪', 'Trop tôt pour le dire', `${b.réponses} réponse${s(b.réponses)} pour l'instant. Encore ${b.àFaire} environ, dans les cinq domaines, pour une estimation.`],
  }
  const [rond, titre, texte] = VERDICTS[b.état]
  const D = {
    'sans plan': ['⚪', 'Pas encore de plan', 'Importe ta certification pour savoir si ta date tient.'], 'sans date': ['⚪', 'Pas de date d\'examen', 'Fixe-la dans la page Certification.'],
    passée: ['🔴', 'Date dépassée', 'Choisis une nouvelle date d\'examen.'], fini: ['🟢', 'Ton programme est terminé', 'Garde le rythme avec des examens blancs.'],
    'trop court': ['🔴', 'Ta date ne tient pas', `Il manque ${heures(date.manque)} dans tes disponibilités.`], accélérer: ['🟠', 'Ça tient seulement si tu accélères', 'Ton temps libre suffit, mais pas ton rythme actuel.'],
    possible: ['🟡', 'C\'est possible', 'Tes disponibilités suffisent. Rien n\'est encore enregistré pour juger ton rythme.'], tient: ['🟢', 'Ta date tient', 'Continue à ce rythme.'],
  }[date.état]
  return (
    <div style={S.page}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <EnTetePilotage T={T} foyer={foyer} actif="pret" titre="📊 Suis-je prêt ?" sousTitre="AWS CloudOps Engineer – Associate (SOA-C03)" />
        {!set ? <section style={S.carte}><p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>{erreur || 'Lecture de tes questions…'}</p>{erreur && <Link to={`/set/soa-c03/${espace}`} style={{ ...bouton(true), marginTop: 10 }}>Ouvrir le Set</Link>}</section> : (
          <>
            <section style={S.carte} aria-label="Verdict">
              <h2 style={{ margin: 0, fontFamily: grotesk, fontSize: 21 }}>{rond} {titre}</h2>
              {b.niveau != null && <p style={{ margin: '6px 0 0', fontFamily: grotesk, fontWeight: 800, fontSize: 34, lineHeight: 1.1 }}>{b.niveau} % <span style={{ fontSize: 15, fontWeight: 600, color: T.textMuted }}>entre {b.bas} et {b.haut} %</span></p>}
              <p style={{ margin: '6px 0 0', fontSize: 15, lineHeight: 1.5 }}>{texte}</p>
              {b.état === 'inconnu' && <Link to={`/set/soa-c03/${espace}?vue=examen`} style={{ ...bouton(true), marginTop: 12 }}>Faire un entraînement de 20 questions</Link>}
            </section>

            <section style={{ ...S.carte, borderColor: date.état === 'trop court' || date.état === 'passée' ? T.danger : T.border }} aria-label="Date d'examen">
              <h2 style={S.titre}>📅 Ma date d'examen</h2>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 17 }}>{D[0]} {D[1]}</p>
              <p style={{ margin: '4px 0 0', fontSize: 15, lineHeight: 1.5 }}>{D[2]}</p>
              {date.jours >= 0 && date.restant > 0 && <p style={{ ...S.discret, marginTop: 6 }}>Examen le {dateCourte(date.date)}, dans {date.jours} jours. Il reste {heures(date.restant)} de programme, soit {heures(date.parSemaine)} par semaine.{date.réel !== null ? ` Ces deux dernières semaines : ${heures(date.réel)} par semaine.` : ''}</p>}
              {date.solutions.length > 0 && <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 14.5, lineHeight: 1.5 }}>{date.solutions.slice(0, 3).map(x => <li key={x}>{x}</li>)}</ul>}
              <Link to={date.état === 'trop court' ? `/plan/${espace}` : `/certification/${espace}`} style={{ ...bouton(date.état === 'trop court'), marginTop: 12 }}>{date.état === 'trop court' ? 'Choisir une solution dans Mon plan' : 'Ouvrir ma certification'}</Link>
            </section>

            {ordre.length > 0 && (
              <section style={S.carte} aria-label="À réviser d'abord">
                <h2 style={S.titre}>🎯 À réviser d'abord</h2>
                {ordre.slice(0, 3).map((d, i) => {
                  const cours = plan.tâches.find(t => t.source?.cert === 'aws-cloudops' && t.source.domaine === domainePlan(d.id) && ['à faire', 'en cours'].includes(t.statut))
                  return (
                    <div key={d.id} style={{ borderTop: i ? `1px solid ${T.border}` : 'none', padding: '10px 0' }}>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: 16 }}>{i + 1}. {DOMAINES[d.id]}</p>
                      <p style={{ ...S.discret, margin: '2px 0 8px' }}>{d.mesuré ? `${d.niveau} % pour ${d.poids} % de l'examen` : `Pas assez de réponses (${d.faites} sur ${MIN_DOMAINE} au moins), pour ${d.poids} % de l'examen`}{cours ? ` · au programme : ${cours.titre}` : ''}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {d.nouvelles > 0 && <Link to={lien(d.id, 'nonfaites')} style={bouton(i === 0)}>Nouvelles questions ({d.nouvelles})</Link>}
                        {d.ratées > 0 && <Link to={lien(d.id, 'ratees')} style={bouton(i === 0 && !d.nouvelles)}>Mes erreurs ({d.ratées})</Link>}
                        {d.cartes > 0 && <Link to={`/memoriser/${espace}?action=reviser&modele=aws-${d.id}`} style={bouton(false)}>Cartes{d.dues ? ` (${d.dues} à revoir)` : ''}</Link>}
                      </div>
                    </div>
                  )
                })}
              </section>
            )}

            <section style={S.carte} aria-label="Par domaine">
              <h2 style={S.titre}>Par domaine</h2>
              {domaines.map(d => (
                <div key={d.id} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 15 }}><b>{DOMAINES[d.id]}</b><b style={{ color: couleur(d), whiteSpace: 'nowrap' }}>{d.mesuré ? `${d.niveau} %` : 'à mesurer'}</b></div>
                  <div role="img" aria-label={d.mesuré ? `Entre ${d.bas} et ${d.haut} %, repère ${SEUIL} %` : 'Pas assez de réponses'} style={{ position: 'relative', height: 12, borderRadius: 6, background: T.surface2, margin: '5px 0' }}>
                    {d.mesuré && <><span style={{ position: 'absolute', top: 0, bottom: 0, left: `${d.bas}%`, width: `${d.haut - d.bas}%`, borderRadius: 6, background: couleur(d), opacity: 0.35 }} /><span style={{ position: 'absolute', top: 0, bottom: 0, left: `calc(${d.niveau}% - 3px)`, width: 6, borderRadius: 3, background: couleur(d) }} /></>}
                    <span style={{ position: 'absolute', top: -3, bottom: -3, left: `${SEUIL}%`, width: 2, background: T.text }} />
                  </div>
                  <p style={{ ...S.discret, fontSize: 13 }}>{d.poids} % de l'examen · {d.faites ? `${d.justes}/${d.faites} bonnes réponses` : 'aucune réponse'}{d.vues ? ` · ${d.sues}/${d.vues} cartes sues` : ''}</p>
                </div>
              ))}
              <p style={{ ...S.discret, fontSize: 13 }}>Trait noir : repère de {SEUIL} %. Zone claire : ta fourchette probable, elle se resserre avec plus de réponses.</p>
            </section>

            {examens.length > 0 && <section style={S.carte} aria-label="Mes examens"><h2 style={S.titre}>📝 Mes derniers examens blancs</h2>{examens.map(x => <p key={x.id} style={{ margin: 0, padding: '8px 0', borderTop: `1px solid ${T.border}`, display: 'flex', justifyContent: 'space-between', fontSize: 15 }}><span>{dateCourte(x.date.slice(0, 10))} · {x.total} questions</span><b style={{ color: x.pourcent >= SEUIL ? VERT : T.danger }}>{x.pourcent} %</b></p>)}</section>}

            <details style={S.carte}>
              <summary style={{ cursor: 'pointer', minHeight: 32, fontWeight: 700, fontSize: 15 }}>Comment c'est calculé ?</summary>
              <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 14.5, lineHeight: 1.55, display: 'grid', gap: 6 }}>
                <li>La base, ce sont tes réponses au Set. Tes cartes comptent peu : au plus autant que 6 réponses par domaine.</li>
                <li>Seule ta <b>dernière</b> réponse à chaque question est connue. Refaire une question dont tu te souviens fait donc monter le score : les questions nouvelles sont le meilleur test.</li>
                <li>Les questions dont la réponse est discutée ne comptent pas.</li>
                <li>AWS demande 720 sur 1000 avec un barème non publié : {SEUIL} % est un repère, pas une garantie de réussite.</li>
              </ul>
            </details>
          </>
        )}
      </div>
    </div>
  )
}

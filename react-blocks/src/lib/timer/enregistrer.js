// La fin d'une séance : quelles écritures faire, quoi en dire, et comment revenir en arrière.
import { lireLocal } from '../donneesFoyer'
import { iso } from '../habitudes'
import { compléterPlan, heures } from '../plan/moteur.js'
import { ajouterEnvoi, attend, envoyer, retoucheEnLigne, résultats, surAppareil } from './envois.js'
import { cibleLà, resteÀCompter, retouche, séanceFaite, tempsCoché, àJour } from './lien.js'
import { minutesParJour } from './moteur.js'

const jourDe = instant => iso(new Date(instant)), ajouté = m => `${heures(m)} ajoutée${m === 1 || m === 60 ? '' : 's'}`
const pause = ms => new Promise(r => setTimeout(r, ms))
// Écrit sur l'appareil tout de suite, puis en ligne. Une page ouverte sur ces données les envoie elle-même : on passe après elle,
// pour vérifier.
function faire(e) {
  ajouterEnvoi(e)
  const vu = surAppareil(e), charge = vu?.prête === false, là = !!vu && !charge && cibleLà(vu.avant, e)
  return { vu, là, envoi: (vu?.ouverte && !charge ? pause(4000) : Promise.resolve()).then(envoyer).then(() => ({ parti: !attend(e.n), trouvé: là || attend(e.n) || !!résultats.get(e.n)?.là, faite: !!résultats.get(e.n)?.faite })) }
}

const inconnue = o => ({ ...o, ajoutées: [], tâche: [null, null], placement: [null, null] }) // on ne sait pas encore ce que l'écriture changera

// Rend { lignes, faite, àCocher, retours, envoi } : `envoi` dit plus tard si tout est en ligne ({ enLigne, perdues }), et ce qu'il en
// est de la séance du jour quand l'appareil ne la connaissait pas.
export function enregistrer(t, maintenant) {
  const lignes = [], retours = [], envois = []; let faite = false, àCocher = false
  const jours = minutesParJour(t, maintenant, jourDe), total = jours.reduce((n, [, m]) => n + m, 0), suite = k => (k ? `-${k + 1}` : '')
  if (t.lien?.type === 'plan') {
    const { espace, tâcheId, titre } = t.lien; let compté = 0
    jours.forEach(([jour, m], k) => {
      const placementId = àJour(t.lien, jour).placementId, id = `timer-${t.id}${suite(k)}`, local = lireLocal('plan', espace), déjà = tempsCoché(local, { placementId, jour }), reste = resteÀCompter(local, { placementId, jour, minutes: m })
      if (placementId && séanceFaite(compléterPlan(local), placementId)) faite = true
      if (!reste) return
      compté += reste
      const { vu, là, envoi } = faire({ n: id, type: 'plan', outil: 'plan', espace, args: { id, tâcheId, placementId, jour, minutes: m, ...(déjà.length ? { déjà } : {}), début: !k && t.lancé ? new Date(t.lancé).toISOString() : null, fin: k === jours.length - 1 ? new Date(t.fin).toISOString() : null } })
      if (vu && vu.après !== vu.avant) retours.push({ n: `${id}-défait`, type: 'défaire-plan', outil: 'plan', espace, args: retouche(vu.avant, vu.après, { tâcheId, placementId }) })
      else retours.push({ n: `${id}-défait`, type: 'défaire-plan', outil: 'plan', espace, args: inconnue({ tâcheId, placementId, sessions: [id, `${id}-reste`] }) })
      if (placementId && là) { faite = séanceFaite(vu.après, placementId); àCocher = !faite }
      envois.push(envoi.then(r => ({ ...r, titre, quoi: 'plan', apprise: !là && !!placementId && r.parti && r.trouvé })))
    })
    lignes.push(compté ? `${ajouté(compté)} à « ${titre} »` : `« ${titre} » était déjà cochée : ce temps y est déjà`)
    if (faite && compté) lignes.push('Séance du jour cochée')
  } else if (t.lien?.type === 'programme') {
    const { espace, carteId, titre } = t.lien, id = `timer-${t.id}`, { envoi } = faire({ n: id, type: 'carte', outil: 'taches', espace, args: { id, carteId, minutes: total } })
    retours.push({ n: `${id}-défait`, type: 'défaire-carte', outil: 'taches', espace, args: { id, carteId } }); lignes.push(`${ajouté(total)} à « ${titre} »`); envois.push(envoi.then(r => ({ ...r, titre, quoi: 'programme' })))
  }
  if (t.habitude) {
    const { espace, id: habitudeId, nom, emoji } = t.habitude
    jours.forEach(([jour, minutes], k) => {
      const id = `timer-${t.id}${suite(k)}`, { envoi } = faire({ n: `${id}-habitude`, type: 'habitude', outil: 'habitudes', espace, args: { id, habitudeId, minutes, jour } })
      retours.push({ n: `${id}-habitude-défait`, type: 'défaire-habitude', outil: 'habitudes', espace, args: { id, habitudeId, jour } }); envois.push(envoi)
    })
    lignes.push(`Habitude ${emoji ? `${emoji} ` : ''}${nom} cochée`)
  }
  return { lignes, faite, àCocher, retours, envoi: Promise.all(envois).then(l => ({ enLigne: l.every(r => r.parti), séance: l.find(r => r.apprise) || null, perdues: l.filter(r => !r.trouvé).map(r => `« ${r.titre} » n'est plus dans ton ${r.quoi} : temps non compté`) })) }
}
// « Séance faite » : cocher la séance du jour, avec le temps qui lui manque.
export function cocherSéance(t) {
  const { espace, tâcheId, placementId, jour } = t.lien, id = `timer-${t.id}-cochée`, { vu, envoi } = faire({ n: id, type: 'cocher', outil: 'plan', espace, args: { id, placementId, jour } })
  return { retour: { n: `${id}-défait`, type: 'défaire-plan', outil: 'plan', espace, args: vu && vu.après !== vu.avant ? retouche(vu.avant, vu.après, { tâcheId, placementId }) : inconnue({ tâcheId, placementId, sessions: [id] }) }, envoi }
}
export const libérerPlan = (espace, à) => faire({ n: `libérer-${espace}-${à}`, type: 'libérer', outil: 'plan', espace, args: { à } })
// La copie de l'appareil ne connaissait pas encore cette séance ? Elle a pu arriver depuis : on se sert de ce qui a changé en ligne.
const connue = e => e.type !== 'défaire-plan' || !!e.args.placement?.[1] || !!e.args.tâche?.[1]
export const défaire = retours => Promise.all([...retours].reverse().map(e => faire(connue(e) ? e : { ...e, args: retoucheEnLigne(e.n.replace(/-défait$/, '')) || e.args }).envoi))

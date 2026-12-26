// Le minuteur, sans écran ni son : que des calculs à partir d'heures (départ, fin), jamais un décompte seconde par seconde.
// Il reste juste même si le téléphone s'endort ou si l'on change de page.

const MIN = 60e3
export const DURÉE_MAX = 99 * 3600e3 + 59 * MIN + 59e3
export const ÉTAT_INITIAL = {
  mode: 'rebours', // rebours | chrono
  durée: 25 * MIN,
  état: 'arrêté', // arrêté | en cours | pause | fini
  fin: null, // rebours en cours : heure de fin
  restant: null, // rebours en pause
  début: null, // chrono en cours : heure de (re)départ
  accumulé: 0, // chrono : temps écoulé avant la dernière pause
  tours: [],
  id: null, // une séance = un identifiant : son temps n'est compté qu'une fois
  lancé: null, // heure du premier départ
  repris: null, // heure du dernier départ
  passages: [], // [[heure de départ, durée], …] : un chrono repris le lendemain compte pour les deux jours
  lien: null, // sur quoi je travaille (voir lien.js)
  habitude: null, // { espace, id, nom, emoji }
  faites: null, // minutes, quand on s'arrête avant la fin
  bilan: null, // ce qui a été compté, une fois la séance finie
  tu: false, // la sonnerie de fin a été arrêtée
}

export function charger(brut) {
  try {
    const o = JSON.parse(brut || '{}')
    if (!o || typeof o !== 'object' || Array.isArray(o)) return { ...ÉTAT_INITIAL }
    const t = { ...ÉTAT_INITIAL, ...o }
    // un état incomplet (ancienne version, donnée abîmée) ne doit pas bloquer la page
    if (t.mode === 'rebours' && ((t.état === 'en cours' && !(t.fin > 0)) || (t.état === 'pause' && !Number.isFinite(t.restant)))) return { ...ÉTAT_INITIAL, durée: durée(t.durée) }
    if (t.mode === 'chrono' && t.état === 'en cours' && !(t.début > 0)) return { ...ÉTAT_INITIAL, mode: 'chrono' }
    return { ...t, durée: durée(t.durée), tours: Array.isArray(t.tours) ? t.tours : [], passages: Array.isArray(t.passages) ? t.passages.filter(p => Array.isArray(p) && p[0] > 0 && p[1] > 0) : [] }
  } catch { return { ...ÉTAT_INITIAL } }
}
export const durée = ms => (Number.isFinite(ms) ? Math.min(DURÉE_MAX, Math.max(0, Math.round(ms))) : ÉTAT_INITIAL.durée)

// ---------- où en est-on ? ----------
export function restant(t, maintenant) {
  if (t.état === 'arrêté') return t.durée
  if (t.état === 'pause') return t.restant || 0
  if (t.état === 'fini') return 0
  return Math.max(0, t.fin - maintenant)
}
export const écoulé = (t, maintenant) => (t.mode === 'chrono' ? t.accumulé + (t.état === 'en cours' ? Math.max(0, maintenant - t.début) : 0) : t.durée - restant(t, maintenant))
export const minutesFaites = (t, maintenant) => (t.faites != null ? t.faites : écoulé(t, maintenant) < MIN ? 0 : Math.round(écoulé(t, maintenant) / MIN))
export const estFini = (t, maintenant) => t.mode === 'rebours' && t.état === 'en cours' && t.fin <= maintenant

// Les minutes de chaque jour, dans l'ordre. Un passage qui franchit minuit compte pour le jour où il a commencé.
export function minutesParJour(t, maintenant, jourDe) {
  const total = minutesFaites(t, maintenant), jours = new Map()
  if (!total) return []
  for (const [début, ms] of t.passages) jours.set(jourDe(début), (jours.get(jourDe(début)) || 0) + ms)
  if (!jours.size) return [[jourDe(t.lancé || t.fin || maintenant), total]]
  // arrondis au plus juste : la somme des jours reste le total affiché
  const l = [...jours].map(([jour, ms]) => ({ jour, m: Math.floor(ms / MIN), r: ms % MIN })), parReste = [...l].sort((a, b) => b.r - a.r)
  for (let manque = total - l.reduce((n, x) => n + x.m, 0), i = 0; manque > 0; manque--, i++) parReste[i % l.length].m++
  return l.filter(x => x.m > 0).map(x => [x.jour, x.m])
}

// ---------- les gestes ----------
export function démarrer(t, maintenant, id) {
  const neuf = { repris: maintenant, ...(t.état === 'arrêté' ? { id, lancé: maintenant, passages: [] } : {}) }
  if (t.état === 'en cours') return t
  if (t.mode === 'chrono') return { ...t, ...neuf, état: 'en cours', début: maintenant }
  const reste = t.état === 'pause' ? t.restant : t.durée
  return reste > 0 && t.état !== 'fini' ? { ...t, ...neuf, état: 'en cours', fin: maintenant + reste, restant: null } : t
}
const passage = (t, fin) => (t.état === 'en cours' && t.repris && fin > t.repris ? [...t.passages, [t.repris, fin - t.repris]] : t.passages)
export function pause(t, maintenant) {
  if (t.état !== 'en cours') return t
  if (t.mode === 'chrono') return { ...t, état: 'pause', accumulé: écoulé(t, maintenant), début: null, passages: passage(t, maintenant) }
  return { ...t, état: 'pause', restant: restant(t, maintenant), fin: null, passages: passage(t, Math.min(maintenant, t.fin)) }
}
export const finir = t => ({ ...t, état: 'fini', passages: passage(t, t.fin) }) // `fin` reste : c'est l'heure à laquelle la séance s'est terminée
export const finirIci = (t, maintenant) => (['en cours', 'pause'].includes(t.état) ? { ...t, état: 'fini', fin: maintenant, passages: passage(t, maintenant), faites: minutesFaites(t, maintenant), accumulé: t.mode === 'chrono' ? écoulé(t, maintenant) : 0, début: null, restant: null } : t)
export const remettreÀZéro = t => ({ ...ÉTAT_INITIAL, mode: t.mode, durée: t.durée, lien: t.lien, habitude: t.habitude })
export const changerMode = (t, mode) => (t.mode === mode ? t : { ...remettreÀZéro(t), mode })
export const tour = (t, maintenant) => ({ ...t, tours: [écoulé(t, maintenant), ...t.tours].slice(0, 50) })

// ---------- la voix ----------
// Les annonces à dire entre deux instants. Trop tard (téléphone endormi au bon moment) : on se tait.
export function annoncesDues(t, avant, maintenant, { cinq, moitié }) {
  if (t.mode !== 'rebours' || t.état !== 'en cours') return []
  const dû = à => avant < à && à <= maintenant && maintenant - à < 20e3
  return [moitié && t.durée >= 4 * MIN && dû(t.fin - t.durée / 2) && 'moitié', cinq && t.durée >= 6 * MIN && dû(t.fin - 5 * MIN) && 'cinq'].filter(Boolean)
}

// ---------- écrire le temps ----------
export function découper(ms, arrondiHaut) {
  const total = Math.max(0, arrondiHaut ? Math.ceil(ms / 1000) : Math.floor(ms / 1000))
  return { h: Math.floor(total / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 }
}
const deux = n => String(n).padStart(2, '0'), s = n => (n > 1 ? 's' : '')
// 17:32, ou 1:07:05 au-delà d'une heure
export const chiffres = (ms, arrondiHaut) => { const d = découper(ms, arrondiHaut); return `${d.h ? `${d.h}:` : ''}${deux(d.m)}:${deux(d.s)}` }
export function enMots(ms) {
  const d = découper(ms, true)
  if (d.h) return d.m || d.s ? `${d.h} h ${deux(d.m)}${d.s ? ` ${deux(d.s)} s` : ''}` : `${d.h} heure${s(d.h)}`
  if (!d.s) return `${d.m} minute${s(d.m)}`
  return d.m ? `${d.m} min ${deux(d.s)}` : `${d.s} seconde${s(d.s)}`
}
export const heure = instant => { const d = new Date(instant); return `${deux(d.getHours())}:${deux(d.getMinutes())}` }
// 22:09, demain à 07:10, lundi à 07:10
export function heureDeFin(fin, maintenant) {
  const minuit = x => { const d = new Date(x); d.setHours(0, 0, 0, 0); return d }, jours = Math.round((minuit(fin) - minuit(maintenant)) / 86400e3)
  return `${jours < 1 ? '' : jours === 1 ? 'demain ' : `${new Date(fin).toLocaleDateString('fr-FR', { weekday: 'long' })} `}${jours < 1 ? '' : 'à '}${heure(fin)}`
}

// ---------- la bougie ----------
// Une bougie de 25 minutes et une de 3 heures n'ont pas la même règle : [jusqu'à, minutes montrées, grand trait, petit trait].
const RÈGLES = [[6, 7, 1, 0.25], [30, 35, 5, 1], [60, 70, 10, 2], [120, 140, 30, 5], [240, 280, 60, 10], [480, 560, 120, 30], [1440, 1680, 360, 60], [Infinity, 7000, 1440, 360]]
export function règle(minutes) {
  const i = RÈGLES.findIndex(r => minutes <= r[0]), [, montre, grand, petit] = RÈGLES[i]
  return { rang: i, montre, grand, petit }
}
export const règleDuRang = i => { const [jusqua, montre, grand, petit] = RÈGLES[Math.max(0, Math.min(RÈGLES.length - 1, i))]; return { rang: i, jusqua, montre, grand, petit } }
export const étiquette = min => (min < 60 ? String(min) : `${Math.floor(min / 60)} h${min % 60 ? ` ${deux(min % 60)}` : ''}`)
// Le doigt règle à la minute près, puis plus large quand la bougie est longue.
export const pasDuDoigt = r => (r.montre <= 7 ? 0.25 : r.montre <= 70 ? 1 : r.montre <= 280 ? 5 : r.montre <= 560 ? 15 : 60)

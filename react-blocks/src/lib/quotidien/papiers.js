// Papiers et échéances : les dates de « Mon année » (pilotage.échéances), avec les pièces à préparer et les alertes.
import { ajouter, dateCourte, jour, iso } from '../plan/moteur.js'

export const ALERTES = [['m4', '4 mois'], ['m3', '3 mois'], ['m2', '2 mois'], ['m1', '1 mois'], ['s1', '1 semaine'], ['j1', 'la veille']]
export const PAR_DÉFAUT = ['m3', 'm1', 's1']
export const MODÈLES_PAPIERS = [
  { emoji: '🪪', titre: 'Titre de séjour', alertes: ['m4', 'm2', 's1'], pièces: ['Titre de séjour actuel', 'Passeport en cours de validité', 'Justificatif de domicile récent', 'Photos d\'identité', 'Justificatifs de travail et de revenus', 'Avis d\'imposition', 'Timbre fiscal'] },
  { emoji: '🛂', titre: 'Passeport', alertes: ['m4', 'm2', 's1'], pièces: ['Ancien passeport', 'Photo d\'identité', 'Justificatif de domicile', 'Acte de naissance si demandé', 'Timbre fiscal ou frais de consulat'] },
  { emoji: '🚗', titre: 'Contrôle technique', alertes: ['m1', 's1'], pièces: ['Carte grise', 'Rendez-vous pris'] },
  { emoji: '🏠', titre: 'Assurance habitation', alertes: ['m3', 'm1'], pièces: ['Contrat actuel', 'Comparer deux devis'] },
  { emoji: '💳', titre: 'Carte Vitale et mutuelle', alertes: ['m1', 's1'], pièces: ['Attestation de droits', 'Carte de mutuelle'] },
]

const enMois = (date, n) => { const d = jour(date), j = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() - n); d.setDate(Math.min(j, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return iso(d) }
export const dateAlerte = (date, a) => (a[0] === 'm' ? enMois(date, +a.slice(1)) : ajouter(date, a === 's1' ? -7 : -1))
const alertesDe = e => (Array.isArray(e.alertes) ? e.alertes : PAR_DÉFAUT)
export const alertesÀVenir = (e, auj) => alertesDe(e).map(a => ({ id: a, nom: ALERTES.find(([x]) => x === a)?.[1] || a, date: dateAlerte(e.date, a) })).filter(a => a.date > auj && a.date < e.date).sort((a, b) => a.date.localeCompare(b.date))
export const pièces = e => (Array.isArray(e.pièces) ? e.pièces : [])
export const manquantes = e => pièces(e).filter(p => !p.fait)

// Calendrier du téléphone. Une entrée par alerte plutôt qu'une seule entrée à plusieurs rappels : certains calendriers n'en
// gardent que deux. L'identifiant ne change pas : refaire l'export met à jour au lieu de doubler, si le calendrier le permet.
export function icsPapiers(échéances, auj) {
  const échap = t => String(t).replace(/[\\;,]/g, x => `\\${x}`).replace(/\n/g, '\\n'), plat = d => d.replace(/-/g, '')
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//React Blocs//Papiers//FR', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Papiers']
  const entrée = (uid, date, titre, note) => L.push('BEGIN:VEVENT', `UID:${uid}@react-blocs-papiers`, `DTSTAMP:${plat(auj)}T080000Z`, `DTSTART:${plat(date)}T090000`, `DTEND:${plat(date)}T091500`, `SUMMARY:${échap(titre)}`, ...(note ? [`DESCRIPTION:${échap(note)}`] : []), 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${échap(titre)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT')
  for (const e of échéances.filter(x => x.date >= auj)) {
    const note = manquantes(e).length ? `À préparer : ${manquantes(e).map(p => p.texte).join(', ')}` : ''
    for (const a of alertesÀVenir(e, auj)) entrée(`${e.id}-${a.id}`, a.date, `⏰ ${e.titre} : ${a.id === 'j1' ? 'demain' : `dans ${a.nom}`} (${dateCourte(e.date)})`, note)
    entrée(`${e.id}-jour`, e.date, `📌 ${e.titre}`, note)
  }
  L.push('END:VCALENDAR')
  return L.join('\r\n') + '\r\n'
}

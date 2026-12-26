// « Dentiste mardi à 14 h », « acheter du lait et des œufs » : où ranger une phrase dite ou écrite ? Rien n'est écrit ici :
// comprendre() propose, la personne valide.
import { lireIdée } from '../atelier/idees.js'
import { ajouter } from '../plan/moteur.js'
import { lireArticles } from './courses.js'

export const DESTINATIONS = [['calendrier', '🗓️ Calendrier'], ['tâche', '✅ Programme'], ['courses', '🛒 Courses'], ['note', '📝 Notes']]
const CHIFFRES = { une: 1, un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, 'dix-sept': 17, 'dix-huit': 18, 'dix-neuf': 19, vingt: 20 }
const majuscule = s => s.charAt(0).toUpperCase() + s.slice(1)

// La dictée écrit « quatorze heures trente », « 14 heures 30 », « midi »… : tout devient « 14h30 ».
export const normaliserHeures = t => t
  .replace(/\b(dix-sept|dix-huit|dix-neuf|une|un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingt)(?=\sheures?\b)/gi, m => CHIFFRES[m.toLowerCase()])
  .replace(/(\d{1,2})\s?heures?\s(?:et\s)?(?:quart)\b/gi, '$1h15').replace(/(\d{1,2})\s?heures?\s(?:et\s)?(?:demie?|trente)\b/gi, '$1h30')
  .replace(/(\d{1,2})\s?heures?\s(\d{2})\b/gi, '$1h$2')
  .replace(/((?:^|\s)(?:à|a|vers|dès)\s)(\d{1,2})\s?heures?\b/gi, '$1$2h')
  .replace(/(^|\s)(?:à\s)?midi(?!\w)/gi, '$1à 12h').replace(/(^|\s)ce soir(?!.*\d\s?h)/gi, '$1aujourd\'hui à 19h').replace(/(^|\s)ce soir/gi, '$1aujourd\'hui')

const ACHAT = /^(?:il (?:me |nous )?faut |je dois |on doit |penser à |pense à |n['’]oublie pas d['’e]\s?|rappelle-moi d['’e]\s?)?(?:r?acheter|r?achète|prendre)\s+(.+)$/i
const LISTE = /^(?:ajoute[rz]?|mets?|mettre)\s+(.+?)\s+(?:à|a|dans|sur)\s+(?:la |ma |mes |les )?(?:liste(?: d(?:e|es) courses?)?|courses?)$/i
const PRÉFIXE = /^(?:rappelle[- ]moi (?:de |d['’])|n['’]oublie pas (?:de |d['’])|(?:il faut|je dois|on doit) (?:que je |penser à )?|pense[rz]? à )/i

export function comprendre(brut, auj, { maintenant = '00:00', vers } = {}) {
  const t = normaliserHeures(String(brut).trim().replace(/[.\s]+$/, ''))
  if (!t) return null
  const lu = x => { const r = lireIdée(majuscule(x), auj, { calendrier: true }); return { ...r, texte: majuscule(r.texte) } }
  const achat = t.match(LISTE) || t.match(/^(?:liste de courses?|courses?)\s*:?\s+(.+)$/i) || t.match(ACHAT), note = t.match(/^(?:note[rz]?|prends? (?:en )?note)(?: que)?\s*:?\s+(.+)$/i)
  const reste = t.replace(PRÉFIXE, ''), r = lu(reste)
  const dest = vers || (note ? 'note' : achat && !(ACHAT.test(t) && (r.date || r.heure)) ? 'courses' : r.heure ? 'calendrier' : 'tâche')
  if (dest === 'courses') return { dest, articles: lireArticles(achat ? achat[1] : reste) }
  if (dest === 'note') return { dest, texte: majuscule(note ? note[1] : t) }
  if (dest === 'tâche') return { dest, texte: r.heure ? `${r.texte} (${r.heure.replace(':', 'h')})` : r.texte, date: r.date || '' }
  // une heure sans jour : aujourd'hui si elle n'est pas passée, sinon demain
  const date = r.date && r.date >= auj ? r.date : r.heure && r.heure <= maintenant ? ajouter(auj, 1) : auj
  return { dest, texte: r.texte, date, heure: r.heure || '', minutes: r.minutes || 60 }
}
// Plusieurs phrases d'un coup : une par ligne, ou séparées par un point.
export const découperPhrases = t => String(t).split(/\n+|(?<=[^\d])\.\s+(?=\S)/).map(x => x.trim()).filter(Boolean)

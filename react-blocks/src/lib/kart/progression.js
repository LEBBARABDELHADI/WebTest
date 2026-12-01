// Sauvegarde locale du jeu de kart : réglages, records par circuit, trophées, statistiques. Une sauvegarde abîmée n'est jamais écrasée.
export const CLÉ = 'react-blocs-kart'
const neuf = () => ({ version: 1, réglages: {}, records: {}, trophées: { or: 0, argent: 0, bronze: 0 }, stats: { courses: 0, victoires: 0, podiums: 0 } })
export function lire(st = typeof localStorage !== 'undefined' ? localStorage : null) {
  try {
    const brut = st?.getItem(CLÉ); if (!brut) return neuf()
    try { const p = JSON.parse(brut); if (!p || typeof p !== 'object' || Array.isArray(p)) throw new Error('format'); const n = neuf(); return { ...n, ...p, réglages: { ...(p.réglages || {}) }, records: { ...(p.records || {}) }, trophées: { ...n.trophées, ...(p.trophées || {}) }, stats: { ...n.stats, ...(p.stats || {}) }, version: 1 } }
    catch { st.setItem(CLÉ + '.sauvegarde', brut); return { ...neuf(), avertissement: true } }
  } catch { return neuf() }
}
export function écrire(p, st = typeof localStorage !== 'undefined' ? localStorage : null) { try { st?.setItem(CLÉ, JSON.stringify(p)) } catch { /* stockage indisponible */ } }
// b : { circuitId, meilleurTour, position, date }
export function appliquerBilan(p, b) {
  const records = { ...p.records }, a = records[b.circuitId]
  if (Number.isFinite(b.meilleurTour) && b.meilleurTour > 0 && (!a || b.meilleurTour < a.temps)) records[b.circuitId] = { temps: b.meilleurTour, date: b.date }
  const s = p.stats
  return { ...p, records, stats: { courses: s.courses + 1, victoires: s.victoires + (b.position === 1 ? 1 : 0), podiums: s.podiums + (b.position <= 3 ? 1 : 0) } }
}
export const donnerTrophée = (p, rang) => (rang > 3 ? p : { ...p, trophées: { ...p.trophées, [['or', 'argent', 'bronze'][rang - 1]]: p.trophées[['or', 'argent', 'bronze'][rang - 1]] + 1 } })

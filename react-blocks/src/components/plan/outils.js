// Outils partagés (non composants) des vues du plan : styles et horizons.
import { grotesk } from '../../lib/theme'
import { HORIZONS } from '../../lib/plan/moteur'

export function styles(T) {
  return {
    carte: { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 16, marginBottom: 14 },
    bouton: (plein = false, couleur) => ({ minHeight: 44, padding: '0 14px', borderRadius: 12, border: `1px solid ${plein ? couleur || T.accent : T.border}`, background: plein ? couleur || T.accent : T.surface, color: plein ? (couleur ? '#fff' : T.accentText) : T.text, fontFamily: grotesk, fontWeight: 800, fontSize: 13.5, cursor: 'pointer' }),
    petit: { minHeight: 44, minWidth: 44, padding: '0 10px', borderRadius: 10, border: `1px solid ${T.border}`, background: T.surface, color: T.text, fontFamily: grotesk, fontWeight: 700, fontSize: 13, cursor: 'pointer' },
    étiquette: { fontFamily: grotesk, fontSize: 11, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: T.textMuted, margin: '0 0 8px' },
    champ: { minHeight: 44, padding: '6px 10px', borderRadius: 10, border: `1px solid ${T.border}`, background: T.bg, color: T.text, fontSize: 16, fontFamily: grotesk, boxSizing: 'border-box', maxWidth: '100%' },
    label: { display: 'grid', gap: 4, fontSize: 12.5, color: T.textMuted, fontFamily: grotesk },
    puce: actif => ({ flex: 'none', minHeight: 40, padding: '0 14px', borderRadius: 20, border: `1px solid ${actif ? T.accent : T.border}`, background: actif ? T.accent : T.surface, color: actif ? T.accentText : T.text, fontFamily: grotesk, fontWeight: 700, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }),
    méta: { fontSize: 12.5, color: T.textMuted, lineHeight: 1.45 },
  }
}

export const horizon = id => HORIZONS.find(h => h.id === id) || HORIZONS[0]

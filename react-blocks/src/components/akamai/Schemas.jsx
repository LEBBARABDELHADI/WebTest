// Dessine les schémas de la formation Akamai à partir de leur description (src/lib/akamai/schemas.js).
// Ce sont des ILLUSTRATIONS, jamais des captures d'Akamai Control Center (la légende le dit). Largeur minimale
// 600 px : sur téléphone, le schéma défile dans son cadre au lieu de devenir illisible.
import { grotesk } from '../../lib/theme'
import { SCHÉMAS } from '../../lib/akamai/schemas'

const COULEURS = { bleu: '#0a76c4', nuit: '#335061', orange: '#d9730d', vert: '#2e9e6b', rouge: '#c0392b', violet: '#7c4dbd' }

export default function SchemaAkamai({ id, légende, T }) {
  const s = SCHÉMAS[id]
  if (!s) return null
  const [l, h] = s.vue, texte = { fontFamily: grotesk, fill: T.text }
  return (
    <figure style={{ margin: '14px 0', border: `1px solid ${T.border}`, borderRadius: 14, background: T.bg, overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: 600, padding: 10 }}>
          <svg viewBox={`0 0 ${l} ${h}`} role="img" aria-label={s.aria} style={{ display: 'block', width: '100%' }}>
            <defs><marker id={`ak-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={T.textMuted} /></marker></defs>
            {(s.cadres ?? []).map(([x, y, w, k, titre]) => (
              <g key={titre}>
                <rect x={x} y={y} width={w} height={k} rx={14} fill="none" stroke={T.border} strokeWidth={2} strokeDasharray="8 6" />
                <text x={x + 14} y={y + 22} {...texte} fill={T.textMuted} fontWeight={800} fontSize={13}>{titre}</text>
              </g>
            ))}
            {(s.fleches ?? []).map(([d, libellé, x, y, tirets, deux]) => (
              <g key={d}>
                <path d={d} fill="none" stroke={T.textMuted} strokeWidth={2} strokeDasharray={tirets ? '6 5' : undefined} markerEnd={`url(#ak-${id})`} markerStart={deux ? `url(#ak-${id})` : undefined} />
                {libellé && <text x={x} y={y} textAnchor="middle" {...texte} fill={T.textMuted} fontSize={12.5}>{libellé}</text>}
              </g>
            ))}
            {s.boites.map(([x, y, w, k, titre, lignes = [], couleur = 'nuit', plein = false]) => (
              <g key={`${x}-${y}`}>
                <rect x={x} y={y} width={w} height={k} rx={10} fill={plein ? COULEURS[couleur] : T.surface} stroke={COULEURS[couleur]} strokeWidth={2} />
                <text x={x + w / 2} y={y + (lignes.length ? 23 : k / 2 + 5)} textAnchor="middle" {...texte} fill={plein ? '#fff' : T.text} fontWeight={800} fontSize={14.5}>{titre}</text>
                {lignes.map((t, i) => <text key={t} x={x + w / 2} y={y + 42 + i * 17} textAnchor="middle" {...texte} fill={plein ? '#fff' : T.textMuted} fontSize={12.5}>{t}</text>)}
              </g>
            ))}
            {(s.textes ?? []).map(([x, y, t, gras]) => <text key={t} x={x} y={y} textAnchor="middle" {...texte} fill={gras ? T.text : T.textMuted} fontWeight={gras ? 800 : 500} fontSize={13}>{t}</text>)}
          </svg>
        </div>
      </div>
      <figcaption style={{ padding: '8px 12px', borderTop: `1px solid ${T.border}`, fontSize: 13, color: T.textMuted, lineHeight: 1.45 }}>
        <strong style={{ color: T.text }}>🖊️ Diagram</strong> — an illustration drawn for this course, not an Akamai screen. {légende}
      </figcaption>
    </figure>
  )
}

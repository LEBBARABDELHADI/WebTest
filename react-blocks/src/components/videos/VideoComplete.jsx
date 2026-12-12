// « Vidéo complète » d'une formation : toute la formation en une vidéo simulée, découpée en chapitres, avec des
// situations de production. Voix off en français (synthèse vocale du navigateur), reprise là où on s'est arrêté.
import { useMemo } from 'react'
import LecteurDemo from '../pipelines/LecteurDemo'
import { compiler, minSec } from '../../lib/pipelines/demoMoteur'
import { grotesk } from '../../lib/theme'

export default function VideoComplete({ id, scénario, titre, intro, T, S }) {
  const c = useMemo(() => compiler(scénario), [scénario])
  const prod = c.chapitres.filter(x => x.prod).length
  const minutes = Math.round(c.durée / 60000)
  return (
    <section lang="fr" aria-label={titre}>
      <div style={{ ...S.carte, padding: 10 }}>
        <LecteurDemo id={id} scénario={scénario} langue="fr" reprise />
      </div>
      <div style={S.carte}>
        <h2 style={{ fontFamily: grotesk, fontSize: 21, margin: '0 0 6px' }}>🎬 {titre}</h2>
        <p style={{ margin: '0 0 10px', fontSize: 15, lineHeight: 1.6 }}>{intro}</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
          {[`⏱️ ${minutes} min`, `📑 ${c.chapitres.length} chapitres`, `🚨 ${prod} situations de prod`, '🇫🇷 voix off en français'].map(x => <span key={x} style={{ fontSize: 13, fontFamily: grotesk, fontWeight: 700, padding: '4px 10px', borderRadius: 999, background: T.surface2 ?? T.bg, border: `1px solid ${T.border}` }}>{x}</span>)}
        </div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.6, color: T.textMuted }}>
          <li>Touche <b style={{ color: T.text }}>🔇</b> pour activer la voix off : la vidéo attend la fin de chaque phrase. Sinon, lis les sous-titres.</li>
          <li><b style={{ color: T.text }}>📑</b> ouvre le sommaire ; les chapitres <b style={{ color: '#dc2626' }}>🚨 PROD</b> sont les situations de production (alerte, diagnostic, correction, prévention).</li>
          <li>Quand une question 🤔 apparaît, réfléchis pendant le compte à rebours : la réponse s'affiche ensuite. Mets en pause si tu veux plus de temps.</li>
          <li>Ta position est gardée dans ce navigateur : tu reprends où tu t'étais arrêté.</li>
        </ul>
        <p style={{ margin: '10px 0 0', fontSize: 12.5, color: T.textMuted }}>Simulation : les écrans sont reconstitués. Les sorties des leçons reprennent le labo réel du cours ; celles des incidents sont des reconstitutions réalistes.</p>
      </div>
      <details style={{ ...S.carte, padding: '10px 14px' }}>
        <summary style={{ cursor: 'pointer', fontFamily: grotesk, fontWeight: 800 }}>📑 Les {c.chapitres.length} chapitres</summary>
        <ol style={{ margin: '8px 0 0', paddingLeft: 22, fontSize: 14.5, lineHeight: 1.7 }}>
          {c.chapitres.map(x => <li key={x.t}>{x.prod && <span style={{ fontSize: 11, fontFamily: grotesk, fontWeight: 900, padding: '1px 6px', borderRadius: 999, background: '#dc2626', color: '#fff', marginRight: 6 }}>🚨 PROD</span>}{x.titre} <span style={{ color: T.textMuted, fontSize: 12.5 }}>· {minSec(x.t)}</span></li>)}
        </ol>
      </details>
    </section>
  )
}

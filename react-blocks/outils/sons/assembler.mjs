// Fabrique public/sons/ambiances/*.mp3, sauf la cheminée (enregistrements.py). node outils/sons/assembler.mjs <dossier des sources>
// Sources attendues (voir public/sons/LISEZ-MOI.txt) : pluie.mp3, oiseaux.ogg, cafe.wav (outils/sons/cafe.py). Demande ffmpeg.
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { FRÉQUENCE as FE, filtre, mettreAuNiveau, mêler, passeHaut } from '../../src/lib/timer/dsp.js'
import { enWav, entiers } from '../../src/lib/timer/sonneries.js'
import { feuilles, vagues } from './ambiances.mjs'

const [dossier] = process.argv.slice(2), sortie = join(import.meta.dirname, '../../public/sons/ambiances')
const lire = (nom, options = []) => { const b = execFileSync('ffmpeg', ['-v', 'error', '-i', join(dossier, nom), ...options, '-ac', '2', '-ar', String(FE), '-f', 'f32le', '-'], { maxBuffer: 1e9 }), x = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); return [0, 1].map(k => Float32Array.from({ length: x.length / 2 }, (_, i) => x[2 * i + k])) }
// Même volume ressenti pour toutes, sans les graves que le téléphone ne rend pas. Trois secondes de fondu aux deux bouts : l'app fait se
// chevaucher la fin et le début (canal.js).
const écrire = (nom, c, niveau) => { const s = mettreAuNiveau(c.map(x => filtre(x, passeHaut(55))), niveau); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '96k', '-map_metadata', '-1', join(sortie, `${nom}.mp3`)], { input: Buffer.from(enWav(entiers(s), { fondu: 3 })) }); console.log(nom, (c[0].length / FE).toFixed(1), 's') }
const quoi = process.argv.slice(3), veut = n => !quoi.length || quoi.includes(n)
if (veut('pluie')) écrire('pluie', lire('pluie.mp3'), .11)
if (veut('cafe')) écrire('cafe', lire('cafe.wav'), .11)
if (veut('vagues')) écrire('vagues', vagues(), .11)
if (veut('foret')) { const o = lire('oiseaux.ogg', ['-t', '30.5']), f = feuilles(o[0].length / FE); o.forEach((x, k) => mêler(x, f[k], .03)); écrire('foret', o, .055) }

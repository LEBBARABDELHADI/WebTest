// Musique originale du jeu de kart, jouée par WebAudio (aucun fichier) : basse, mélodie, accords et batterie, en boucle de 8 mesures.
// Deux ambiances : « jour » (plage, canyon) en majeur, « grotte » (temple, lave) en mineur. Le tempo accélère au dernier tour.
const CLÉ = 'react-blocs-kart-musique'
const fréq = m => 440 * Math.pow(2, (m - 69) / 12)
// mélodies en croches (8 par mesure) : nombre = note MIDI, '-' = tenue, '.' = silence
const THÈMES = {
  jour: {
    tempo: 152, accords: [[60, 64, 67], [60, 64, 67], [57, 60, 64], [57, 60, 64], [53, 57, 60], [53, 57, 60], [55, 59, 62], [55, 59, 62]], basses: [48, 48, 45, 45, 41, 41, 43, 43],
    mélodie: '76 - 79 - 84 - 83 81 | 79 - 76 - - - 74 76 | 72 - 76 - 81 - 79 76 | 72 - - - 71 72 74 76 | 77 - 81 - 84 - 81 77 | 76 - 72 - - - 69 72 | 74 - 79 - 83 - 81 79 | 79 - - - 77 76 74 71',
  },
  grotte: {
    tempo: 140, accords: [[57, 60, 64], [57, 60, 64], [53, 57, 60], [53, 57, 60], [55, 59, 62], [55, 59, 62], [52, 56, 59], [52, 56, 59]], basses: [45, 45, 41, 41, 43, 43, 40, 40],
    mélodie: '69 - 72 - 76 - 74 72 | 71 - 67 - - - 69 71 | 72 - 77 - 81 - 79 77 | 76 - - - 74 72 71 72 | 74 - 79 - 83 - 81 79 | 77 - 74 - - - 71 74 | 76 - 80 - 83 - 81 80 | 76 - - - - - . .',
  },
}
function compiler(texte) {
  const pas = texte.split('|').flatMap(b => b.trim().split(/\s+/)), notes = []
  pas.forEach((t, i) => { if (t === '-' || t === '.') return; let d = 1; while (pas[i + d] === '-') d++; notes[i] = { m: +t, d } })
  return { notes, longueur: pas.length }
}

export const musiqueActivée = () => { try { return localStorage.getItem(CLÉ) !== '0' } catch { return true } }
export const réglerMusique = v => { try { localStorage.setItem(CLÉ, v ? '1' : '0') } catch { /* stockage indisponible */ } }

export function créerMusique(son, { thème = 'jour' } = {}) {
  const T = THÈMES[thème] || THÈMES.jour, mél = compiler(T.mélodie)
  let gain = null, prochaine = 0, pas = 0, minuteur = 0, facteur = 1, en = false, voulu = musiqueActivée()
  const croche = () => 60 / (T.tempo * facteur) / 2
  function voix(ctx, type, f, t, d, vol, { filtre = 3000, glisse = 0, attaque = 0.005 } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter()
    o.type = type; o.frequency.setValueAtTime(f, t); if (glisse) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * glisse), t + d)
    lp.type = 'lowpass'; lp.frequency.value = filtre
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attaque); g.gain.exponentialRampToValueAtTime(vol * 0.55, t + Math.min(d, 0.12)); g.gain.exponentialRampToValueAtTime(0.0001, t + d)
    o.connect(lp); lp.connect(g); g.connect(gain); o.start(t); o.stop(t + d + 0.02)
  }
  function bruit(ctx, tampon, t, d, vol, type, fr) {
    if (!tampon) return
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = tampon; f.type = type; f.frequency.value = fr
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(f); f.connect(g); g.connect(gain); s.start(t, Math.random() * 1.5, d + 0.02)
  }
  function programmer(c, i, t) {
    const { ctx, bruit: tampon } = c, mesure = Math.floor(i / 8) % 8, dans = i % 8, cr = croche()
    // basse : fondamentale et octave en alternance
    voix(ctx, 'triangle', fréq(T.basses[mesure] + (dans % 2 ? 12 : 0)), t, cr * 0.9, 0.16, { filtre: 900 })
    // mélodie
    const n = mél.notes[i % mél.longueur]; if (n) voix(ctx, 'square', fréq(n.m), t, cr * n.d * 0.95, 0.045, { filtre: 2600 })
    // accords sur les contretemps
    if (dans % 2 === 1) for (const m of T.accords[mesure]) voix(ctx, 'square', fréq(m), t, cr * 0.45, 0.012, { filtre: 1800 })
    // batterie : grosse caisse, caisse claire, charleston
    if (dans === 0 || dans === 4) voix(ctx, 'sine', 140, t, 0.16, 0.5, { glisse: 0.3, filtre: 800, attaque: 0.002 })
    if (dans === 2 || dans === 6) bruit(ctx, tampon, t, 0.13, 0.2, 'bandpass', 1900)
    bruit(ctx, tampon, t, dans % 2 ? 0.05 : 0.025, dans % 2 ? 0.06 : 0.03, 'highpass', 7000)
  }
  function tic() {
    const c = son.contexte?.(); if (!c || c.ctx.state !== 'running' || !voulu) return
    if (!gain) { gain = c.ctx.createGain(); gain.gain.value = 0.5; gain.connect(c.sortie); prochaine = c.ctx.currentTime + 0.1 }
    if (prochaine < c.ctx.currentTime - 0.5) prochaine = c.ctx.currentTime + 0.05            // après une pause, on repart sans rattrapage
    while (prochaine < c.ctx.currentTime + 0.3) { programmer(c, pas, prochaine); prochaine += croche(); pas = (pas + 1) % 64 }
  }
  return {
    démarrer() { if (en) return; en = true; minuteur = setInterval(tic, 60); tic() },
    arrêter() { en = false; clearInterval(minuteur); if (gain) { try { gain.disconnect() } catch { /* déjà débranché */ } gain = null } },
    accélérer(f = 1.12) { facteur = f },
    activer(v) { voulu = !!v; réglerMusique(voulu); if (!voulu && gain) { try { gain.disconnect() } catch { /* déjà débranché */ } gain = null } },
    activée: () => voulu,
  }
}

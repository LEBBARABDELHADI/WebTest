# Fait dire les phrases du Timer par une voix de synthèse douce : les annonces, la fin de séance (sur un lit de piano), et la musique
# « Voix douce », où elle parle de temps en temps sur un fond très calme.
#   python outils/sons/voix.py <dossier du modèle Supertonic 3> <dossier des notes (voir musique.py)> <dossier de sortie> [fonds…]
# Demande : supertonic (modèle Supertone/supertonic-3, licence OpenRAIL-M), numpy, scipy, ffmpeg.
import sys, json, pathlib, re
import numpy as np
from scipy.signal import resample_poly
from supertonic import TTS
modèle, notes, sortie, *fonds = sys.argv[1:]
sys.argv = ['musique', notes, sortie]
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import musique as M
CATALOGUE = (pathlib.Path(__file__).parents[2] / 'src/lib/timer/catalogue.js').read_text()
VOIX, FINALES = 'F5', ['C\'est fini.', 'Bravo, tu as bien travaillé.', 'Prends une pause, tu l\'as bien méritée.', 'Lève-toi, marche un peu, et bois un verre d\'eau.']

t = TTS(model_dir=modèle, auto_download=False); style = t.get_voice_style(voice_name=VOIX)
def dire(texte, graine=0):
    np.random.seed(graine); w, _ = t.synthesize(texte, voice_style=style, lang='fr', total_steps=24, speed=.88)
    x = np.asarray(w).squeeze().astype(np.float64); x = resample_poly(x, 1, 1) if t.sample_rate == M.FE else resample_poly(x, M.FE, t.sample_rate)
    a = np.nonzero(np.abs(x) > .01 * np.abs(x).max())[0]; x = x[max(0, a[0] - 900):a[-1] + 4000]; n = 700; x[:n] *= np.linspace(0, 1, n); x[-3000:] *= np.linspace(1, 0, 3000)
    x = M.haut(x[:, None], 95)[:, 0]; x = x - .28 * M.haut(x[:, None], 5200)[:, 0]  # moins de sifflantes
    return x / np.sqrt(np.mean(x[np.abs(x) > .02 * np.abs(x).max()] ** 2)) * .09
def chuchoter(x, salle=.9, mouillé=.07):
    p = M.Piste(len(x) / M.FE + .2); p.poser(.02, np.stack([x, x], 1), 1, .5); return p.finir(salle=salle, mouillé=mouillé, grave=80, aigu=11000)

def annonces():
    for clé, fichier in (('début', 'debut'), ('moitié', 'moitie'), ('cinq', 'cinq')):
        phrases = [p.replace("\\'", "'") for p in re.findall(r"'((?:[^'\\]|\\.)*)'", re.search(clé + r": \[(.*?)\],\n", CATALOGUE).group(1))]
        for i, p in enumerate(phrases): M.écrire(f'voix/{fichier}-{i + 1}', chuchoter(dire(p, i)), '64k', .1)

def fin():
    # Fin de séance : quatre accords de piano, une phrase sur deux tours ; cela revient toutes les douze secondes, de plus en plus présent.
    piano = M.Instrument('piano'); D = [dire(x, 9 + i) for i, x in enumerate(FINALES)]; durée, tours = 12, 5; p = M.Piste(durée * tours + 4)
    for i in range(tours):
        g = [.45, .65, .85, 1, 1][i]
        for k, a in enumerate(['F2 C3 A3 C4 E4', 'Bb2 F3 A3 D4', 'D3 A3 C4 F4', 'C3 G3 Bb3 E4']):
            for j, n in enumerate(a.split()): p.corde(piano, .05 + i * durée + k * 3 + j * .16, M.midi(n), 3.1, .36 * g, feutre=2400)
            for j, n in enumerate(['C5 E5', 'D5 C5', 'A4 C5', 'G4 -'][k].split()):
                if n != '-': p.corde(piano, 1.55 + i * durée + k * 3 + j * .75, M.midi(n), 2, .3 * g, feutre=2800)
        q = i * durée + 1.1
        for x in ([D[0], D[1]], [D[0], D[2]], [D[0], D[3]], [D[0], D[1]], [D[0], D[2]])[i]: p.poser(q, np.stack([x, x], 1), 1.35 * g, .5); q += len(x) / M.FE + .75
    M.écrire('fins/voix', p.finir(salle=1.8, mouillé=.14, aigu=11000)[:durée * tours * M.FE], '80k', .1)

# « Voix douce » : une phrase toutes les quarante secondes environ. Le fond baisse un peu quand elle parle.
COMPAGNIE = [
    ['Avance à ton rythme. Personne ne te presse.', 'Respire doucement. Relâche les épaules.', 'Une page, puis une autre. C\'est tout.', 'Tu fais du bon travail.'],
    ['Si tu penses à autre chose, reviens ici, tranquillement.', 'Garde cette idée, et passe à la suivante.', 'Tu apprends. C\'est déjà beaucoup.', 'Tout va bien. Continue.'],
    ['Une seule chose à la fois. Le reste attendra.', 'Cherche, essaie, et recommence. C\'est comme ça qu\'on avance.', 'Pose ton regard au loin, un instant. Puis reviens.', 'Chaque minute compte, même la plus petite.'],
]
def compagnie(fonds):
    from enregistrements import bouts, égaliser, rogner
    for k, f in enumerate(fonds):
        x = bouts(égaliser(rogner(M.haut(M.lire(f), 35)))); a = np.abs(x).max(1); x *= .06 / np.sqrt(np.mean(x[a > .02 * a.max()] ** 2)); g = np.ones(len(x)); y = np.zeros_like(x); pas = len(x) / M.FE / 4
        for i, texte in enumerate(COMPAGNIE[k]):
            v = chuchoter(dire(texte, 40 + 10 * k + i)); d = int((pas * (i + .55)) * M.FE); y[d:d + len(v)] += v[:len(y) - d]; g[max(0, d - M.FE // 2):d + len(v) + M.FE // 4] = .42
        n = M.FE; g = M.fftconvolve(np.pad(g, n // 2, 'edge'), np.hanning(n) / np.hanning(n).sum(), 'same')[n // 2:-(n // 2)][:len(x)]
        M.écrire(f'musiques/voix-{k + 1}', x * g[:, None] + y, '80k', .075)

if fonds: compagnie(fonds)
else: annonces(); fin()

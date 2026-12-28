# Prépare les vrais enregistrements : Chopin, Bach, guitare, cheminée, et les morceaux générés (voix douces, lo-fi).
#   python3 outils/sons/enregistrements.py <dossier des sources> <dossier de sortie> <liste.json> [noms…]
# La liste donne, pour chaque fichier à faire, sa source, avec au besoin la durée à garder : { "musiques/lofi-1": ["lofi4.wav", 104], … }. Demande numpy, scipy, ffmpeg.
import sys, json, pathlib
import numpy as np
from scipy.signal import stft, istft
if __name__ == '__main__':
    sources, sortie, liste, *veut = sys.argv[1:]
    sys.argv = ['musique', sources, sortie]
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import musique as M
FE = M.FE

def rogner(x):
    a = np.abs(x).max(1); i = np.nonzero(a > .012 * a.max())[0]; return x[max(0, i[0] - int(.15 * FE)):i[-1] + int(1.2 * FE)]
# Une musique de fond ne doit pas surprendre : les passages forts sont baissés et les passages faibles remontés, lentement, sans qu'on
# l'entende (fenêtres de trois secondes, `part` : la part de l'écart que l'on retire).
def égaliser(x, part=.6, bornes=(-14, 8)):
    pas = FE // 4; e = np.array([np.mean(x[i:i + pas] ** 2) for i in range(0, len(x), pas)]) + 1e-10
    w = np.hanning(15); w /= w.sum(); lent = 10 * np.log10(np.convolve(np.pad(e, 7, 'edge'), w, 'valid')); lent = np.maximum(lent, np.convolve(np.pad(10 * np.log10(e), 1, 'edge'), [.25, .5, .25], 'valid') - 5)
    g = np.clip((np.percentile(lent, 60) - lent) * part, *bornes); g[lent < np.percentile(lent, 60) - 28] = 0
    g = np.convolve(np.pad(g, 4, 'edge'), np.hanning(11)[1:-1] / np.hanning(11).sum(), 'valid'); t = np.arange(len(x)) / pas
    return x * (10 ** (np.interp(t, np.arange(len(g)) + .5, g) / 20))[:, None]
def bouts(x, entrée=.05, fin=3.0):
    a, b = int(entrée * FE), int(fin * FE); x = x.copy(); x[:a] *= np.linspace(0, 1, a)[:, None]; x[-b:] *= np.cos(np.linspace(0, np.pi / 2, b))[:, None]; return x
# Moins de souffle : on retire le bruit constant, bande par bande, et les craquements restent.
def sans_souffle(x, force=.8, plancher=.16):
    f, _, Z = stft(x.T, FE, nperseg=2048, noverlap=1536); A = np.abs(Z); bruit = np.percentile(A, 35, axis=2, keepdims=True)
    G = np.clip(1 - force * 1.5 * bruit / (A + 1e-12), plancher + (1 - plancher) * np.exp(-f / 500)[None, :, None], 1); G = (G + np.roll(G, 1, 2) + np.roll(G, -1, 2)) / 3
    return istft(Z * G, FE, nperseg=2048, noverlap=1536)[1].T[:len(x)]
def cheminée(x):
    x = M.haut(x, 70); x = sans_souffle(x[int(1 * FE):int(81 * FE)]); c = np.percentile(np.abs(x), 99.93); x = c * np.tanh(x / c); n = 3 * FE; w = np.sin(np.linspace(0, np.pi / 2, n))[:, None]; x[:n] *= w; x[-n:] *= w[::-1]; return x

if __name__ == '__main__':
    for nom, src in json.load(open(liste)).items():
        if veut and nom not in veut: continue
        src, durée = src if isinstance(src, list) else (src, None); x = M.lire(pathlib.Path(sources) / src)[: durée and durée * FE]
        if nom.startswith('ambiances/'): M.écrire(nom, cheminée(x), '96k', .06); continue
        # le lo-fi a des entrées sans batterie, très faibles : on les remonte davantage
        réglage = dict(part=.85, bornes=(-14, 15)) if '/lofi' in nom else {}
        M.écrire(nom, bouts(égaliser(rogner(M.haut(x, 35)), **réglage)), '80k', .075)

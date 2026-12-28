# Compose et joue les musiques et les fins de séance du Timer, note par note, avec de vrais instruments enregistrés.
#   python3 outils/sons/musique.py <dossier des notes> <dossier de sortie> [noms…]        (demande numpy, scipy, ffmpeg)
# Notes attendues : piano/*.mp3 (Salamander Grand Piano), music_box, acoustic_guitar_nylon, orchestral_harp (FluidR3 GM). Voir public/sons/LISEZ-MOI.txt.
import sys, subprocess, pathlib
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
FE = 44100
NOTES, SORTIE = map(pathlib.Path, sys.argv[1:3])
NOMS = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def midi(n):  # « F#4 », « Bb3 »
    return 12 * (int(n[-1]) + 1) + NOMS[n[0]] + n.count('#') - n[1:].count('b')
def lire(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-ac', '2', '-ar', str(FE), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(np.float64)
bas = lambda x, f, o=2: sosfilt(butter(o, min(f, FE * .45), 'low', fs=FE, output='sos'), x, axis=0)
haut = lambda x, f, o=2: sosfilt(butter(o, f, 'high', fs=FE, output='sos'), x, axis=0)

class Instrument:
    def __init__(s, dossier):
        s.f = {}
        for p in (NOTES / dossier).glob('*.mp3'): s.f[midi(p.stem.replace('s', '#'))] = p
        s.lus = {}
    def brut(s, m):
        k = min(s.f, key=lambda x: (abs(x - m), x)); t = 2 ** ((m - k) / 12)
        if k not in s.lus:
            x = lire(s.f[k]); a = np.argmax(np.abs(x).max(1) > .01 * np.abs(x).max()); s.lus[k] = x[max(0, a - 60):]
        x = s.lus[k]
        if m == k: return x
        i = np.arange(0, len(x) - 1, t); return np.stack([np.interp(i, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)

rng = np.random.default_rng(12)
class Piste:
    def __init__(s, secondes): s.x = np.zeros((int((secondes + 8) * FE), 2))
    def poser(s, t, y, g=1, place=.5):
        i = int(max(0, t) * FE); y = y[:len(s.x) - i]; s.x[i:i + len(y)] += y * g * np.array([np.cos(place * np.pi / 2), np.sin(place * np.pi / 2)]) * 1.41
    # corde frappée ou pincée : tenue `d` secondes, puis l'étouffoir ; plus on joue doucement, plus le son est feutré
    def corde(s, ins, t, m, d, v, feutre=2600, retombe=.35, place=None):
        x = ins.brut(m); n = min(len(x), int((d + retombe * 4) * FE)); x = bas(x[:n], 500 + feutre * v + 14 * (m - 40), 1).copy()
        k = min(n, int(d * FE)); e = np.ones(n); e[k:] = np.exp(-np.arange(n - k) / FE / retombe); a = int(.006 * FE); e[:a] *= np.linspace(0, 1, a); e[-400:] *= np.linspace(1, 0, 400)
        s.poser(t, x * e[:, None], v / (np.abs(x[:FE]).max() + 1e-9) * .5, .5 + (m - 62) / 160 if place is None else place)
    def finir(s, salle=2.8, mouillé=.25, grave=45, aigu=9000, rms=-23):
        n = int(salle * 1.3 * FE); t = np.arange(n) / FE; r = np.random.default_rng(5); ir = r.standard_normal((n, 2)) * np.exp(-6.9 * t / salle)[:, None] * np.minimum(1, t / .02)[:, None]
        ir = haut(bas(ir, 3800, 1), 180, 1); ir /= np.sqrt((ir ** 2).sum(0)); w = np.stack([fftconvolve(s.x[:, c], ir[:, c])[:len(s.x)] for c in (0, 1)], 1)
        y = bas(haut(s.x + mouillé * w, grave), aigu, 1); fin = np.nonzero(np.abs(y).max(1) > 6e-4 * np.abs(y).max())[0][-1]; y = y[:fin]; f = min(len(y), int(2.5 * FE)); y[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.5
        return y

# Les crêtes trop hautes sont baissées un court instant, sans être écrasées.
def limiter(y, haut_, pas=128):
    a = np.abs(y).max(1); e = np.array([a[i:i + pas].max() for i in range(0, len(a), pas)]); e = np.max([np.roll(e, k) for k in range(-4, 5)], 0); g = np.minimum(1, haut_ / (e + 1e-9)); w = np.hanning(11)[1:-1]; g = np.convolve(np.pad(g, 4, 'edge'), w / w.sum(), 'valid')
    return np.clip(y * np.interp(np.arange(len(y)) / pas, np.arange(len(g)) + .5, g)[:, None], -.95, .95)
def écrire(nom, y, débit='80k', rms=.075, écart=None):
    a = np.abs(y).max(1); r = np.sqrt(np.mean(y[a > .02 * a.max()] ** 2)); y = y * rms / r; c = np.abs(y).max()
    if c > .85: y = limiter(y, .85)
    p = SORTIE / f'{nom}.mp3'; p.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(FE), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', débit, '-joint_stereo', '1', '-map_metadata', '-1', str(p)], input=y.astype(np.float32).tobytes(), check=True)
    print(nom, f'{len(y) / FE:.0f} s', f'crête {c:.2f}', p.stat().st_size // 1000, 'ko', flush=True)

# ---------- écriture : un accord par mesure, une mélodie « note:temps », « - » pour un silence ----------
def mélodie(texte): return [[(None if a == '-' else midi(a), float(b)) for a, b in (x.split(':') for x in m.split())] for m in texte.split('|')]
def jouer(p, piano, t, bpm, temps, accords, chant, main, v=.5, octave=0, pédale=1.0, ralenti=0):
    n = len(accords)
    for i, a in enumerate(accords):
        b = 60 / bpm * (1 + ralenti * i / n); L = [midi(x) for x in a.split()]
        for q, notes, d, g in main(L):
            for k, m in enumerate(notes): p.corde(piano, t + q * b + rng.normal(0, .008) + k * .018, m, (min(temps, q + d) - q) * b * pédale, v * g * rng.uniform(.9, 1.05))
        if chant:
            q = 0
            for m, d in chant[i % len(chant)]:
                if m is not None: p.corde(piano, t + q * b + .012 + rng.normal(0, .01), m + 12 * octave, d * b * 1.05, v * (1.18 if q == 0 else 1.0) * rng.uniform(.93, 1.07), feutre=3200)
                q += d
        t += temps * b
    return t
# main gauche : la basse, puis l'accord égrené (4 temps) ; ou basse et accord posés (valse)
égrené = lambda L: [(0, [L[0]], 4, .82), (1, [L[1]], 3, .5), (1.5, [L[2]], 2.5, .46), (2, [L[3]], 2, .5), (3, [L[2]], 1, .4)]
large = lambda L: [(0, [L[0]], 4, .8), (2, [L[1], L[3]], 2, .42)]
valse = lambda L: [(0, [L[0]], 3, .8), (1, L[1:], 2, .42)]

def veillée(piano):  # fa majeur, 60 à la noire
    A = ['F2 C3 A3 E4', 'A2 E3 G3 C4', 'Bb2 F3 A3 D4', 'C3 G3 A3 D4', 'D3 A3 C4 E4', 'A2 E3 G3 C4', 'Bb2 F3 A3 C4', 'C3 G3 Bb3 D4']; Z = A[:6] + ['G2 D3 Bb3 F4', 'C3 G3 Bb3 D4']
    B = ['Bb2 F3 A3 D4', 'C3 G3 Bb3 E4', 'A2 E3 G3 C4', 'D3 A3 C4 F4', 'G2 D3 Bb3 F4', 'C3 G3 Bb3 D4', 'F2 C3 A3 E4', 'F2 C3 A3 C4']
    a = mélodie('C5:2 A4:1 C5:1|E5:3 D5:1|D5:2 A4:1 Bb4:1|G4:4|A4:1.5 C5:.5 E5:2|C5:3 G4:1|A4:1 Bb4:1 D5:1 F5:1|E5:2 C5:2'); z = a[:6] + mélodie('D5:1 C5:1 Bb4:1 A4:1|G4:2 E4:2'); b = mélodie('F5:3 E5:1|E5:2 G5:2|C5:3 D5:1|F5:1 E5:1 C5:2|Bb4:1 D5:1 F5:2|G5:1.5 F5:.5 D5:2|C5:4|-:4')
    clair = mélodie('C5:2 A4:2|E5:4|D5:2 A4:2|G4:4|A4:2 E5:2|C5:4|A4:2 D5:2|C5:4')
    p = Piste(330); t = .3; J = lambda *x, **k: jouer(p, piano, t, 60, 4, *x, **k)
    t = J(['F2 C3 A3 E4', 'Bb2 F3 A3 D4'] * 2, None, égrené, v=.36); t = J(A, a, égrené, v=.46); t = J(Z, z, égrené, v=.48); t = J(B, b, égrené, v=.52); t = J(A, clair, large, v=.4, octave=1)
    t = J(Z, z, égrené, v=.46); t = J(B, b, égrené, v=.5); t = J(A, clair, large, v=.42); t = J(Z, z, égrené, v=.42)
    J(['F2 C3 A3 E4', 'Bb2 F3 A3 D4', 'F2 C3 A3 C4', 'F2 C3 F3 A3'], mélodie('A4:4|D5:2 C5:2|A4:4|F4:4'), large, v=.34, ralenti=.35)
    return p.finir()
def neige(piano):  # ré majeur, trois temps
    A = ['D2 A3 C#4 F#4', 'B2 A3 D4 F#4', 'G2 B3 D4 F#4', 'A2 G3 B3 E4', 'F#2 A3 C#4 E4', 'B2 F#3 A3 D4', 'E2 G3 B3 F#4', 'A2 G3 B3 D4']; B = ['G2 B3 D4 F#4', 'G2 A3 C#4 E4', 'F#2 A3 C#4 E4', 'B2 F#3 A3 D4', 'E2 G3 B3 D4', 'A2 G3 C#4 E4', 'D2 F#3 A3 C#4', 'D2 F#3 A3 B3']
    a = mélodie('F#5:2 A4:1|D5:3|B4:1 D5:1 F#5:1|E5:3|C#5:2 A4:1|D5:2 B4:1|G4:1 B4:1 D5:1|E5:3'); z = a[:6] + mélodie('G5:1 F#5:1 D5:1|E5:2 B4:1'); b = mélodie('B5:2 A5:1|A5:3|F#5:2 E5:1|D5:3|G5:1 F#5:1 E5:1|C#5:2 E5:1|F#5:3|-:3')
    p = Piste(330); t = .3; J = lambda *x, **k: jouer(p, piano, t, 63, 3, *x, **k)
    t = J(['D2 A3 C#4 F#4', 'G2 B3 D4 F#4'] * 2, None, valse, v=.34); t = J(A, a, valse, v=.44); t = J(A, z, valse, v=.46); t = J(B, b, valse, v=.46); t = J(A, a, valse, v=.42); t = J(A, z, valse, v=.46, octave=-1)
    t = J(B, b, valse, v=.5); t = J(B, b, valse, v=.4, octave=-1); t = J(A, a, valse, v=.44); t = J(A, z, valse, v=.4)
    J(['D2 A3 C#4 F#4', 'G2 B3 D4 F#4', 'D2 A3 C#4 F#4', 'D2 F#3 A3 D4'], mélodie('F#5:3|D5:3|A4:3|F#4:3'), valse, v=.32, ralenti=.35)
    return p.finir()

# ---------- fins de séance : une phrase qui revient, de plus en plus présente, pendant une minute ----------
MONTÉE = [.22, .38, .6, .8, 1, 1, 1, 1, 1, 1, 1]
def fin(phrase, durée, tours, **k):
    p = Piste(durée * tours + 4)
    for i in range(tours): phrase(p, .05 + i * durée, MONTÉE[min(i, len(MONTÉE) - 1)], i)
    return p.finir(**k)[: int(durée * tours * FE)]
def suite(p, ins, t, notes, g, pas, tenue=2.2, **k):
    for i, x in enumerate(notes.split()):
        if x != '-':
            for j, m in enumerate(x.split('+')): p.corde(ins, t + i * pas + j * .015, midi(m), tenue, g, **k)

def principal():
    veut = sys.argv[3:]; I = {}
    ins = lambda n: I.setdefault(n, Instrument(n))
    faire = {
        'musiques/piano-1': lambda: écrire('musiques/piano-1', veillée(ins('piano'))),
        'musiques/piano-2': lambda: écrire('musiques/piano-2', neige(ins('piano'))),
        'fins/piano': lambda: écrire('fins/piano', fin(lambda p, t, g, i: (suite(p, ins('piano'), t, 'F3+C4 A4 C5 E5 D5 - C5 -', .62 * g, .42, 3.2, feutre=3800), suite(p, ins('piano'), t + 3.9, 'Bb3+D4 F4 A4 D5 C5 - A4 -', .6 * g, .42, 3.2, feutre=3800)), 8, 8, salle=2.2), '80k', .13),
        'fins/guitare': lambda: écrire('fins/guitare', fin(lambda p, t, g, i: (suite(p, ins('acoustic_guitar_nylon'), t, 'C3 G3 C4 E4 G4 E4 C5 G4 | '.replace('| ', ''), .7 * g, .25, 1.9, feutre=5200), suite(p, ins('acoustic_guitar_nylon'), t + 2, 'A2 E3 A3 C4 E4 C4 A4 E4', .7 * g, .25, 1.9, feutre=5200), suite(p, ins('acoustic_guitar_nylon'), t + 4, 'F3 A3 C4 F4 A4 F4 C5 A4', .7 * g, .25, 1.9, feutre=5200), suite(p, ins('acoustic_guitar_nylon'), t + 6, 'G2 D3 G3 B3 D4 G4 - -', .66 * g, .25, 2, feutre=5200)), 8, 8, salle=1.5, mouillé=.18), '80k', .13),
        'fins/boite': lambda: écrire('fins/boite', fin(lambda p, t, g, i: suite(p, ins('music_box'), t, 'F5+F4 G5 A5 F5 F5+F4 G5 A5 F5 A5+F4 Bb5 C6 - A5+F4 Bb5 C6 - C6+A4 D6+Bb4 C6+A4 Bb5+G4 A5+F4 - F5 - F5+F4 C5+E4 F5+F4 - - -', .6 * g, .34, 2.4, feutre=9000), 10.2, 6, salle=1.8, mouillé=.22), '80k', .13),
        'fins/harpe': lambda: écrire('fins/harpe', fin(lambda p, t, g, i: (suite(p, ins('orchestral_harp'), t, 'D3 A3 D4 F#4 A4 D5 F#5 A5', .62 * g, .13, 2.6, feutre=6000), suite(p, ins('orchestral_harp'), t + 2.4, 'G3 B3 D4 G4 B4 D5 G5 B5', .62 * g, .13, 2.6, feutre=6000), suite(p, ins('orchestral_harp'), t + 4.8, 'D6 A5 F#5 D5', .5 * g, .3, 2.4, feutre=6000)), 7.5, 8, salle=2.4), '80k', .13),
    }
    for n, f in faire.items():
        if not veut or n in veut: f()
if __name__ == '__main__': principal()

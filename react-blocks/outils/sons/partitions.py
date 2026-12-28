# Joue au piano des partitions du domaine public, pour les musiques « Satie » et « Piano célèbre » du Timer.
#   python3 outils/sons/partitions.py <dossier des notes> <dossier de sortie> <dossier des partitions .midi> [noms…]        (demande numpy, scipy, mido, ffmpeg)
# Notes : piano/*.mp3 (Salamander, voir musique.py). Partitions : Mutopia, CC0, passées dans LilyPond ; adresses dans public/sons/LISEZ-MOI.txt.
# Un fichier .midi joue tout pareil et tout droit. Ici on ajoute ce que ferait un pianiste : chant au-dessus, pédale, respirations, fin ralentie.
import sys, json, pathlib
import numpy as np
PARTITIONS = pathlib.Path(sys.argv.pop(3)) if __name__ == "__main__" else None
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import musique as M
from enregistrements import égaliser, bouts
rng = np.random.default_rng(7)

# mesure : temps (noires) par mesure ; levée : temps avant la première barre ; pas : la pédale peut changer tous les `pas` temps
# phrase : mesures par phrase ; v : force ; reprises : passages joués deux fois, en temps ; allures : (mesure, vitesse relative)
PIÈCES = {
    'satie-1': dict(f='gymno1', bpm=70, mesure=3, pas=3, phrase=4, v=.44),
    'satie-2': dict(f='gymno2', bpm=64, mesure=3, pas=3, phrase=4, v=.43),
    'satie-3': dict(f='gymno3', bpm=62, mesure=3, pas=3, phrase=4, v=.43),
    'celebre-1': dict(f='clair', bpm=64, mesure=4.5, pas=1.5, phrase=4, v=.42, allures=[(0, 1), (14, 1.04), (26, 1.2), (36, 1.28), (42, 1.1), (50, 1), (65, .92)]),
    'celebre-2': dict(f='schu7', bpm=62, mesure=4, levée=1, pas=1, phrase=4, v=.44, reprises=[(0, 32)]),
    'celebre-3': dict(f='bach', bpm=62, mesure=4, pas=4, phrase=4, v=.4),
    'celebre-4': dict(f='arab', bpm=104, mesure=4, pas=2, phrase=4, v=.42, allures=[(0, 1), (38, .88), (70, 1)]),
    'celebre-5': dict(f='schu1', bpm=66, mesure=2, pas=1, phrase=4, v=.44, reprises=[(0, 16), (16, 44)]),
    'celebre-6': dict(f='chopin4', bpm=50, mesure=4, levée=1, pas=.5, phrase=4, v=.42),
}

def lire(f):  # [début, fin, note, force] en temps
    import mido
    m = mido.MidiFile(f); L = []
    for piste in m.tracks:
        t = 0; en_cours = {}
        for x in piste:
            t += x.time
            if x.type == 'note_on' and x.velocity: en_cours.setdefault((x.channel, x.note), []).append((t, x.velocity))
            elif x.type in ('note_off', 'note_on') and en_cours.get((x.channel, x.note)):
                a, v = en_cours[x.channel, x.note].pop(0); L.append([a / m.ticks_per_beat, t / m.ticks_per_beat, x.note, v])
    # deux voix sur la même touche : une seule note, la plus longue
    U = {}
    for a, b, n, v in L:
        k = (round(a * 96), n); U[k] = [a, max(b, U[k][1]) if k in U else b, n, max(v, U[k][3]) if k in U else v]
    return sorted(U.values())
def redire(L, reprises):
    S, décalage, fait = [], 0, 0
    for a, b in reprises:
        S += [[x + décalage, y + décalage, n, v] for x, y, n, v in L if fait - 1e-6 <= x < a - 1e-6]
        for _ in range(2): S += [[x + décalage, min(y, b) + décalage, n, v] for x, y, n, v in L if a - 1e-6 <= x < b - 1e-6]; décalage += b - a
        décalage -= b - a; fait = b
    return S + [[x + décalage, y + décalage, n, v] for x, y, n, v in L if x >= fait - 1e-6]

# La pédale tient les notes jusqu'à ce que l'harmonie change : dès que deux notes voisines se heurteraient dans le grave ou le médium.
def pédales(L, pas, levée, fin, longueur):
    P, tenues, i, début = [0], [], 0, 0
    for q in np.arange((levée % pas) - (pas if levée % pas else 0), fin + pas, pas):
        N = []
        while i < len(L) and L[i][0] < q + pas - .02: N.append(L[i][2]); i += 1
        graves = [n for n in N if n < 55]; heurt = any(abs(a - b) in (1, 2) for a in N for b in tenues if min(a, b) < 70)
        if N and q > 0 and (heurt or (graves and tenues and min(graves) != min(tenues)) or q - début >= longueur - .02): P.append(q); tenues = []; début = q
        tenues += N
    return np.array(P + [fin + 8])

def jouer(piano, f, bpm, mesure, pas, phrase, v, levée=0, reprises=(), allures=((0, 1),)):
    L = lire(PARTITIONS / f'{f}.midi'); L = redire(L, reprises) if reprises else L; fin = max(x[1] for x in L)
    # le temps qui passe : respiration à la fin de chaque phrase, dernière page ralentie
    g = np.arange(0, fin + 12, 1 / 24); mes = (g - levée) / mesure; dans = (mes % phrase) / phrase
    allure = np.interp(mes, *zip(*[p for (a, x), avant in zip(allures, [None, *allures]) for p in ([(a - 1, avant[1])] if avant else []) + [(a, x)]]))
    allure = allure * (1 + .035 * np.sin(np.pi * dans)) * (1 - .1 * np.clip((dans - .88) / .12, 0, 1)) * (1 - .3 * np.clip((g - (fin - 2.5 * mesure)) / (2.5 * mesure), 0, 1) ** 1.5)
    sec = np.concatenate([[0], np.cumsum(60 / bpm / 24 / allure)]); T = lambda q: .3 + np.interp(q, np.arange(len(sec)) / 24, sec)
    lève = pédales(L, pas, levée, fin, mesure); forces = np.array([x[3] for x in L]); milieu = np.median(forces)
    p = M.Piste(T(fin) + 10); prochaine = {}; tenue = [0] * len(L)
    for i in range(len(L) - 1, -1, -1):  # une touche rejouée coupe la précédente
        a, b, n, _ = L[i]; tenue[i] = min(max(b, lève[np.searchsorted(lève, a + .02)] + .08), prochaine.get(n, 1e9)); prochaine[n] = a
    i = 0
    while i < len(L):
        j = i
        while j < len(L) and L[j][0] - L[i][0] < .01: j += 1
        acc = L[i:j]; haut = max(x[2] for x in acc); ensemble = rng.normal(0, .007); d = ((L[i][0] - levée) / mesure % phrase) / phrase; élan = .93 + .14 * np.sin(np.pi * d)
        sonnent = [x[2] for x in L[max(0, i - 40):i] if x[1] > L[i][0] + .02]  # une note longue au-dessus : c'est elle le chant
        for k, (a, b, n, force) in enumerate(acc):
            chant = n == haut and n >= 60 and not any(s > n for s in sonnent)
            w = v * élan * (force / milieu) ** .8 * (1.2 if chant else .82 if n < 48 else .66) * rng.uniform(.95, 1.05)
            t = T(a) + ensemble + (0 if chant else .004 * k + rng.uniform(0, .008)); p.corde(piano, t, n, max(.12, T(tenue[i + k]) - T(a)), w, feutre=3300 if chant else 2500)
        i = j
    return p.finir(salle=2.6, mouillé=.22)

# la dernière résonance s'arrête avant de devenir un silence : le morceau suivant attend
def couper(x):
    e = np.convolve(np.abs(x).max(1), np.ones(4410) / 4410, 'same'); return x[:np.nonzero(e > .02 * e.max())[0][-1] + int(.8 * M.FE)]
if __name__ == '__main__':
    veut = sys.argv[3:]; piano = M.Instrument('piano')
    for nom, r in PIÈCES.items():
        if not veut or nom in veut: M.écrire(f'musiques/{nom}', bouts(couper(égaliser(jouer(piano, **r), part=.45)), .02, 2.0), '80k', .075)

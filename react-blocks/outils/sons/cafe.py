# Le brouhaha d'un café, sans enregistrer personne : des voix de synthèse lisent des phrases banales, six tables parlent en
# même temps, on n'en suit aucune. Voix : Piper, modèle fr_FR-mls-medium (données Multilingual LibriSpeech, CC BY 4.0).
import sys, os, numpy as np, scipy.signal as sg
from scipy.io import wavfile
from concurrent.futures import ThreadPoolExecutor
FE, S = 32000, 40; N = FE * S; r = np.random.default_rng(int(sys.argv[2]) if len(sys.argv) > 2 else 4)
PHRASES = """On se retrouve à quelle heure demain ?|Je prends un café allongé, s'il te plaît.|Tu as vu le temps qu'il fait dehors ?|Attends, je cherche mes clés.|Elle m'a dit qu'elle passerait vers midi.|Franchement, c'était très bien.|Non mais tu sais, moi, je préfère le train.|Il reste une place à côté de la fenêtre.|On pourrait y aller à pied, ce n'est pas loin.|Oui, voilà, exactement.|Ils ont repeint toute la cuisine en vert.|J'ai complètement oublié de la rappeler.|Tu veux un peu de sucre ?|Et alors, qu'est-ce que tu as répondu ?|C'est mon frère qui m'a donné la recette.|On verra ça la semaine prochaine.|Ah bon ? Je ne savais pas du tout.|Il faut que je passe à la boulangerie avant de rentrer.|Le film dure presque trois heures.|Je te montre les photos tout à l'heure.|Ça fait longtemps qu'on ne s'était pas vus.|Pardon, est-ce que la chaise est libre ?|Moi, je trouve que c'est une bonne idée.|Il a changé de travail en septembre.|Regarde, il recommence à pleuvoir.|D'accord, je te laisse choisir.|La dernière fois, on avait attendu une heure.|Tu me passes la carte ?|Je ne sais pas trop, on en reparle.|Les enfants sont chez leurs grands-parents.""".split('|')
def voix():
    from piper import PiperVoice, SynthesisConfig
    v = PiperVoice.load('piper/fr_FR-mls-medium.onnx'); gens = r.choice(125, 12, replace=False); taches = [(int(g), PHRASES[int(k)], float(r.uniform(.82, 1.08))) for g in gens for k in r.permutation(len(PHRASES))[:9]]
    def dire(t):
        x = np.concatenate([c.audio_float_array for c in v.synthesize(t[1], syn_config=SynthesisConfig(speaker_id=t[0], length_scale=t[2]))]); return sg.resample_poly(x, 640, 441)
    with ThreadPoolExecutor(4) as ex: l = list(ex.map(dire, taches))
    return [[l[p * 9 + k] / max(1e-6, np.sqrt((l[p * 9 + k] ** 2).mean())) for k in range(9)] for p in range(12)]
if os.path.exists('cafe-voix.npy') and len(sys.argv) < 3: V = np.load('cafe-voix.npy', allow_pickle=True)
else: V = np.empty(12, object); V[:] = voix(); np.save('cafe-voix.npy', V, allow_pickle=True)
filtre = lambda x, f, t: sg.sosfiltfilt(sg.butter(2, f, t, fs=FE, output='sos'), np.concatenate([x[-FE:], x, x[:FE]]))[FE:-FE]
salle = np.zeros((2, N)); loin = np.zeros((2, N))
for t in range(6): # une table : deux personnes qui se répondent
    piste = np.zeros(N); i = int(r.uniform(0, 2) * FE); fin = i + N - FE; tour = 0; rang = [0, 0]
    while i < fin:
        p = tour % 2; x = V[t * 2 + p][rang[p] % 9]; rang[p] += 1
        for k in (np.arange(len(x)) + i,): np.add.at(piste, k % N, x * r.uniform(.6, 1.1))
        i += len(x) + int(FE * (r.uniform(-.15, .7) if r.random() < .8 else r.uniform(1, 2.6))); tour += 1 if r.random() < .8 else 2
    g = (t + .5) / 6; pos = np.array([np.cos(g * np.pi / 2), np.sin(g * np.pi / 2)])[:, None]; salle += filtre(piste, 5600, 'low') * pos * r.uniform(.8, 1); loin += np.roll(piste, int(N * (.31 + .09 * t))) * pos[::-1]
loin += np.roll(loin[::-1], int(N * .53), axis=1); loin = np.array([filtre(filtre(c, 3400, 'low'), 220, 'high') for c in loin])
def piece(x, rt, graine): # réponse d'une salle : du bruit qui s'éteint, en boucle
    q = np.random.default_rng(graine); n = int(rt * 1.3 * FE); h = q.normal(size=n) * 10 ** (-3 * np.arange(n) / FE / rt); h[:int(.008 * FE)] = 0; h = sg.sosfilt(sg.butter(1, [250, 4200], 'band', fs=FE, output='sos'), h); h /= np.sqrt((h ** 2).sum()); return np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(h, N), N)
tasses = np.zeros((2, N)); t = 0
while True:
    t += r.exponential(1.25)
    if t > S - 1: break
    for k in range(1 + (r.random() < .5)):
        f, d, a, g = r.uniform(2300, 4300), r.uniform(.02, .085), .25 + 1.3 * r.random() ** 2, r.random(); u = np.arange(int(d * 7 * FE)) / FE; x = sum(b * np.sin(2 * np.pi * f * m * u) for m, b in ((1, 1), (1.51, .6), (2.27, .5), (2.93, .3))) * np.exp(-u / d) * a * np.minimum(1, u * 4000); i = int((t + k * r.uniform(.05, .16)) * FE); tasses[:, i:i + len(x)] += x[None, :N - i] * np.array([np.cos(g * np.pi / 2), np.sin(g * np.pi / 2)])[:, None]
o = np.zeros((2, N))
for c in range(2):
    sec = filtre(salle[c], 170, 'high'); air = np.cumsum(r.normal(size=N)); air = filtre(filtre(air - np.linspace(0, air[-1], N), 90, 'high'), 1500, 'low'); air /= np.sqrt((air ** 2).mean())
    o[c] = .36 * sec + .55 * piece(sec, .65, 10 + c) + .75 * piece(loin[c], .95, 20 + c) + .5 * piece(tasses[c], .6, 30 + c) + .3 * tasses[c] + .07 * air
o *= .11 / np.sqrt((o ** 2).mean()); o = .92 * np.tanh(o / .92)
wavfile.write(sys.argv[1] if len(sys.argv) > 1 else 'café.wav', FE, (o.T * 32767).astype(np.int16))

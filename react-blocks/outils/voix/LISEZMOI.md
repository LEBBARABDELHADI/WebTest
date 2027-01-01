# Voix des courts-métrages (pages pilotes 6, 7, 8 et 10)

Génère un fichier MP3 par réplique avec **edge-tts** (voix « Natural » de
Microsoft), une voix et un jeu par personnage, puis le manifeste
`src/lib/livret2026/cinema/voixP{page}.js`.

```bash
python3 -m venv .venv && .venv/bin/pip install edge-tts
node extraire.mjs 6               # lignes-p6.json depuis le scénario p6.js
.venv/bin/python generer.py 6     # MP3 dans public/livret2026/voix/p6/
# derrière un proxy TLS : CA_PROXY=/chemin/ca.crt .venv/bin/python generer.py 6
```

Épisodes 🍿 Film (personnages emoji, `src/lib/livret2026/films/pN.js`) :

```bash
node extraire-film.mjs 7          # lignes-film7.json, dans l'ordre exact du lecteur
.venv/bin/python generer.py film7 # MP3 dans public/livret2026/voix/film7/ + films/voixFilm7.js
```

Les autres pages de contenu ont un épisode construit à partir de leur contenu
(`src/lib/livret2026/films/auto.js`). Pour (re)générer toutes leurs voix :

```bash
node extraire-film.mjs auto       # lignes-filmN.json pour chaque page sans épisode écrit
for n in 3 9 11 …; do .venv/bin/python generer.py film$n; done
```

Les personnages propres à une page reçoivent une voix selon leur genre
(emoji et nom) et leur rang dans l'épisode (tableau VOIX_GENRE).

Sans numéro de page, les scripts du court-métrage traitent la page 10. Les MP3 déjà
présents sont gardés : relancer `generer.py` ne refait que ceux qui manquent
(utile quand le service répond « No audio was received »).

Distribution : Lina = Vivienne, Inès = Denise, M. Arnaud = Henri,
narration = Rémy, l'agent immobilier (page 6) = Fabrice, Hugo le recruteur
(page 7) = Gérard, Mme Diallo la directrice (page 7) = Ariane, Zoé (page 8)
= Eloise (voix d'enfant). Série 🍿 Film : Mamie Odette = Ariane, Samir = Gérard,
Yanis = Eloise (plus grave), Mme Diallo = Denise, Thomas = Fabrice. Vitesse et hauteur
réglées par personnage et par émotion (tableaux CASTING et ÉMOTIONS dans
`generer.py`).

## Immersion dans le Livret du citoyen 2026

Bande-annonce, grande frise, 15 épisodes et volet géographique
(`src/lib/livret2026/immersion/scenario.js`) : trois voix, « annonce » (Henri,
grave, pour la bande-annonce et les intertitres), « narrateur » (Rémy) et
« narratrice » (Vivienne, portraits et dates à retenir).

```bash
node extraire-immersion.mjs              # lignes-immersion.json (texte tel qu'il sera dit)
.venv/bin/python generer.py immersion    # MP3 dans public/livret2026/voix/immersion/ + immersion/voixImmersion.js
```

Ici, le nom de chaque MP3 porte l'empreinte du texte et de la voix : après une
modification du scénario, seules les répliques changées sont redites, et les
anciens fichiers sont supprimés. Les répliques sont générées 5 par 5.
Le manifeste donne aussi, pour chaque réplique, le volume (`v`) qui l'amène à la
même force que les autres : il est appliqué à la lecture, le MP3 reste intact.

Sur iPhone, `src/lib/sonTelephone.js` déclare le film comme une vidéo : sans cela,
le bouton « silencieux » coupe les voix et la musique (Web Audio).
Les cartes se reconstruisent avec `node outils/cartes/construire-cartes.mjs`
après toute modification de `immersion/lieux.js`.

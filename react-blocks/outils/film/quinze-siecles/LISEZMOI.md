# « QUINZE SIÈCLES », le second film : fabrication

Scripts Python qui ont fabriqué la vidéo (1920 × 804, 24 images/s, deux parties). Ils ne servent pas au site.

1. `prendre.py`, `scenes.py`, `couleur.py`, `gcoul.py` : extraits de films de fiction muets et gravures, mis en couleur.
2. `textes.py`, `voix.py`, `pauses.py` : narration (voix de synthèse), d'après le Livret du citoyen 2026 et l'histoire de France ; `faits_p.py`, `faits_site.py` : pages où les faits ont été vérifiés.
3. `partie1.py`, `partie2.py` : tout le montage ; `montage.py 1|2` → `film_1.json`, `film_2.json`.
4. `coupes.py` : repère les coupes et les cartons cachés dans les scènes muettes.
5. `lot.py` (lance `ouvrier.py`) : rendu de chaque plan ; `scene.py`, `tableau.py`, `relief.py`, `cartes.py` : les moteurs ; `sr_amx.py` : netteté (Real-ESRGAN).
6. `mixage.py` : la bande-son ; `assembler.py`, `encoder2.sh 1|2` : le film ; `verif.py` : contrôle.
7. `credits.py`, `soustitres.py`, `vignettes2.py` : générique, crédits, sous-titres et images du site.
8. Corriger un passage sans tout refaire : changer `partie2.py`, relancer `montage.py` et `ouvrier.py`, noter les secondes dans `reprises.json` (`{"2": [[347.153, 351.953]]}`), puis `reprendre.py 2` et `reencoder.sh 2`. C'est ainsi que la Commune de 1871 a reçu une vraie photo de Bruno Braquehais (le tableau d'origine montrait juin 1848).

Les films, tableaux, photos et musiques téléchargés ne sont pas dans le dépôt : leurs sources sont dans `src/lib/livret2026/salle/credits2.json`.

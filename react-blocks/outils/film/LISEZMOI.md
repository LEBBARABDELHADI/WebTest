# « FRANCE », le film : fabrication

Scripts Python qui ont fabriqué la vidéo (1920 × 804, 24 images/s). Ils ne servent pas au site.

1. `tel*.sh`, `tel*.py`, `gibs.py`, `carte.py`, `silh.py` : sources libres (films d'archives, relief, satellite, silhouettes).
2. `textes.py`, `voix.py`, `pauses.py` : narration, d'après le Livret du citoyen 2026.
3. `montage.py` : tout le montage (plans, textes, musiques, bruitages) → `film.json`.
4. `rendre.py` : chaque plan ; `mixage.py` : la bande-son ; `assembler.py` et `encoder.sh` : le film.
5. `credits.py`, `soustitres.py` : générique, crédits et sous-titres du site.

Les tableaux, photos, films et musiques téléchargés ne sont pas dans le dépôt : leurs sources sont dans `src/lib/livret2026/salle/credits.json`.

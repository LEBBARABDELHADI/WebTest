# « LE PALAIS DE LA MÉMOIRE », le troisième film : fabrication

Scripts Python qui ont fabriqué la vidéo (1920 × 804, 24 images/s, deux parties). Ils ne servent pas au site.

Idée : l'art de la mémoire des Anciens. Les événements du Livret du citoyen 2026 sont des tableaux accrochés dans dix salles ; à la fin de chaque salle, un rappel (question, silence, réponse).

1. `evenements.md` : tous les événements relevés page par page dans le livret, et les vérifications faites.
2. `textes.py`, `voix.py`, `pauses.py` : narration (voix de synthèse), d'après le livret.
3. `baie.py`, `galerie.py`, `salles.py`, `images_salles.py` : la galerie en 3D (lumière calculée dans Blender, puis lancer de rayons), et ce qui est accroché dans chaque salle.
4. `partie1.py`, `partie2.py` : tout le montage ; `montage.py 1|2` → `film_1.json`, `film_2.json`.
5. `chaine.sh` lance quatre `ouvrier.py` : rendu de chaque plan (`plans.py`, `plans3.py`, `tableau.py`, `scene.py`, `relief.py` : les moteurs) ; `largeurs.py` : fond des portraits élargi ; `accroches.py` (images telles qu’accrochées), `planches.py`, `verif.py` : contrôle.
6. `mixage.py` : la bande-son ; `assembler.py`, `encoder3.sh 1|2` : le film. Retouches après montage : `retouches.py` (légendes recalées, plan d’Algérie), puis `reprendre.py 1|2` réassemble seulement les passages touchés.
7. `credits.py`, `soustitres.py`, `evenements_site.py`, `vignettes3.py` : générique, crédits, sous-titres, dates cliquables et images du site.

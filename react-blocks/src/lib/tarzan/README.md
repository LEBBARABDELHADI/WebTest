# Tarzan — jeu d'aventure 2,5D (inspiration : jeux d'aventure PlayStation de 1999)

Tout est **original** : personnages dessinés au canvas, musique et effets synthétisés (WebAudio). Aucun asset, aucune image, aucun son d'un jeu ou d'un film.

| Fichier | Rôle |
|---|---|
| `niveaux.js` | Données pures des 3 niveaux (solides, branches, troncs glissants, lianes, ressorts, caisses, totems, ennemis, objets) |
| `moteur.js` | Moteur pur 60 Hz (Node-testable) : marche/saut variable/coyote/tampon, lianes (pendule), glisse sur troncs, plongeon, fruits, caisses, ennemis, panthère (boss), totems, étoiles, caméra |
| `rendu3d.js` | Rendu 3D (2,5D façon PlayStation) avec three.js : forêt en profondeur, troncs courbes en tubes texturés, Tarzan et animaux en volumes animés, pièces instanciées, brouillard, éclats ; résolution dynamique ; repli 2D si WebGL est absent |
| `textures3d.js` | Textures « peintes » générées par programme : bruit fractal raccordable (mousse, écorce, sentier de terre, roche), feuilles à transparence (palmes, larges feuilles, fougères, mousse suspendue), décors de fond peints par ambiance |
| `decor3d.js` | Géométries organiques : massifs moussus traversés par un sentier (la surface de marche reste celle du moteur), matériau qui mêle mousse (dessus) et écorce/roche (côtés), touffes de feuillage, palmiers |
| `heros3d.js` | Héros 3D (personnage original) : un seul maillage lisse « skinné » sur un squelette (torse, bras et jambes d'un tenant, pas de jointures visibles), visage sculpté, chevelure en mèches articulées, bandeau de liane, collier à dent, pagne en deux pans ; poses par action (accroupi de grand singe, marche, course, galop à quatre pattes, saut en trois phases, réception, lancers, coup reçu, liane, corde, escalade, nage, glisse, plongeon, victoire, chute) ; pieds et poings posés exactement au sol, foulée calée sur la distance parcourue ; cheveux et pagne mus par des ressorts soumis à la gravité ; clignement des yeux |
| `rendu.js` | Rendu canvas 640×360 logiques : parallaxe 4 plans, héros/ennemis dessinés, HUD |
| `effets.js` | Particules (tableau fixe, sans allocation) |
| `entrees.js` | Clavier, tactile, manette (appuis brefs mémorisés) |
| `son.js` | Musique + effets synthétisés, volumes et mute persistants |

Tests : `npm run test:tarzan` (moteur + robot qui joue réellement les niveaux). Le robot (`outils/tarzan/bot.mjs`) simule l'avenir sur une copie de l'état pour décider quand sauter / lâcher une liane.

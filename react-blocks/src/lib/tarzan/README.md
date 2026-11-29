# Tarzan — jeu d'aventure 2,5D (inspiration : jeux d'aventure PlayStation de 1999)

Tout est **original** : personnages dessinés au canvas, musique et effets synthétisés (WebAudio). Aucun asset, aucune image, aucun son d'un jeu ou d'un film.

| Fichier | Rôle |
|---|---|
| `niveaux.js` | Données pures des 3 niveaux (solides, branches, troncs glissants, lianes, ressorts, caisses, totems, ennemis, objets) |
| `moteur.js` | Moteur pur 60 Hz (Node-testable) : marche/saut variable/coyote/tampon, lianes (pendule), glisse sur troncs, plongeon, fruits, caisses, ennemis, panthère (boss), totems, étoiles, caméra |
| `rendu3d.js` | Rendu 3D (2,5D façon PlayStation) avec three.js : forêt en profondeur, troncs courbes en tubes texturés, Tarzan et animaux en volumes animés, pièces instanciées, brouillard, éclats ; résolution dynamique ; repli 2D si WebGL est absent |
| `textures3d.js` | Textures « peintes » générées par programme : bruit fractal raccordable (mousse, écorce, sentier de terre, roche), feuilles à transparence (palmes, larges feuilles, fougères, mousse suspendue), décors de fond peints par ambiance |
| `decor3d.js` | Géométries organiques : massifs moussus traversés par un sentier (la surface de marche reste celle du moteur), matériau qui mêle mousse (dessus) et écorce/roche (côtés), touffes de feuillage, palmiers |
| `rendu.js` | Rendu canvas 640×360 logiques : parallaxe 4 plans, héros/ennemis dessinés, HUD |
| `effets.js` | Particules (tableau fixe, sans allocation) |
| `entrees.js` | Clavier, tactile, manette (appuis brefs mémorisés) |
| `son.js` | Musique + effets synthétisés, volumes et mute persistants |

Tests : `npm run test:tarzan` (moteur + robot qui joue réellement les niveaux). Le robot (`outils/tarzan/bot.mjs`) simule l'avenir sur une copie de l'état pour décider quand sauter / lâcher une liane.

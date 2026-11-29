# Mots secrets

Jeu d'indices et de déduction (un espion donne un indice d'un seul mot, son équipier devine). Règles propres à cette application, noms, mots et visuels originaux.

## Deux façons de jouer

- **Duo coopératif** (2 joueurs) : 25 mots, 15 agents. Chaque joueur a sa **carte secrète** (✓ agent, · passant, ☠ piège) ; on alterne les rôles d'un tour à l'autre. Un passant ou un arrêt volontaire coûte un jeton de temps (11 / 9 / 7), un piège fait perdre sur-le-champ.
- **Rouge contre Bleu** (4 joueurs et plus) : 9 cibles pour l'équipe qui commence, 8 pour l'autre, 7 passants, 1 piège ; un espion par équipe, une clé commune.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `mots.js` | Liste de mots (3 à 8 lettres : au-delà, un mot ne tient plus lisiblement dans une carte sur un téléphone étroit) |
| `moteur.js` | Moteur pur (sans DOM) : tirage déterministe de la grille et des clés, règles, validation des indices, vues des cartes |
| `sauvegarde.js` | Sauvegarde locale (`react-blocs-motssecrets`) : statistiques, préférences, partie en cours |
| `../../components/motssecrets/Plateau.jsx` | Grille 5 × 5 et bouton « maintiens pour voir » |
| `../../components/motssecrets/Partie.jsx` | Écran de partie : passage du téléphone, indice, devinettes, fin de partie |
| `../../pages/MotsSecrets.jsx` | Accueil, réglages, règles, reprise de partie |

## Le journal d'événements

Une partie est un **journal** : `[début, ['i', mot, n], ['d', case], ['f'], …]`. Le premier événement contient tout (mots, clés, réglages) ; l'état se déduit du journal en le rejouant (`rejouer`). Deux appareils qui ont le même journal ont donc exactement la même partie : c'est ce qui permet la reprise après un rechargement et, plus tard, de jouer chacun sur son téléphone.

- `['i', mot, n]` : indice (n = nombre de mots visés, 0 = sans limite) ;
- `['d', i]` : le devineur choisit la carte *i* ;
- `['f']` : le devineur arrête son tour.

## Tests

```sh
npm run test:motssecrets
```

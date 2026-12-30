# Learning Akamai : règles d'écriture

- Contenu du cours en **anglais**, habillage du site et vidéo en français, comme Learning Jenkins.
- `sorties.js` contient les sorties **réellement enregistrées** en jouant les TP (`outils/akamai/enregistrer.mjs`, plus les
  commandes Terraform du module 11). Un module les insère avec `joué('clé')` : ne jamais recopier une sortie à la main.
- Une commande qui demande un compte Akamai s'écrit avec `doc(...)` : la page affiche « not run by the course ».
- Aucun écran d'Akamai Control Center n'est imité ; les schémas (`schemas.js`) sont annoncés comme des dessins.
- Le labo est dans `labs/akamai` (zip créé à la construction du site). Les extraits montrés doivent rester identiques aux
  fichiers du labo : `outils/akamai/contenu.test.mjs` le vérifie, ainsi que la signature EdgeGrid face à la bibliothèque officielle.

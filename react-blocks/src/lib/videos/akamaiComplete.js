// Vidéo complète de « Learning Akamai » (voix off en français ; écrans, code et consoles en anglais comme dans la
// formation) : le Lab 0 et les 13 modules, avec les vraies sorties du labo du cours (un mini-CDN local qui lit de vraies
// règles Property Manager), puis six situations de production. SIMULATION : écrans reconstitués ; les incidents sont des
// reconstitutions réalistes. Aucun écran d'Akamai Control Center n'est imité.
import { diapo, question, alerte, chap } from './aides.js'

const RÈGLE = `{
  "name": "Static files",
  "criteria": [
    { "name": "fileExtension",
      "options": { "matchOperator": "IS_ONE_OF", "values": ["css", "js", "svg", "png"] } }
  ],
  "behaviors": [
    { "name": "caching", "options": { "behavior": "MAX_AGE", "ttl": "7d" } }
  ]
}`
const DIFF_V5 = `  "children": [
    { "name": "Offload", "children": [ …, { "name": "Never cached" } ] },
    { "name": "Compress text" },
    { "name": "Security headers" },
+   { "name": "Cache everything for Black Friday",
+     "criteria":  [ { "name": "path", "options": { "values": ["/*"] } } ],
+     "behaviors": [ { "name": "caching", "options": { "ttl": "10m" } } ] }
  ]`
const WORKER = `export function onClientRequest(request) {
  if (request.path === '/geo') {
    const country = request.userLocation.country ?? 'unknown'
    request.respondWith(200, { 'Content-Type': ['application/json'] },
      JSON.stringify({ country }))
    return
  }
  if (request.path === '/today') {
    request.route({ path: '/product/42' })   // no redirect: the address stays /today
  }
}`
const TF = `data "akamai_property_rules_builder" "static" {
  rules_v2026_09_30 {
    name = "Static files"
    criterion {
      file_extension {
        match_operator = "IS_ONE_OF"
        values         = ["css", "js", "svg", "png"]
      }
    }
    behavior {
      caching {
        behavior = "MAX_AGE"
        ttl      = var.static_ttl
      }
    }
  }
}`
const PROD_TF = `resource "akamai_property_activation" "production" {
  property_id = akamai_property.shop.id
  version     = akamai_property.shop.staging_version   # only what staging already runs
  network     = "PRODUCTION"
  depends_on  = [akamai_property_activation.staging]
}`
const labo = (titre, extra = {}) => ({ terminal: { titre, invite: 'lab-akamai $', ...extra } })

const intro = chap('Introduction', [
  { notes: { titre: 'Learning Akamai', icône: '🌐', sousTitre: 'La formation complète, en vidéo' }, dit: 'Bienvenue dans la vidéo complète de Learning Akamai. On va comprendre ce que fait un réseau de diffusion, puis apprendre à le régler, le protéger et le dépanner.' },
  { point: 'Lab 0 et 13 modules, avec les vraies sorties du labo', dit: 'Tu verras le Lab zéro et les treize modules, avec les vraies sorties enregistrées dans le labo du cours.' },
  { point: '6 situations de production, à résoudre avec moi', dit: 'Puis six situations de production. À chaque question, réfléchis avant la réponse.' },
  { point: 'Honnêteté : Akamai est payant, donc les serveurs du labo sont simulés', dit: 'Soyons clairs : Akamai demande un contrat. Les serveurs du labo sont un petit programme du cours. En revanche, les règles, Terraform et la signature des API sont les vrais.' },
])

const lab0 = chap('Lab 0 · Un petit CDN sur ta machine', [
  { schéma: { titre: 'Le labo', boîtes: [{ id: 't', texte: 'Ton terminal' }, { id: 'e', texte: 'edge Paris / Tokyo', sous: 'production' }, { id: 'p', texte: 'parent' }, { id: 'o', texte: 'origin', sous: 'ton site' }] }, dit: 'Le labo contient cinq serveurs. Deux serveurs de production, un à Paris et un à Tokyo, un serveur parent, un réseau de test, et ton site : l\'origine.' },
  { actif: ['t', 'e'], dit: 'Les visiteurs parlent au serveur proche d\'eux. Dans le vocabulaire d\'Akamai, on dit : le serveur edge.' },
  labo('Lab 0'),
  { tape: 'docker compose up -d', dit: 'Une seule commande démarre tout.' },
  { sortie: ['Container akamai-origin-1 Started', 'Container akamai-edge-paris-1 Started', 'Container akamai-edge-tokyo-1 Started', 'Container akamai-edge-staging-1 Started'] },
  { tape: 'staging /product/42', dit: 'On demande une page au réseau de test, sans rien configurer.' },
  { sortie: ['HTTP/1.1 400 Bad Request'], dit: 'Refusé. Sans propriété active, un serveur edge ne sait pas quoi faire du nom demandé.' },
  { tape: './activate.sh 1 staging' },
  { sortie: ['v1 is ACTIVE on staging (before: nothing)'], dit: 'On active la version un de notre configuration, et la page arrive.' },
  { tape: 'staging /product/42' },
  { sortie: ['HTTP/1.1 200 OK', 'x-cache: TCP_MISS from edge-staging', 'x-check-cacheable: NO'], dit: 'Regarde les deux dernières lignes : la page vient de l\'origine, et elle n\'a pas le droit d\'être mise en cache. La version un ne met rien en cache.' },
])

const m1 = chap('Module 1 · Pourquoi un CDN', [
  ...diapo('Deux problèmes', '🌍', 'Un CDN résout deux problèmes.', [
    ['La distance : Tokyo est loin de Francfort', 'La distance. Une page sécurisée demande plusieurs allers-retours avant le premier octet. Aucun serveur plus puissant ne corrige ça.'],
    ['La charge : un million de visiteurs, un million de fois le même travail', 'Et la charge. Un million de visiteurs font faire un million de fois le même travail à tes serveurs.'],
  ]),
  { schéma: { titre: 'Une requête, deux connexions', boîtes: [{ id: 'c', texte: 'Visiteur' }, { id: 'e', texte: 'Serveur edge', sous: 'règles + cache' }, { id: 'o', texte: 'Origine' }] }, actif: ['c', 'e'], dit: 'Retiens cette image, elle résout la moitié des incidents. Première connexion : du visiteur au serveur edge.' },
  { actif: ['e', 'o'], dit: 'Deuxième connexion : du serveur edge à ton origine. Deux connexions, deux certificats, deux délais.' },
  labo('Lab 1.1 — mesurer le cache'),
  { tape: 'for i in 1 2 3 4 5; do paris /static/app.css | grep x-cache:; done', dit: 'Mesurons. Avec la version deux, on demande cinq fois le même fichier.' },
  { sortie: ['x-cache: TCP_MISS from edge-paris', 'x-cache: TCP_HIT from edge-paris', 'x-cache: TCP_MEM_HIT from edge-paris', 'x-cache: TCP_MEM_HIT from edge-paris', 'x-cache: TCP_MEM_HIT from edge-paris'], dit: 'La première demande va à l\'origine. Les quatre autres sont servies par le cache.' },
  { tape: 'origin_hits' },
  { sortie: ['{"hits":1,"byPath":{"/static/app.css":1}}'], dit: 'L\'origine n\'a travaillé qu\'une fois. Quatre-vingts pour cent de travail en moins : c\'est ce qu\'on appelle l\'offload.' },
  ...question('10 000 requêtes, 600 arrivent à l\'origine. Quel est l\'offload ?', ['6 %', '60 %', '94 %'], 2, 'neuf mille quatre cents requêtes sur dix mille n\'ont pas dérangé tes serveurs.'),
])

const m2 = chap('Module 2 · Comment la requête arrive chez Akamai', [
  { terminal: { titre: 'Une vraie réponse DNS (30 décembre 2026)', invite: '$' }, dit: 'Comment un visiteur arrive-t-il chez Akamai ? Par le DNS. Voici une vraie réponse, enregistrée pour le cours.' },
  { tape: 'dig www.microsoft.com A +noall +answer' },
  { sortie: ['www.microsoft.com.                  3077 CNAME www.microsoft.com-c-3.edgekey.net.', 'www.microsoft.com-c-3.edgekey.net.   239 CNAME e13678.dscb.akamaiedge.net.', 'e13678.dscb.akamaiedge.net.           20 A     23.220.200.101'], dit: 'Le nom du site est un alias vers un nom qui finit par edgekey point net : c\'est Akamai. La dernière adresse n\'est valable que vingt secondes, pour changer de serveur très vite.' },
  ...diapo('Trois noms à ne pas confondre', '🏷️', 'Trois noms, trois rôles.', [
    ['Property hostname : www.shop.example (les visiteurs)', 'Le nom que tapent les visiteurs.'],
    ['Edge hostname : www.shop.example.edgekey.net (le DNS)', 'Le nom vers lequel pointe ton DNS.'],
    ['Origin hostname : un nom discret (Akamai seulement)', 'Et le nom de ton origine, que seul Akamai doit connaître. Choisis-le difficile à deviner.'],
  ]),
  labo('Lab 2.1 — lire les en-têtes'),
  { tape: 'paris /product/42' },
  { sortie: ['HTTP/1.1 200 OK', 'cache-control: max-age=60', 'x-cache: TCP_HIT from edge-paris', 'x-check-cacheable: YES', 'x-cache-key: /L/10993/123456/1m/www.shop.lab/product/42'], dit: 'Voici les en-têtes que tu liras tous les jours. x cache dit d\'où vient la réponse. x cache key contient le code CP, la durée, ici une minute, puis l\'adresse.' },
  { tape: 'tokyo /product/42' },
  { sortie: ['x-cache: TCP_MISS from edge-tokyo'], dit: 'La même page à Tokyo : raté. Chaque serveur edge a son propre cache.' },
  ...question('Tu lis x-check-cacheable: NO. Que se passera-t-il à la prochaine visite ?', ['Un HIT', 'Encore un MISS', 'Une erreur'], 1, 'cette réponse n\'a pas le droit d\'être gardée. Pour une page de compte, c\'est exactement ce qu\'on veut.'),
])

const m3 = chap('Module 3 · Property Manager, le cœur du métier', [
  { fichier: { nom: 'property/v2.json (une règle)', langage: 'json', code: RÈGLE }, dit: 'Tout se règle dans Property Manager, avec des règles. Une règle dit simplement : si, alors.' },
  { lignes: [3, 4, 5], dit: 'Si : ce sont les critères. Ici, l\'extension du fichier est css, js, svg ou png.' },
  { lignes: [7, 8], dit: 'Alors : ce sont les comportements. Ici, garder le fichier sept jours.' },
  ...diapo('L\'ordre décide de tout', '🌳', 'Les règles forment un arbre. Trois principes.', [
    ['On lit de haut en bas', 'On lit de haut en bas.'],
    ['Si le parent ne correspond pas, ses enfants sont ignorés', 'Si le parent ne correspond pas, ses enfants ne sont même pas lus.'],
    ['Si deux règles se contredisent, la DERNIÈRE gagne', 'Et si deux règles se contredisent, la dernière gagne. C\'est la source de la plupart des surprises.'],
  ]),
  { fichier: { nom: 'property/v5.json — « prête pour le Black Friday »', langage: 'json', code: DIFF_V5, diff: true }, dit: 'Regarde ce qu\'un collègue a préparé : tout garder en cache dix minutes, avec une règle ajoutée tout en bas.' },
  labo('Lab 3.2 — sur le réseau de test'),
  { tape: './activate.sh 5 staging && staging /account -H "Cookie: user=ana"', dit: 'Sur le réseau de test, Ana ouvre sa page de compte.' },
  { sortie: ['v5 is ACTIVE on staging (before: v2)', 'HTTP/1.1 200 OK', 'x-cache: TCP_MISS from edge-staging'] },
  { tape: 'curl -s --resolve www.shop.lab:8090:127.0.0.1 -H "Cookie: user=bob" http://www.shop.lab:8090/account', dit: 'Puis Bob ouvre la sienne.' },
  { sortie: ['<h1>Hello ana</h1>'], dit: 'Bob voit le compte d\'Ana. La dernière règle a écrasé la protection des pages privées. Sur un vrai site, c\'est une fuite de données.' },
  { tape: './activate.sh 2 staging' },
  { sortie: ['v2 is ACTIVE on staging (before: v5)'], dit: 'Le bon réflexe : revenir tout de suite à la version précédente. On cherche la cause après.' },
  ...question('Où placer la règle qui protège les pages privées ?', ['Tout en haut', 'En dernier, parmi les règles de cache', 'N\'importe où'], 1, 'puisque la dernière gagne, la protection doit venir après toutes les règles qui mettent en cache.'),
])

const m4 = chap('Module 4 · Le cache en détail', [
  ...diapo('Trois questions', '🗃️', 'Le cache tient en trois questions.', [
    ['Ai-je le droit de garder ?', 'Ai-je le droit de garder cette réponse ?'],
    ['Sous quel nom ? → la clé de cache', 'Sous quel nom ? C\'est la clé de cache.'],
    ['Combien de temps ? → le TTL', 'Et combien de temps ? C\'est le TTL.'],
  ]),
  labo('Lab 4.1 — une clé trop large'),
  { tape: 'paris "/search?q=shoes&utm_source=mail" ; paris "/search?q=shoes&utm_source=ads"', dit: 'Voici la même recherche, venue de deux publicités différentes.' },
  { sortie: ['x-cache: TCP_MISS   x-cache-key: …/search?q=shoes&utm_source=mail', 'x-cache: TCP_MISS   x-cache-key: …/search?q=shoes&utm_source=ads'], dit: 'Deux clés, donc deux copies de la même page. Avec deux cents campagnes, deux cents copies pour rien.' },
  { tape: './activate.sh 3 production', dit: 'La version trois ne garde dans la clé que les paramètres utiles.' },
  { sortie: ['x-cache: TCP_MISS   x-cache-key: …/search?q=shoes', 'x-cache: TCP_HIT    x-cache-key: …/search?q=shoes'], dit: 'Une seule copie. Mets dans la clé ce qui change la réponse, et rien d\'autre.' },
  ...diapo('Quand la copie expire', '⏳', 'Une copie qui expire n\'est pas jetée. Le serveur demande à l\'origine : as-tu plus récent ?', [
    ['304 → on garde la copie : TCP_REFRESH_HIT', 'Si rien n\'a changé, l\'origine répond en quelques octets, et la copie repart pour un tour.'],
    ['200 → nouvelle copie : TCP_REFRESH_MISS', 'Si la page a changé, elle est remplacée.'],
    ['Pas de réponse → l\'ancienne copie : TCP_REFRESH_FAIL_HIT', 'Et si l\'origine est en panne, le serveur peut servir l\'ancienne copie. Le visiteur ne voit rien.'],
  ]),
  ...diapo('Deux pièges', '🪤', 'Deux pièges très fréquents.', [
    ['Par défaut, Akamai n\'obéit PAS au Cache-Control de l\'origine', 'Un : par défaut, Akamai n\'obéit pas à l\'en-tête Cache-Control de ton origine. Il faut une règle qui le demande.'],
    ['Vary: User-Agent → la réponse n\'est jamais mise en cache', 'Deux : un en-tête Vary sur la réponse empêche la mise en cache, même avec une règle de sept jours.'],
  ]),
])

const m5 = chap('Module 5 · Purger sans se tromper', [
  ...diapo('Invalider ou supprimer', '🧹', 'Le prix change, mais le cache garde l\'ancien. Il faut purger. Deux méthodes.', [
    ['Invalidate : « vérifie avant de resservir » (le choix normal)', 'Invalider : la copie reste, mais elle doit être vérifiée. C\'est le choix normal, léger pour l\'origine.'],
    ['Delete : « jette la copie » (urgence, raison légale)', 'Supprimer : la copie disparaît. On le garde pour les urgences et les raisons légales.'],
  ]),
  labo('Lab 5.1 — changer un prix'),
  { tape: 'node purge.mjs invalidate tag production product-42', dit: 'On purge par étiquette. Chaque page annonce ce qu\'elle contient, et on purge le produit quarante-deux partout, sans connaître la liste des adresses.' },
  { sortie: ['201 { "detail": "Request accepted", "estimatedSeconds": 5 }', '<h1>Product 42</h1><p>Price: 39 EUR</p>'], dit: 'Quelques secondes plus tard, Paris et Tokyo affichent le nouveau prix.' },
  labo('Lab 5.2 — la purge qui ne change rien'),
  { tape: 'node purge.mjs invalidate tag production product-42 ; paris /product/42 | grep x-cache:', dit: 'Maintenant, un vrai piège, rencontré en écrivant ce cours. Le prix a encore changé, la purge est acceptée.' },
  { sortie: ['201 { "detail": "Request accepted" }', 'x-cache: TCP_REFRESH_HIT from edge-paris', '<h1>Product 42</h1><p>Price: 39 EUR</p>', 'origin: GET /product/42 304'], dit: 'Et pourtant, l\'ancien prix reste. Regarde la dernière ligne : l\'origine a répondu trois cent quatre, rien de nouveau.' },
  ...question('Pourquoi la purge n\'a-t-elle rien changé ?', ['L\'API est en panne', 'L\'origine n\'a pas mis à jour sa date Last-Modified', 'Il fallait purger deux fois'], 1, 'invalider, c\'est demander à l\'origine. Si sa date n\'a pas bougé, elle répond que rien n\'a changé. En urgence, on supprime ; ensuite, on corrige l\'origine.'),
])

const m6 = chap('Module 6 · L\'origine et la performance', [
  { schéma: { titre: 'Tiered distribution', boîtes: [{ id: 'e', texte: 'Des centaines d\'edges' }, { id: 'p', texte: 'Parent', sous: 'proche de l\'origine' }, { id: 'o', texte: 'Origine', sous: 'une seule demande' }] }, actif: ['e', 'p'], dit: 'Chaque serveur a son cache, donc chacun pourrait déranger ton origine. On ajoute un étage : le serveur parent, proche de l\'origine.' },
  labo('Lab 6.1'),
  { tape: 'paris /static/logo.svg ; tokyo /static/logo.svg ; origin_hits' },
  { sortie: ['x-cache: TCP_MISS from edge-paris   x-cache-remote: TCP_MISS from parent', 'x-cache: TCP_MISS from edge-tokyo   x-cache-remote: TCP_HIT from parent', '{"hits":1}'], dit: 'Tokyo n\'avait pas le fichier, mais le parent, si. Une seule demande à l\'origine, pour deux villes.' },
  ...diapo('Le bon outil', '🧰', 'Choisis selon le contenu.', [
    ['Cacheable → tiered distribution', 'Ce qui se met en cache : le serveur parent.'],
    ['Non cacheable (panier, API) → SureRoute', 'Ce qui ne se met pas en cache, comme un panier : SureRoute, qui cherche la meilleure route vers l\'origine.'],
    ['Texte → compression ; anciennes adresses → redirection à l\'edge', 'Compresse les textes, et fais les redirections à l\'edge : l\'origine n\'en saura rien.'],
    ['Origine en panne → copie ancienne, puis page de secours', 'Et prépare la panne à l\'avance : une copie ancienne, puis une page de secours.'],
  ]),
  { graphe: { titre: 'Temps de réponse de /product/101', légende: 'Millisecondes — origine ralentie à 1,5 s', unité: 'ms', max: 1600, points: [1510, 3, 2], largeur: 6 }, dit: 'Mesure du labo, avec une origine volontairement lente : le premier visiteur attend une seconde et demie. Les suivants, deux millièmes de seconde.' },
])

const m7 = chap('Module 7 · Certificats, DNS et trafic', [
  { schéma: { titre: 'Deux certificats', boîtes: [{ id: 'c', texte: 'Visiteur' }, { id: 'e', texte: 'Edge', sous: 'certificat edge' }, { id: 'o', texte: 'Origine', sous: 'certificat origine' }] }, actif: ['c', 'e'], dit: 'Le certificat edge est vu par tout le monde. S\'il expire, chaque navigateur affiche une alerte.' },
  { actif: ['e', 'o'], marque: { o: 'ko' }, dit: 'Le certificat de l\'origine n\'est vu que par Akamai. S\'il expire, le cadenas du visiteur est bon, mais il reçoit une page d\'erreur.' },
  ...diapo('Les dates à connaître', '📅', 'Les dates à connaître.', [
    ['Certificat DV géré par Akamai : 90 jours', 'Un certificat simple, validé par le domaine, vit quatre-vingt-dix jours.'],
    ['Renouvellement : 20 jours avant (DV), 60 jours avant (les autres)', 'Son renouvellement commence vingt jours avant la fin. Soixante jours pour les autres.'],
    ['L\'incident classique : l\'enregistrement DNS de validation supprimé', 'L\'incident classique : quelqu\'un supprime l\'enregistrement DNS de validation en faisant le ménage. Le renouvellement échoue, sans bruit.'],
  ]),
  { schéma: { titre: 'GTM : quel centre de données répond ?', boîtes: [{ id: 'q', texte: 'Question DNS' }, { id: 'g', texte: 'GTM', sous: 'teste les centres' }, { id: 'a', texte: 'Centre A' }, { id: 'b', texte: 'Centre B' }] }, actif: 'g', dit: 'Global Traffic Management est un DNS qui réfléchit : il teste tes centres de données.' },
  { marque: { a: 'ko', b: 'ok' }, actif: ['g', 'b'], dit: 'Le centre A ne répond plus ? Il envoie tout le monde vers B. Fais-lui tester une page qui vérifie vraiment l\'application, pas le logo.' },
])

const m8 = chap('Module 8 · La sécurité à l\'edge', [
  { schéma: { titre: 'Les protections, dans l\'ordre', boîtes: [{ id: 'ip', texte: 'IP / pays' }, { id: 'r', texte: 'Débit' }, { id: 'w', texte: 'Pare-feu', sous: 'SQLi, XSS…' }, { id: 'c', texte: 'Cache' }] }, actif: ['ip', 'r', 'w'], dit: 'Les attaques sont arrêtées avant le cache, et avant ton origine. Adresses et pays, débit, puis pare-feu applicatif.' },
  ...diapo('La méthode', '🛡️', 'La méthode, toujours dans cet ordre.', [
    ['1. Alert : observer le vrai trafic', 'Un : alerter seulement, pour observer le vrai trafic.'],
    ['2. Étudier, puis 3. excepter précisément', 'Deux et trois : étudier, puis créer des exceptions très précises.'],
    ['4. Deny, groupe par groupe', 'Quatre : bloquer, groupe par groupe.'],
  ]),
  labo('Lab 8.1 — alerte'),
  { tape: 'paris "/search?q=rock\' and \'roll"', dit: 'Un client cherche rock and roll, avec des apostrophes.' },
  { sortie: ['HTTP/1.1 200 OK', 'security event: rule SQL, action alert'], dit: 'Le pare-feu croit voir une injection SQL. En mode bloquant, ce client aurait été refusé : c\'est un faux positif.' },
  { tape: 'cp security-deny.json config/security.json', dit: 'On ajoute une exception minuscule : ce paramètre, sur cette page, pour ce groupe. Puis on bloque.' },
  { tape: 'paris "/product/42?id=1\' OR \'1\'=\'1" ; paris "/search?q=rock\' and \'roll"' },
  { sortie: ['HTTP/1.1 403 Forbidden   Reference #18.1f759c3e.1798646398.ed9cca75', 'HTTP/1.1 200 OK'], dit: 'L\'attaque est refusée, avec un numéro de référence. La recherche fonctionne.' },
  ...question('Ton origine est protégée par le pare-feu d\'Akamai. Est-ce suffisant ?', ['Oui', 'Non : on peut l\'attaquer directement si on connaît son adresse', 'Oui, si le mot de passe est long'], 1, 'il faut aussi que l\'origine n\'accepte que les adresses d\'Akamai. C\'est le rôle de Site Shield.'),
])

const m9 = chap('Module 9 · Du code sur les serveurs edge', [
  { fichier: { nom: 'edgeworker/geo-banner/main.js', langage: 'javascript', code: WORKER }, dit: 'Quand les règles ne suffisent plus, on écrit du JavaScript : un EdgeWorker. Il s\'exécute sur le serveur proche du visiteur.' },
  { lignes: [2, 3, 4, 5], dit: 'Pour l\'adresse geo, le serveur répond lui-même, avec le pays du visiteur. Aucune origine.' },
  { lignes: [8, 9], dit: 'Pour l\'adresse today, on sert une autre page sans redirection : l\'adresse ne bouge pas dans le navigateur.' },
  labo('Lab 9.1'),
  { tape: 'npm test', dit: 'On teste avant de déployer, y compris le cas où le pays est inconnu.' },
  { sortie: ['ok 1 - /geo is answered at the edge, with the country of the visitor', 'ok 4 - the country is unknown? The code must not crash', '# pass 4', '# fail 0'] },
  { tape: 'curl …/geo   # Paris, puis Tokyo' },
  { sortie: ['{"country":"FR"}', '{"country":"JP"}'], dit: 'Deux villes, deux réponses, aucun serveur à gérer.' },
  ...diapo('Les limites', '⚖️', 'Mais les limites sont strictes.', [
    ['20 ms de calcul par événement (Dynamic Compute)', 'Vingt millisecondes de calcul par événement, dans la formule intermédiaire.'],
    ['2,5 Mo de mémoire, 5,5 s au total', 'Deux mégaoctets et demi de mémoire.'],
    ['Une règle suffit ? Prends la règle.', 'Donc si une règle suffit, prends la règle. Le code doit être testé, surveillé et compris par le suivant.'],
  ]),
])

const m10 = chap('Module 10 · Les API et la signature EdgeGrid', [
  { schéma: { titre: 'EdgeGrid', boîtes: [{ id: 's', texte: 'Ton script', sous: '~/.edgerc' }, { id: 'h', texte: 'Signature', sous: 'secret + heure + requête' }, { id: 'a', texte: 'API Akamai', sous: 'recalcule et compare' }] }, actif: ['s', 'h'], dit: 'Tout ce que fait l\'interface existe en API. Pour prouver qui tu es, ton script calcule une signature avec ton secret, l\'heure et la requête.' },
  { actif: ['h', 'a'], dit: 'Akamai refait le même calcul et compare. Le secret ne voyage jamais.' },
  labo('Lab 10.1 — casser la signature'),
  { tape: 'EDGERC=/tmp/edgerc-bad node purge.mjs invalidate cpcode staging 123456' },
  { sortie: ['401 { "title": "Not authorized",', '      "detail": "The signature does not match" }'], dit: 'Avec un mauvais secret : quatre cent un.' },
  ...diapo('Lire une erreur d\'API', '🔎', 'Apprends à lire les codes.', [
    ['401 : problème d\'identité (secret, ou horloge décalée de plus de 30 s)', 'Quatre cent un : problème d\'identité. Le secret, ou l\'horloge de la machine, décalée de plus de trente secondes.'],
    ['403 : signature correcte, droit manquant', 'Quatre cent trois : tu es reconnu, mais tu n\'as pas le droit.'],
    ['412 : quelqu\'un a modifié la version avant toi', 'Quatre cent douze : un collègue a modifié la version avant toi.'],
    ['429 : trop vite', 'Quatre cent vingt-neuf : tu vas trop vite.'],
  ]),
])

const m11 = chap('Module 11 · Terraform et la chaîne de livraison', [
  { fichier: { nom: 'terraform/rules.tf', langage: 'hcl', code: TF }, dit: 'Voici la même règle, écrite avec Terraform. Chaque changement devient un commit, relu et réversible.' },
  { lignes: [2], dit: 'Le format des règles est daté : rien ne change sans toi.' },
  { lignes: [13], dit: 'Et une variable permet de servir plusieurs sites avec le même code.' },
  labo('Lab 11.1'),
  { tape: 'terraform validate', dit: 'Une faute de frappe est vue tout de suite, sans contacter Akamai.' },
  { sortie: ['Error: Unsupported argument', 'An argument named "behaviour" is not expected here. Did you mean "behavior"?'] },
  { fichier: { nom: 'terraform/activation.tf.example', langage: 'hcl', code: PROD_TF }, dit: 'Pour la production, une astuce importante.' },
  { lignes: [3], dit: 'La production ne reçoit que la version déjà active sur le réseau de test. Personne ne peut sauter cette étape.' },
  labo('Lab 11.2 — tester le comportement'),
  { tape: './activate.sh 5 staging && npm run test:staging', dit: 'Mais une configuration valide n\'est pas forcément juste. La version cinq, celle qui fuit, est parfaitement valide ! Alors on teste le comportement.' },
  { sortie: ['not ok 4 - PRIVATE pages are never cached', '    /account is cacheable!', 'not ok 5 - a customer never sees the account of another one', '# pass 2', '# fail 4'], dit: 'La machine refuse. Dans un pipeline, tout s\'arrête ici, et la production n\'est pas touchée.' },
])

const m12 = chap('Module 12 · Dépanner avec méthode', [
  ...diapo('La première question', '🩺', 'Un utilisateur voit une erreur. Une seule question d\'abord : qui a écrit cette page ?', [
    ['L\'edge : page très simple, « Reference #… »', 'Le serveur edge ? La page est très simple, avec un numéro de référence.'],
    ['Le cache : contenu ancien ou faux → X-Cache, X-Cache-Key', 'Le cache ? Le contenu est ancien ou faux.'],
    ['L\'origine : la page d\'erreur de ton application', 'Ou l\'origine ? Tu reconnais la page d\'erreur de ton application.'],
  ]),
  { terminal: { titre: 'Un vrai refus, reçu le 30 décembre 2026', invite: '$' }, dit: 'Voici un vrai refus, reçu pendant la préparation du cours.' },
  { tape: 'curl -i https://www.akamai.com/' },
  { sortie: ['HTTP/2 403', 'akamai-grn: 0.0ea4c017.1798645382.d74923df', '<H1>Access Denied</H1>', 'Reference #18.ea4c017.1798645382.d74923df'], dit: 'La référence contient le serveur, l\'heure, en secondes depuis mille neuf cent soixante-dix, et la requête. Colle-la dans Edge Diagnostics : tu obtiens la raison.' },
  ...diapo('À savoir', '⏱️', 'Trois choses à savoir.', [
    ['Les journaux des serveurs edge : 6 à 24 heures seulement', 'Les journaux des serveurs ne sont gardés que six à vingt-quatre heures. Agis vite.'],
    ['DataStream 2 : les journaux pour le long terme', 'Pour le long terme, DataStream deux envoie tout vers ton stockage.'],
    ['Le cache masque les pannes', 'Et le cache masque les pannes : la page d\'accueil marche, alors que l\'origine est tombée.'],
  ]),
  ...question('L\'offload passe de 94 % à 80 %. L\'origine reçoit…', ['14 % de plus', 'Plus de trois fois plus de requêtes', 'La même chose'], 1, 'de six à vingt requêtes sur cent. Une petite baisse d\'offload est une grosse hausse pour l\'origine.'),
])

const m13 = chap('Module 13 · La mise en ligne', [
  { schéma: { titre: 'Trois semaines, puis un changement DNS', boîtes: [{ id: 'q', texte: 'Questions' }, { id: 'c', texte: 'Configuration', sous: 'tests' }, { id: 'd', texte: 'Bascule DNS' }, { id: 's', texte: 'Surveillance' }] }, actif: 'q', dit: 'Dernier module : amener un site sur Akamai. On commence par des questions. Quels noms, même oubliés ? Quelles pages privées ?' },
  { actif: 'c', dit: 'Puis la configuration, avec le pare-feu en alerte, et des tests écrits avant les règles.' },
  { actif: 'd', dit: 'La bascule n\'est qu\'un changement DNS. Une semaine avant, on baisse la durée de vie du DNS à cinq minutes : le retour en arrière sera rapide aussi.' },
  { actif: 's', dit: 'Et on surveille : erreurs, offload, charge de l\'origine.' },
  { terminal: { titre: 'La veille : tester la production sans les visiteurs', invite: '$' } },
  { tape: 'curl -sI --resolve "www.shop.example:443:$ip" https://www.shop.example/', dit: 'La veille, on teste la vraie production avec cette option de curl, sans changer le DNS. Aucun visiteur ne le voit.' },
  ...diapo('Écrit à l\'avance', '📝', 'Et une phrase écrite avant le jour J :', [
    ['« Plus de 2 % d\'erreurs pendant 10 minutes : on revient en arrière, sans discussion. »', 'Plus de deux pour cent d\'erreurs pendant dix minutes : on revient en arrière, sans discussion.'],
  ]),
])

const prod1 = chap('Prod 1 · « Je vois le panier d\'un autre »', [
  { notes: { titre: 'Situation de production n°1', icône: '🚨', prod: true, sousTitre: 'Vendredi, 18 h 10' }, dit: 'Première situation. Vendredi, dix-huit heures dix.' },
  alerte('📱 Support client', ['Two customers sent a screenshot:', '"I can see somebody else\'s basket"', 'Last change: property v88, 17:55'], 'Deux clients voient le panier d\'un inconnu. Une nouvelle version a été activée à dix-sept heures cinquante-cinq.'),
  { fermer: true, d: 400 },
  ...question('Que fais-tu en premier ?', ['Chercher la règle fautive', 'Revenir à la version précédente', 'Prévenir le marketing'], 1, 'chaque minute montre des données à un inconnu. On arrête la fuite d\'abord ; on cherche ensuite.'),
  { terminal: { titre: 'Réponse à l\'incident', prod: true, invite: 'cdn@ops:~$' } },
  { tape: 'akamai property-manager activate-version --property www.shop.example --network production --propver 87', dit: 'Retour à la version quatre-vingt-sept.' },
  { tape: 'akamai purge delete --tag basket', dit: 'Puis on supprime les copies déjà faites. Supprimer, pas invalider.' },
  ...diapo('Et après', '🛡️', 'La suite est aussi importante.', [
    ['Prévenir la sécurité et le DPO : délai légal de 72 h en Europe', 'Prévenir le responsable des données personnelles : en Europe, le délai légal est de soixante-douze heures.'],
    ['Ajouter un test : « un client ne voit jamais le compte d\'un autre »', 'Et ajouter un test automatique, pour que cela n\'arrive plus jamais.'],
  ], { prod: true }),
], true)

const prod2 = chap('Prod 2 · La purge qui fait tomber l\'origine', [
  { graphe: { titre: 'Requêtes par seconde à l\'origine', légende: 'Lundi, 8 h 55 → 9 h 05', unité: ' req/s', max: 9000, seuil: 5000, prod: true, largeur: 30, points: [400, 420, 410, 430, 415, 425] }, dit: 'Lundi, neuf heures. L\'origine reçoit quatre cents requêtes par seconde, comme d\'habitude.' },
  { repère: 'purge du site entier' },
  { courbe: [2600, 5400, 7800, 8600, 8800, 8700], dit: 'Quelqu\'un purge tout le site pour changer un logo. En une minute, l\'origine reçoit vingt fois plus de requêtes, et ne répond plus.' },
  ...question('La purge était un « invalidate ». Qu\'est-ce qui peut sauver la situation ?', ['Rien, tout est perdu', 'Servir les anciennes copies : elles existent encore', 'Purger une deuxième fois'], 1, 'invalider ne supprime pas. Si les règles autorisent le contenu périmé, les visiteurs continuent d\'être servis pendant que l\'origine respire.'),
  ...diapo('Prévention', '🛡️', 'Pour que ça n\'arrive plus :', [
    ['Purger par étiquette, jamais tout le site en journée', 'Purger par étiquette, jamais le site entier en pleine journée.'],
    ['Un serveur parent absorbe les vérifications', 'Activer le serveur parent, qui absorbe les vérifications.'],
    ['logo.3f9a.svg : un nom versionné n\'a pas besoin de purge', 'Et donner un nom versionné aux fichiers : plus rien à purger.'],
  ], { prod: true }),
], true)

const prod3 = chap('Prod 3 · Le pare-feu bloque des clients', [
  { graphe: { titre: 'Paiements réussis par minute', légende: 'Après la mise à jour de sécurité de 14 h', unité: '', max: 60, seuil: 40, basEstMauvais: true, prod: true, largeur: 30, points: [50, 51, 49, 50, 52] }, dit: 'Mardi, quatorze heures. L\'équipe sécurité passe un groupe de règles en mode bloquant.' },
  { repère: 'groupe XSS en deny' },
  { courbe: [47, 41, 36, 35, 36], dit: 'Côté sécurité : bravo, des attaques bloquées. Côté boutique : un paiement sur quatre échoue.' },
  { terminal: { titre: 'Une référence donnée par un client', prod: true, invite: 'cdn@ops:~$' }, dit: 'Un client donne le numéro de référence de sa page d\'erreur.' },
  { tape: 'date -u -d @1798646398' },
  { sortie: ['Wed Dec 30 15:59:58 UTC 2026'], dit: 'La troisième partie du numéro donne l\'heure exacte. Dans les événements de sécurité, on trouve la règle : elle réagit au champ commentaire de livraison.' },
  ...question('Quelle est la bonne correction ?', ['Désactiver le pare-feu', 'Remettre ce groupe en alerte, puis créer une exception précise', 'Ajouter l\'adresse du client à une liste blanche'], 1, 'on arrête les dégâts tout de suite, puis on excepte seulement ce champ, sur cette page.'),
  ...diapo('Prévention', '🛡️', 'La leçon :', [
    ['Une à deux semaines en alerte avant de bloquer', 'Une à deux semaines en alerte avant de bloquer.'],
    ['Regarder les 403 ET les ventes sur le même écran', 'Et regarder les refus et les ventes sur le même écran.'],
  ], { prod: true }),
], true)

const prod4 = chap('Prod 4 · Le certificat expire samedi', [
  { notes: { titre: 'Situation de production n°4', icône: '🚨', prod: true, sousTitre: 'Samedi, 7 h' }, dit: 'Samedi, sept heures. Tous les navigateurs affichent une alerte de sécurité.' },
  { terminal: { titre: 'Vérification du certificat', prod: true, invite: 'cdn@ops:~$' } },
  { tape: 'echo | openssl s_client -connect www.shop.example:443 -servername www.shop.example 2>/dev/null | openssl x509 -noout -dates' },
  { sortie: ['notBefore=Oct  4 05:12:10', 'notAfter=Jan  2 05:12:09'], dit: 'Le certificat edge a expiré il y a deux heures.' },
  ...question('Le renouvellement est automatique. Pourquoi a-t-il échoué ?', ['Akamai est en panne', 'La preuve de propriété du domaine n\'est plus dans le DNS', 'Il fallait payer'], 1, 'l\'enregistrement DNS de validation a été supprimé pendant un grand ménage, un mois plus tôt.'),
  ...diapo('Réparer, puis prévenir', '🛡️', 'On remet l\'enregistrement, on relance la validation, et le nouveau certificat est déployé. Puis on prévient la prochaine fois.', [
    ['Un commentaire sur l\'enregistrement DNS : « ne pas supprimer »', 'Un commentaire clair sur l\'enregistrement DNS.'],
    ['Les alertes vers une adresse partagée', 'Les alertes envoyées à une adresse partagée, pas à une personne partie l\'an dernier.'],
    ['Un contrôle extérieur : alerte à 21 jours', 'Et un contrôle extérieur, qui alerte vingt et un jours avant.'],
  ], { prod: true }),
], true)

const prod5 = chap('Prod 5 · Des erreurs 503 au hasard, en Asie', [
  { notes: { titre: 'Situation de production n°5', icône: '🚨', prod: true, sousTitre: '3 % de 503, seulement en Asie, depuis deux jours', points: ['L\'origine va bien', 'Aucun déploiement'] }, dit: 'Depuis deux jours, trois pour cent des visiteurs d\'Asie reçoivent une erreur cinq cent trois. L\'origine va bien, et rien n\'a été déployé.' },
  { schéma: { titre: 'Qui bloque ?', boîtes: [{ id: 'e', texte: 'Edge, Asie' }, { id: 's', texte: 'Site Shield', sous: 'nouvelles adresses' }, { id: 'f', texte: 'Pare-feu origine', sous: 'ancienne liste' }, { id: 'o', texte: 'Origine' }] }, actif: ['e', 's'], dit: 'Les journaux montrent des connexions refusées, toujours depuis des adresses nouvelles.' },
  { actif: 'f', marque: { f: 'ko' }, dit: 'La liste des adresses de Site Shield a changé. Le pare-feu de l\'origine, lui, a gardé l\'ancienne liste. Il refuse Akamai.' },
  { marque: { f: 'ok', o: 'ok' }, dit: 'On ajoute les nouvelles plages au pare-feu, puis on confirme le changement dans Control Center. Toujours dans cet ordre.' },
  ...diapo('Prévention', '🛡️', 'Pour éviter la prochaine :', [
    ['Notification à plusieurs personnes', 'Une notification qui arrive à plusieurs personnes.'],
    ['Comparaison automatique, chaque jour, entre la liste et le pare-feu', 'Et une comparaison automatique, chaque jour, entre la liste et le pare-feu.'],
  ], { prod: true }),
], true)

const prod6 = chap('Prod 6 · L\'offload s\'effondre sans raison', [
  { graphe: { titre: 'Offload', légende: 'Jeudi, aucun changement de configuration', unité: ' %', max: 100, seuil: 85, basEstMauvais: true, prod: true, largeur: 30, points: [95, 95, 94, 95, 95, 88, 79, 73, 71, 71] }, dit: 'Dernière situation. Jeudi, l\'offload tombe de quatre-vingt-quinze à soixante et onze pour cent. Aucun changement, et autant de visiteurs qu\'hier.' },
  { terminal: { titre: 'Les clés de cache les plus ratées', prod: true, invite: 'cdn@ops:~$' }, dit: 'On trie les requêtes ratées, et on regarde leur clé de cache.' },
  { tape: 'grep MISS edge.log | cut -d" " -f3 | sort | uniq -c | sort -rn | head -3' },
  { sortie: ['   1 /product/42?fbclid=IwAR0x91…', '   1 /product/42?fbclid=IwAR2k7b…', '   1 /product/42?fbclid=IwAR9qqe…'], dit: 'La même page, avec un paramètre différent pour chaque visiteur. Une campagne vient de démarrer sur un réseau social.' },
  ...question('Quelle correction tiendra dans le temps ?', ['Exclure fbclid de la clé', 'N\'inclure dans la clé que les paramètres utiles', 'Augmenter le TTL'], 1, 'exclure règle le problème d\'aujourd\'hui. Inclure seulement les paramètres utiles règle aussi ceux de demain, que tu ne connais pas encore.'),
  ...diapo('Prévention', '🛡️', 'À retenir :', [
    ['Une alerte sur l\'offload : 10 points de moins que la veille', 'Une alerte quand l\'offload perd dix points par rapport à la veille.'],
    ['Un test : deux campagnes, une seule clé', 'Et un test automatique : deux campagnes, une seule clé.'],
  ], { prod: true }),
], true)

const fin = [
  ...chap('Récapitulatif', diapo('Les réflexes à garder', '🧠', 'On termine avec les réflexes à garder.', [
    ['1. Rien en cache par défaut, puis ouvrir règle par règle', 'Un. Rien en cache par défaut, puis on ouvre, règle par règle.'],
    ['2. La dernière règle gagne : les pages privées à la fin', 'Deux. La dernière règle gagne : les pages privées à la fin.'],
    ['3. Staging, tests, production, et retour arrière prêt', 'Trois. Réseau de test, vérifications, production, et le retour en arrière toujours prêt.'],
    ['4. Invalider d\'abord ; supprimer en cas d\'urgence', 'Quatre. Invalider d\'abord. Supprimer en cas d\'urgence.'],
    ['5. Alerter avant de bloquer', 'Cinq. Alerter avant de bloquer.'],
    ['6. « Qui a écrit cette page ? » avant toute hypothèse', 'Six. Devant une erreur, demande-toi d\'abord qui a écrit cette page.'],
  ])),
  ...question('Dernière question : une version valide, activée sur staging, sans erreur de Terraform. Est-elle prête pour la production ?', ['Oui', 'Pas encore : il faut tester son comportement, surtout les pages privées', 'Seulement un vendredi'], 1, 'valide ne veut pas dire juste. La version cinq du labo était parfaitement valide, et montrait le compte d\'Ana à Bob.'),
  { notes: { titre: 'Bravo !', icône: '🎉', points: ['Télécharge le labo et casse tout : c\'est gratuit', 'Puis fais le projet final du module 13'] }, dit: 'Bravo, tu as parcouru toute la formation. Télécharge le labo, casse tout, répare, puis fais le projet final. Un compte Akamai ne sera plus qu\'un nouvel écran pour des idées que tu connais déjà.' },
]

export const VIDEO_AKAMAI = [intro, lab0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, prod1, prod2, prod3, prod4, prod5, prod6, fin]

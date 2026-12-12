// Vidéo complète de « Learning Ansible » (en français, comme la formation) : l'architecture, les mots, puis
// chaque base (inventaire, ad hoc, playbook, modules, idempotence, variables, conditions et boucles, handlers,
// templates, rôles, vault, tests), et six situations de production. SIMULATION : écrans reconstitués ; les
// exemples et sorties des leçons reprennent ceux de la formation, ceux des incidents sont des reconstitutions.
import { diapo, question, alerte, chap, run } from './aides.js'

const sep = t => `${t} ${'*'.repeat(Math.max(4, 44 - t.length))}`
const INVENTAIRE = `# inventory.ini
[web]
web1 ansible_host=10.0.0.11
web2 ansible_host=10.0.0.12

[db]
db1 ansible_host=10.0.0.21

[all:vars]
ansible_user=ubuntu`
const SITE = `- name: Serveurs web
  hosts: web
  become: true
  tasks:
    - name: Installer nginx
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true

    - name: Copier la page d'accueil
      ansible.builtin.copy:
        src: index.html
        dest: /var/www/html/index.html
      notify: Recharger nginx

    - name: Nginx démarré et activé
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true

  handlers:
    - name: Recharger nginx
      ansible.builtin.service:
        name: nginx
        state: reloaded`
const VARIABLES = `- hosts: web
  vars:
    port: 8080
  tasks:
    - name: Afficher l'OS et le port
      ansible.builtin.debug:
        msg: "{{ inventory_hostname }} tourne sous {{ ansible_facts['distribution'] }}, port {{ port }}"

    - name: Lire la date
      ansible.builtin.command: date
      register: resultat
      changed_when: false`
const CONDITIONS = `- name: Installer Apache (Debian/Ubuntu)
  ansible.builtin.apt:
    name: apache2
  when: ansible_facts['os_family'] == "Debian"

- name: Installer Apache (Red Hat)
  ansible.builtin.dnf:
    name: httpd
  when: ansible_facts['os_family'] == "RedHat"

- name: Installer des outils
  ansible.builtin.package:
    name: "{{ item }}"
    state: present
  loop:
    - git
    - curl
    - htop`
const TEMPLATE = `{# templates/index.html.j2 #}
<h1>{{ inventory_hostname }}</h1>
<p>{{ ansible_facts['distribution'] }} {{ ansible_facts['distribution_version'] }}</p>
<p>IP : {{ ansible_facts['default_ipv4']['address'] }}</p>
<ul>
{% for outil in outils %}
  <li>{{ outil }}</li>
{% endfor %}
</ul>`
const STRUCTURE = `mon-projet/
├── ansible.cfg
├── inventory.ini
├── site.yml
├── group_vars/
│   ├── all.yml
│   └── web.yml
├── host_vars/
│   └── web1.yml
└── roles/
    └── nginx/
        ├── defaults/main.yml
        ├── handlers/main.yml
        ├── tasks/main.yml
        └── templates/nginx.conf.j2`

const PREMIER = [sep('PLAY [Serveurs web]'), sep('TASK [Gathering Facts]'), 'ok: [web1]', 'ok: [web2]', sep('TASK [Installer nginx]'), 'changed: [web1]', 'changed: [web2]', sep('TASK [Copier la page d\'accueil]'), 'changed: [web1]', 'changed: [web2]', sep('TASK [Nginx démarré et activé]'), 'ok: [web1]', 'ok: [web2]', sep('RUNNING HANDLER [Recharger nginx]'), 'changed: [web1]', 'changed: [web2]', sep('PLAY RECAP'), 'web1 : ok=5  changed=3  unreachable=0  failed=0  skipped=0', 'web2 : ok=5  changed=3  unreachable=0  failed=0  skipped=0']
const SECOND = [sep('PLAY [Serveurs web]'), sep('TASK [Gathering Facts]'), 'ok: [web1]', 'ok: [web2]', sep('TASK [Installer nginx]'), 'ok: [web1]', 'ok: [web2]', sep('TASK [Copier la page d\'accueil]'), 'ok: [web1]', 'ok: [web2]', sep('TASK [Nginx démarré et activé]'), 'ok: [web1]', 'ok: [web2]', sep('PLAY RECAP'), 'web1 : ok=4  changed=0  unreachable=0  failed=0  skipped=0', 'web2 : ok=4  changed=0  unreachable=0  failed=0  skipped=0']
const DISPO = { titre: 'boutique — supervision', légende: 'Requêtes servies avec succès (%)', unité: '%', max: 105, seuil: 99, basEstMauvais: true, prod: true, largeur: 40 }

// ====================================================================================================
const intro = [
  ...chap('Bienvenue : ce que tu vas comprendre', diapo('Learning Ansible — la vidéo complète', '🎬', 'Bienvenue dans la vidéo complète de Learning Ansible. Tu vas comprendre comment Ansible configure des dizaines de serveurs d\'un coup, sans rien installer dessus.', [
    '🏗️ Comment ça marche, et les mots d\'Ansible',
    '📒 Inventaire, commandes ad hoc, premier playbook',
    '♻️ Modules, idempotence, variables, conditions, boucles',
    '🔔 Handlers, templates, rôles, Vault, tests sans risque',
    ['🚨 6 situations réelles de production', 'Et à la fin, six situations réelles de production : ce qui casse vraiment quand on automatise, et comment on s\'en protège.'],
    ['🤔 Des questions pour vérifier que tu as compris', 'De temps en temps, une question. Tu as quelques secondes pour réfléchir avant la réponse.'],
  ])),
]

const archi = [
  { chapitre: '1 · Comment fonctionne Ansible', schéma: { titre: 'Ansible pousse, les serveurs exécutent', boîtes: [{ id: 'toi', texte: 'Toi', sous: 'ansible-playbook' }, { id: 'ctrl', texte: 'Nœud de contrôle', sous: 'Linux, macOS ou WSL' }, { id: 'ssh', texte: 'SSH', sous: 'clé SSH' }, { id: 'srv', texte: 'web1 · web2 · db1', sous: 'en parallèle, 5 à la fois' }] }, dit: 'Commençons par l\'image d\'ensemble. Ansible est un chef d\'orchestre : il donne la même partition à tous les serveurs en même temps.' },
  { actif: ['toi', 'ctrl'], dit: 'Tout part de ta machine, le nœud de contrôle. C\'est le modèle push : c\'est toi qui lances.' },
  { actif: 'ssh', dit: 'Ansible se connecte aux serveurs en SSH, avec une clé. Il n\'y a aucun agent à installer sur les serveurs : il faut juste SSH et Python.' },
  { actif: 'srv', dit: 'Et il traite plusieurs serveurs en parallèle, cinq à la fois par défaut.' },
  { schéma: { titre: 'Ce qui se passe pour chaque tâche', boîtes: [{ id: 'envoi', texte: 'Envoi', sous: 'le module, un petit programme' }, { id: 'exec', texte: 'Exécution', sous: 'avec Python, sur le serveur' }, { id: 'json', texte: 'Résultat', sous: 'renvoyé en JSON' }, { id: 'menage', texte: 'Ménage', sous: 'le programme est supprimé' }] }, dit: 'Et pour chaque tâche, toujours le même cycle.' },
  { actif: 'envoi', dit: 'Ansible copie sur le serveur un petit programme : le module.' },
  { actif: 'exec', dit: 'Il l\'exécute avec Python, sur le serveur.' },
  { actif: ['json', 'menage'], marque: { json: 'ok', menage: 'ok' }, dit: 'Il récupère le résultat en JSON, puis supprime le programme. Le serveur ne garde aucune trace d\'Ansible, à part ce qu\'on lui a demandé de changer.' },
  ...question('Que faut-il installer sur les serveurs gérés par Ansible ?', ['Un agent Ansible qui tourne en permanence', 'Rien de spécial : un accès SSH et Python', 'Docker'], 1, 'Ansible est sans agent. Le piège classique : sans clé SSH qui fonctionne, rien ne marche. Teste d\'abord ssh utilisateur arobase serveur.'),
]

const vocab = [
  ...chap('2 · Les mots d\'Ansible', diapo('Qui, quoi, comment', '📖', 'Maintenant, le vocabulaire. Retiens d\'abord cette phrase : l\'inventaire dit qui, le playbook dit quoi, le module dit comment.', [
    ['📒 Inventaire : la liste des serveurs, en groupes (le carnet d\'adresses)', 'L\'inventaire, c\'est le carnet d\'adresses : la liste des serveurs, rangés en groupes.'],
    ['🧰 Module : une unité de travail prête à l\'emploi (un outil de la caisse)', 'Un module, c\'est un outil de la caisse : installer un paquet, copier un fichier, gérer un service.'],
    ['✅ Tâche : un appel à un module, avec un nom (une étape de la recette)', 'Une tâche, c\'est un appel à un module, avec un nom : une étape de la recette.'],
    ['🎬 Play : des hôtes + une liste de tâches (un acte de la pièce)', 'Un play associe des serveurs à une liste de tâches : un acte de la pièce. Qui joue, et quoi.'],
    ['📜 Playbook : un fichier YAML avec un ou plusieurs plays (la recette complète)', 'Et le playbook, c\'est la recette complète, dans un fichier YAML, rejouable à volonté.'],
  ])),
  ...diapo('Cinq mots qui reviennent partout', '🧠', 'Et cinq autres mots, avec une image pour chacun.', [
    ['♻️ Idempotence : la 2ᵉ fois, rien ne change (la lampe déjà allumée)', 'L\'idempotence : relancer donne le même résultat. Appuyer sur allumer quand la lampe est déjà allumée : rien ne se passe.'],
    ['🔎 Facts : la fiche d\'identité du serveur (OS, IP, mémoire)', 'Les facts : la fiche d\'identité de chaque serveur, collectée automatiquement.'],
    ['🔔 Handler : une sonnette, qui ne sonne que si quelqu\'un appuie', 'Le handler : une sonnette. Il ne sonne que si une tâche a vraiment changé quelque chose.'],
    ['🔑 Become : prendre le badge administrateur (sudo)', 'Become : prendre le badge administrateur.'],
    ['🔐 Vault : un coffre-fort dans le dépôt Git', 'Et Vault : un coffre-fort pour les secrets, dans le dépôt Git.'],
  ]),
]

const inventaire = [
  { chapitre: '3 · L\'inventaire', fichier: { nom: 'inventory.ini', langage: 'ini', code: INVENTAIRE }, dit: 'L\'inventaire liste tes serveurs et les range en groupes.' },
  { lignes: [2, 3, 4], dit: 'Le groupe web contient web un et web deux. ansible host donne leur adresse.' },
  { lignes: [9, 10], dit: 'Et all vars définit une variable pour tous les serveurs : ici, l\'utilisateur SSH. Le groupe all existe toujours, même si tu ne l\'écris pas.' },
  { terminal: { titre: 'Vérifier l\'inventaire', invite: 'toi@controle:~/projet$' }, dit: 'On vérifie toujours ce qu\'Ansible a compris, avec ansible-inventory et l\'option graph.' },
  { tape: 'ansible-inventory -i inventory.ini --graph' },
  { sortie: ['@all:', '  |--@ungrouped:', '  |--@web:', '  |  |--web1', '  |  |--web2', '  |--@db:', '  |  |--db1'], dit: 'L\'arbre est clair : all contient ungrouped, web et db. Attention au piège : un nom n\'est pas une adresse. Sans ansible host, Ansible cherche web un dans le DNS.' },
]

const adhoc = [
  { chapitre: '4 · Les commandes ad hoc', terminal: { titre: 'Une action rapide, sans playbook', invite: 'toi@controle:~/projet$' }, dit: 'Pour une action rapide, pas besoin de playbook : une commande ad hoc. Le format : les serveurs, tiret m pour le module, tiret a pour ses arguments.' },
  { tape: 'ansible all -i inventory.ini -m ansible.builtin.ping' },
  { sortie: ['web1 | SUCCESS => {', '    "changed": false,', '    "ping": "pong"', '}', 'web2 | SUCCESS => {', '    "changed": false,', '    "ping": "pong"', '}'], dit: 'Pong : Ansible peut se connecter et exécuter des modules. Attention, ce ping n\'est pas un ping réseau : il teste SSH et Python.' },
  { tape: 'ansible web -i inventory.ini -m ansible.builtin.command -a "uptime"' },
  { sortie: ['web1 | CHANGED | rc=0 >>', ' 10:42:01 up 12 days,  3:05,  1 user,  load average: 0.08, 0.03, 0.01', 'web2 | CHANGED | rc=0 >>', ' 10:42:01 up 12 days,  3:04,  1 user,  load average: 0.11, 0.05, 0.01'] },
  { tape: 'ansible all -i inventory.ini -m ansible.builtin.ping', dit: 'Et voici ce qu\'on voit quand un serveur ne répond pas.' },
  { sortie: ['web1 | SUCCESS => {"changed": false, "ping": "pong"}', 'db1 | UNREACHABLE! => {"msg": "Failed to connect to the host via ssh: Permission denied (publickey)."}'], dit: 'UNREACHABLE : un problème de connexion. Mauvaise adresse, mauvais utilisateur, ou clé SSH absente. Les commandes ad hoc servent à vérifier et dépanner. Ce qui se répète va dans un playbook.' },
]

const playbook = [
  { chapitre: '5 · Ton premier playbook', fichier: { nom: 'site.yml', code: SITE }, dit: 'Voici un vrai playbook : installer nginx, publier une page, et recharger nginx seulement si la page change.' },
  { lignes: [1, 2, 3], dit: 'Le play commence par sa cible : hosts web. become true : on travaillera avec les droits administrateur, nécessaires pour installer un paquet.' },
  { lignes: [5, 6, 7, 8, 9], dit: 'Chaque tâche a un nom clair, qui s\'affichera pendant l\'exécution, et appelle un module avec son nom complet : ansible point builtin point apt.' },
  { lignes: [11, 12, 13, 14, 15], dit: 'La copie de la page notifie un handler : recharger nginx.' },
  { lignes: [23, 24, 25, 26, 27], dit: 'Le handler est défini en bas. Il ne tournera que si la page a vraiment changé. Et attention : du YAML, c\'est une indentation de deux espaces, jamais de tabulation.' },
  { terminal: { titre: 'Premier lancement', invite: 'toi@controle:~/projet$' }, dit: 'Premier lancement.' },
  { tape: 'ansible-playbook -i inventory.ini site.yml' },
  { sortie: PREMIER, dit: 'Lis les couleurs. En jaune, changed : Ansible a modifié le serveur. En vert, ok : c\'était déjà bon. Le récapitulatif compte trois changements par serveur : le paquet, la page, et le rechargement.' },
]

const modules = [
  ...chap('6 · Les modules à connaître', diapo('Une dizaine de modules suffit pour commencer', '🧰', 'Il existe des milliers de modules, mais une dizaine suffit pour commencer.', [
    'apt / dnf / package : installer un paquet',
    'copy : un fichier tel quel · template : un fichier avec des variables',
    'file : dossiers, liens, droits · lineinfile : une seule ligne',
    'service / systemd : démarrer, activer · user / group : les comptes',
    'get_url : télécharger · debug : afficher une variable',
    ['command / shell : en dernier recours seulement', 'Et command ou shell seulement en dernier recours. Voici pourquoi.'],
  ])),
  { fichier: { nom: 'site.yml — remplacer shell par un module', diff: true, code: ` - name: Installer nginx\n-  ansible.builtin.shell: apt-get install -y nginx\n+  ansible.builtin.apt:\n+    name: nginx\n+    state: present` }, dit: 'Avec shell, Ansible lance la commande à chaque fois, et dit changed à chaque fois : il ne sait pas si quelque chose a vraiment changé. Le module apt, lui, vérifie d\'abord l\'état du serveur, et ne fait que ce qui manque.' },
  ...question('Tu dois générer un fichier de configuration qui contient des variables. Quel module ?', ['ansible.builtin.copy', 'ansible.builtin.template', 'ansible.builtin.lineinfile'], 1, 'copy dépose le fichier tel quel. template remplace les variables, pour chaque serveur.'),
]

const idempotence = [
  { chapitre: '7 · L\'idempotence, le cœur d\'Ansible', terminal: { titre: 'Deuxième lancement', invite: 'toi@controle:~/projet$' }, dit: 'Le concept le plus important d\'Ansible. On relance exactement le même playbook.' },
  { tape: 'ansible-playbook -i inventory.ini site.yml' },
  { sortie: SECOND, dit: 'Tout est vert. changed égal zéro : l\'état voulu est déjà là, rien ne change. Et le handler n\'a pas tourné, puisque la page n\'a pas changé.' },
  ...diapo('Pourquoi c\'est si important', '♻️', 'Pourquoi c\'est si important ?', [
    ['Tu décris un ÉTAT voulu, pas une suite de commandes', 'Tu ne décris pas des commandes à lancer, mais un état voulu. Ansible compare, et ne corrige que ce qui diffère.'],
    ['Relancer ne casse rien : on peut rejouer après une panne, sans crainte', 'Relancer ne casse rien. Si un déploiement s\'arrête au milieu, tu le relances sans crainte.'],
    ['changed=0 au 2ᵉ lancement = le playbook est bien écrit', 'Et changed égal zéro au deuxième lancement, c\'est le signe d\'un playbook bien écrit. Si une tâche dit changed à chaque fois, elle cache souvent un shell.'],
  ]),
  ...question('Au 2ᵉ lancement, le récapitulatif affiche changed=0. Ça veut dire…', ['Que le playbook a échoué', 'Que l\'état voulu est déjà atteint', 'Que les serveurs sont injoignables'], 1, 'c\'est l\'idempotence : rien à faire, tout est déjà comme décrit.'),
]

const variables = [
  { chapitre: '8 · Variables et facts', fichier: { nom: 'site.yml (variables)', code: VARIABLES }, lignes: [2, 3], dit: 'Une variable s\'écrit entre doubles accolades. Ici, port vaut huit mille quatre-vingts.' },
  { lignes: [7], dit: 'Les facts sont des variables collectées automatiquement sur chaque serveur : sa distribution, son adresse IP. Et note les guillemets : une valeur qui commence par des accolades doit être entre guillemets, sinon le YAML est invalide.' },
  { lignes: [9, 10, 11, 12], dit: 'register garde le résultat d\'une tâche dans une variable. Et changed when false dit que lire la date ne change rien.' },
  { terminal: { titre: 'Une variable passée en ligne de commande', invite: 'toi@controle:~/projet$' }, dit: 'On peut aussi passer une variable au lancement, avec tiret e. Elle l\'emporte sur toutes les autres.' },
  { tape: 'ansible-playbook -i inventory.ini site.yml -e "port=9090"' },
  { sortie: [sep('TASK [Afficher l\'OS et le port]'), 'ok: [web1] => {', '    "msg": "web1 tourne sous Ubuntu, port 9090"', '}'] },
  ...diapo('Où ranger les variables ?', '🏷️', 'Où ranger les variables, du plus général au plus précis :', [
    'group_vars/all.yml : pour tous les serveurs',
    'group_vars/web.yml : pour le groupe web',
    'host_vars/web1.yml : pour un seul serveur',
    ['-e en ligne de commande : l\'emporte sur tout', 'Le plus précis gagne. Et tiret e, en ligne de commande, gagne toujours.'],
  ]),
]

const conditions = [
  { chapitre: '9 · Conditions et boucles', fichier: { nom: 'os.yml', code: CONDITIONS }, lignes: [4], dit: 'when exécute une tâche seulement si une condition est vraie. Ici, selon la famille du système. Attention : when s\'écrit sans accolades.' },
  { lignes: [13, 15, 16, 17, 18], dit: 'loop répète une tâche pour chaque élément d\'une liste. L\'élément courant s\'appelle item.' },
  { terminal: { titre: 'Un seul playbook, deux systèmes', invite: 'toi@controle:~/projet$' }, dit: 'On lance sur un serveur Ubuntu et un serveur Red Hat.' },
  { tape: 'ansible-playbook -i inventory.ini os.yml' },
  { sortie: [sep('TASK [Installer Apache (Debian/Ubuntu)]'), 'changed: [web1]', 'skipping: [rhel1]', sep('TASK [Installer Apache (Red Hat)]'), 'skipping: [web1]', 'changed: [rhel1]', sep('TASK [Installer des outils]'), 'changed: [web1] => (item=git)', 'changed: [web1] => (item=curl)', 'changed: [web1] => (item=htop)'], dit: 'Chaque serveur n\'exécute que la tâche qui le concerne : les autres sont skipping, en cyan. Et la boucle installe les trois outils, un par un.' },
]

const handlers = [
  ...chap('10 · Les handlers', diapo('Le handler : réagir à un changement', '🔔', 'Revenons aux handlers, car ils sont souvent mal compris.', [
    ['Une tâche « notify » un handler… qui ne tourne que si elle a CHANGÉ quelque chose', 'Une tâche notifie un handler, mais le handler ne tourne que si cette tâche a vraiment changé quelque chose.'],
    ['Il tourne UNE seule fois, à la fin du play, même notifié plusieurs fois', 'Il tourne une seule fois, à la fin du play, même s\'il a été notifié plusieurs fois.'],
    ['Le nom dans notify doit être EXACTEMENT celui du handler', 'Et le nom dans notify doit être exactement celui du handler, majuscules comprises. Sinon, erreur.'],
  ])),
  ...question('Tu modifies 3 fichiers de configuration qui notifient tous « Redémarrer nginx ». Combien de redémarrages ?', ['Trois, un par fichier', 'Un seul, à la fin du play', 'Aucun'], 1, 'les notifications s\'additionnent, et le handler tourne une seule fois, à la fin. Pratique pour ne pas redémarrer un service trois fois.'),
]

const templates = [
  { chapitre: '11 · Les templates Jinja2', fichier: { nom: 'templates/index.html.j2', langage: 'html', code: TEMPLATE }, lignes: [2, 3, 4], dit: 'Un template est un fichier modèle, en Jinja deux. Les doubles accolades insèrent une valeur : ici le nom du serveur, son système et son adresse IP, tirés des facts.' },
  { lignes: [6, 7, 8], dit: 'Et les accolades pourcent ajoutent de la logique : une boucle, une condition.' },
  { terminal: { titre: 'Voir exactement ce qui change', invite: 'toi@controle:~/projet$' }, dit: 'Le module template remplit le modèle pour chaque serveur. Avec l\'option diff, on voit exactement ce qui change.' },
  { tape: 'ansible-playbook -i inventory.ini page.yml --diff' },
  { sortie: ['--- before: /var/www/html/index.html', '+++ after: /var/www/html/index.html', '-<h1>Déployé avec Ansible 🚀</h1>', '+<h1>web1</h1>', '+<p>Ubuntu 24.04</p>', '+<p>IP : 10.0.0.11</p>', 'changed: [web1]'], dit: 'En rouge, ce qui disparaît ; en vert, ce qui arrive. Chaque serveur reçoit sa propre page.' },
]

const roles = [
  { chapitre: '12 · Les rôles', fichier: { nom: 'structure d\'un projet Ansible', langage: 'texte', code: STRUCTURE }, lignes: [5, 6, 7], dit: 'Quand un projet grossit, on le range. Les variables de groupe dans group vars…' },
  { lignes: [8, 9], dit: '… celles d\'un seul serveur dans host vars…' },
  { lignes: [10, 11, 12, 13, 14, 15], dit: '… et les rôles : un kit tout prêt, réutilisable. Les tâches, les handlers et les templates d\'un même rôle ont chacun leur dossier, et Ansible les charge tout seul.' },
  { lignes: [12], dit: 'Une subtilité à retenir : defaults contient des valeurs par défaut, faites pour être remplacées. vars, lui, a une priorité forte.' },
  { terminal: { titre: 'Créer un rôle, puis l\'utiliser', invite: 'toi@controle:~/projet$' }, dit: 'ansible-galaxy crée le squelette d\'un rôle en une commande.' },
  { tape: 'ansible-galaxy init roles/nginx' },
  { sortie: ['- Role roles/nginx was created successfully'] },
  { fichier: { nom: 'site.yml (avec un rôle)', code: '- hosts: web\n  become: true\n  roles:\n    - nginx' }, lignes: [3, 4], dit: 'Et le playbook devient minuscule : il dit seulement quels rôles appliquer à quels serveurs. Le même rôle nginx peut servir dans dix projets, ou être partagé sur Ansible Galaxy.' },
]

const vault = [
  { chapitre: '13 · Les secrets avec Vault', terminal: { titre: 'Chiffrer un secret', invite: 'toi@controle:~/projet$' }, dit: 'Un mot de passe ne va jamais en clair dans Git. On le chiffre avec ansible-vault.' },
  { tape: 'ansible-vault encrypt group_vars/all/secrets.yml' },
  { sortie: ['New Vault password: ', 'Confirm New Vault password: ', 'Encryption successful'] },
  { tape: 'head -3 group_vars/all/secrets.yml' },
  { sortie: ['$ANSIBLE_VAULT;1.1;AES256', '62313365396662343061393464336163383764373764613633653634306231386433626436623361', '6134333665353966363534333632666535333761666537360a613335343636396665313033316664'], dit: 'Le fichier est chiffré : il peut aller dans Git sans risque.' },
  { tape: 'ansible-vault encrypt_string \'S3cr3t-de-demo\' --name app_db_password', dit: 'On peut aussi chiffrer une seule valeur, avec encrypt string, et la coller dans un fichier de variables lisible.' },
  { sortie: ['Reading plaintext input from command line', 'app_db_password: !vault |', '          $ANSIBLE_VAULT;1.1;AES256', '          37623564366261643238363766343863303434336566653961333239613962616164346464343537', 'Encryption successful'] },
  { tape: 'ansible-playbook -i inventory.ini site.yml --ask-vault-pass', dit: 'Au lancement, on fournit le mot de passe du coffre. Et le fichier qui contient ce mot de passe ne se commite jamais : il va dans le point gitignore.' },
  { sortie: ['Vault password: ', sep('PLAY [Serveurs web]')] },
  ...question('Ton collègue veut commiter vault_pass.txt « pour que ce soit plus simple ». Ta réponse ?', ['D\'accord, le dépôt est privé', 'Non : avec ce fichier, n\'importe qui ayant le dépôt peut tout déchiffrer', 'D\'accord, s\'il le chiffre avec Vault'], 1, 'le mot de passe du coffre et le coffre ne doivent jamais être au même endroit. Il se transmet à part : gestionnaire de mots de passe, ou credential du pipeline.'),
]

const tester = [
  ...chap('14 · Tester sans risque', diapo('Avant de toucher la production', '🧪', 'Dernière base, et pas la moindre : tester sans risque avant la production.', [
    ['--syntax-check : la syntaxe seulement', 'syntax check vérifie la syntaxe.'],
    ['--check --diff : simuler, et voir ce qui changerait', 'check simule le playbook sans rien modifier, et diff montre ce qui changerait.'],
    ['--limit web1 : un seul serveur d\'abord', 'limit cible un seul serveur, pour commencer petit.'],
    ['ansible-lint : les bonnes pratiques', 'Et ansible-lint vérifie les bonnes pratiques.'],
  ])),
  { terminal: { titre: 'La répétition générale', invite: 'toi@controle:~/projet$' }, dit: 'Le mode check, c\'est la répétition générale avant le spectacle.' },
  { tape: 'ansible-playbook -i inventory.ini site.yml --check --diff --limit web1' },
  { sortie: [sep('TASK [Copier la page d\'accueil]'), '--- before: /var/www/html/index.html', '+++ after: index.html', '-<h1>Ancienne page</h1>', '+<h1>Déployé avec Ansible 🚀</h1>', 'changed: [web1]', sep('PLAY RECAP'), 'web1 : ok=5  changed=2  unreachable=0  failed=0  skipped=0'], dit: 'Ansible montre la page qui changerait, sans rien modifier. Une limite à connaître : en mode check, les tâches command et shell ne sont pas exécutées. La simulation peut donc être incomplète.' },
]

// ====================================================================================================
// Situations de production
const prod1 = [
  { chapitre: 'Prod 1 · Tout le site coupé pendant le déploiement', prod: true, graphe: { ...DISPO, points: [100, 100, 99.9, 100, 100, 100, 99.9, 100, 100, 100] }, dit: 'Place à la production. Situation numéro un. Un mardi, à quinze heures, on déploie une nouvelle configuration nginx sur les quatre serveurs web de la boutique.' },
  { repère: 'ansible-playbook site.yml', courbe: [100, 62, 0, 0, 0, 41, 100, 100], dit: 'Pendant une trentaine de secondes, plus aucune requête ne passe. Le site entier est coupé.' },
  alerte('🚨 Supervision — boutique', ['0 % de requêtes réussies pendant 31 s', '4 serveurs web sur 4 en redémarrage', 'Début : 15:02:14, pendant ansible-playbook site.yml'], 'L\'alerte est claire : les quatre serveurs ont redémarré en même temps.'),
  ...question('Pourquoi tout le site a-t-il été coupé en même temps ?', ['nginx est lent', 'Ansible a appliqué la tâche sur les 4 serveurs à la fois, puis le handler les a tous redémarrés', 'Le réseau a coupé'], 1, 'Ansible traite les serveurs en parallèle, cinq à la fois par défaut. Avec quatre serveurs web, ils ont tous été redémarrés ensemble.'),
  { fichier: { nom: 'site.yml — un déploiement progressif', diff: true, code: ` - name: Serveurs web\n   hosts: web\n   become: true\n+  serial: 1                    # un serveur à la fois\n+  max_fail_percentage: 0       # au premier échec, on s'arrête\n   tasks:\n     # … tâches de configuration …\n+    - name: Attendre que le serveur réponde à nouveau\n+      ansible.builtin.uri:\n+        url: "http://{{ inventory_hostname }}/sante"\n+      register: sante\n+      until: sante.status == 200\n+      retries: 10\n+      delay: 3` }, dit: 'La correction : serial un. Ansible traite un serveur à la fois : les trois autres continuent de servir les clients. max fail percentage zéro arrête tout au premier échec. Et une vérification de santé attend que le serveur réponde avant de passer au suivant.' },
  { graphe: { ...DISPO, points: [100, 100, 100, 99.9, 100, 100, 100, 100] }, d: 1000 },
  { repère: 'déploiement avec serial: 1', courbe: [100, 99.9, 100, 100, 99.8, 100, 100, 100], dit: 'Au déploiement suivant, la courbe ne bouge plus. Les clients ne voient rien.' },
  ...diapo('Prévention', '🛡️', 'À retenir :', [
    ['serial: 1 (ou 25 %) pour tout ce qui redémarre un service', 'serial pour tout ce qui redémarre un service : un serveur, ou un quart des serveurs, à la fois.'],
    ['Retirer le serveur du répartiteur de charge pendant sa mise à jour', 'Idéalement, on retire aussi le serveur du répartiteur de charge pendant sa mise à jour.'],
    ['Une vérification de santé (uri + until) avant de passer au suivant', 'Et une vérification de santé avant de passer au serveur suivant.'],
  ], { prod: true }),
]

const prod2 = [
  { chapitre: 'Prod 2 · Une configuration invalide arrête nginx', prod: true, terminal: { titre: 'Déploiement de la nouvelle configuration', prod: true, invite: 'ops@controle:~/boutique$' }, dit: 'Situation deux. Une développeuse a modifié le template de configuration nginx. Il lui manque une accolade.' },
  { tape: 'ansible-playbook -i inventories/production site.yml' },
  { sortie: [sep('TASK [Configuration nginx]'), 'changed: [web1]', sep('RUNNING HANDLER [Redémarrer nginx]'), 'fatal: [web1]: FAILED! => {"changed": false, "msg": "Unable to restart service nginx: Job for nginx.service failed because the control process exited with error code."}', sep('PLAY RECAP'), 'web1 : ok=3  changed=1  unreachable=0  failed=1  skipped=0'], dit: 'La configuration cassée est copiée, puis le redémarrage échoue. nginx est arrêté sur web un. Heureusement, grâce à serial un, Ansible s\'est arrêté là : les autres serveurs tournent encore.' },
  { tape: 'ssh web1 sudo nginx -t' },
  { sortie: ['nginx: [emerg] unexpected "}" in /etc/nginx/nginx.conf:14', 'nginx: configuration file /etc/nginx/nginx.conf test failed'], dit: 'nginx tiret t confirme : une accolade de trop, ligne quatorze.' },
  ...question('Comment empêcher qu\'un fichier invalide soit installé ?', ['Relire le template plus attentivement', 'Faire vérifier le fichier par nginx -t AVANT de le mettre en place', 'Redémarrer nginx deux fois'], 1, 'le module template a une option validate : il teste le nouveau fichier avant de remplacer l\'ancien. Si le test échoue, rien n\'est remplacé.'),
  { fichier: { nom: 'roles/nginx/tasks/main.yml', diff: true, code: ` - name: Configuration nginx\n   ansible.builtin.template:\n     src: nginx.conf.j2\n     dest: /etc/nginx/nginx.conf\n+    validate: nginx -t -c %s      # le fichier est testé avant d'être installé\n+    backup: true                  # l'ancienne version est gardée\n   notify: Redémarrer nginx` }, dit: 'validate lance nginx tiret t sur le fichier temporaire. backup garde une copie de l\'ancienne version.' },
  { terminal: { titre: 'Le même template cassé, avec validate', prod: true, invite: 'ops@controle:~/boutique$' } },
  { tape: 'ansible-playbook -i inventories/production site.yml' },
  { sortie: [sep('TASK [Configuration nginx]'), 'fatal: [web1]: FAILED! => {"changed": false, "exit_status": 1, "msg": "failed to validate", "stderr": "nginx: [emerg] unexpected \\"}\\" … test failed"}', sep('PLAY RECAP'), 'web1 : ok=2  changed=0  unreachable=0  failed=1  skipped=0'], dit: 'Cette fois, le déploiement échoue, mais rien n\'a été remplacé : changed zéro. nginx tourne toujours avec l\'ancienne configuration. Un échec sans dégâts.' },
]

const prod3 = [
  { chapitre: 'Prod 3 · Quelqu\'un a modifié un serveur à la main', prod: true, notes: { titre: 'Situation de production n°3', icône: '🚨', prod: true, sousTitre: 'Le mois dernier, en urgence, quelqu\'un s\'est connecté sur web2.' }, dit: 'Situation trois : la dérive. Le mois dernier, pendant un incident, quelqu\'un a modifié la configuration de web deux directement en SSH. Personne ne l\'a reporté dans le playbook.' },
  { point: 'Au prochain lancement, Ansible remettra l\'ancienne valeur… et l\'incident reviendra', dit: 'Au prochain lancement, Ansible va remettre la valeur du playbook, et défaire la correction. L\'incident du mois dernier peut revenir, sans que personne comprenne pourquoi.' },
  { terminal: { titre: 'Détecter la dérive avant de l\'écraser', prod: true, invite: 'ops@controle:~/boutique$' }, dit: 'La bonne pratique : lancer régulièrement le playbook en mode check et diff, pour voir les serveurs qui ont dérivé.' },
  { tape: 'ansible-playbook -i inventories/production site.yml --check --diff' },
  { sortie: [sep('TASK [Configuration nginx]'), 'ok: [web1]', '--- before: /etc/nginx/nginx.conf', '+++ after: /home/ops/.ansible/tmp/nginx.conf', '-    client_max_body_size 50m;', '+    client_max_body_size 1m;', 'changed: [web2]', 'ok: [web3]', sep('PLAY RECAP'), 'web2 : ok=6  changed=1  unreachable=0  failed=0  skipped=0'], dit: 'Le diff montre la dérive sur web deux seulement : la taille maximale des envois avait été montée à cinquante mégas, à la main, pour corriger l\'incident.' },
  ...diapo('La règle d\'or', '🛡️', 'La décision appartient à l\'équipe, mais la règle est simple.', [
    ['La correction était bonne ? On la met DANS le code (group_vars), on relit, on déploie', 'Si la correction manuelle était bonne, on la met dans le code, on la fait relire, et on la déploie partout.'],
    ['Un mode check --diff planifié chaque nuit détecte toute dérive', 'Un mode check planifié chaque nuit détecte toute nouvelle dérive.'],
    ['En urgence, une modification manuelle = un ticket pour la reporter dans Git', 'Et en urgence, une modification à la main est permise, mais elle crée un ticket pour la reporter dans Git.'],
  ], { prod: true }),
]

const prod4 = [
  { chapitre: 'Prod 4 · Un mot de passe en clair dans Git… et dans les logs', prod: true, fichier: { nom: 'group_vars/all.yml (commit 3e1a9f0)', code: `app_db_user: boutique\napp_db_password: "Pr0d-Boutique-2026!"   # oups\napp_db_host: db1.interne` }, lignes: [2], dit: 'Situation quatre. Un mot de passe de la base de production a été commité en clair dans group vars. Le dépôt est partagé par trente personnes.' },
  { terminal: { titre: 'Et il apparaît aussi dans les logs', prod: true, invite: 'ops@controle:~/boutique$' }, dit: 'Pire : en lançant le playbook en mode verbeux, le mot de passe s\'affiche dans la sortie.' },
  { tape: 'ansible-playbook -i inventories/production db.yml -v' },
  { sortie: [sep('TASK [Créer l\'utilisateur de la base]'), 'changed: [db1] => (item={\'name\': \'boutique\', \'password\': \'Pr0d-Boutique-2026!\'})'] },
  ...question('Le mot de passe est dans l\'historique Git. Que fais-tu EN PREMIER ?', ['Supprimer la ligne dans un nouveau commit', 'Changer le mot de passe de la base, tout de suite', 'Rendre le dépôt privé'], 1, 'l\'historique Git garde l\'ancienne version pour toujours, et trente personnes l\'ont déjà téléchargée. Le mot de passe est compromis : seule sa rotation le rend inutile.'),
  { fichier: { nom: 'roles/db/tasks/main.yml', diff: true, code: ` - name: Créer l'utilisateur de la base\n   community.postgresql.postgresql_user:\n     name: "{{ app_db_user }}"\n     password: "{{ app_db_password }}"\n+  no_log: true                  # le résultat n'est jamais affiché` }, dit: 'Ensuite, deux corrections. Le nouveau mot de passe est chiffré avec ansible-vault. Et la tâche reçoit no log true : son résultat n\'est plus jamais affiché, même en mode verbeux.' },
  { terminal: { titre: 'Avec no_log', prod: true, invite: 'ops@controle:~/boutique$' } },
  { tape: 'ansible-playbook -i inventories/production db.yml -v --ask-vault-pass' },
  { sortie: ['Vault password: ', sep('TASK [Créer l\'utilisateur de la base]'), 'changed: [db1] => {"censored": "the output has been hidden due to the fact that \'no_log: true\' was specified for this result", "changed": true}'], dit: 'Le résultat est censuré. Le secret ne sort plus nulle part.' },
  ...diapo('Prévention', '🛡️', 'Pour que ça ne se reproduise pas :', [
    ['Tous les secrets dans Vault (encrypt ou encrypt_string)', 'Tous les secrets passent par Vault.'],
    ['no_log: true sur chaque tâche qui manipule un secret', 'no log sur chaque tâche qui manipule un secret.'],
    ['Un scanner de secrets sur chaque commit (pre-commit, CI)', 'Et un scanner de secrets sur chaque commit, qui bloque avant que ça arrive dans Git.'],
  ], { prod: true }),
]

const prod5 = [
  { chapitre: 'Prod 5 · Lancé sur la production au lieu de la préprod', prod: true, terminal: { titre: 'Vendredi, 18 h, une commande tapée trop vite', prod: true, invite: 'ops@controle:~/boutique$' }, dit: 'Situation cinq. Vendredi soir. Un collègue veut réinitialiser la base de préproduction pour des tests. Il tape la commande de mémoire.' },
  { tape: 'ansible-playbook -i inventories/production reset-db.yml' },
  { sortie: [sep('PLAY [Réinitialiser la base de données]'), sep('TASK [Supprimer la base boutique]'), 'changed: [db1]', sep('TASK [Recréer une base vide]'), 'changed: [db1]'], dit: 'Mauvais inventaire. La base de production vient d\'être vidée. Il faudra la restaurer depuis la dernière sauvegarde, et des commandes de la journée sont perdues.' },
  ...question('Comment éviter qu\'une commande tapée trop vite touche la production ?', ['Faire plus attention', 'Inventaires séparés, et la production uniquement via le pipeline, avec une validation', 'Ne jamais travailler le vendredi'], 1, 'compter sur l\'attention humaine ne marche pas. Il faut que la production soit difficile à atteindre par erreur.'),
  { fichier: { nom: 'reset-db.yml — un garde-fou', diff: true, code: ` - name: Réinitialiser la base de données\n   hosts: db\n+  pre_tasks:\n+    - name: Interdit en production\n+      ansible.builtin.assert:\n+        that: env_name != "production"\n+        fail_msg: "reset-db.yml ne doit JAMAIS tourner en production"` }, dit: 'Premier garde-fou, dans le playbook lui-même : un assert vérifie que l\'environnement n\'est pas la production. Sinon, le playbook s\'arrête avant de toucher quoi que ce soit.' },
  { scène: { outil: 'jenkins', titre: 'boutique-ansible » main #57', stages: ['Lint', 'Check staging', 'Apply staging', 'Approval', 'Apply production'], prod: true }, dit: 'Deuxième garde-fou : la production ne se déploie que par le pipeline, comme au module dix de Learning Jenkins.' },
  ...run('Lint', ['+ ansible-lint site.yml', 'Passed: 0 failure(s), 0 warning(s) on 14 files.']),
  ...run('Check staging', ['+ ansible-playbook -i inventories/staging site.yml --check --diff', 'staging-web1 : ok=6  changed=1  unreachable=0  failed=0  skipped=0']),
  ...run('Apply staging', ['staging-web1 : ok=6  changed=1  unreachable=0  failed=0  skipped=0']),
  { stage: 'Approval', état: 'pause', log: ['Appliquer en production ?', 'Apply or Abort'], statut: 'EN PAUSE', dit: 'Lint, simulation et application en préproduction, puis une personne valide avant la production. Personne n\'a les accès SSH de production sur son poste.' },
  { stage: 'Approval', état: 'ok', log: ['Approved by Alice Martin'] },
  ...run('Apply production', ['web1 : ok=6  changed=1  unreachable=0  failed=0  skipped=0']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS' },
]

const prod6 = [
  { chapitre: 'Prod 6 · Des serveurs injoignables', prod: true, terminal: { titre: 'Un déploiement à moitié fait', prod: true, invite: 'ops@controle:~/boutique$' }, dit: 'Dernière situation. Le déploiement du matin s\'arrête sur deux serveurs.' },
  { tape: 'ansible-playbook -i inventories/production site.yml' },
  { sortie: ['fatal: [web2]: UNREACHABLE! => {"changed": false, "msg": "Failed to connect to the host via ssh: ssh: connect to host 10.0.0.12 port 22: Connection timed out", "unreachable": true}', 'fatal: [web4]: UNREACHABLE! => {"changed": false, "msg": "Failed to connect to the host via ssh: Host key verification failed.", "unreachable": true}', sep('PLAY RECAP'), 'web1 : ok=6  changed=1  unreachable=0  failed=0  skipped=0', 'web2 : ok=0  changed=0  unreachable=1  failed=0  skipped=0', 'web3 : ok=6  changed=1  unreachable=0  failed=0  skipped=0', 'web4 : ok=0  changed=0  unreachable=1  failed=0  skipped=0'], dit: 'Deux causes différentes. web deux ne répond plus du tout : il a été remplacé hier, avec une nouvelle adresse. web quatre a été réinstallé : sa clé SSH a changé, et SSH refuse de se connecter.' },
  ...question('SSH dit « Host key verification failed » pour web4. Que fais-tu ?', ['Désactiver host_key_checking dans ansible.cfg', 'Vérifier que la nouvelle clé est légitime, puis mettre à jour known_hosts', 'Supprimer web4 de l\'inventaire'], 1, 'désactiver la vérification ouvre la porte à une attaque de l\'homme du milieu. On vérifie que c\'est bien la réinstallation prévue, puis on enregistre la nouvelle clé.'),
  { tape: 'ssh-keygen -R web4 && ssh-keyscan -t ed25519 web4 >> ~/.ssh/known_hosts', dit: 'Pour web quatre : on retire l\'ancienne clé, et on ajoute la nouvelle, après avoir comparé son empreinte avec celle donnée par l\'équipe système.' },
  { sortie: ['# Host web4 found: line 12', '/home/ops/.ssh/known_hosts updated.', '# web4:22 SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13'] },
  { tape: 'ansible-playbook -i inventories/production site.yml --limit web2,web4', dit: 'Pour web deux, on corrige l\'adresse dans l\'inventaire. Puis on relance seulement sur les deux serveurs en retard : grâce à l\'idempotence, c\'est sans risque.' },
  { sortie: [sep('PLAY RECAP'), 'web2 : ok=6  changed=4  unreachable=0  failed=0  skipped=0', 'web4 : ok=6  changed=4  unreachable=0  failed=0  skipped=0'] },
  ...diapo('Prévention', '🛡️', 'Pour la suite :', [
    ['Un inventaire dynamique (plugin du cloud : aws_ec2…) : les adresses se mettent à jour seules', 'Un inventaire dynamique, lu directement chez le fournisseur de cloud : les adresses se mettent à jour toutes seules.'],
    ['Jamais host_key_checking = False en production', 'Jamais de vérification des clés désactivée en production.'],
    ['Un serveur en retard ? On relance avec --limit : l\'idempotence fait le reste', 'Et un serveur en retard se rattrape en relançant avec limit : l\'idempotence fait le reste.'],
  ], { prod: true }),
]

const fin = [
  ...chap('Récapitulatif et quiz final', diapo('Ce qu\'il faut retenir', '🏁', 'Récapitulons Learning Ansible.', [
    '🔌 Sans agent : SSH + Python sur la cible',
    '📒 Inventaire = qui · 📜 playbook = quoi · 🧰 module = comment',
    '♻️ Idempotence : la 2ᵉ fois, changed=0',
    '🔔 Handler : une fois, à la fin, seulement si changement',
    '🏷️ {{ variables }}, facts, et -e qui l\'emporte sur tout',
    ['🔐 Vault pour les secrets · 🧪 --check --diff --limit avant la prod', 'Relis ces six lignes : elles résument toute la formation.'],
  ])),
  ...diapo('Les réflexes de production', '🧠', 'Et les six réflexes de production :', [
    '1. serial + vérification de santé pour tout redémarrage',
    '2. validate sur les fichiers de configuration critiques',
    '3. Un --check --diff chaque nuit pour détecter la dérive',
    '4. Vault + no_log : un secret ne sort jamais en clair',
    '5. La production seulement via le pipeline, avec validation',
    ['6. Jamais de vérification des clés SSH désactivée', 'Ce sont eux qui font la différence le jour d\'un incident.'],
  ]),
  ...question('Dernière question : ton playbook affiche changed=3 à CHAQUE lancement, sans que rien ne change. Que soupçonnes-tu ?', ['Un bug d\'Ansible', 'Des tâches shell ou command à la place de modules', 'Un problème réseau'], 1, 'shell et command disent changed à chaque fois. Remplace-les par des modules dédiés, ou ajoute changed_when, et le deuxième lancement redeviendra changed=0.'),
  { notes: { titre: 'Bravo !', icône: '🎉', points: ['Refais les exemples dans le simulateur de la formation', 'Puis Learning Jenkins, module 10 : Ansible piloté par un pipeline'] }, dit: 'Bravo, tu as fait le tour d\'Ansible. Refais les exemples dans le simulateur de la formation, puis découvre comment un pipeline Jenkins pilote Ansible, dans Learning Jenkins.' },
]

export const VIDEO_ANSIBLE = [intro, archi, vocab, inventaire, adhoc, playbook, modules, idempotence, variables, conditions, handlers, templates, roles, vault, tester, prod1, prod2, prod3, prod4, prod5, prod6, fin]

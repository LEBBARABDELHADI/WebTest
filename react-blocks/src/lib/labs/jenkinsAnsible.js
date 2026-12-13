// Lab Jenkins + Ansible : les étapes du guide. Les sorties « attendues » sont celles d'un vrai passage du lab
// (13 décembre 2026, Jenkins 2.580.3, ansible-core 2.22.1, Gitea 28.4.0, Debian 13) ; seuls les mots de passe et
// les numéros changent chez toi. Les fichiers du lab sont dans react-blocks/labs/jenkins-ansible/.
export const LAB = {
  zip: 'labs/lab-jenkins-ansible.zip',
  captures: 'labs/jenkins-ansible/captures/',
  testéLe: '13 décembre 2026',
  versions: [['Jenkins', '2.580.3 LTS'], ['Agent SSH', '9.10.0 (Java 21)'], ['ansible-core', '2.22.1'], ['ansible-lint', '26.11.1'], ['Gitea', '28.4.0'], ['Serveurs', 'Debian 13, nginx 1.26']],
  ports: [['Jenkins', 8080], ['Gitea', 3000], ['Production', 8000], ['Préproduction', 8001]],
}

// où : machine (dossier du lab), agent (dans le conteneur de l'agent), infra (dossier infra/ sur ta machine),
// navigateur.
export const ÉTAPES = [
  {
    id: 'avant', titre: 'Avant de commencer', durée: 5,
    but: 'Vérifier que ta machine a tout ce qu\'il faut, puis récupérer le lab.',
    texte: [
      'Tout tourne sur ta machine, avec Docker : 7 conteneurs qui utilisent environ 1,5 Go de mémoire. Il faut aussi git, bash, curl et ssh-keygen.',
      'Sous Windows, travaille dans WSL 2 (Docker Desktop, intégration WSL activée), dans ton dossier Linux (~/), pas dans /mnt/c. Sous macOS, Docker Desktop suffit, Mac Intel ou Apple Silicon.',
    ],
    commandes: [
      { où: 'machine', code: 'docker compose version\ngit --version\ncommand -v ssh-keygen curl' },
      { où: 'machine', code: 'unzip lab-jenkins-ansible.zip\ncd lab-jenkins-ansible' },
    ],
    ok: 'docker compose version affiche v2 ou plus, et command -v affiche deux chemins.',
    pièges: [['Les ports 8080, 3000, 8000 ou 8001 sont déjà pris', 'Pas grave : tu les changeras dans le fichier .env à l\'étape suivante.']],
  },
  {
    id: 'secrets', titre: 'Préparer les secrets', durée: 1,
    but: 'Créer les mots de passe, les clés SSH et les empreintes des serveurs.',
    texte: [
      'preparer.sh crée le dossier secrets/ : le mot de passe de Jenkins, celui de Gitea, celui de Vault, la clé SSH de Jenkins vers l\'agent, la clé SSH d\'Ansible vers les serveurs, et une clé d\'hôte pour chaque serveur.',
      'Il écrit aussi infra/known_hosts : les empreintes des serveurs. Ansible refusera tout serveur qui n\'y est pas. Et le fichier .env contient les clés publiques et les ports.',
      'Rien de secret n\'entre dans Git ni dans une image Docker : .gitignore et .dockerignore excluent secrets/ et .env.',
    ],
    commandes: [{ où: 'machine', code: 'bash preparer.sh' }],
    sortie: '✅ Lab préparé.\n   Mot de passe Jenkins (admin) : 92f7fa1fc000e6c82e74\n   Étape suivante : docker compose up -d --build',
    noteSortie: 'Ton mot de passe sera différent : il est tiré au hasard.',
    ok: '« ✅ Lab préparé » et un mot de passe Jenkins.',
    pièges: [
      ['Il manque « ssh-keygen »', 'Installe le paquet openssh-client (sudo apt install openssh-client), puis relance.'],
      ['Un port est déjà utilisé sur ta machine', 'Change JENKINS_PORT, GITEA_PORT, PROD_PORT ou STAGING_PORT dans .env (par exemple JENKINS_PORT=8090).'],
    ],
  },
  {
    id: 'demarrer', titre: 'Démarrer le lab', durée: 10,
    but: 'Construire les images et démarrer les 7 conteneurs.',
    texte: [
      'La première fois, Docker télécharge les images et construit les nôtres : les plugins de Jenkins, Ansible dans l\'agent, et nginx mis en cache dans l\'image des serveurs. Compte 5 à 10 minutes. Ensuite, le lab fonctionne même sans internet.',
      'Les 7 conteneurs : jenkins (le contrôleur), agent (l\'agent Jenkins, avec Ansible), gitea (le serveur Git), stg-web1 (la préproduction), et la production : web1 et web2 derrière le répartiteur de charge lb1.',
    ],
    commandes: [{ où: 'machine', code: 'docker compose up -d --build\ndocker compose ps' }],
    sortie: 'NAME           STATUS                    PORTS\nlab-agent      Up 3 minutes              22/tcp\nlab-gitea      Up 3 minutes (healthy)    22/tcp, 0.0.0.0:3000->3000/tcp\nlab-jenkins    Up 3 minutes (healthy)    0.0.0.0:8080->8080/tcp, 50000/tcp\nlab-lb1        Up 3 minutes              22/tcp, 0.0.0.0:8000->80/tcp\nlab-stg-web1   Up 3 minutes              22/tcp, 0.0.0.0:8001->80/tcp\nlab-web1       Up 3 minutes              22/tcp, 80/tcp\nlab-web2       Up 3 minutes              22/tcp, 80/tcp',
    noteSortie: 'Ici, seules les colonnes NAME, STATUS et PORTS sont montrées : ta sortie en a d\'autres (IMAGE, COMMAND, CREATED…).',
    ok: 'lab-jenkins et lab-gitea passent à (healthy), en général en moins de 2 minutes.',
    pièges: [
      ['« port is already allocated »', 'Change le port dans .env, puis relance docker compose up -d.'],
      ['« PKIX path building failed » ou « certificate verify failed » pendant la construction', 'Proxy d\'entreprise qui inspecte le TLS : dépose son certificat (.crt) dans certs/ et définis HTTPS_PROXY, puis relance la construction.'],
      ['lab-jenkins redémarre en boucle (Restarting)', 'Lis la fin de son journal : docker compose logs jenkins | tail -30. Souvent : preparer.sh pas lancé, ou mémoire insuffisante pour Docker (donne-lui au moins 4 Go).'],
    ],
  },
  {
    id: 'ansible-connexion', titre: 'Ansible à la main : joindre les serveurs', durée: 5,
    but: 'Comprendre Ansible avant de l\'automatiser : se connecter aux serveurs depuis l\'agent.',
    texte: [
      'L\'agent Jenkins est aussi ton « nœud de contrôle » Ansible. On y entre avec l\'utilisateur jenkins, puis on va dans ~/infra : c\'est le dossier infra/ de ta machine.',
      'Ansible lit ansible.cfg : l\'inventaire de préproduction par défaut, l\'utilisateur deploy, et les empreintes de known_hosts. Avec StrictHostKeyChecking=yes, Ansible refuse tout serveur qui n\'y est pas : jamais de confiance aveugle.',
      'pong veut dire : connexion SSH réussie, et Python présent sur le serveur. Ansible n\'a rien besoin d\'autre : il est « sans agent ».',
    ],
    commandes: [
      { où: 'machine', code: 'docker compose exec -u jenkins agent bash' },
      { où: 'agent', code: 'cd ~/infra\nansible all -m ansible.builtin.ping\nansible-inventory --graph\nansible-inventory -i inventories/production --graph' },
    ],
    sortie: 'stg-web1 | SUCCESS => {\n    "ansible_facts": {\n        "discovered_interpreter_python": "/usr/bin/python3.13"\n    },\n    "changed": false,\n    "ping": "pong"\n}\n@all:\n  |--@ungrouped:\n  |--@web:\n  |  |--stg-web1\n  |--@lb:\n@all:\n  |--@ungrouped:\n  |--@web:\n  |  |--web1\n  |  |--web2\n  |--@lb:\n  |  |--lb1',
    ok: 'stg-web1 répond pong ; la production contient web1, web2 et lb1.',
    pièges: [
      ['UNREACHABLE … Host key verification failed', 'Tu as relancé preparer.sh --force sans recréer les serveurs : docker compose up -d --force-recreate.'],
      ['UNREACHABLE … Permission denied (publickey)', 'Même cause : les serveurs ont encore l\'ancienne clé. docker compose up -d --force-recreate.'],
      ['« Ansible is being run in a world writable directory … ignoring it as an ansible.cfg source »', 'Le dossier est ouvert à tous (souvent sous /mnt/c avec Windows) : export ANSIBLE_CONFIG=$PWD/ansible.cfg, ou déplace le lab dans ~/ sous WSL.'],
    ],
  },
  {
    id: 'ansible-playbook', titre: 'Ansible à la main : simuler, déployer, relancer', durée: 10,
    but: 'Lancer site.yml en préproduction, et voir l\'idempotence.',
    texte: [
      'site.yml applique trois rôles : commun (le message d\'accueil, htop), web (nginx, sa configuration, la page) et lb (le répartiteur, seulement en production). Les serveurs web sont traités un par un : serial: 1.',
      'Commence toujours par une simulation : --check ne modifie rien, --diff montre ce qui changerait. Sur un serveur neuf, la tâche « Nginx démarré » est sautée en simulation : nginx n\'y est pas encore vraiment installé. C\'est voulu, regarde le when dans roles/web/tasks/main.yml.',
      'Puis le vrai déploiement : 8 changements. Relance-le : changed=0. L\'état voulu est déjà là, Ansible ne touche à rien. C\'est l\'idempotence.',
    ],
    commandes: [
      { où: 'agent', code: 'ansible-playbook site.yml --check --diff\nansible-playbook site.yml\nansible-playbook site.yml' },
      { où: 'navigateur', code: 'http://localhost:8001' },
    ],
    sortie: '# 1. simulation (--check --diff)\nstg-web1                   : ok=8    changed=6    unreachable=0    failed=0    skipped=4    rescued=0    ignored=0\n# 2. déploiement\nstg-web1                   : ok=11   changed=8    unreachable=0    failed=0    skipped=1    rescued=0    ignored=0\n# 3. une 2e fois : rien à changer\nstg-web1                   : ok=10   changed=0    unreachable=0    failed=0    skipped=1    rescued=0    ignored=0',
    captures: [['site-staging.jpg', 'La préproduction, configurée par Ansible (http://localhost:8001).']],
    ok: 'changed=0 au deuxième lancement, et la page de préproduction s\'affiche avec le bandeau orange STAGING.',
  },
  {
    id: 'git', titre: 'Le dépôt Git', durée: 2,
    but: 'Créer le dépôt lab/infra dans Gitea et y pousser le dossier infra/.',
    texte: [
      'Le script crée l\'utilisateur lab dans Gitea, le dépôt public lab/infra (Jenkins le lit sans identifiant), puis pousse infra/ : le code Ansible, et le Jenkinsfile.',
      'Le mot de passe Gitea est rangé dans secrets/ par l\'aide « store » de git, jamais dans l\'URL du dépôt. Ensuite, git push marche dans infra/ comme dans n\'importe quel projet.',
    ],
    commandes: [
      { où: 'machine', code: 'bash scripts/init-gitea.sh' },
      { où: 'navigateur', code: 'http://localhost:3000/lab/infra' },
    ],
    sortie: '⏳ Attente de Gitea sur http://localhost:3000…\n✅ Utilisateur Gitea « lab » créé.\n✅ Dépôt lab/infra créé.\n✅ infra/ poussé sur http://localhost:3000/lab/infra\n   Gitea : utilisateur lab, mot de passe 61ab54a6f28af34396f3',
    captures: [['gitea-depot.jpg', 'Le dépôt lab/infra dans Gitea : le Jenkinsfile, site.yml, les rôles et les inventaires.']],
    ok: 'Le dépôt lab/infra s\'affiche dans Gitea, avec le Jenkinsfile à la racine.',
  },
  {
    id: 'jenkins', titre: 'Jenkins : ce que le code a créé', durée: 5,
    but: 'Se connecter, et retrouver dans Jenkins tout ce que décrit jenkins/casc.yaml.',
    texte: [
      'Connecte-toi avec admin et le mot de passe de secrets/admin_password. Aucun assistant d\'installation : Jenkins est déjà configuré par jenkins/casc.yaml (Configuration as Code).',
      'Manage Jenkins → Nodes : le contrôleur (Built-In Node) a 0 exécuteur, on n\'y construit jamais. L\'agent agent-ansible est en ligne, avec 2 exécuteurs et le label ansible.',
      'Manage Jenkins → Credentials : agent-ssh-key (Jenkins vers l\'agent), ansible-ssh-key (Ansible vers les serveurs) et ansible-vault-pass (le mot de passe de Vault). Leurs valeurs viennent des secrets Docker, jamais de casc.yaml.',
      'Le journal de l\'agent (Nodes → agent-ansible → Log) montre que sa clé d\'hôte est épinglée : Jenkins refuserait un autre serveur à cette adresse.',
    ],
    commandes: [
      { où: 'machine', code: 'cat secrets/admin_password' },
      { où: 'navigateur', code: 'http://localhost:8080' },
    ],
    sortie: '[12/13/26 09:08:13] [SSH] Opening SSH connection to agent:22.\nSearching for agent in /var/jenkins_home/.ssh/known_hosts\nSearching for agent:22 in /var/jenkins_home/.ssh/known_hosts\n[12/13/26 09:08:13] [SSH] SSH host key matches key in Known Hosts file. Connection will be allowed.\n[12/13/26 09:08:13] [SSH] Authentication successful.\n…\nAgent successfully connected and online',
    captures: [['jenkins-tableau.jpg', 'Le tableau de bord : le message défini dans casc.yaml, et agent-ansible dans Build Executor Status.']],
    ok: 'agent-ansible est en ligne (0/2 exécuteurs occupés) et les 3 credentials existent.',
    pièges: [['agent-ansible hors ligne : « The SSH key for this host is not currently trusted »', 'La clé d\'hôte de l\'agent ne correspond plus (preparer.sh --force) : docker compose up -d --force-recreate jenkins agent.']],
  },
  {
    id: 'job', titre: 'Créer le job du pipeline', durée: 5,
    but: 'Créer le job « infra » qui lit le Jenkinsfile du dépôt.',
    texte: [
      'New Item → nom infra → Pipeline → OK. Dans la section Pipeline : Definition « Pipeline script from SCM », SCM « Git ».',
      'Repository URL : http://gitea:3000/lab/infra.git. C\'est gitea et pas localhost : Jenkins tourne dans un conteneur, et il joint Gitea par son nom de service Docker. Credentials : none, le dépôt est public.',
      'Branch Specifier : remplace */master par */main. Script Path : Jenkinsfile. Puis Save.',
      'Pourquoi ce job n\'est-il pas dans casc.yaml ? Recréé par du code à chaque démarrage, il perdrait les paramètres et le déclencheur que le Jenkinsfile lui donne. Créé ici, il les garde.',
    ],
    commandes: [{ où: 'navigateur', code: 'New Item → infra → Pipeline → OK\nDefinition : Pipeline script from SCM\nSCM : Git\nRepository URL : http://gitea:3000/lab/infra.git\nBranch Specifier : */main\nScript Path : Jenkinsfile' }],
    captures: [['jenkins-job-scm.jpg', 'Pipeline script from SCM, le dépôt Git du lab, sans identifiant.'], ['jenkins-job-scm-2.jpg', 'La branche */main et le chemin du Jenkinsfile.']],
    ok: 'Le job infra existe ; sa page propose « Build Now ».',
    pièges: [
      ['« Couldn\'t find any revision to build »', 'La branche est restée */master : mets */main.'],
      ['« repository … not found »', 'L\'étape 5 n\'a pas été faite, ou l\'URL contient localhost au lieu de gitea.'],
    ],
  },
  {
    id: 'premier-pipeline', titre: 'Premier pipeline, jusqu\'à la production', durée: 10,
    but: 'Lancer le pipeline : qualité, préproduction, validation humaine, production.',
    texte: [
      'Clique Build Now. Ce premier build lit le Jenkinsfile : le paramètre VERSION et le déclencheur Git apparaîtront ensuite dans le job.',
      'Qualité : ansible-lint (profil production) et la syntaxe. Staging : la simulation, le déploiement, puis un test de fumée qui vérifie la version servie par stg-web1.',
      'Puis le pipeline s\'arrête sur « Déployer en production ? ». Pendant cette attente, aucun exécuteur n\'est occupé : agent none en haut du Jenkinsfile, un agent par stage.',
      'Clique Déployer : la production est mise à jour un serveur web à la fois, puis un test de fumée passe 4 fois par le répartiteur. La version affichée est 1.0. suivi du numéro du build.',
      'Regarde les changed : en préproduction, un seul (changed=1), car tu l\'as déjà déployée à la main à l\'étape 4 et seule la version change. En production, tout est neuf : changed=8 sur web1 et web2.',
    ],
    commandes: [{ où: 'navigateur', code: 'Job infra → Build Now → Stages → Déployer\nhttp://localhost:8000' }],
    sortie: 'Started by user Admin du lab\nObtained Jenkinsfile from git http://gitea:3000/lab/infra.git\nRunning on agent-ansible in /home/jenkins/agent/workspace/infra\nansible-lint : aucun problème (profil production)\n# Staging : la simulation montre ce qui va changer…\n-    <p>Version 1.0.0</p>\n+    <p>Version 1.0.1</p>\nstg-web1                   : ok=9    changed=1    unreachable=0    failed=0    skipped=2    rescued=0    ignored=0\n# … puis le déploiement et le test de fumée\nstg-web1                   : ok=10   changed=1    unreachable=0    failed=0    skipped=1    rescued=0    ignored=0\n+ grep -F Version 1.0.1\n    <p>Version 1.0.1</p>\nDéployer en production ?\nDéployer or Abort\nApproved by Admin du lab\nValidé : version 1.0.1 vers la production\nlb1                        : ok=8    changed=6    unreachable=0    failed=0    skipped=0    rescued=0    ignored=0\nweb1                       : ok=11   changed=8    unreachable=0    failed=0    skipped=1    rescued=0    ignored=0\nweb2                       : ok=11   changed=8    unreachable=0    failed=0    skipped=1    rescued=0    ignored=0\nSite en version 1.0.1 : http://localhost:8000 (production), http://localhost:8001 (staging)\nFinished: SUCCESS',
    noteSortie: 'Extrait de la vraie console, sans les horodatages ; les lignes # sont des repères ajoutés ici.',
    captures: [
      ['jenkins-attente-validation.jpg', 'Le pipeline attend la validation : Déployer ou Abort.'],
      ['jenkins-pipeline-vert.jpg', 'Après la validation : tous les stages sont verts.'],
      ['jenkins-console-ansible.jpg', 'La console : les couleurs d\'Ansible (ok en vert, changed en jaune), grâce au plugin AnsiColor.'],
      ['site-production.jpg', 'La production (http://localhost:8000), servie tour à tour par web1 et web2.'],
    ],
    ok: 'Finished: SUCCESS, et http://localhost:8000 affiche la boutique avec le bandeau vert PRODUCTION. Recharge : web1 et web2 répondent à tour de rôle.',
    pièges: [['« Waiting for next available executor on ‘ansible’ »', 'L\'agent est hors ligne : voir l\'étape 6. Le build démarrera seul quand l\'agent reviendra.']],
  },
  {
    id: 'cycle', titre: 'Le cycle complet : git push, Jenkins, Ansible', durée: 10,
    but: 'Modifier le site dans Git, et laisser le pipeline faire le reste.',
    texte: [
      'Le Jenkinsfile déclare triggers { pollSCM(\'H/2 * * * *\') } : Jenkins regarde Git toutes les 2 minutes, et lance un build s\'il y a un nouveau commit. En entreprise, on préfère un webhook, où Git prévient Jenkins tout de suite.',
      'Dans la simulation du stage Staging, --diff montre exactement la ligne qui change.',
    ],
    commandes: [{ où: 'infra', code: 'sed -i \'s|<h1>{{ site_titre }}</h1>|<h1>{{ site_titre }} 🚀</h1>|\' roles/web/templates/index.html.j2\ngit commit -am "Ajoute une fusée au titre"\ngit push' }],
    sortie: 'Started by an SCM change\n…\nTASK [web : Page d\'accueil] ****\n-    <h1>Boutique du lab</h1>\n-    <p>Version 1.0.1</p>\n+    <h1>Boutique du lab 🚀</h1>\n+    <p>Version 1.0.2</p>\nchanged: [stg-web1]',
    noteSortie: 'Le journal « Git Polling Log » du job montre « Changes found » au passage qui a vu ton commit.',
    ok: 'Un build « Started by an SCM change » démarre dans les 2 minutes ; après la validation, la fusée est en production.',
    pièges: [['Aucun build ne démarre', 'Le déclencheur n\'existe qu\'après un premier build : lance une fois Build Now. Vérifie aussi que le push a réussi (git log origin/main).']],
  },
  {
    id: 'sonde', titre: 'Déployer sans coupure', durée: 5,
    but: 'Vérifier que le site reste en ligne pendant un déploiement en production.',
    texte: [
      'La sonde interroge la production 5 fois par seconde et affiche quel serveur a répondu. Lance-la dans un second terminal, puis un build avec Build with Parameters, une VERSION au choix, et Déployer.',
      'Pourquoi aucune requête n\'échoue : serial: 1 met à jour un serveur à la fois, nginx est rechargé (reloaded) sans couper les connexions, et le contrôle de santé attend que le serveur réponde avant de passer au suivant. Pendant ce temps, le répartiteur envoie les requêtes à l\'autre serveur.',
      'Dans la console, « PLAY [Serveurs web] » apparaît une fois par serveur : c\'est serial à l\'œuvre.',
    ],
    commandes: [
      { où: 'machine', code: 'bash scripts/sonde.sh' },
      { où: 'navigateur', code: 'Job infra → Build with Parameters → VERSION = 2.0.0 → Build → Déployer' },
    ],
    sortie: 'web1 web2 web1 web2 web1 web2 web1 web2 web1 web2 web1 web2 …\nBilan : 250 réussies, 0 en échec',
    noteSortie: 'Arrête la sonde avec Ctrl+C pour afficher le bilan.',
    ok: '0 en échec pendant tout le déploiement.',
  },
  {
    id: 'casser', titre: 'Casser exprès : une configuration invalide', durée: 10,
    but: 'Voir validate bloquer une configuration nginx cassée avant qu\'elle n\'atteigne un serveur.',
    texte: [
      'On retire un point-virgule dans la configuration de nginx, puis on pousse. La simulation passe : en --check, le fichier n\'est pas écrit, donc pas validé.',
      'Le vrai déploiement en staging s\'arrête : validate: nginx -t -c %s teste le nouveau fichier avant de remplacer l\'ancien. Rien n\'est remplacé (changed=0), nginx continue avec l\'ancienne configuration, et le pipeline s\'arrête avant la validation : la production n\'est jamais touchée.',
      'Attends que ce build échoue (2 à 3 minutes après le push), puis annule le commit avec git revert : le pipeline repasse au vert. Si tu annules trop tôt, Jenkins voit les deux commits d\'un coup et tu ne vois pas l\'échec.',
    ],
    commandes: [
      { où: 'infra', code: 'sed -i \'s/worker_connections 512;/worker_connections 512/\' roles/web/templates/nginx.conf.j2\ngit commit -am "Réglage de nginx (avec une erreur)"\ngit push' },
      { où: 'infra', code: 'git revert --no-edit HEAD\ngit push' },
    ],
    sortie: 'TASK [web : Configuration de nginx] ****\n[ERROR]: Task failed: Module failed: failed to validate\nfatal: [stg-web1]: FAILED! => {"changed": false, "exit_status": 1, "msg": "failed to validate", "stderr": "… [emerg] … unexpected \\"}\\" in …/.source.conf:8 …"}\nstg-web1                   : ok=6    changed=0    unreachable=0    failed=1    skipped=0    rescued=0    ignored=0\nStage "Validation" skipped due to earlier failure(s)\nStage "Production" skipped due to earlier failure(s)\nÉchec : lis la console à partir de la première erreur (en rouge).\nFinished: FAILURE',
    captures: [['jenkins-echec-validate.jpg', 'Le stage Staging en échec : nginx refuse la configuration, la suite est ignorée.']],
    ok: 'Le build échoue au stage Staging, mais http://localhost:8001 répond toujours. Après le revert, le build suivant est vert.',
  },
  {
    id: 'derive', titre: 'La dérive : une modification à la main', durée: 10,
    but: 'Détecter un serveur modifié en dehors d\'Ansible.',
    texte: [
      'Quelqu\'un modifie la page de web2 directement sur le serveur. Une simulation sur la production le révèle : seul web2 a changé.',
      'Pourquoi -e app_version= ? Le pipeline donne la version au moment du déploiement ; elle n\'est pas écrite dans Git. Sans elle, Ansible comparerait avec la version par défaut, et tous les serveurs sembleraient différents. Mets la version affichée par le site : 1.0.5 si tu as suivi le guide sans lancer d\'autre build.',
      'Pour corriger, relance simplement le pipeline : Ansible remet la page attendue. Et si la modification était voulue, elle doit passer par le dépôt.',
    ],
    commandes: [
      { où: 'machine', code: 'docker compose exec web2 sed -i \'s/Boutique du lab/Boutique modifiée à la main/\' /var/www/site/index.html' },
      { où: 'agent', code: 'ansible-playbook -i inventories/production site.yml --check --diff -e app_version=1.0.5' },
    ],
    sortie: 'TASK [web : Page d\'accueil] ****\n-  <title>Boutique modifiée à la main — production</title>\n+  <title>Boutique du lab — production</title>\n…\n-    <h1>Boutique modifiée à la main 🚀</h1>\n+    <h1>Boutique du lab 🚀</h1>\nchanged: [web2]\n…\nlb1                        : ok=7    changed=0    unreachable=0    failed=0    skipped=0    rescued=0    ignored=0\nweb1                       : ok=9    changed=0    unreachable=0    failed=0    skipped=2    rescued=0    ignored=0\nweb2                       : ok=9    changed=1    unreachable=0    failed=0    skipped=2    rescued=0    ignored=0',
    ok: 'Seul web2 a changed=1.',
  },
  {
    id: 'vault', titre: 'Un secret avec Vault', durée: 10,
    but: 'Ajouter un jeton d\'API chiffré, que le pipeline utilise sans jamais l\'afficher.',
    texte: [
      'ansible-vault encrypt_string chiffre une seule valeur. Le résultat (api_token: !vault …) peut aller dans Git : sans le mot de passe de Vault, il est illisible.',
      'Dans le pipeline, le mot de passe de Vault vient du credential ansible-vault-pass (--vault-password-file). La tâche qui écrit le jeton sur les serveurs a no_log: true : rien ne sort dans la console, même avec -v ou --diff.',
    ],
    commandes: [
      { où: 'machine', code: 'docker compose exec -T -u jenkins agent ansible-vault encrypt_string \\\n  --vault-password-file /home/jenkins/.vault_pass \'jeton-de-demo-42\' --name api_token \\\n  > infra/group_vars/all/vault.yml' },
      { où: 'infra', code: 'git add group_vars/all/vault.yml\ngit commit -m "Jeton d\'API chiffré avec Vault"\ngit push' },
    ],
    sortie: 'api_token: !vault |\n          $ANSIBLE_VAULT;1.1;AES256\n          36383461306365646465386330383930343231333936663836616130353830393136356431653530\n          …\n# après le pipeline, sur http://localhost:8000 :\nJeton d\'API : configuré, 16 caractères',
    ok: 'Le site affiche « Jeton d\'API : configuré, 16 caractères », et la console Jenkins ne contient jamais jeton-de-demo-42.',
    pièges: [['« Decryption failed (no vault secrets were found that could decrypt) »', 'Le fichier a été chiffré avec un autre mot de passe (preparer.sh --force relancé entre-temps) : chiffre-le de nouveau avec la commande ci-dessus.']],
  },
  {
    id: 'fin', titre: 'Arrêter, reprendre, recommencer', durée: 2,
    but: 'Gérer le lab au quotidien.',
    texte: [
      'Après un redémarrage de ta machine, les conteneurs repartent seuls (restart: unless-stopped), et nginx repart avec les serveurs. Un build qui attendait une validation depuis plus d\'une heure est annulé par son timeout.',
      'down -v supprime aussi les volumes : tout Jenkins et tout Gitea. Le dossier secrets/ et ton dossier infra/ restent sur ta machine.',
    ],
    commandes: [
      { où: 'machine', code: '# pause et reprise : rien n\'est perdu\ndocker compose stop\ndocker compose start' },
      { où: 'machine', code: '# tout recommencer à zéro\ndocker compose down -v\nbash preparer.sh --force\ndocker compose up -d --build' },
    ],
    ok: 'Tu sais remettre le lab à zéro pour recommencer les exercices.',
  },
]

export const DÉPANNAGE = [
  ['« port is already allocated » au démarrage', 'Un autre programme utilise le port : change-le dans .env (JENKINS_PORT, GITEA_PORT, PROD_PORT, STAGING_PORT), puis docker compose up -d.'],
  ['« PKIX path building failed » ou « certificate verify failed » pendant la construction', 'Proxy d\'entreprise : mets le certificat de son autorité (.crt, format PEM) dans certs/, définis HTTPS_PROXY, puis docker compose build.'],
  ['Le build Jenkins reste « Waiting for next available executor on ‘ansible’ »', 'L\'agent est hors ligne : Manage Jenkins → Nodes → agent-ansible → Log. Si la clé n\'est pas reconnue : docker compose up -d --force-recreate jenkins agent.'],
  ['Ansible : UNREACHABLE (Host key verification failed ou Permission denied)', 'Les serveurs n\'ont pas les clés du dernier preparer.sh : docker compose up -d --force-recreate.'],
  ['« Ansible is being run in a world writable directory »', 'Dossier ouvert à tous (Windows, /mnt/c) : export ANSIBLE_CONFIG=$PWD/ansible.cfg, ou travaille dans ~/ sous WSL.'],
  ['« Couldn\'t find any revision to build »', 'Le job vise */master : mets */main dans Branch Specifier.'],
  ['Le site de production ou de préproduction ne répond plus', 'Relance le pipeline (ou ansible-playbook à la main) : Ansible remet nginx et la configuration en place.'],
  ['Une étape échoue et tu ne sais pas pourquoi', 'Lis la console à partir de la première ligne rouge. En Ansible, la ligne fatal: […] donne le serveur et le message.'],
]

export const ALLER_PLUS_LOIN = [
  ['Changer la couleur de la production', 'Modifie env_couleur dans inventories/production/group_vars/all.yml, pousse, et suis le pipeline jusqu\'à la production.'],
  ['Réserver la validation à un utilisateur', 'Ajoute submitter \'admin\' dans le bloc input du Jenkinsfile : personne d\'autre ne pourra cliquer sur Déployer.'],
  ['Un troisième serveur web', 'Ajoute un service web3 (copie de web2) dans docker-compose.yml, crée sa clé d\'hôte et son empreinte comme dans preparer.sh, ajoute web3 au groupe web de l\'inventaire de production, puis pousse. Le répartiteur le prend tout seul : sa configuration est générée depuis groups[\'web\'].'],
  ['Relier les formations', 'La vidéo Learning Ansible montre ces situations de production en détail, et le module 10 de Learning Jenkins pilote Ansible depuis un pipeline.'],
]

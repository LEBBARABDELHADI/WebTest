// Vidéo complète de « Jenkins Basics » (voix off en français, écrans Jenkins en anglais comme dans la réalité) :
// les neuf leçons expliquées pour être comprises, puis cinq situations de production (alerte, diagnostic,
// correction, prévention). SIMULATION : écrans reconstitués ; les sorties des leçons reprennent celles du labo
// réel du cours (Jenkins 2.580.2 LTS), celles des incidents sont des reconstitutions réalistes.
import { stg, run, diapo, question, alerte, chap } from './aides.js'

const COMPOSE = `services:
  jenkins:
    image: jenkins/jenkins:2.580.2-lts-jdk21
    container_name: jenkins
    ports:
      - "8080:8080"
      - "50000:50000"
    volumes:
      - jenkins_home:/var/jenkins_home
volumes:
  jenkins_home:`

const HELLO = `pipeline {
    agent any
    stages {
        stage('Build') {
            steps { sh 'echo "app version 1.0.\${BUILD_NUMBER}" > version.txt' }
        }
        stage('Test') {
            steps { sh 'test -s version.txt && echo "tests passed"' }
        }
        stage('Package') {
            steps { archiveArtifacts artifacts: 'version.txt' }
        }
    }
}`

const CASSÉ = `pipeline {
    agent any
    stages {
        stage('Build') {
            steps { sh 'echo "app version 1.0.\${BUILD_NUMBER}" > version.txt' }
        }
        stage('Test') {
            steps { sh 'test -s release-notes.txt && echo "tests passed"' }
        }
        stage('Package') {
            steps { archiveArtifacts artifacts: 'version.txt' }
        }
    }
    post {
        success { echo 'Pipeline finished: the artifact is archived.' }
        failure { echo 'Pipeline failed: read the console output.' }
    }
}`

const TESTS = `pipeline {
    agent any
    stages {
        stage('Test') {
            steps { sh './run-tests.sh --junit reports/' }
            post {
                always { junit 'reports/*.xml' }
            }
        }
        stage('Package') {
            steps {
                sh 'echo "inventory 1.0.\${BUILD_NUMBER}" > inventory-1.0.\${BUILD_NUMBER}.txt'
                archiveArtifacts artifacts: 'inventory-*.txt', fingerprint: true
            }
        }
    }
}`

const SECRET = `pipeline {
    agent any
    stages {
        stage('Call the API') {
            steps {
                withCredentials([string(credentialsId: 'report-api-token',
                                        variable: 'API_TOKEN')]) {
                    sh 'test -n "$API_TOKEN" && echo "token received"'
                    sh 'echo "Token: $API_TOKEN"'
                }
            }
        }
    }
}`

const MENU = ['+ New Item', 'Build History', 'Manage Jenkins', 'My Views']
const TABLEAU = [{ statut: 'ok', météo: '☀️', nom: 'hello-jenkins', dernier: 'Success · #3 · 2 min' }, { statut: 'ko', météo: '⛅', nom: 'hello-pipeline', dernier: 'Failure · #2 · 5 min' }, { statut: 'unstable', météo: '🌦️', nom: 'basics-tests', dernier: 'Unstable · #1 · 1 h' }]

// ====================================================================================================
const intro = [
  { chapitre: 'Bienvenue : ce que tu vas comprendre', notes: { titre: 'Jenkins Basics — la vidéo complète', icône: '🎬' }, dit: 'Bienvenue dans la vidéo complète de Jenkins Basics. Tu vas comprendre ce que fait Jenkins, l\'installer, et écrire tes premiers pipelines.' },
  { point: '1. À quoi sert Jenkins : CI/CD, contrôleur, agents', d: 700 },
  { point: '2. Installer Jenkins avec Docker', d: 700 },
  { point: '3. Le tableau de bord, un job Freestyle, un pipeline', d: 700 },
  { point: '4. Git, tests, artefacts et secrets', d: 700 },
  { point: '🚨 5 situations réelles de production', dit: 'Et surtout, à la fin : cinq situations réelles de production. Ce qui casse vraiment, comment on le diagnostique, et comment on le répare.' },
  { point: '🤔 Des questions pour vérifier que tu as compris', dit: 'De temps en temps, je te pose une question. Tu as quelques secondes pour réfléchir avant la réponse.' },
]

const l1 = [
  ...chap('1 · Le problème que Jenkins résout', diapo('Le problème : une équipe sans intégration continue', '😬', 'Commençons par le problème que Jenkins résout. Imagine une équipe de cinq développeurs, sans intégration continue.', [
    ['Chacun compile et teste sur son propre poste', 'Chacun compile et teste sur son poste, avec ses propres versions d\'outils.'],
    ['« Ça marche chez moi »… mais pas chez le voisin', 'Résultat : ça marche chez moi, mais pas chez le voisin.'],
    ['Le travail de tous est assemblé à la fin : bugs découverts trop tard', 'On assemble le travail de tout le monde à la fin, et les bugs apparaissent trop tard, souvent la veille d\'une livraison.'],
    ['La mise en production est manuelle, stressante… donc rare', 'Et la mise en production est manuelle, stressante, donc rare.'],
  ])),
  { schéma: { titre: 'Avec Jenkins : la même boucle à chaque push', boîtes: [{ id: 'dev', texte: 'Développeur', sous: 'git push' }, { id: 'git', texte: 'Git', sous: 'le code' }, { id: 'jenkins', texte: 'Jenkins', sous: 'voit le changement' }, { id: 'build', texte: 'Build', sous: 'compile' }, { id: 'test', texte: 'Tests', sous: 'vérifie' }, { id: 'livre', texte: 'Livrable', sous: 'archivé ou déployé' }] }, dit: 'Avec Jenkins, chaque modification déclenche la même boucle, automatiquement.' },
  { actif: ['dev', 'git'], dit: 'Le développeur pousse son code dans Git.' },
  { actif: 'jenkins', dit: 'Jenkins voit le changement…' },
  { actif: ['build', 'test'], marque: { build: 'cours' }, dit: '… compile le projet et lance les tests, sur une machine propre, toujours de la même façon.' },
  { actif: 'livre', marque: { build: 'ok', test: 'ok', livre: 'ok' }, dit: 'Si tout est vert, il produit le livrable. Si quelque chose casse, l\'équipe le sait en quelques minutes, pas en quelques semaines.' },
  ...diapo('CI, livraison continue, déploiement continu', '🔁', 'Trois expressions reviennent sans cesse. Prends le temps de bien les distinguer.', [
    ['CI, intégration continue : chaque push est compilé et testé', 'L\'intégration continue, la CI : chaque push est compilé et testé automatiquement.'],
    ['Livraison continue : le livrable est toujours prêt, la prod se fait sur un clic', 'La livraison continue : le livrable est toujours prêt à partir. La mise en production se fait sur décision humaine, en un clic.'],
    ['Déploiement continu : tout ce qui passe les tests part en prod, sans clic', 'Le déploiement continu : tout ce qui passe les tests part en production sans aucun clic. Il faut une grande confiance dans ses tests.'],
  ]),
  { schéma: { titre: 'Comment Jenkins est organisé', boîtes: [{ id: 'ctl', texte: 'Contrôleur', sous: 'interface, jobs, planning' }, { id: 'file', texte: 'File d\'attente', sous: 'builds qui attendent' }, { id: 'ag1', texte: 'Agent Linux', sous: '2 exécuteurs' }, { id: 'ag2', texte: 'Agent Docker', sous: '4 exécuteurs' }] }, dit: 'Maintenant, comment Jenkins est organisé. Pense à un restaurant.' },
  { actif: 'ctl', dit: 'Le contrôleur, c\'est le chef : il prend les commandes, affiche l\'interface, garde la configuration et décide qui fait quoi.' },
  { actif: 'file', dit: 'Les builds qui attendent une place vont dans la file d\'attente.' },
  { actif: ['ag1', 'ag2'], dit: 'Les agents sont les cuisiniers : les machines qui exécutent vraiment les builds. Un exécuteur, c\'est un poste de travail qui fait un build à la fois.' },
  { actif: 'ctl', marque: { ctl: 'alerte' }, dit: 'En production, on ne fait pas cuisiner le chef : les builds tournent sur les agents, jamais sur le contrôleur. Sinon, un build gourmand peut faire tomber tout Jenkins.' },
  ...diapo('Le vocabulaire de Jenkins', '📖', 'Enfin, cinq mots à connaître par cœur.', [
    ['Job : ce qu\'il faut faire (la recette)', 'Un job, c\'est la recette : ce qu\'il faut faire.'],
    ['Build : une exécution du job, avec un numéro, un log et un résultat', 'Un build, c\'est une exécution de cette recette, avec un numéro, un journal et un résultat.'],
    ['Pipeline : un job écrit en code, dans un Jenkinsfile', 'Un pipeline, c\'est un job écrit sous forme de code, dans un fichier Jenkinsfile.'],
    ['Workspace : le dossier de travail du build, sur l\'agent', 'Le workspace, c\'est le dossier de travail du build, sur l\'agent.'],
    ['Plugin : ajoute une fonction (Git, Docker, JUnit…)', 'Et les plugins ajoutent des fonctions : Git, Docker, les rapports de tests.'],
  ]),
  ...question('Le build n°42 de ton job a échoué. Qu\'est-ce que « le build n°42 » ?', ['La configuration du job', 'Une exécution du job, avec son log et son résultat', 'La machine qui a exécuté le job'], 1, 'chaque exécution d\'un job est un build, numéroté, avec son propre journal et son résultat.'),
]

const l2 = [
  { chapitre: '2 · Installer Jenkins avec Docker', fichier: { nom: 'docker-compose.yml', code: COMPOSE }, dit: 'Leçon deux : installer Jenkins. Le plus simple est Docker Compose : un seul fichier décrit tout.' },
  { lignes: [3], dit: 'Ligne trois : l\'image officielle, avec une version précise, une LTS. En production, on fixe toujours la version. Jamais latest : sinon, un simple redémarrage peut te changer de version sans prévenir.' },
  { lignes: [6, 7], dit: 'Le port 8080, c\'est l\'interface web. Le port 50000 sert aux agents qui se connectent au contrôleur.' },
  { lignes: [9, 11], dit: 'Et la ligne la plus importante : le volume jenkins home. Tout Jenkins vit dans ce dossier : les jobs, l\'historique, les plugins, les secrets. Si tu perds ce volume, tu perds tout. C\'est lui qu\'on sauvegarde.' },
  { terminal: { titre: 'Démarrer Jenkins' }, dit: 'Une seule commande démarre Jenkins.' },
  { tape: 'docker compose up -d' },
  { sortie: ['[+] up 3/3', ' ✔ Network jenkins-lab_default     Created   0.0s', ' ✔ Volume jenkins-lab_jenkins_home Created   0.0s', ' ✔ Container jenkins               Started   0.2s'] },
  { tape: 'docker compose exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword', dit: 'Au premier démarrage, Jenkins écrit un mot de passe d\'administration dans son dossier. On le lit…' },
  { sortie: ['858c5f7b0369476184253f9bd2c7700a'] },
  { popup: { type: 'paramètres', titre: 'Unlock Jenkins', lignes: ['Administrator password', '858c5f7b0369476184253f9bd2c7700a'], boutons: ['Continue'], clic: 0 }, dit: '… et on le colle sur localhost, port 8080, pour déverrouiller Jenkins.' },
  { popup: { type: 'paramètres', titre: 'Customize Jenkins', lignes: ['Install suggested plugins', 'Select plugins to install'], boutons: ['Install suggested plugins'], clic: 0 }, dit: 'Ensuite, on installe les plugins suggérés : Git, Pipeline, les identifiants, les rapports de tests.' },
  { popup: { type: 'paramètres', titre: 'Create First Admin User', lignes: ['Username: admin', 'Password: ••••••••', 'Full name: Lab Admin'], boutons: ['Save and Continue'], clic: 0 }, dit: 'On crée un vrai compte administrateur. Le mot de passe initial ne sert qu\'une seule fois.' },
  { popup: { type: 'rapport', titre: 'Jenkins is ready!', lignes: ['Jenkins URL: http://localhost:8080/', 'Your Jenkins setup is complete.'] }, dit: 'Et voilà : ton propre Jenkins est prêt.' },
  ...question('Tu fais « docker compose down » puis « up -d ». Que deviennent tes jobs ?', ['Ils sont perdus', 'Ils sont toujours là, grâce au volume jenkins_home', 'Ils sont restaurés depuis Docker Hub'], 1, 'le conteneur est jetable, les données vivent dans le volume. Seul « down -v » supprimerait le volume, et là, tout serait perdu.'),
]

const l3 = [
  { chapitre: '3 · Se repérer dans Jenkins', tableau: { titre: 'Dashboard', menu: MENU, lignes: TABLEAU, file: 'empty', exécuteurs: '2 idle' }, dit: 'Leçon trois : se repérer. Le tableau de bord liste tes jobs.' },
  { surligne: 0, dit: 'La première icône, c\'est le résultat du dernier build : vert, réussi.' },
  { surligne: 1, dit: 'Rouge : le dernier build a échoué. La météo résume les builds récents : un ciel nuageux veut dire que plusieurs ont échoué dernièrement.' },
  { surligne: 2, dit: 'Jaune, instable : le build est allé au bout, mais des tests ont échoué.' },
  { surligne: 'm0', dit: 'New Item crée un nouveau job ou un pipeline.' },
  { surligne: 'm2', dit: 'Manage Jenkins regroupe l\'administration : plugins, agents, identifiants, sécurité.' },
  { popup: { type: 'rapport', titre: 'Manage Jenkins', lignes: ['System Configuration: System, Tools, Plugins, Nodes', 'Security: Security, Credentials, Users', 'Status Information: System Information, System Log'] }, dit: 'Retiens trois zones : la configuration système, la sécurité, et les informations d\'état avec les journaux.' },
  { tableau: { titre: 'Queue and executors', menu: MENU, lignes: TABLEAU, file: '1 waiting', exécuteurs: '1 busy, 1 idle' }, dit: 'En bas, deux indicateurs précieux : la file d\'attente des builds, et l\'état des exécuteurs, occupés ou libres. Quand un build ne démarre pas, c\'est ici qu\'on regarde en premier.' },
]

const l4 = [
  { chapitre: '4 · Ton premier job (Freestyle)', popup: { type: 'paramètres', titre: 'New Item', lignes: ['Item name: hello-jenkins', '◉ Freestyle project', '○ Pipeline'], boutons: ['OK'], clic: 0 }, dit: 'Leçon quatre : ton premier job. New Item, un nom sans espaces, Freestyle project.' },
  { fichier: { nom: 'hello-jenkins → Configure → Build Steps → Execute shell', langage: 'bash', code: 'echo "Hello from Jenkins!"\necho "Job: $JOB_NAME - build #$BUILD_NUMBER"\necho "Node: $NODE_NAME - workspace: $WORKSPACE"\njava -version\ndate -u +%Y-%m-%dT%H:%M:%SZ > build-info.txt\necho "Build $BUILD_NUMBER of $JOB_NAME" >> build-info.txt' }, dit: 'Une seule étape : un script shell.' },
  { lignes: [2, 3], dit: 'Jenkins donne au script des variables toutes prêtes : le nom du job, le numéro du build, la machine, le dossier de travail.' },
  { scène: { outil: 'jenkins', titre: 'hello-jenkins #1', stages: ['Execute shell'] }, dit: 'On clique sur Build Now. Le build reçoit le numéro un et sa propre console.' },
  ...run('Execute shell', ['Started by user Lab Admin', 'Running as SYSTEM', 'Building in workspace /var/jenkins_home/workspace/hello-jenkins', '[hello-jenkins] $ /bin/sh -xe /tmp/jenkins9533770793498756700.sh', '+ echo Hello from Jenkins!', 'Hello from Jenkins!', '+ echo Job: hello-jenkins - build #1', 'Job: hello-jenkins - build #1', '+ java -version', 'openjdk version "21.0.13" 2026-10-20 LTS', '+ date -u +%Y-%m-%dT%H:%M:%SZ', '+ echo Build 1 of hello-jenkins']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS', dit: 'Comment lire une console : les lignes qui commencent par un plus sont les commandes. Les autres sont ce qu\'elles ont affiché.' },
  { terminal: { titre: 'Le workspace du job' }, dit: 'Le fichier écrit par le job reste dans son workspace, sur la machine qui a fait le build.' },
  { tape: 'docker compose exec jenkins cat /var/jenkins_home/workspace/hello-jenkins/build-info.txt' },
  { sortie: ['2026-11-17T10:05:30Z', 'Build 1 of hello-jenkins'] },
  { scène: { outil: 'jenkins', titre: 'basics-freestyle-fail #1', stages: ['Execute shell'] }, dit: 'Et si une commande échoue ? Jenkins lance le script avec sh tiret x e : x affiche chaque commande, e arrête tout à la première erreur.' },
  ...run('Execute shell', ['+ echo Hello from basics-freestyle-fail', 'Hello from basics-freestyle-fail', '+ ls missing-file.txt', 'ls: cannot access \'missing-file.txt\': No such file or directory', 'Build step \'Execute shell\' marked build as failure'], { ok: false }),
  { log: ['Finished: FAILURE'], statut: 'FAILURE', dit: 'Le build s\'arrête sur la ligne fautive, et le message d\'erreur est juste au-dessus. Lis toujours une console d\'échec en partant de cette première erreur.' },
]

const l5 = [
  { chapitre: '5 · Ton premier pipeline', fichier: { nom: 'hello-pipeline → Pipeline script', code: HELLO }, dit: 'Leçon cinq : le pipeline. C\'est la façon moderne d\'utiliser Jenkins : le job est écrit en code.' },
  { lignes: [1], dit: 'Le bloc pipeline entoure tout : c\'est la syntaxe déclarative.' },
  { lignes: [2], dit: 'agent any : où le pipeline s\'exécute. Ici, sur n\'importe quel exécuteur libre.' },
  { lignes: [3, 13], dit: 'stages contient les étapes du pipeline, dans l\'ordre.' },
  { lignes: [4, 5, 6], dit: 'Chaque stage a un nom, et un bloc steps avec les commandes à lancer. Le nom du stage, c\'est ce que tu verras dans le dessin du pipeline.' },
  { lignes: [10, 11, 12], dit: 'Le dernier stage archive le fichier produit : c\'est l\'artefact, le livrable du build.' },
  { scène: { outil: 'jenkins', titre: 'hello-pipeline #1', stages: ['Build', 'Test', 'Package'] }, dit: 'Build Now. Les stages s\'enchaînent dans l\'ordre, et la vue Stages dessine chacun d\'eux.' },
  { log: ['Started by user Lab Admin', '[Pipeline] Start of Pipeline', '[Pipeline] node', 'Running on Jenkins in /var/jenkins_home/workspace/hello-pipeline'] },
  ...run('Build', stg('Build', ['[Pipeline] sh', '+ echo app version 1.0.1'])),
  ...run('Test', stg('Test', ['[Pipeline] sh', '+ test -s version.txt', '+ echo tests passed', 'tests passed'])),
  ...run('Package', stg('Package', ['[Pipeline] archiveArtifacts', 'Archiving artifacts', 'Recording fingerprints'])),
  { artefact: 'version.txt', log: ['[Pipeline] End of Pipeline', 'Finished: SUCCESS'], statut: 'SUCCESS', dit: 'Trois stages verts, et version point t x t est archivé.' },
  { fichier: { nom: 'hello-pipeline → Pipeline script (Test cassé)', code: CASSÉ }, lignes: [8], dit: 'Maintenant, on casse le pipeline exprès : le stage Test vérifie un fichier qui n\'existe pas.' },
  { lignes: [14, 15, 16, 17], dit: 'Et on ajoute un bloc post : ce qu\'il faut faire après le pipeline, selon le résultat. Success si tout va bien, failure en cas d\'échec. C\'est là qu\'on enverra plus tard les notifications.' },
  { scène: { outil: 'jenkins', titre: 'hello-pipeline #2', stages: ['Build', 'Test', 'Package'] }, dit: 'On relance.' },
  ...run('Build', ['Started by user Lab Admin', '+ echo app version 1.0.2']),
  ...run('Test', ['+ test -s release-notes.txt', 'ERROR: script returned exit code 1'], { ok: false, dit: 'Test échoue…' }),
  { stage: 'Package', état: 'ignoré', log: ['Stage "Package" skipped due to earlier failure(s)', '[Pipeline] echo', 'Pipeline failed: read the console output.', 'Finished: FAILURE'], statut: 'FAILURE', dit: '… donc Package est sauté : un stage rouge arrête la suite. Et le bloc post failure affiche son message.' },
  ...question('Le stage Test est rouge. Pourquoi Package n\'a-t-il pas été exécuté ?', ['Parce qu\'il est mal écrit', 'Parce qu\'un stage en échec arrête les stages suivants', 'Parce qu\'il manque un plugin'], 1, 'par défaut, dès qu\'un stage échoue, les suivants sont sautés. C\'est voulu : on ne livre pas un build dont les tests échouent.'),
]

const l6 = [
  { chapitre: '6 · Le pipeline vient de Git, lancé par un push', popup: { type: 'paramètres', titre: 'hello-pipeline → Configure → Pipeline', lignes: ['Definition: Pipeline script from SCM', 'SCM: Git', 'Repository URL: http://gitea:3000/lab/hello-pipeline.git', 'Branch: */main', 'Script Path: Jenkinsfile'], boutons: ['Save'], clic: 0 }, dit: 'Leçon six. Dans un vrai projet, le Jenkinsfile ne se tape pas dans Jenkins : il vit dans le dépôt Git, avec le code. Le job dit seulement où est le dépôt.' },
  ...diapo('Pourquoi le Jenkinsfile dans Git ?', '📂', 'Pourquoi c\'est si important ?', [
    ['Il est versionné : on sait qui a changé quoi, et quand', 'Il est versionné : on sait qui a changé le pipeline, quand, et pourquoi.'],
    ['Il est relu en revue de code, comme le reste', 'Il est relu en revue de code, comme le reste du projet.'],
    ['Si Jenkins est perdu, le pipeline ne l\'est pas', 'Et si le serveur Jenkins est perdu, le pipeline, lui, ne l\'est pas.'],
  ]),
  { schéma: { titre: 'Le webhook : Git prévient Jenkins', boîtes: [{ id: 'push', texte: 'git push', sous: 'nouveau commit' }, { id: 'git', texte: 'Gitea', sous: 'serveur Git' }, { id: 'hook', texte: 'Webhook', sous: 'POST vers Jenkins' }, { id: 'jk', texte: 'Jenkins', sous: 'lance le build' }] }, dit: 'Ensuite, le webhook. Plutôt que Jenkins interroge Git toutes les minutes, c\'est Git qui appelle Jenkins à chaque push.' },
  { actif: ['push', 'git'], d: 900 }, { actif: 'hook', d: 900 }, { actif: 'jk', marque: { jk: 'cours' }, d: 900 },
  { terminal: { titre: 'Un push lance un build' }, dit: 'Essayons : on modifie le code, on pousse.' },
  { tape: 'git commit -am "Bump version" && git push origin main' },
  { sortie: ['[main 4f2a91c] Bump version', ' 1 file changed, 1 insertion(+), 1 deletion(-)', 'To http://gitea:3000/lab/hello-pipeline.git', '   9c1e2b0..4f2a91c  main -> main'] },
  { scène: { outil: 'jenkins', titre: 'hello-pipeline #3', stages: ['Checkout', 'Build', 'Test', 'Package'] }, dit: 'Quelques secondes plus tard, un build démarre tout seul, à partir du nouveau commit.' },
  ...run('Checkout', ['Started by an SCM change', 'Obtained Jenkinsfile from git http://gitea:3000/lab/hello-pipeline.git', 'Checking out Revision 4f2a91c (refs/remotes/origin/main)', 'Commit message: "Bump version"'], { dit: 'Regarde la première ligne : started by an SCM change. Et Jenkins a lu le Jenkinsfile directement dans le dépôt.' }),
  ...run('Build', ['Building version 1.0.3']),
  ...run('Test', ['tests passed']),
  ...run('Package', ['Archiving artifacts']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS', dit: 'Plus aucun clic : chaque push est construit et testé.' },
]

const l7 = [
  { chapitre: '7 · Tests, artefacts et résultats', fichier: { nom: 'basics-tests → Jenkinsfile', code: TESTS }, dit: 'Leçon sept : les tests et les livrables.' },
  { lignes: [5], dit: 'Le stage Test lance l\'outil de tests du projet. Maven, npm, pytest : tous savent écrire leurs résultats au format JUnit.' },
  { lignes: [6, 7, 8], dit: 'Le pas junit lit ces résultats. Il est dans post always : on publie le rapport même quand des tests échouent. C\'est justement là qu\'on en a besoin.' },
  { lignes: [13], dit: 'archive Artifacts garde le livrable avec le build. fingerprint permet ensuite de savoir quel build a produit quel fichier.' },
  { scène: { outil: 'jenkins', titre: 'basics-tests #1', stages: ['Test', 'Package'] } },
  ...run('Test', ['Started by user Lab Admin', '+ ./run-tests.sh --junit reports/', 'inventory: 3 tests, 1 failure', 'Post stage', '[Pipeline] junit', 'Recording test results'], { état: 'instable', dit: 'Un test sur trois échoue. junit l\'enregistre…' }),
  ...run('Package', ['+ echo inventory 1.0.1', 'Archiving artifacts', 'Recording fingerprints'], { dit: '… et marque le build instable, pas en échec : Package s\'exécute quand même, et l\'artefact est archivé.' }),
  { artefact: 'inventory-1.0.1.txt', log: ['Finished: UNSTABLE'], statut: 'UNSTABLE' },
  { popup: { type: 'rapport', titre: 'Test Result — 1 failure', lignes: ['3 tests · 1 failure', 'inventory.rejects_negative_stock  ❌', 'negative stock was accepted'] }, dit: 'La page Test Result nomme le test qui échoue, avec son message. Et d\'un build à l\'autre, depuis quand il échoue.' },
  ...diapo('Les quatre résultats d\'un build', '🚦', 'Retiens les quatre résultats possibles.', [
    ['✅ SUCCESS : tout est passé', 'Success : tout est passé.'],
    ['🟡 UNSTABLE : le build est allé au bout, mais des tests ont échoué', 'Unstable : le build est allé au bout, mais des tests ont échoué.'],
    ['❌ FAILURE : une étape a échoué, le build s\'est arrêté', 'Failure : une étape a planté, le build s\'est arrêté.'],
    ['⏹️ ABORTED : arrêté par quelqu\'un, ou par un délai dépassé', 'Aborted : arrêté à la main, ou par un délai maximum dépassé.'],
  ]),
]

const l8 = [
  { chapitre: '8 · Les secrets hors du code', popup: { type: 'paramètres', titre: 'Manage Jenkins → Credentials → Add Credentials', lignes: ['Kind: Secret text', 'Secret: ••••••••••••', 'ID: report-api-token'], boutons: ['Create'], clic: 0 }, dit: 'Leçon huit : les secrets. Un mot de passe ou un jeton ne doit jamais être écrit dans le code ni dans le Jenkinsfile. Il va dans le magasin d\'identifiants de Jenkins, sous un identifiant.' },
  { fichier: { nom: 'basics-secret → Jenkinsfile', code: SECRET }, lignes: [6, 7], dit: 'Le pipeline le demande par son identifiant, avec withCredentials. Le secret n\'existe que dans ce bloc, dans la variable API TOKEN.' },
  { lignes: [8], dit: 'Note les guillemets simples : c\'est le shell qui lit la variable, pas Groovy. Avec des guillemets doubles, le secret serait copié en clair dans le script.' },
  { scène: { outil: 'jenkins', titre: 'basics-secret #1', stages: ['Call the API'] } },
  ...run('Call the API', ['Started by user Lab Admin', 'Masking supported pattern matches of $API_TOKEN', '+ test -n ****', '+ echo token received', 'token received', '+ echo Token: ****', 'Token: ****'], { dit: 'Même quand le script affiche le secret par erreur, Jenkins le remplace par quatre étoiles dans la console.' }),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS' },
  { popup: { type: 'alerte', titre: 'Le masquage a des limites', lignes: ['Masqué : la valeur exacte dans la console', 'PAS masqué : une valeur transformée (base64, inversée, coupée)', 'PAS masqué : un fichier archivé qui contient le secret'] }, dit: 'Attention : le masquage ne cache que la valeur exacte. Un secret transformé, encodé, ou écrit dans un fichier archivé, passe en clair. On le verra en vrai dans un incident.' },
]

// ====================================================================================================
// Situations de production
const prod1 = [
  { chapitre: 'Prod 1 · « main est rouge depuis ce matin »', prod: true, notes: { titre: 'Situation de production n°1', icône: '🚨', prod: true, sousTitre: 'Lundi, 9 h 12. Tu arrives, l\'équipe t\'attend.' }, dit: 'Place à la production. Situation numéro un. Lundi matin, neuf heures douze.' },
  alerte('#ci-alerts', ['❌ inventory-api » main #214 — FAILURE', 'Changes: a41c9e2 « Refactor stock rules » (Sami)', '4 développeurs ont tiré main depuis : leurs builds échouent aussi'], 'Dans le canal des alertes : le build de la branche main est rouge. Et toute l\'équipe est bloquée, parce que tout le monde part de main.', 'slack'),
  ...question('Quelle est ta première action ?', ['Relancer le build jusqu\'à ce qu\'il passe', 'Lire la console à partir de la première erreur, et regarder ce qui a changé', 'Désactiver les tests pour débloquer l\'équipe'], 1, 'relancer ne corrige rien, et désactiver les tests, c\'est livrer à l\'aveugle. On lit la première erreur et on regarde le dernier changement.'),
  { scène: { outil: 'jenkins', titre: 'inventory-api » main #214', stages: ['Checkout', 'Build', 'Test', 'Package'], prod: true }, dit: 'On ouvre le build deux cent quatorze.' },
  ...run('Checkout', ['Started by an SCM change', 'Checking out Revision a41c9e2 (refs/remotes/origin/main)', 'Commit message: "Refactor stock rules"']),
  ...run('Build', ['+ mvn -B -DskipTests package', '[INFO] BUILD SUCCESS']),
  ...run('Test', ['+ mvn -B test', '[INFO] Tests run: 47, Failures: 0 -- in StockServiceTest', '[ERROR] Tests run: 1, Failures: 1 <<< FAILURE! -- in InventoryTest', '[ERROR] InventoryTest.rejects_negative_stock -- Expected IllegalArgumentException to be thrown, but nothing was thrown.', '[ERROR] BUILD FAILURE', 'ERROR: script returned exit code 1'], { ok: false, dit: 'La compilation passe. C\'est un test qui casse : rejects negative stock. Un stock négatif est maintenant accepté. Et la ligne Checking out nous donne le commit coupable.' }),
  { stage: 'Package', état: 'ignoré', log: ['Finished: FAILURE'], statut: 'FAILURE' },
  { terminal: { titre: 'Qu\'est-ce qui a changé ?', prod: true, invite: 'toi@poste:~/inventory-api$' }, dit: 'On regarde ce commit de plus près.' },
  { tape: 'git show --stat a41c9e2' },
  { sortie: ['commit a41c9e2 (origin/main)', 'Author: Sami <sami@example.test>', '    Refactor stock rules', '', ' src/main/java/shop/Inventory.java | 9 +++------', ' 1 file changed, 3 insertions(+), 6 deletions(-)'] },
  ...diapo('La règle d\'or : on ne laisse jamais main rouge', '🛑', 'Ici, la règle est simple : on ne laisse jamais main rouge. Deux options.', [
    ['Correction en moins de quinze minutes ? On corrige.', 'Si la correction est évidente et prend moins d\'un quart d\'heure, on corrige.'],
    ['Sinon : git revert du commit, main redevient vert, on corrige ensuite au calme', 'Sinon, on annule le commit avec git revert. main redevient vert tout de suite, et on corrige ensuite, au calme, sur une branche.'],
  ], { prod: true }),
  { terminal: { titre: 'Annuler le commit fautif', prod: true, invite: 'toi@poste:~/inventory-api$' }, dit: 'Ici, l\'auteur est absent : on annule.' },
  { tape: 'git revert --no-edit a41c9e2 && git push origin main' },
  { sortie: ['[main 7d03b5e] Revert "Refactor stock rules"', ' 1 file changed, 6 insertions(+), 3 deletions(-)', '   a41c9e2..7d03b5e  main -> main'] },
  { scène: { outil: 'jenkins', titre: 'inventory-api » main #215', stages: ['Checkout', 'Build', 'Test', 'Package'], prod: true } },
  ...run('Checkout', ['Started by an SCM change', 'Checking out Revision 7d03b5e (refs/remotes/origin/main)']),
  ...run('Build', ['[INFO] BUILD SUCCESS']),
  ...run('Test', ['[INFO] Tests run: 48, Failures: 0, Errors: 0, Skipped: 0', '[INFO] BUILD SUCCESS']),
  ...run('Package', ['Archiving artifacts']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS', dit: 'Build deux cent quinze : vert. L\'équipe est débloquée en cinq minutes.' },
  ...diapo('Pour que ça ne se reproduise pas', '🛡️', 'Et la prévention ?', [
    ['Le pipeline tourne sur chaque pull request, AVANT la fusion', 'Le pipeline doit tourner sur chaque pull request, avant la fusion dans main.'],
    ['La branche main est protégée : fusion interdite si le build est rouge', 'La branche main est protégée : impossible de fusionner si le build est rouge.'],
    ['Une alerte dans le canal de l\'équipe à chaque échec de main', 'Et une alerte dans le canal de l\'équipe à chaque échec, comme celle de ce matin.'],
  ], { prod: true }),
]

const prod2 = [
  { chapitre: 'Prod 2 · « Ça marche sur ma machine »', prod: true, scène: { outil: 'jenkins', titre: 'inventory-api » main #231', stages: ['Checkout', 'Build', 'Test'], prod: true }, dit: 'Situation numéro deux. Un nouvel agent a été ajouté hier. Ce matin, un build sur trois échoue, toujours au même endroit.' },
  ...run('Checkout', ['Running on agent-3 in /home/jenkins/workspace/inventory-api', 'Checking out Revision 0be1f42 (refs/remotes/origin/main)']),
  ...run('Build', ['[Pipeline] sh', '+ mvn -B -DskipTests package', '/home/jenkins/workspace/inventory-api@tmp/durable-5c1d2e7a/script.sh.copy: 1: mvn: not found', 'ERROR: script returned exit code 127'], { ok: false, dit: 'mvn not found, code de sortie cent vingt-sept : la commande n\'existe pas sur cette machine.' }),
  { stage: 'Test', état: 'ignoré', log: ['Finished: FAILURE'], statut: 'FAILURE', dit: 'Et regarde la première ligne : running on agent trois. Le nouvel agent. Les deux autres ont Maven, lui non.' },
  ...question('Pourquoi un build sur trois seulement ?', ['Le code est instable', 'agent any choisit n\'importe quel agent libre, et un seul n\'a pas Maven', 'Maven a une panne une fois sur trois'], 1, 'agent any prend le premier exécuteur libre. Quand c\'est agent trois, le build échoue. Un échec intermittent cache souvent une différence entre machines.'),
  { fichier: { nom: 'Jenkinsfile — la correction', diff: true, code: ` pipeline {\n-    agent any\n+    agent {\n+        docker { image 'maven:3.9-eclipse-temurin-21' }\n+    }\n     stages {\n         stage('Build') {\n             steps { sh 'mvn -B -DskipTests package' }\n         }` }, dit: 'La vraie correction : ne plus dépendre de ce qui est installé sur l\'agent. Le build tourne dans une image Docker qui contient Maven et Java, à la bonne version.' },
  ...diapo('Ce qu\'il faut retenir', '🛡️', 'Ce qu\'il faut retenir.', [
    ['Les outils du build viennent d\'une image, pas de l\'agent', 'Les outils du build viennent d\'une image versionnée, pas de la machine.'],
    ['Sinon : des labels qui disent ce que chaque agent sait faire (agent { label \'maven\' })', 'Sinon, on étiquette les agents avec des labels, et le pipeline demande le label qui a l\'outil.'],
    ['Les agents sont construits par du code : tous identiques', 'Et les agents sont construits par du code, pour être tous identiques. Plus jamais de ça marche sur ma machine.'],
  ], { prod: true }),
]

const prod3 = [
  { chapitre: 'Prod 3 · Jenkins n\'a plus de place sur le disque', prod: true, graphe: { titre: 'Disque /var/jenkins_home', légende: 'Espace disque utilisé — 30 derniers jours', unité: '%', max: 100, seuil: 90, prod: true, largeur: 46, points: [61, 62, 62, 63, 64, 65, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 83, 84, 85, 86, 87, 88, 90] }, dit: 'Situation numéro trois. L\'espace disque de Jenkins grimpe depuis des semaines. Personne ne regardait ce graphique.' },
  { courbe: [92, 94, 96, 98, 99], repère: 'builds en échec', dit: 'Ce matin, il atteint quatre-vingt-dix-neuf pour cent. Et les builds commencent à échouer de façon bizarre.' },
  alerte('🚨 Jenkins — Manage Jenkins', ['Disk space is too low. Only 0.6 GB left on /var/jenkins_home.', 'java.io.IOException: No space left on device', 'Built-In Node is offline (disk space)'], 'Jenkins affiche une alerte d\'administration, et des erreurs No space left on device apparaissent partout.'),
  { terminal: { titre: 'Qui prend toute la place ?', prod: true, invite: 'ops@jenkins-prod:~$' }, dit: 'Diagnostic : on cherche qui prend la place.' },
  { tape: 'df -h /var/jenkins_home' },
  { sortie: ['Filesystem      Size  Used Avail Use% Mounted on', '/dev/sdb1        50G   49G  0.6G  99% /var/jenkins_home'] },
  { tape: 'du -sh /var/jenkins_home/jobs/* | sort -h | tail -3' },
  { sortie: ['1.2G\t/var/jenkins_home/jobs/hello-pipeline', '3.9G\t/var/jenkins_home/jobs/docs-site', '38G\t/var/jenkins_home/jobs/inventory-api'] },
  { tape: 'ls /var/jenkins_home/jobs/inventory-api/builds | wc -l' },
  { sortie: ['1847'], dit: 'Un seul job prend trente-huit gigas : mille huit cent quarante-sept builds gardés depuis deux ans, chacun avec ses artefacts archivés.' },
  { fichier: { nom: 'Jenkinsfile — la correction', diff: true, code: ` pipeline {\n     agent any\n+    options {\n+        buildDiscarder(logRotator(numToKeepStr: '30',\n+                                  artifactNumToKeepStr: '5'))\n+    }\n     stages {` }, dit: 'La correction : une politique de rotation. On garde les trente derniers builds, et les artefacts des cinq derniers seulement. Au prochain build, Jenkins supprime le reste.' },
  ...diapo('Prévention', '🛡️', 'Et pour ne plus jamais y arriver :', [
    ['Une rotation des builds sur CHAQUE job (buildDiscarder)', 'Une rotation des builds sur chaque job, sans exception.'],
    ['Les vrais livrables vont dans un dépôt d\'artefacts (Nexus, S3), pas dans Jenkins', 'Les vrais livrables vont dans un dépôt d\'artefacts, comme Nexus ou S3, pas dans Jenkins.'],
    ['Une alerte de supervision à 80 % de disque, pas à 99 %', 'Et une alerte de supervision à quatre-vingts pour cent, pour agir avant la panne, pas après.'],
  ], { prod: true }),
]

const prod4 = [
  { chapitre: 'Prod 4 · Un secret a fuité dans les logs', prod: true, scène: { outil: 'jenkins', titre: 'reports-export » main #88', stages: ['Export'], prod: true }, dit: 'Situation numéro quatre, la plus grave. Une développeuse a voulu vérifier le jeton d\'API dans un pipeline.' },
  ...run('Export', ['Masking supported pattern matches of $API_TOKEN', '+ echo ****', '****', '+ echo **** | base64', 'cmVwb3J0LWFwaS10b2tlbi1zM2NyM3Q=', '+ curl -s -H "Authorization: Bearer ****" https://reports.example.test/export'], { dit: 'Le premier echo est masqué. Mais le second encode le jeton en base64 : la valeur transformée n\'est pas masquée. Elle est maintenant dans la console, lisible par tous ceux qui voient ce job.' }),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS' },
  ...question('Le secret est visible en base64 dans la console. Que fais-tu EN PREMIER ?', ['Supprimer le build et ne rien dire', 'Révoquer le jeton et en créer un nouveau', 'Rendre le job privé'], 1, 'un secret qui a été affiché est considéré comme compromis. Le révoquer est la seule action qui le rend vraiment inutile, même si quelqu\'un l\'a déjà copié.'),
  ...diapo('La réponse à incident, dans l\'ordre', '🚑', 'La réponse, dans l\'ordre.', [
    ['1. Révoquer le jeton et en créer un nouveau, tout de suite', 'Un : révoquer le jeton chez le fournisseur, et en créer un nouveau. Tout de suite.'],
    ['2. Mettre à jour le credential dans Jenkins (même ID)', 'Deux : mettre à jour le credential dans Jenkins, avec le même identifiant. Les pipelines n\'ont pas à changer.'],
    ['3. Supprimer le build qui contient la fuite', 'Trois : supprimer le build qui contient la fuite.'],
    ['4. Vérifier les journaux d\'accès de l\'API : a-t-il été utilisé ?', 'Quatre : vérifier dans les journaux de l\'API si le jeton a été utilisé par quelqu\'un d\'autre.'],
  ], { prod: true }),
  { fichier: { nom: 'Jenkinsfile — la correction', diff: true, code: `         withCredentials([string(credentialsId: 'report-api-token',\n                                 variable: 'API_TOKEN')]) {\n-            sh 'echo $API_TOKEN'\n-            sh 'echo $API_TOKEN | base64'\n+            sh 'test -n "$API_TOKEN"'   // vérifier sans afficher\n             sh 'curl -s -H "Authorization: Bearer $API_TOKEN" https://reports.example.test/export'\n         }` }, dit: 'Et on corrige le pipeline : on vérifie que le jeton existe, sans jamais l\'afficher ni le transformer.' },
  ...diapo('Prévention', '🛡️', 'À retenir :', [
    ['Le masquage est un filet de sécurité, pas une protection', 'Le masquage est un filet de sécurité, pas une protection.'],
    ['On n\'affiche jamais, on ne transforme jamais, on n\'archive jamais un secret', 'On n\'affiche jamais un secret, on ne le transforme jamais, on ne l\'écrit jamais dans un fichier archivé.'],
    ['Des secrets à durée de vie courte, renouvelés régulièrement', 'Et on préfère des secrets à durée de vie courte, renouvelés régulièrement : une fuite vaut moins cher.'],
  ], { prod: true }),
]

const prod5 = [
  { chapitre: 'Prod 5 · Le build ne démarre jamais', prod: true, tableau: { titre: 'Dashboard — 9 h 40', menu: MENU, lignes: [{ statut: 'cours', météo: '☀️', nom: 'inventory-api', dernier: 'pending — #240' }, { statut: 'cours', météo: '⛅', nom: 'reports-export', dernier: 'pending — #89' }, { statut: 'ok', météo: '☀️', nom: 'docs-site', dernier: 'Success · #57 · 2 h' }], file: '6 waiting', exécuteurs: 'docker-agent-1 offline' }, dit: 'Situation numéro cinq. Les builds ne démarrent plus. La file d\'attente grossit : six builds en attente. Rien ne bouge.' },
  { scène: { outil: 'jenkins', titre: 'inventory-api » main #240', stages: ['Build', 'Test'], prod: true }, dit: 'On ouvre un build en attente. La console est explicite.' },
  { log: ['Started by an SCM change', '[Pipeline] Start of Pipeline', '[Pipeline] node', 'Still waiting to schedule task', '‘docker-agent-1’ is offline', 'Waiting for next available executor on ‘docker’'], statut: 'EN COURS' },
  ...question('Le pipeline demande le label « docker » et la console dit « docker-agent-1 is offline ». Où regardes-tu ?', ['Dans le Jenkinsfile', 'Dans Manage Jenkins → Nodes : l\'état et le journal de l\'agent', 'Dans la configuration de Git'], 1, 'le seul agent qui porte le label docker est hors ligne. La page Nodes montre son état et son journal de connexion.'),
  { terminal: { titre: 'Sur la machine de l\'agent', prod: true, invite: 'ops@docker-agent-1:~$' }, dit: 'Sur la machine de l\'agent, on regarde le service.' },
  { tape: 'systemctl status jenkins-agent --no-pager | head -4' },
  { sortie: ['● jenkins-agent.service - Jenkins inbound agent', '     Loaded: loaded (/etc/systemd/system/jenkins-agent.service; disabled)', '     Active: inactive (dead) since Mon 08:02:11 UTC; 1h 38min ago'] },
  { tape: 'sudo systemctl enable --now jenkins-agent', dit: 'La machine a redémarré cette nuit, et le service de l\'agent n\'était pas activé au démarrage. On le démarre, et on l\'active pour les prochaines fois.' },
  { sortie: ['Created symlink /etc/systemd/system/multi-user.target.wants/jenkins-agent.service.', 'INFO: Connected'] },
  { scène: { outil: 'jenkins', titre: 'inventory-api » main #240', stages: ['Build', 'Test'], prod: true } },
  ...run('Build', ['Running on docker-agent-1 in /home/jenkins/workspace/inventory-api', '[INFO] BUILD SUCCESS']),
  ...run('Test', ['[INFO] Tests run: 48, Failures: 0', '[INFO] BUILD SUCCESS']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS', dit: 'L\'agent se reconnecte, la file se vide d\'elle-même.' },
  ...diapo('Prévention', '🛡️', 'Prévention :', [
    ['Au moins deux agents par label : pas de point unique de panne', 'Au moins deux agents par label : jamais un seul point de panne.'],
    ['Le service de l\'agent démarre avec la machine (systemctl enable)', 'Le service de l\'agent démarre automatiquement avec la machine.'],
    ['Un délai maximum sur les pipelines : options { timeout(time: 30, unit: \'MINUTES\') }', 'Un délai maximum sur chaque pipeline, pour qu\'un build bloqué ne reste pas coincé des heures.'],
    ['Une alerte quand un agent est hors ligne ou que la file dépasse 5 builds', 'Et une alerte quand un agent tombe, ou quand la file dépasse cinq builds.'],
  ], { prod: true }),
]

const fin = [
  { chapitre: 'Récapitulatif et suite', tableau: { titre: 'Ce que tu as construit', menu: ['+ New Item', 'Build History', 'Manage Jenkins'], lignes: [{ statut: 'ok', météo: '☀️', nom: 'hello-jenkins', dernier: 'Freestyle · Success' }, { statut: 'ok', météo: '⛅', nom: 'hello-pipeline', dernier: 'Pipeline from Git · Success' }, { statut: 'unstable', météo: '🌦️', nom: 'basics-tests', dernier: 'JUnit + artifact · Unstable' }, { statut: 'ok', météo: '☀️', nom: 'basics-secret', dernier: 'Credentials · Success' }], file: 'empty', exécuteurs: '2 idle' }, dit: 'Récapitulons. Tu as construit un job Freestyle, un pipeline lu depuis Git, des rapports de tests avec un artefact, et un pipeline qui utilise un secret.' },
  { surligne: 0, d: 700 }, { surligne: 1, d: 700 }, { surligne: 2, d: 700 }, { surligne: 3, d: 700 },
  ...diapo('Les réflexes de production', '🧠', 'Et surtout, tu as vu les réflexes de production.', [
    ['Lire une console à partir de la première erreur', 'Lire une console à partir de la première erreur.'],
    ['Ne jamais laisser main rouge : corriger vite ou git revert', 'Ne jamais laisser main rouge : corriger vite, ou annuler le commit.'],
    ['Les outils dans une image, pas sur l\'agent', 'Mettre les outils du build dans une image, pas sur la machine.'],
    ['Rotation des builds et alerte disque à 80 %', 'Faire tourner les vieux builds, et surveiller le disque.'],
    ['Un secret affiché = un secret à révoquer', 'Un secret affiché est un secret à révoquer.'],
    ['Deux agents par label, et un timeout sur chaque pipeline', 'Deux agents par label, et un délai maximum sur chaque pipeline.'],
  ]),
  ...question('Dernière question : où un build doit-il s\'exécuter en production ?', ['Sur le contrôleur, c\'est plus simple', 'Sur un agent, idéalement dans une image Docker versionnée', 'Sur le poste du développeur'], 1, 'le contrôleur orchestre, les agents exécutent. Et une image versionnée garantit les mêmes outils partout.'),
  { notes: { titre: 'Et maintenant ?', icône: '🚀', points: ['📘 Learning Jenkins : agents, Docker, Kubernetes, sécurité, administration', '🛠️ Pipelines CI/CD : 8 projets Jenkins + GitLab CI, jusqu\'au déploiement'] }, dit: 'Pour aller plus loin : la formation Learning Jenkins, pour les agents, Docker, Kubernetes et l\'administration. Et la formation Pipelines CI/CD, pour aller jusqu\'au déploiement. Bravo, et à bientôt.' },
]

export const VIDEO_BASICS = [intro, l1, l2, l3, l4, l5, l6, l7, l8, prod1, prod2, prod3, prod4, prod5, fin]

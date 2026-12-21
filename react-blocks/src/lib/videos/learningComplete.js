// Vidéo complète de « Learning Jenkins » (voix off en français ; écrans, code et consoles en anglais comme dans
// la formation) : le Lab 0 et les 13 modules résumés pour être compris, avec les vraies sorties du labo du cours
// (Jenkins 2.580.2 LTS ; montée en 2.580.3 pour le module 12.11), puis six situations de production côté exploitation. SIMULATION : écrans reconstitués ;
// les sorties des incidents sont des reconstitutions réalistes.
import { run, diapo, question, alerte, chap } from './aides.js'

const COMPOSE = `services:
  jenkins:
    image: jenkins/jenkins:2.580.2-lts-jdk21   # pinned LTS release
    container_name: jenkins
    restart: unless-stopped                   # back after a reboot
    ports:
      - "8080:8080"                           # web UI
      - "50000:50000"                         # inbound agents
    volumes:
      - jenkins_home:/var/jenkins_home        # ALL Jenkins state lives here
volumes:
  jenkins_home:`

const CASC = `jenkins:
  numExecutors: 0                      # never build on the controller
  securityRealm:
    local:
      allowsSignup: false
      users:
        - id: "admin"
          name: "Lab Admin"
          password: "\${admin_password}"  # read from the Docker secret
security:
  contentSecurityPolicy:
    enforce: true`

const M4 = `pipeline {
    agent { label 'linux' }                        // a node labelled "linux"
    options {
        timestamps()                               // time of each log line
        timeout(time: 10, unit: 'MINUTES')         // abort after 10 minutes
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }
    environment {
        API_TOKEN = credentials('report-api-token')   // masked in the log
    }
    stages {
        stage('Build') {
            steps {
                sh 'echo "The token has \${#API_TOKEN} characters"'   // safe: the shell reads it
                sh "echo Token: \${API_TOKEN}"                         // unsafe: Groovy pastes it
            }
        }
    }
    post { cleanup { cleanWs() } }
}`

const M5 = `stage('Deploy to staging') {
    when { branch 'develop' }
    steps { echo "Deploying \${env.BRANCH_NAME} to staging" }
}
stage('Release candidate') {
    when { branch pattern: 'release/.*', comparator: 'REGEXP' }
    steps { echo "Building a release candidate from \${env.BRANCH_NAME}" }
}
stage('Pull request') {
    when { changeRequest() }
    steps { echo "PR-\${env.CHANGE_ID}: \${env.CHANGE_BRANCH} -> \${env.CHANGE_TARGET}" }
}`

const M7 = `cid=$(docker run -d $IMAGE:$VERSION)                # no fixed name
trap 'docker rm -f $cid > /dev/null' EXIT           # removed even on failure
for i in $(seq 1 30); do
  status=$(docker inspect -f '{{.State.Health.Status}}' $cid)
  echo "health: $status"
  case $status in healthy|unhealthy) break ;; esac
  sleep 1
done
if [ "$status" != healthy ]; then docker logs $cid; exit 1; fi`

const M8 = `stage('Deploy') {
    steps {
        sh '''
            helm upgrade --install stock-service charts/stock-service \\
              --namespace stock \\
              --set image.tag=$VERSION \\
              --rollback-on-failure --timeout 2m
            helm history stock-service --namespace stock --max 5
        '''
    }
}`

const M9 = `sh "echo Calling the API with \${TOKEN}"           // 1. Groovy pastes the secret
sh 'echo "$TOKEN" | base64'                       // 2. base64: masked too
sh 'echo "$TOKEN" | rev'                          // 3. reversed: NOT masked
sh 'echo "\${TOKEN%????}"'                         // 4. a part of it: NOT masked
sh 'echo "token=$TOKEN" > settings.properties'    // 5. written to a file…
archiveArtifacts artifacts: 'settings.properties' //    …and archived: NOT masked`

const M10 = `def rc = sh(script: 'terraform plan -out=tfplan -detailed-exitcode', returnStatus: true)
if (rc == 1) { error('terraform plan failed') }
env.PLAN_CHANGES = (rc == 2) ? 'yes' : 'no'
// …
stage('Apply') {
    when { environment name: 'PLAN_CHANGES', value: 'yes' }
    steps {
        timeout(time: 30, unit: 'MINUTES') {
            input id: 'apply', message: 'Apply this plan to the cluster lab?', ok: 'Apply', submitter: 'admin'
        }
        sh 'terraform apply tfplan'
    }
}`

const HEAP = { titre: 'Jenkins controller — JVM', légende: 'Heap utilisé (Go) — limite -Xmx 2 Go', unité: 'Go', max: 2.1, seuil: 1.8, prod: true, largeur: 40 }

// ====================================================================================================
// Ajouts du 20 décembre 2026 (modules 4.8 et 12.8 à 12.11), joués sur un labo dédié : vraies sorties.
const NOTIFY = `post {
    failure {
        mail to: 'team@lab.local',
             subject: "FAILED: \${env.JOB_NAME} #\${env.BUILD_NUMBER}",
             body: "Console: \${env.BUILD_URL}console"
    }
    fixed {
        mail to: 'team@lab.local',
             subject: "FIXED: \${env.JOB_NAME} #\${env.BUILD_NUMBER}",
             body: "Back to normal: \${env.BUILD_URL}"
    }
}`

const ORDERS = `@Library('lab-lib') _

standardPipeline(
    name:    'orders-api',
    version: '2.3.0',
    build:   'echo "Compiling orders-api"',
    test:    'echo "42 tests passed"',
    team:    'orders-team@lab.local'
)`

const LIB = `// vars/standardPipeline.groovy — maintained once, by the platform team
def call(Map config = [:]) {
    pipeline {
        agent { label config.label ?: 'linux' }
        stages {
            stage('Build') { steps { sh(config.build) } }
            stage('Test')  { steps { sh(config.test) } }
            stage('Security scan') {                        // new in 1.1.0
                when { expression { config.scan != false } }
                steps { sh 'echo "Dependency scan: 0 known vulnerabilities"' }
            }
            stage('Package') { steps { /* labVersion() + archiveArtifacts */ } }
        }
        post { failure { notifyTeam(to: config.team) } }
    }
}`

const m4notif = [
  { chapitre: 'Module 4.8 · Prévenir l\'équipe par e-mail', fichier: { nom: 'notify-demo / Jenkinsfile (post)', code: NOTIFY }, dit: 'Un ajout au module quatre : les notifications. Un build rouge que personne ne voit, c\'est pire que pas de build du tout. Leur place, c\'est le bloc post, qui s\'exécute une fois le résultat connu.' },
  { lignes: [2, 3, 4, 5, 6], dit: 'failure : un mail quand ce build échoue. Le lien vers la console vient de l\'URL de Jenkins.' },
  { lignes: [7, 8, 9, 10, 11], dit: 'fixed : un seul mail de retour à la normale, au premier build vert après un rouge. Pas un mail à chaque succès.' },
  { scène: { outil: 'jenkins', titre: 'notify-demo #2', stages: ['Build', 'Test'] }, dit: 'Sur le labo, on casse le build exprès, avec un paramètre.' },
  ...run('Build', ['Building notify-demo']),
  ...run('Test', ['Running 12 tests', 'OrderTotalTest > rounds to 2 decimals FAILED', '+ exit 1'], { ok: false }),
  { log: ['[Pipeline] { (Declarative: Post Actions)', '[Pipeline] mail', 'Finished: FAILURE'], statut: 'FAILURE' },
  { popup: { type: 'mail', titre: '📧 FAILED: notify-demo #2', lignes: ['From: Jenkins Lab <jenkins@lab.local>', 'To: team@lab.local', 'The build 2 of notify-demo failed.', 'Console: http://localhost:8080/job/notify-demo/2/console'] }, dit: 'Le message arrive dans Mailpit, un faux serveur de mail qui attrape tout : on teste sans spammer une vraie équipe.', d: 4200 },
  { fermer: true, d: 400 },
  ...diapo('Quatre builds, trois e-mails', '📬', 'Sur quatre builds, la boîte reçoit exactement trois messages.', [
    ['#1 vert : aucun e-mail', 'Le premier build est vert : aucun message, rien à dire.'],
    ['#2 et #3 rouges : FAILED, FAILED', 'Deux échecs : deux messages. Avec regression au lieu de failure, seul le premier serait parti.'],
    ['#4 vert : FIXED, une seule fois', 'Puis le retour à la normale, une seule fois.'],
  ]),
  ...diapo('Trois vraies erreurs, reproduites sur le labo', '🧯', 'Et trois vraies erreurs, rencontrées sur le labo.', [
    ['URL Jenkins vide → « Console: nullconsole »', 'Sans URL de Jenkins, le mail part quand même, mais le lien devient nullconsole. Personne ne s\'en rend compte avant de cliquer.'],
    ['emailext + attachLog → ClassNotFoundException: hudson.matrix.MatrixBuild', 'Avec Extended E-mail, joindre le journal demandait le plugin Matrix Project, qui manquait.'],
    ['emailext → « Connection error sending email »', 'Puis une erreur de connexion, alors que mail marchait : Extended E-mail a son propre serveur SMTP, vide par défaut.'],
  ]),
  ...question('Le step mail fonctionne, mais emailext dit « Connection error sending email ». Pourquoi ?', ['Le serveur de mail est en panne', 'Extended E-mail a ses propres réglages SMTP, encore vides', 'Le destinataire n\'existe pas'], 1, 'ce sont deux plugins, avec deux configurations. Sur le labo, l\'erreur a disparu dès que la section Extended E-mail Notification a été remplie.'),
]

const m12lib = [
  { chapitre: 'Module 12.8 · La Shared Library', fichier: { nom: 'orders-api / Jenkinsfile — the whole file', code: ORDERS }, dit: 'Retour au module douze, avec quatre ajouts. D\'abord la Shared Library. Dix services, dix copies du même Jenkinsfile : le jour où il faut ajouter un scan partout, on modifie dix dépôts.' },
  { lignes: [1], dit: 'Avec une bibliothèque partagée, le Jenkinsfile d\'un service tient en quelques lignes. Arobase Library charge le code commun, à une version précise : un tag Git.' },
  { fichier: { nom: 'jenkins-shared-lib / vars/standardPipeline.groovy (excerpt)', code: LIB }, dit: 'Le pipeline complet vit dans la bibliothèque, maintenu une seule fois par l\'équipe plateforme. Un fichier dans vars égale une étape.' },
  { lignes: [8, 9, 10, 11], dit: 'La version un point un ajoute une étape de scan de sécurité. Mais personne ne la reçoit sans le décider.' },
  { scène: { outil: 'jenkins', titre: 'billing-api #2', stages: ['Build', 'Test', 'Security scan', 'Package'] }, dit: 'L\'équipe facturation passe à la version un point un, en changeant une seule ligne.' },
  { log: ['Loading library lab-lib@v1.1.0', 'Found match: refs/tags/v1.1.0 revision e2477a3f9161a4c6dbd3a8014d2e3e76b34511d7'] },
  ...run('Build', ['Compiling billing-api']),
  ...run('Test', ['18 tests passed']),
  ...run('Security scan', ['Dependency scan: 0 known vulnerabilities']),
  ...run('Package', ['Archiving artifacts']),
  { log: ['Pipeline provided by lab-lib 1.1.0', 'Finished: SUCCESS'], statut: 'SUCCESS', dit: 'Au même moment, orders-api reste en un point zéro, sans l\'étape de scan. Deux services, deux versions, côte à côte.' },
  { terminal: { titre: 'trusted-vs-sandbox #1 (real lines)' }, dit: 'Mais attention : une bibliothèque globale est du code de confiance. Elle s\'exécute hors du bac à sable, sur le contrôleur. Le labo l\'a prouvé.' },
  { sortie: ['Agent hostname: c376b482d7ad', 'Read by the library, on the controller: 5189db5881f4', 'Scripts not permitted to use new java.io.File java.lang.String'], dit: 'La bibliothèque a lu un fichier du contrôleur. La même ligne, écrite dans le Jenkinsfile, a été refusée.' },
  ...question('Qui peut pousser du code dans une bibliothèque globale peut aussi…', ['Seulement modifier des pipelines', 'Exécuter du code sur le contrôleur Jenkins', 'Rien de plus qu\'un développeur'], 1, 'le code d\'une bibliothèque globale tourne hors du bac à sable, avec les droits de Jenkins. On protège donc son dépôt comme le contrôleur lui-même : branche protégée, relecture, droits d\'écriture limités.'),
]

const m12save = [
  { chapitre: 'Module 12.9 · Sauvegarde chiffrée et journal d\'audit', terminal: { titre: 'Sur l\'hôte Docker (real commands)' }, dit: 'Deuxième ajout. La sauvegarde du module douze contient credentials point xml et les clés de master point key. Celui qui a le fichier a tous les secrets. On la chiffre donc avant qu\'elle quitte la machine.' },
  { tape: 'age-keygen -o backup-key.txt' },
  { sortie: ['Public key: age137pqayy09qsrdw2djy9tqp5wmnnaqkzkarrrqyng76qusj4qufqstgeyrf'], dit: 'Une paire de clés age. Le serveur de sauvegarde ne connaît que la clé publique : il peut chiffrer, jamais déchiffrer. La clé privée reste hors ligne.' },
  { tape: 'tar czf - … config.xml jobs users credentials.xml secrets nodes plugins audit | age -r $PUBLIC_KEY -o backups/jenkins-home-20261220-2239.tar.gz.age' },
  { tape: 'file backups/*.age' },
  { sortie: ['backups/jenkins-home-20261220-2239.tar.gz.age: age encrypted file, X25519 recipient'] },
  { tape: 'tar tzf backups/*.age | head -3' },
  { sortie: ['gzip: stdin: not in gzip format'], dit: 'Sans la clé, tar ne voit que du bruit. Et une mauvaise clé est refusée.' },
  { tape: 'age -d -i other-key.txt backups/*.age > /dev/null' },
  { sortie: ['age: error: no identity matched any of the recipients'] },
  { dit: 'Puis la preuve : restauration sur une instance jetable. Les mêmes jobs, Alice peut toujours se connecter, et le secret donne la même empreinte sur les deux instances, sans jamais afficher sa valeur.' },
  { sortie: ['[:8080] gitea-bot: 40 characters, sha256 441ce354a6d3', '[:8082] gitea-bot: 40 characters, sha256 441ce354a6d3'], d: 3800 },
  ...diapo('Audit Trail : qui a fait quoi', '🕵️', 'Troisième ajout : le journal d\'audit, avec le plugin Audit Trail.', [
    ['/job/orders-api/configSubmit by alice', 'On voit qui a modifié un job : ici, Alice.'],
    ['/job/trusted-vs-sandbox/doDelete by admin', 'Et qui en a supprimé un.'],
    ['Piège réel : rien de tout ça avant un redémarrage', 'Le piège réel du labo : activé à chaud, le plugin enregistrait les builds, mais pas les modifications. Il a fallu redémarrer Jenkins.'],
  ]),
]

const m12up = [
  { chapitre: 'Module 12.11 · Monter de version, et revenir en arrière', schéma: { titre: 'Monter de version, avec des preuves', boîtes: [{ id: 'b', texte: 'Backup', sous: 'chiffré, juste avant' }, { id: 'q', texte: 'Quiet down', sous: '0 build en cours' }, { id: 't', texte: 'Image tag', sous: '2.580.2 → 2.580.3' }, { id: 'u', texte: 'Pull + up', sous: 'docker compose' }, { id: 'p', texte: 'Preuves', sous: 'version, agents, builds' }] }, dit: 'Dernier ajout : monter de version le contrôleur lui-même. Avec l\'image Docker, la mise à jour tient en une ligne. Tout le reste, c\'est de la préparation et des preuves.' },
  { actif: ['b', 'q'], marque: { b: 'ok', q: 'ok' }, dit: 'D\'abord une sauvegarde chiffrée, prise sur l\'ancienne version. Puis la mise en pause : plus aucun nouveau build ne démarre.' },
  { actif: ['t', 'u'], marque: { t: 'ok', u: 'ok' }, d: 1400 },
  { actif: ['p'], marque: { p: 'ok' }, dit: 'Ensuite les preuves, pas une impression : la version, les journaux, les agents, et un build par service.' },
  { terminal: { titre: 'Dans le dossier du labo (real commands)' } },
  { tape: 'sed -i \'s/^JENKINS_TAG=.*/JENKINS_TAG=2.580.3-lts-jdk21/\' .env && docker compose pull jenkins && docker compose up -d jenkins' },
  { sortie: [' Image jenkins/jenkins:2.580.3-lts-jdk21 Pulled', ' Container m12x-jenkins Recreated', ' Container m12x-jenkins Started'] },
  { tape: 'curl -sI -u admin:$ADMIN_PASSWORD http://localhost:8080/api/json | grep -i x-jenkins' },
  { sortie: ['X-Jenkins: 2.580.3'], dit: 'Deux point cinq cent quatre-vingt point trois. L\'agent s\'est reconnecté tout seul, et les deux services ont fait un build vert.' },
  { terminal: { titre: 'Retour arrière, pour de vrai' }, dit: 'Puis on joue le retour arrière. Pas en remettant l\'ancien tag sur les fichiers déjà mis à jour : on restaure la sauvegarde d\'avant, dans un volume neuf, avec l\'ancienne image.' },
  { tape: 'age -d -i backup-key.txt backups/before-upgrade-2.580.2-*.tar.gz.age | docker run -i --rm -v m12x_jenkins_home_rollback:/var/jenkins_home --entrypoint tar jenkins/jenkins:2.580.2-lts-jdk21 xzf - -C /var/jenkins_home' },
  { tape: 'docker compose up -d jenkins && curl -s … /job/orders-api/api/json?tree=lastBuild[number]' },
  { sortie: ['X-Jenkins: 2.580.2', '{"lastBuild":{"number":3}}'], dit: 'Revenu en deux point cinq cent quatre-vingt point deux. Mais le build numéro quatre, fait après la sauvegarde, a disparu. C\'est le prix d\'un retour arrière : on prend la sauvegarde au tout dernier moment, et on garde l\'ancien volume de côté.' },
  ...question('Après un retour arrière depuis la sauvegarde, un build récent a disparu. Le retour arrière est-il raté ?', ['Oui, il faut restaurer à nouveau', 'Non : on revient à l\'état du moment de la sauvegarde', 'Oui, la version est mauvaise'], 1, 'la restauration remet JENKINS_HOME tel qu\'il était au moment de la sauvegarde. Tout ce qui s\'est passé après n\'y est pas.'),
]

const intro = [
  ...chap('Bienvenue : ce que tu vas comprendre', diapo('Learning Jenkins — la vidéo complète', '🎬', 'Bienvenue dans la vidéo complète de Learning Jenkins. On reprend toute la formation, du labo local jusqu\'au projet final, en expliquant à chaque fois pourquoi on fait les choses.', [
    '🧪 Lab 0 : ton Jenkins local',
    '📘 Modules 1 à 4 : installation, interface, pipelines',
    '🔗 Modules 5 à 8 : Git, CI, Docker, Kubernetes',
    '🛡️ Modules 9 à 13 : sécurité, outils DevOps, exploitation, projet final',
    ['🆕 Nouveau : notifications, Shared Library, sauvegarde chiffrée, audit, montée de version', 'Avec les derniers ajouts : les notifications par e-mail, la Shared Library, la sauvegarde chiffrée, le journal d\'audit, et une vraie montée de version suivie d\'un retour arrière.'],
    ['🚨 6 situations de production côté exploitation', 'Puis six situations de production, vues du côté de celui qui exploite Jenkins : mise à jour qui casse, mémoire saturée, jeton expiré, déploiement raté, serveur perdu, verrou Terraform.'],
    ['🤔 Des questions pour vérifier que tu as compris', 'Les écrans et les consoles restent en anglais, comme dans la formation et dans la vraie vie. Les explications sont en français.'],
  ])),
]

const lab0 = [
  { chapitre: 'Lab 0 · Ton Jenkins local', fichier: { nom: '~/jenkins-lab/docker-compose.yml', code: COMPOSE }, dit: 'Lab zéro. Tout part d\'un Jenkins local, lancé avec Docker Compose. Un fichier versionné vaut mieux qu\'une longue commande docker run : on peut le relire, et le rejouer.' },
  { lignes: [3], dit: 'L\'image est figée sur une LTS précise. Le tag lts tout court changerait de version en silence au prochain téléchargement.' },
  { lignes: [5], dit: 'restart unless stopped : Jenkins revient tout seul après un redémarrage de la machine.' },
  { lignes: [10, 12], dit: 'Et tout l\'état de Jenkins vit dans un volume nommé : jobs, plugins, secrets.' },
  { terminal: { titre: 'Démarrage, puis sauvegarde' }, dit: 'On démarre, puis on vérifie dans les journaux que Jenkins est prêt.' },
  { tape: 'docker compose up -d && docker compose logs jenkins | grep onReady' },
  { sortie: ['[+] up 3/3', ' ✔ Network jenkins-lab_default     Created   0.0s', ' ✔ Volume jenkins-lab_jenkins_home Created   0.0s', ' ✔ Container jenkins               Started   0.2s', 'jenkins  | INFO hudson.lifecycle.Lifecycle#onReady: Jenkins is fully up and running'] },
  { tape: 'docker compose stop && docker run --rm --user root -v jenkins-lab_jenkins_home:/var/jenkins_home -v "$PWD":/backup --entrypoint tar jenkins/jenkins:2.580.2-lts-jdk21 czf /backup/jenkins_home-backup.tgz -C /var/jenkins_home . && docker compose start', dit: 'Dès le premier jour, on apprend à sauvegarder : Jenkins arrêté, pour une copie cohérente, puis on archive le volume.' },
  { sortie: ['-rw-r--r-- 1 root root 193M Nov 17 10:13 jenkins_home-backup.tgz'], dit: 'Cent quatre-vingt-treize mégas, surtout des plugins. Et retiens le piège : docker compose down garde le volume, mais down tiret v efface tout.' },
]

const m1 = [
  { chapitre: 'Module 1 · Ce qu\'est vraiment Jenkins', schéma: { titre: 'La vie d\'un build, en 7 étapes', boîtes: [{ id: 'trig', texte: 'Déclencheur', sous: 'push, horaire, clic' }, { id: 'queue', texte: 'File d\'attente', sous: 'le build attend' }, { id: 'node', texte: 'Nœud', sous: 'bon label + exécuteur libre' }, { id: 'ws', texte: 'Workspace', sous: 'dossier de travail' }, { id: 'steps', texte: 'Étapes', sous: 'exécutées sur l\'agent' }, { id: 'rec', texte: 'Résultats', sous: 'logs, tests, artefacts' }, { id: 'notif', texte: 'Résultat', sous: 'et notification' }] }, dit: 'Module un. Pour comprendre Jenkins, suis la vie d\'un build.' },
  { actif: 'trig', dit: 'Un déclencheur arrive : un push, un horaire, un clic.' },
  { actif: 'queue', dit: 'Le build entre dans la file d\'attente.' },
  { actif: 'node', dit: 'Jenkins cherche un nœud qui porte le bon label, avec un exécuteur libre. C\'est la raison numéro un des builds qui ne démarrent pas.' },
  { actif: ['ws', 'steps'], dit: 'Le build reçoit un workspace, et ses étapes s\'exécutent sur l\'agent.' },
  { actif: ['rec', 'notif'], marque: { notif: 'ok' }, dit: 'Puis Jenkins enregistre les résultats, et notifie.' },
  ...diapo('Les bons réflexes dès le module 1', '📌', 'Trois idées du module un qui servent tous les jours.', [
    ['LTS 2.580.2 = base 2.580, 2ᵉ mise à jour ; une nouvelle LTS toutes les 12 semaines', 'Une LTS comme deux point cinq cent quatre-vingts point deux, c\'est la base deux cinq cent quatre-vingts, deuxième mise à jour. En production, on reste sur la ligne LTS, jamais sur les versions hebdomadaires.'],
    ['Un build sur le contrôleur peut lire JENKINS_HOME… et ses secrets', 'Un build qui tourne sur le contrôleur peut lire tout le dossier de Jenkins, y compris les clés qui déchiffrent les secrets. D\'où la règle : zéro exécuteur sur le contrôleur.'],
    ['Jenkins décide QUAND et dans quel ordre ; Ansible décrit COMMENT configurer les serveurs', 'Et Jenkins décide quand, et dans quel ordre. Ansible décrit comment les serveurs doivent être configurés. Les deux se complètent.'],
  ]),
]

const m2 = [
  { chapitre: 'Module 2 · Installer et configurer', terminal: { titre: 'Un agent qui se connecte en WebSocket' }, dit: 'Module deux : l\'installation. Première décision structurante : un agent séparé, connecté en WebSocket, et zéro exécuteur sur le contrôleur.' },
  { tape: 'docker compose logs agent-1 | tail -4' },
  { sortie: ['INFO: Setting up agent: agent-1', 'INFO: Using Remoting version: 3395.v6e5377b_0fb_3c', 'INFO: WebSocket connection open', 'INFO: Connected'] },
  { scène: { outil: 'jenkins', titre: 'hello-jenkins #2', stages: ['Execute shell'] }, dit: 'Le même job hello Jenkins tourne maintenant sur l\'agent, plus sur le contrôleur.' },
  ...run('Execute shell', ['Started by user Lab Admin', 'Building remotely on agent-1 (linux) in workspace /home/jenkins/agent/workspace/hello-jenkins', 'Node: agent-1 - workspace: /home/jenkins/agent/workspace/hello-jenkins']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS' },
  { fichier: { nom: 'casc.yaml (Configuration as Code)', code: CASC }, lignes: [2], dit: 'Puis un contrôleur reconstruit à partir de code : plugins dot t x t épingle les plugins, et JCasC décrit la configuration. numExecutors zéro, écrit noir sur blanc.' },
  { lignes: [9], dit: 'Le mot de passe admin vient d\'un secret Docker, pas du fichier.' },
  { terminal: { titre: 'Une vraie erreur du module 2' }, dit: 'Et une vraie erreur rencontrée : le conteneur redémarre en boucle.' },
  { tape: 'docker compose logs jenkins | grep -m2 -E "AccessDenied|Failed"' },
  { sortie: ['java.nio.file.AccessDeniedException: /run/secrets/admin_password', 'Failed ConfigurationAsCode.init'] },
  { tape: 'sudo chown 1000:1000 secrets/admin_password && sudo chmod 400 secrets/admin_password && docker compose up -d --force-recreate', dit: 'Jenkins tourne avec l\'utilisateur mille : il ne pouvait pas lire le fichier secret. On lui donne le fichier, en lecture seule.' },
  { sortie: [' ✔ Container jenkins-casc  Started'] },
  ...diapo('En production', '🏭', 'Ce que le module deux change en production :', [
    ['Une seule entrée : HTTPS via le proxy ; on retire le port 8080', 'Une seule porte d\'entrée : HTTPS par le proxy. On retire même la publication du port huit mille quatre-vingts.'],
    ['Utilisateurs et droits par matrice : alice développe, bob lit seulement', 'Des droits par matrice : Alice peut lancer et configurer ses jobs, Bob peut seulement lire.'],
    ['JCasC ne remplace pas les sauvegardes : les jobs et l\'historique n\'y sont pas', 'Et attention : la configuration as code ne remplace pas les sauvegardes. Les jobs et l\'historique des builds n\'y sont pas.'],
  ]),
]

const m3 = [
  { chapitre: 'Module 3 · Maîtriser l\'interface', scène: { outil: 'jenkins', titre: 'build-report #1', stages: ['Execute shell'] }, dit: 'Module trois : l\'interface, avec un job Freestyle paramétré, build report. Il reçoit un environnement, une version, et utilise un jeton secret.' },
  ...run('Execute shell', ['== Build report ==', 'Environment : dev', 'Node        : agent-1', 'Company     : Acme Corp', 'Token length: 32 characters', 'Token value : ****']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS', dit: 'Le jeton fait trente-deux caractères, et sa valeur est masquée.' },
  { terminal: { titre: 'Lancer un build sans cliquer (API REST)' }, dit: 'Tout ce que fait l\'interface est aussi possible par l\'API. On lance un build avec un jeton d\'API, jamais avec son mot de passe.' },
  { tape: 'curl -i -u "admin:$JENKINS_TOKEN" -X POST "http://localhost:8080/job/build-report/buildWithParameters" --data ENVIRONMENT=prod --data VERSION=1.1.0' },
  { sortie: ['HTTP/1.1 201 Created', 'Location: http://localhost:8080/queue/item/3/'], dit: 'Deux cent un : le build est dans la file. Avec un mot de passe, Jenkins aurait répondu quatre cent trois, No valid crumb.' },
  ...diapo('Trois pièges du module 3', '⚠️', 'Trois pièges vus pour de vrai :', [
    ['File d\'attente bloquée : « There are no nodes with the label ‘linx’ »', 'Un build bloqué dans la file avec le message : aucun nœud avec le label l i n x. Une faute de frappe dans le label.'],
    ['Workspace réutilisé : de vieux rapports archivés avec le nouveau build', 'Un workspace réutilisé : le build archive de vieux fichiers. Solution : vider le workspace avant le build.'],
    ['echo "$TOKEN" | rev affiche le secret à l\'envers, en clair', 'Et un secret affiché à l\'envers passe en clair. Le masquage n\'est pas une protection.'],
  ]),
]

const m4 = [
  { chapitre: 'Module 4 · Le pipeline as code', fichier: { nom: 'pipeline-variables / Jenkinsfile', code: M4 }, dit: 'Module quatre, le cœur de la formation : le pipeline écrit en code.' },
  { lignes: [3, 4, 5, 6, 7], dit: 'Les options d\'abord : l\'heure sur chaque ligne, un délai maximum, et la rotation des vieux builds. Un build sans timeout peut bloquer un exécuteur pour toujours.' },
  { lignes: [9], dit: 'credentials charge le secret dans une variable d\'environnement, masquée dans les logs.' },
  { lignes: [14], dit: 'Guillemets simples : c\'est le shell qui lit le secret. Rien de sensible ne passe par Groovy.' },
  { lignes: [15], dit: 'Guillemets doubles : Groovy colle le secret dans le texte de la commande. Jenkins le détecte et avertit.' },
  { scène: { outil: 'jenkins', titre: 'pipeline-variables #1', stages: ['Build'] } },
  ...run('Build', ['The token has 32 characters', 'Warning: A secret was passed to "sh" using Groovy String interpolation, which is insecure.', '\t Affected argument(s) used the following variable(s): [API_TOKEN]', '+ echo Token: ****']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS', dit: 'Le message est clair : passage de secret par interpolation Groovy, non sécurisé.' },
  { scène: { outil: 'jenkins', titre: 'pipeline-parallel #1', stages: ['Lint', 'Flaky download', 'Slow step'] }, dit: 'Ensuite, la gestion des erreurs. catchError signale un problème sans tout arrêter, retry réessaie, timeout coupe une étape trop longue.' },
  ...run('Lint', ['lint: 1 warning in src/app.js', 'Setting overall build result to UNSTABLE'], { état: 'instable' }),
  ...run('Flaky download', ['Retrying', 'download ok']),
  ...run('Slow step', ['+ sleep 30', 'Cancelling nested steps due to timeout'], { état: 'ko' }),
  { log: ['UNSTABLE: the Lint stage reported a problem.', 'Finished: UNSTABLE'], statut: 'UNSTABLE' },
  ...question('Pourquoi mettre un secret entre guillemets simples dans sh ?', ['C\'est plus joli', 'Pour que ce soit le shell qui lise le secret, et pas Groovy', 'Pour que Jenkins ne le masque pas'], 1, 'avec des guillemets doubles, Groovy écrit la valeur dans la commande elle-même. Avec des simples, la commande contient seulement le nom de la variable.'),
]

const m5 = [
  { chapitre: 'Module 5 · Git, webhooks et multibranche', fichier: { nom: 'inventory / Jenkinsfile (extrait)', code: M5 }, lignes: [1, 2, 3], dit: 'Module cinq : Git. Un job multibranche crée un job par branche et par pull request, et un seul Jenkinsfile s\'adapte à la branche. develop part en staging…' },
  { lignes: [5, 6, 7], dit: '… les branches release construisent une version candidate…' },
  { lignes: [9, 10, 11], dit: '… et changeRequest reconnaît une pull request.' },
  { scène: { outil: 'jenkins', titre: 'inventory » develop #2', stages: ['Build', 'Deploy to staging'] }, dit: 'Un push sur develop : le webhook déclenche le build, et Jenkins renvoie son statut à Gitea, sur le commit.' },
  ...run('Build', ['Push event to branch develop', '[Gitea] Notifying branch build status: PENDING Build started...']),
  ...run('Deploy to staging', ['Deploying develop to staging', '[Gitea] Notifying branch build status: SUCCESS This commit looks good']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS' },
  { scène: { outil: 'jenkins', titre: 'inventory » PR-1 #2', stages: ['Build'] }, dit: 'Sur la pull request d\'Alice, un commit casse le build.' },
  ...run('Build', ['Pull request #1 event', 'cat: VERSION: No such file or directory', 'ERROR: script returned exit code 1', '[Gitea] Notifying pull request build status: FAILURE There was a failure building this commit'], { ok: false }),
  { log: ['Finished: FAILURE'], statut: 'FAILURE', dit: 'Et voici la leçon de production du module : Gitea affichait quand même que la pull request pouvait être fusionnée. Le statut Jenkins doit être rendu obligatoire dans la protection de branche.' },
  ...question('Qui devrait s\'authentifier auprès de Git pour Jenkins ?', ['Le compte personnel de l\'administrateur', 'Un compte bot, avec un jeton aux droits minimum et révocable', 'Personne : le dépôt doit être public'], 1, 'un bot dédié, avec un jeton limité. Si le jeton fuit, on le révoque sans toucher au compte de personne.'),
]

const m6 = [
  { chapitre: 'Module 6 · L\'intégration continue de trois projets', notes: { titre: 'Les étapes d\'une vraie CI', icône: '🔁' }, dit: 'Module six : une vraie intégration continue, sur trois projets, Java, Node et Python.' },
  { point: 'checkout → build → tests → qualité → sécurité → package → publication', dit: 'Toujours les mêmes étapes, de la récupération du code à la publication.' },
  { point: 'Code cassé = FAILURE ; seuil de qualité manqué = UNSTABLE', dit: 'Un code cassé met le build en échec. Un seuil de qualité manqué le met seulement en instable : c\'est un choix d\'équipe.' },
  { scène: { outil: 'jenkins', titre: 'stock-api » main #2', stages: ['Tests', 'Code quality', 'Security'] } },
  ...run('Tests', ['[INFO] Tests run: 12, Failures: 0, Errors: 0, Skipped: 0']),
  ...run('Code quality', ['[ERROR] src/main/java/com/example/stock/Stock.java:16:9: \'if\' construct must use \'{}\'s. [NeedBraces]', '[CheckStyle] -> Some quality gates have been missed: overall result is UNSTABLE'], { état: 'instable', dit: 'Ici, Checkstyle trouve un if sans accolades. Le quality gate marque le build instable, et Gitea l\'affiche sur le commit.' }),
  ...run('Security', ['+ osv-scanner scan source --lockfile pom.xml', 'No issues found']),
  { log: ['[Gitea] Notifying branch build status: FAILURE This commit is unstable', 'Finished: UNSTABLE'], statut: 'UNSTABLE' },
  ...diapo('À retenir du module 6', '📦', 'Et deux règles de publication :', [
    ['Une version par build (1.0.${BUILD_NUMBER}) : republier 1.0.4 → « 409 Conflict »', 'Une version par build. Republier la même version est refusé avec une erreur quatre cent neuf, et c\'est très bien.'],
    ['« Jenkins n\'est pas un dépôt de paquets » : on publie dans Nexus ou Artifactory', 'Et Jenkins n\'est pas un dépôt de paquets : les versions publiées vont dans un vrai dépôt.'],
    ['Une faille acceptée = une exception écrite, avec une raison et une date de fin', 'Une faille acceptée devient une exception écrite, avec une raison et une date d\'expiration.'],
  ]),
]

const m7 = [
  { chapitre: 'Module 7 · Jenkins et Docker', notes: { titre: 'Accès à Docker = accès root', icône: '🐳', points: ['Jamais de démon Docker sur le contrôleur', 'Un agent étiqueté « docker », isolé', 'Dans le labo : Docker-in-Docker en TLS mutuel (tcp://docker:2376)'] }, dit: 'Module sept. Première vérité : donner accès à un démon Docker, c\'est donner les droits root sur la machine. Donc jamais au contrôleur, et seulement à des agents dédiés.' },
  { fichier: { nom: 'stock-service / Jenkinsfile — test du conteneur', langage: 'bash', code: M7 }, lignes: [1, 2], dit: 'Le test du conteneur. Pas de nom fixe : deux branches en parallèle se marchaient dessus avec un nom fixe. On garde l\'identifiant, et trap supprime le conteneur même en cas d\'échec.' },
  { lignes: [3, 4, 5, 6, 7, 8], dit: 'Puis on attend l\'état de santé du conteneur. Healthy, on continue. Unhealthy, on affiche ses logs et on arrête : l\'image n\'est jamais publiée.' },
  { scène: { outil: 'jenkins', titre: 'stock-service » main #7', stages: ['Tests', 'Build image', 'Container test', 'Push', 'Deploy staging'] }, dit: 'Le pipeline complet, du push à la version qui tourne.' },
  ...run('Tests', ['tests 9 · pass 9']),
  ...run('Build image', ['naming to gitea:3000/lab/stock-service:1.0.7 done']),
  ...run('Container test', ['health: starting', 'health: healthy']),
  ...run('Push', ['Login Succeeded', '1.0.7: digest: sha256:6f819f9d68d8aa4d521dd3f7c1ac8da6cc83fb3f672f1a4ba66f0d144d711aeb size: 856']),
  ...run('Deploy staging', ['+ docker run -d --name stock-service-staging --restart unless-stopped -p 8090:8080 gitea:3000/lab/stock-service:1.0.7', '{"status":"UP","version":"1.0.7"}']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS', dit: 'Environ douze secondes du push à la nouvelle version qui tourne.' },
  ...diapo('Les vraies erreurs du module 7', '🧯', 'Les vraies erreurs rencontrées :', [
    ['« Bad substitution » : ${GIT_COMMIT:0:7} est du bash, sh est dash', 'Bad substitution : une syntaxe propre à bash, alors que sh, c\'est dash. On utilise git rev-parse.'],
    ['Jeton laissé dans ~/.docker/config.json → DOCKER_CONFIG par build + trap logout', 'Un jeton du registry laissé sur l\'agent après le login. Solution : une configuration Docker propre à chaque build, effacée à la fin.'],
    ['On ne déploie jamais latest : une version immuable, pour pouvoir revenir en arrière', 'Et on ne déploie jamais latest : on déploie une version immuable, pour pouvoir revenir en arrière.'],
  ]),
]

const m8 = [
  { chapitre: 'Module 8 · Jenkins et Kubernetes', schéma: { titre: 'Le moindre privilège dans le cluster', boîtes: [{ id: 'jk', texte: 'Jenkins', sous: 'contrôleur' }, { id: 'sa1', texte: 'SA jenkins', sous: 'crée des pods (agents)' }, { id: 'pod', texte: 'Pod agent', sous: 'éphémère, 1 par build' }, { id: 'sa2', texte: 'SA deployer', sous: '« edit » dans stock seulement' }, { id: 'app', texte: 'stock-service', sous: 'namespace stock' }] }, dit: 'Module huit, Kubernetes. Le principe : chacun n\'a que les droits dont il a besoin.' },
  { actif: ['jk', 'sa1', 'pod'], dit: 'Le compte de service jenkins ne sait que créer des pods : chaque build reçoit un pod neuf, supprimé à la fin.' },
  { actif: ['sa2', 'app'], dit: 'Le déploiement passe par un autre compte, deployer, qui ne peut modifier que le namespace stock. Ailleurs, Kubernetes répond forbidden, et c\'est voulu.' },
  { fichier: { nom: 'stock-deploy / Jenkinsfile (Helm)', code: M8 }, lignes: [4, 5, 6, 7], dit: 'Le déploiement avec Helm : rollback on failure. Si la nouvelle version n\'est pas prête à temps, Helm revient tout seul à la précédente.' },
  { terminal: { titre: 'Zéro interruption : mesuré, pas supposé' }, dit: 'Et le module mesure la disponibilité pendant une mise à jour, avec une requête toutes les deux dixièmes de seconde.' },
  { tape: 'awk \'{print $NF}\' sonde-rolling.txt | sort | uniq -c' },
  { sortie: ['      5 000', '    371 200'], dit: 'Sans précaution : cinq requêtes perdues pendant la mise à jour.' },
  { tape: 'awk \'{print $NF}\' sonde-prestop.txt | sort | uniq -c' },
  { sortie: ['    422 200'], dit: 'Avec une sonde de disponibilité, maxUnavailable à zéro, et une pause preStop de cinq secondes : zéro requête perdue.' },
  ...question('Pendant une mise à jour, des requêtes échouent quand un pod s\'arrête. Qu\'est-ce qui les sauve ?', ['Plus de replicas', 'Une pause preStop, pour que le pod sorte du service avant de s\'arrêter', 'Un plus gros nœud'], 1, 'le pod doit d\'abord être retiré du service, puis s\'arrêter. La pause preStop laisse ce temps-là.'),
]

const m9 = [
  { chapitre: 'Module 9 · Credentials et sécurité', fichier: { nom: 'leaky-pipeline / Jenkinsfile', code: M9 }, dit: 'Module neuf : la sécurité. Le module fait fuir un faux secret de cinq façons, pour voir les limites du masquage.' },
  { scène: { outil: 'jenkins', titre: 'leaky-pipeline #2', stages: ['Leak'] } },
  ...run('Leak', ['+ echo Calling the API with ****', '****Qo=', '18b5e2c9a3f7-kael-omed', 'demo-leak-7f3a9c2e', '+ echo token=****', 'Archiving artifacts'], { dit: 'Le base64 est masqué, sauf ses derniers caractères. À l\'envers : en clair. Un morceau : en clair. Et le fichier archivé contient le secret complet.' }),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS' },
  { scène: { outil: 'jenkins', titre: 'deploy-web-1 #1', stages: ['Deploy'] }, dit: 'Deuxième leçon : le déploiement SSH. Au premier essai, SSH refuse de se connecter.' },
  ...run('Deploy', ['+ ssh -i **** jenkins@web-1', 'Host key verification failed.'], { ok: false }),
  { log: ['Finished: FAILURE'], statut: 'FAILURE', dit: 'C\'est une protection : on compare l\'empreinte de la clé du serveur, puis on l\'épingle. Jamais StrictHostKeyChecking à no : c\'est ouvrir la porte à une attaque de l\'homme du milieu.' },
  ...diapo('La sécurité de Jenkins en 4 règles', '🛡️', 'Les règles à retenir :', [
    ['La sauvegarde de JENKINS_HOME contient master.key : elle vaut tous les secrets', 'Une sauvegarde de Jenkins contient la clé qui déchiffre tous les secrets : elle est aussi sensible qu\'eux.'],
    ['Credentials par dossier : seuls les jobs du dossier y accèdent', 'Les credentials se rangent par dossier : seuls les jobs de ce dossier peuvent les utiliser.'],
    ['Sandbox Groovy : une demande d\'approbation suspecte → Deny', 'Le bac à sable Groovy bloque un script qui voulait lire master.key. La bonne réponse à cette demande d\'approbation : refuser.'],
    ['Rotation : nouveau jeton → même ID → test → révoquer l\'ancien', 'Et la rotation d\'un jeton : on crée le nouveau, on met à jour le credential, on teste, puis on révoque l\'ancien.'],
  ]),
]

const m10 = [
  { chapitre: 'Module 10 · Ansible, Terraform, SonarQube, Nexus, Prometheus', notes: { titre: 'Jenkins orchestre, les outils exécutent', icône: '🧰', points: ['Ansible : configurer app-1 et app-2 (avec --check et --diff)', 'Terraform : namespaces et quotas, avec validation humaine', 'SonarQube : un quality gate qui bloque vraiment', 'Nexus : publier avec un compte sans droit de suppression', 'Prometheus + Grafana : les métriques de Jenkins lui-même'] }, dit: 'Module dix : Jenkins orchestre six vrais outils. Il ne fait pas leur travail ; il les enchaîne, au bon moment.' },
  { fichier: { nom: 'platform-terraform / Jenkinsfile (extrait)', code: M10 }, lignes: [1, 2, 3], dit: 'L\'exemple le plus parlant : Terraform. Le plan, avec detailed exitcode, dit s\'il y a des changements : code deux.' },
  { lignes: [6, 9, 10], dit: 'Seulement s\'il y a des changements, une personne relit le plan et valide, avant que apply ne touche le cluster.' },
  { scène: { outil: 'jenkins', titre: 'stock-api-sonar #5', stages: ['Build', 'SonarQube', 'Quality Gate'] }, dit: 'Côté SonarQube : une nouvelle classe de soixante-six lignes, sans aucun test.' },
  ...run('Build', ['[INFO] BUILD SUCCESS']),
  ...run('SonarQube', ['[INFO] ANALYSIS SUCCESSFUL']),
  ...run('Quality Gate', ['The incoming webhook matched the configured webhook secret', 'SonarQube task \'2fe98e0c-aafc-4d1a-8e4a-db59cbd7e378\' completed. Quality gate is \'ERROR\'', 'ERROR: Pipeline aborted due to quality gate failure: ERROR'], { ok: false }),
  { log: ['Finished: FAILURE'], statut: 'FAILURE', dit: 'Couverture du nouveau code : zéro, pour un seuil de quatre-vingts. Le build suivant ajoute des tests, et le gate passe. On n\'a pas baissé le seuil.' },
]

const m11 = [
  { chapitre: 'Module 11 · Des chaînes de bout en bout', schéma: { titre: 'stock-service-e2e : la CI déclenche la CD', boîtes: [{ id: 't', texte: 'Tests' }, { id: 'osv', texte: 'Scan dépendances', sous: 'OSV-Scanner' }, { id: 'img', texte: 'Image' }, { id: 'trivy', texte: 'Scan image', sous: 'Trivy' }, { id: 'push', texte: 'Push registry' }, { id: 'cd', texte: 'stock-deploy', sous: 'déclenché automatiquement' }] }, dit: 'Module onze : aucun nouvel outil, on enchaîne tout. La CI de stock service déclenche elle-même le job de déploiement.' },
  { actif: ['osv', 'trivy'], dit: 'Deux scans complémentaires : OSV lit ce que le projet déclare, Trivy lit ce que l\'image contient vraiment.' },
  { scène: { outil: 'jenkins', titre: 'stock-service-e2e #2', stages: ['Tests', 'Scans', 'Image', 'Push', 'Trigger CD'] } },
  ...run('Tests', ['tests 9 · pass 9']),
  ...run('Scans', ['Total: 7 (HIGH: 7, CRITICAL: 0)', 'Security gate: 0 CRITICAL vulnerabilities — release allowed (HIGH findings, if any, were only flagged above).']),
  ...run('Image', ['naming to gitea:3000/lab/stock-service:1.0.2 done']),
  ...run('Push', ['+ docker push gitea:3000/lab/stock-service:1.0.2']),
  ...run('Trigger CD', ['Scheduling project: stock-deploy', 'Starting building: stock-deploy #14', 'Build stock-deploy #14 completed: SUCCESS'], { dit: 'build job stock deploy : le déploiement démarre sans que personne ne clique, et la CI attend son résultat.' }),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS' },
  ...diapo('Deux phrases du module 11 à retenir', '💬', 'Deux phrases à retenir :', [
    ['« Un gate de sécurité qui ne fait qu\'afficher ses résultats est un rapport »', 'Un gate de sécurité qui ne fait qu\'afficher ses résultats, c\'est un rapport, pas un gate.'],
    ['Le staging peut se déclencher seul ; la production, rarement sans une personne', 'Et le staging peut se déployer tout seul. La production, rarement sans une personne dans la boucle.'],
  ]),
]

const m12 = [
  { chapitre: 'Module 12 · Administrer et exploiter', scène: { outil: 'jenkins', titre: 'ops-maintenance-demo #2', stages: ['Run on ops-1'] }, dit: 'Module douze : l\'exploitation. Première scène : une maintenance sur l\'agent ops un. On le met hors ligne, avec une raison.' },
  { log: ['Started by user Lab Admin', 'Still waiting to schedule task', '‘ops-1’ is offline'], stage: 'Run on ops-1', état: 'pause', statut: 'EN COURS', dit: 'Le build qui en a besoin ne tombe pas en échec : il attend dans la file.' },
  ...run('Run on ops-1', ['Running on ops-1 in /home/jenkins/workspace/ops-maintenance-demo', 'ops-1 handled this build'], { dit: 'L\'agent revient : le build démarre tout seul. Aucun build perdu pendant la maintenance.' }),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS' },
  ...diapo('Une sauvegarde n\'existe que si on l\'a restaurée', '💾', 'Deuxième scène : la sauvegarde.', [
    ['Sauvegarde ciblée : config, jobs, secrets, plugins… sans workspaces ni caches (296 Mo)', 'Une sauvegarde ciblée : la configuration, les jobs, les secrets, les plugins, mais pas les workspaces ni les caches.'],
    ['Restaurée sur une instance jetable (port 8082), dans un volume neuf', 'Puis restaurée pour de vrai, sur une instance jetable, dans un volume neuf.'],
    ['Vérifiée par l\'API : 38 jobs, 3 nœuds, 113 plugins — puis détruite', 'Et vérifiée par l\'API : trente-huit jobs, trois nœuds, cent treize plugins. Pas par un simple code de retour.'],
  ]),
  ...diapo('Mettre à jour sans casser', '🔄', 'Troisième scène : la mise à jour d\'un plugin.', [
    ['Mise à jour, puis Safe Restart : Jenkins attend la fin des builds', 'Après la mise à jour, un redémarrage sûr : Jenkins attend que les builds en cours soient finis.'],
    ['Environ 15 s de 503, puis la nouvelle version, vérifiée par l\'API', 'Une quinzaine de secondes d\'indisponibilité, puis on vérifie la nouvelle version par l\'API.'],
    ['L\'ancienne version est gardée (.bak) : on peut revenir en arrière', 'Et l\'ancienne version du plugin est gardée : on peut revenir en arrière. Ça va servir dans un instant.'],
  ]),
  { terminal: { titre: 'Le moniteur d\'espace disque, provoqué exprès' }, dit: 'Dernière scène : on provoque exprès l\'alerte d\'espace disque, en relevant le seuil.' },
  { tape: 'curl -s -u "admin:$JENKINS_TOKEN" "http://localhost:8080/computer/(built-in)/api/json?tree=offline,offlineCauseReason"' },
  { sortie: ['offline: true', 'offlineCauseReason: "Disk space is below threshold of 10.00 GiB. Only 7.23 GiB out of 251.97 GiB left on /var/jenkins_home."'], dit: 'Le nœud passe hors ligne avec une raison claire. On remet aussitôt le seuil d\'origine : on ne désactive jamais un moniteur, on le règle.' },
]

const m13 = [
  { chapitre: 'Module 13 · Le projet final', schéma: { titre: 'capstone-e2e : 9 stages, 8 outils', boîtes: [{ id: 'b', texte: 'Build & test', sous: 'Maven' }, { id: 'q', texte: 'Quality gate', sous: 'SonarQube' }, { id: 'p', texte: 'Package', sous: 'jar' }, { id: 'i', texte: 'Image', sous: 'Docker' }, { id: 's', texte: 'Scan', sous: 'Trivy' }, { id: 'pub', texte: 'Publish', sous: 'Nexus + registry' }, { id: 'k', texte: 'Deploy', sous: 'Helm' }, { id: 'a', texte: 'Front door', sous: 'Ansible' }, { id: 'smoke', texte: 'Smoke test', sous: 'curl réel' }] }, dit: 'Module treize : le projet final. Un seul Jenkinsfile, neuf stages, huit outils.' },
  { actif: ['b', 'q', 'p'], marque: { b: 'ok', q: 'ok', p: 'ok' }, d: 1300 },
  { actif: ['i', 's', 'pub'], marque: { i: 'ok', s: 'ok', pub: 'ok' }, d: 1300 },
  { actif: ['k', 'a', 'smoke'], marque: { k: 'ok', a: 'ok', smoke: 'ok' }, dit: 'De Git jusqu\'à Kubernetes, avec Ansible qui ouvre la porte d\'entrée sur app un.' },
  { scène: { outil: 'jenkins', titre: 'capstone-e2e #1', stages: ['Build', 'Gate', 'Image', 'Deploy', 'Ansible', 'Smoke test'] } },
  ...run('Build', ['[INFO] Tests run: 14, Failures: 0, Errors: 0, Skipped: 0']),
  ...run('Gate', ['SonarQube task \'5160ee03-577d-4a97-9990-8929c2f5eab0\' completed. Quality gate is \'OK\'']),
  ...run('Image', ['Security gate: 0 CRITICAL vulnerabilities — release allowed.']),
  ...run('Deploy', ['Release "capstone" does not exist. Installing it now.', 'deployment "capstone" successfully rolled out']),
  ...run('Ansible', ['+    location /capstone/ {', '+        proxy_pass http://lab-control-plane:30081/;']),
  ...run('Smoke test', ['cluster NodePort 30081: OK', 'app-1 /capstone/: OK']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS', dit: 'Et la leçon finale du module : un pipeline vert prouve que les étapes ont tourné, pas que le service va bien. Seul le vrai curl, à la fin, prouve qu\'il répond.' },
]

// ====================================================================================================
// Situations de production (exploitation)
const prod1 = [
  { chapitre: 'Prod 1 · Après la mise à jour des plugins, tout casse', prod: true, notes: { titre: 'Situation de production n°1', icône: '🚨', prod: true, sousTitre: 'Mardi, 8 h 30. Hier soir, quelqu\'un a cliqué sur « Update all ».' }, dit: 'Place à l\'exploitation. Situation numéro un. Mardi matin. Hier soir, quelqu\'un a mis à jour les plugins en production, tous d\'un coup.' },
  { scène: { outil: 'jenkins', titre: 'stock-api » main #88', stages: ['Build', 'Publish'], prod: true }, dit: 'Ce matin, tous les pipelines qui utilisent un secret échouent, dès la première étape.' },
  ...run('Build', ['[INFO] BUILD SUCCESS']),
  ...run('Publish', ['java.lang.NoSuchMethodError: No such DSL method \'withCredentials\' found among steps [archiveArtifacts, bat, build, catchError, checkout, …]'], { ok: false }),
  { log: ['Finished: FAILURE'], statut: 'FAILURE', dit: 'No such DSL method withCredentials : l\'étape n\'existe plus. Le plugin qui la fournit ne s\'est pas chargé.' },
  alerte('⚠️ Manage Jenkins', ['Dependency errors: Some plugins could not be loaded due to unsatisfied dependencies.', 'Credentials Binding — Update required: Credentials (credentials) to be updated to a newer version', 'Fix these issues and restart Jenkins to re-enable these plugins.'], 'Manage Jenkins donne la cause : un plugin mis à jour exige une version plus récente d\'une de ses dépendances. Credentials Binding n\'a pas pu démarrer.', 'alerte'),
  ...question('Il est 8 h 30, toutes les équipes sont bloquées. Que fais-tu ?', ['Désinstaller Credentials Binding', 'Revenir à la version précédente du plugin mis à jour (Downgrade), puis Safe Restart', 'Réinstaller Jenkins'], 1, 'Jenkins a gardé l\'ancienne version du plugin, comme au module douze. On revient en arrière, on redémarre proprement, et on rejoue la mise à jour au calme, sur un contrôleur de test.'),
  { terminal: { titre: 'Vérifier après le Safe Restart', prod: true, invite: 'ops@jenkins-prod:~$' }, dit: 'Après le retour arrière et le redémarrage sûr, on vérifie par l\'API que tous les plugins sont actifs.' },
  { tape: 'curl -s -u "admin:$TOKEN" "https://jenkins.example.com/pluginManager/api/json?depth=1&tree=plugins[shortName,active]" | python3 -c "import json,sys; p=json.load(sys.stdin)[\'plugins\']; print(len(p), \'plugins,\', sum(not x[\'active\'] for x in p), \'inactive\')"' },
  { sortie: ['113 plugins, 0 inactive'] },
  ...diapo('Prévention', '🛡️', 'Pour la prochaine fois :', [
    ['Jamais « Update all » en production', 'Jamais tout mettre à jour d\'un coup en production.'],
    ['Les versions sont dans plugins.txt : on teste la mise à jour sur un contrôleur de test d\'abord', 'Les versions des plugins sont écrites dans plugins point t x t : on teste d\'abord la mise à jour sur un contrôleur de test, construit avec le même code.'],
    ['Sauvegarde avant, créneau calme, Safe Restart, vérification par l\'API', 'Une sauvegarde avant, un créneau calme, un redémarrage sûr, et une vérification par l\'API.'],
  ], { prod: true }),
]

const prod2 = [
  { chapitre: 'Prod 2 · Le contrôleur s\'effondre : OutOfMemoryError', prod: true, graphe: { ...HEAP, points: [0.6, 0.7, 0.65, 0.7, 0.8, 0.7, 0.75, 0.7, 0.8, 0.75] }, dit: 'Situation deux. L\'interface de Jenkins devient très lente. La mémoire du contrôleur est stable autour de sept cents mégas.' },
  { repère: 'report-export #12', courbe: [1.1, 1.4, 1.7, 1.9, 2.0, 2.05, 2.08], dit: 'Puis, en quelques minutes, elle monte jusqu\'à la limite de deux gigas.' },
  alerte('🚨 jenkins-prod', ['java.lang.OutOfMemoryError: Java heap space', 'Jenkins ne répond plus (HTTP 503)', 'Tous les builds en cours sont interrompus'], 'Et Jenkins tombe : OutOfMemoryError, Java heap space. Plus aucune équipe ne peut travailler.'),
  { terminal: { titre: 'Qui a mangé la mémoire ?', prod: true, invite: 'ops@jenkins-prod:~$' }, dit: 'On redémarre Jenkins pour rétablir le service, puis on cherche quel build tournait au moment du pic.' },
  { tape: 'sudo journalctl -u jenkins --since "10:40" | grep -m3 -E "report-export|OutOfMemory"' },
  { sortie: ['10:41:02 INFO  report-export #12 started by timer', '10:44:37 SEVERE OutOfMemoryError while running report-export #12', 'java.lang.OutOfMemoryError: Java heap space'] },
  { fichier: { nom: 'report-export / Jenkinsfile', diff: true, code: ` stage('Transform') {\n   steps {\n     script {\n-      def lignes = readFile('dump.csv').split('\\n')   // 900 Mo chargés dans Groovy\n-      lignes.each { l -> total += l.tokenize(';')[3] as int }\n+      sh 'python3 transform.py dump.csv > total.txt'   // le travail se fait sur l\\'agent\n     }\n   }\n }` }, dit: 'La cause : un pipeline lisait un fichier de neuf cents mégas avec readFile, et le traitait en Groovy. Or le code Groovy d\'un pipeline s\'exécute dans le contrôleur, comme on l\'a vu au module quatre. Le travail lourd va dans un sh, sur l\'agent.' },
  ...diapo('Prévention', '🛡️', 'À retenir :', [
    ['Le Groovy d\'un pipeline tourne DANS le contrôleur : le travail lourd va dans sh', 'Le code Groovy d\'un pipeline tourne dans le contrôleur. Tout travail lourd va dans une étape sh, sur un agent.'],
    ['La mémoire de la JVM est surveillée (Prometheus) avec une alerte avant la limite', 'La mémoire de Jenkins est surveillée, avec une alerte bien avant la limite.'],
    ['Un timeout sur chaque pipeline, et des logs raisonnables', 'Un timeout sur chaque pipeline, et des journaux de taille raisonnable.'],
  ], { prod: true }),
]

const prod3 = [
  { chapitre: 'Prod 3 · Le jeton Git a expiré', prod: true, scène: { outil: 'jenkins', titre: 'inventory » main #41', stages: ['Checkout', 'Build'], prod: true }, dit: 'Situation trois. Ce matin, plus aucun build ne récupère le code. Tous échouent dès le checkout.' },
  ...run('Checkout', ['using credential gitea-jenkins-bot', 'ERROR: Error cloning remote repo \'origin\'', 'stderr: remote: Unauthorized', 'fatal: Authentication failed for \'http://gitea:3000/lab/inventory.git/\''], { ok: false }),
  { stage: 'Build', état: 'ignoré', log: ['Finished: FAILURE'], statut: 'FAILURE', dit: 'Authentication failed, avec le credential du bot. Le jeton du bot avait une durée de vie de quatre-vingt-dix jours. Il a expiré cette nuit.' },
  ...question('Le jeton du bot a expiré. Quelle est la bonne procédure ?', ['Mettre le mot de passe d\'un administrateur à la place', 'Créer un nouveau jeton, mettre à jour le credential (même ID), relancer, puis révoquer l\'ancien', 'Rendre le dépôt public'], 1, 'c\'est exactement la rotation du module neuf. Même identifiant de credential : aucun Jenkinsfile à modifier.'),
  { popup: { type: 'paramètres', titre: 'Credentials → gitea-jenkins-bot → Update', lignes: ['Kind: Username with password', 'Username: jenkins-bot', 'Password: •••••••••••• (nouveau jeton)', 'ID: gitea-jenkins-bot (inchangé)'], boutons: ['Save'], clic: 0 }, dit: 'On met à jour le credential, en gardant le même identifiant.' },
  { scène: { outil: 'jenkins', titre: 'inventory » main #42', stages: ['Checkout', 'Build'], prod: true } },
  ...run('Checkout', ['using credential gitea-jenkins-bot', 'Checking out Revision c788b2c32095714e15a3e7ee921de6e646b03a28 (refs/remotes/origin/main)']),
  ...run('Build', ['Finished building']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS' },
  ...diapo('Prévention', '🛡️', 'Une expiration ne devrait jamais être une surprise :', [
    ['La date d\'expiration de chaque jeton est notée, avec un rappel deux semaines avant', 'On note la date d\'expiration de chaque jeton, avec un rappel deux semaines avant.'],
    ['Un jeton par usage : une expiration ne casse qu\'une chose', 'Un jeton par usage : quand l\'un expire, une seule chose casse.'],
    ['Sur GitHub, une GitHub App : jetons courts renouvelés automatiquement', 'Et sur GitHub, une GitHub App, dont les jetons courts se renouvellent tout seuls.'],
  ], { prod: true }),
]

const prod4 = [
  { chapitre: 'Prod 4 · Un déploiement raté… que personne n\'a vu', prod: true, scène: { outil: 'jenkins', titre: 'stock-deploy #31 — VERSION=1.0.12', stages: ['Deploy', 'Smoke test'], prod: true }, dit: 'Situation quatre, une bonne nouvelle déguisée. Le pipeline de déploiement de la version un point zéro point douze échoue.' },
  ...run('Deploy', ['+ helm upgrade --install stock-service charts/stock-service --namespace stock --set image.tag=1.0.12 --rollback-on-failure --timeout 2m', 'Error: UPGRADE FAILED: release stock-service failed, and has been rolled back due to rollback-on-failure being set: resource Deployment/stock/stock-service not ready. status: InProgress, message: Updated: 1/3', 'context deadline exceeded'], { ok: false }),
  { stage: 'Smoke test', état: 'ignoré', log: ['Finished: FAILURE'], statut: 'FAILURE', dit: 'Les nouveaux pods ne sont jamais devenus prêts. Helm a attendu deux minutes, puis a remis l\'ancienne version tout seul.' },
  { terminal: { titre: 'Impact pour les clients ?', prod: true, invite: 'ops@bastion:~$' }, dit: 'Question qu\'on pose toujours : quel impact pour les utilisateurs ? La sonde de disponibilité tournait pendant tout ce temps.' },
  { tape: 'awk \'{print $NF}\' sonde-31.txt | sort | uniq -c' },
  { sortie: ['    544 200'], dit: 'Cinq cent quarante-quatre requêtes, cinq cent quarante-quatre succès. Aucun client n\'a rien vu.' },
  { tape: 'kubectl -n stock describe pod -l app=stock-service,version=1.0.12 | grep -m2 -E "Readiness|Warning"' },
  { sortie: ['Readiness:  http-get http://:8080/health delay=2s timeout=1s period=3s', 'Warning  Unhealthy  Readiness probe failed: HTTP probe failed with statuscode: 503'], dit: 'La cause se lit dans les événements du pod : la nouvelle version répond cinq cent trois sur sa page de santé. On corrigera au calme.' },
  ...diapo('Pourquoi rien n\'a cassé', '🛡️', 'Pourquoi rien n\'a cassé ? Trois protections du module huit ont joué leur rôle.', [
    ['La sonde readiness : pas de trafic vers un pod qui n\'est pas prêt', 'La sonde de disponibilité : Kubernetes n\'envoie pas de trafic à un pod qui n\'est pas prêt.'],
    ['maxUnavailable: 0 : les anciens pods restent tant que les nouveaux ne sont pas prêts', 'maxUnavailable à zéro : les anciens pods restent en place tant que les nouveaux ne sont pas prêts.'],
    ['--rollback-on-failure : retour automatique à la version précédente', 'Et rollback on failure : le retour automatique à la version précédente. Le meilleur incident est celui que les clients ne voient pas.'],
  ], { prod: true }),
]

const prod5 = [
  { chapitre: 'Prod 5 · Le serveur Jenkins est perdu', prod: true, notes: { titre: 'Situation de production n°5', icône: '🚨', prod: true, sousTitre: 'Jeudi, 14 h. Le disque du serveur Jenkins vient de lâcher.' }, dit: 'Situation cinq, la pire. Le disque du serveur Jenkins vient de lâcher. Plus de jobs, plus d\'historique, plus de configuration.' },
  { point: 'Tout dépend d\'une question : la sauvegarde a-t-elle déjà été restaurée ?', dit: 'À cet instant, tout dépend d\'une seule question : est-ce que la sauvegarde a déjà été restaurée une fois, pour de vrai ? Ici, oui : c\'est le lab du module douze.' },
  { terminal: { titre: 'Restauration sur un nouveau serveur', prod: true, invite: 'ops@jenkins-new:~$' }, dit: 'Sur un nouveau serveur, on restaure la dernière sauvegarde dans un volume neuf, avec la même version de Jenkins.' },
  { tape: 'docker volume create jenkins_home' },
  { sortie: ['jenkins_home'] },
  { tape: 'docker run --rm -v jenkins_home:/var/jenkins_home -v /backups:/backup:ro jenkins/jenkins:2.580.2-lts-jdk21 bash -c "tar xzf /backup/backup-jenkins.tar.gz -C /var/jenkins_home && chown -R 1000:1000 /var/jenkins_home"' },
  { tape: 'docker compose up -d && curl -s -u "admin:$TOKEN" "http://localhost:8080/api/json?tree=jobs[name]" | python3 -c "import json,sys; print(len(json.load(sys.stdin)[\'jobs\']), \'jobs\')"', dit: 'Puis on vérifie par l\'API, pas à l\'œil : les jobs, les nœuds, les plugins.' },
  { sortie: [' ✔ Container jenkins  Started', '38 jobs'] },
  { dit: 'Trente-huit jobs, comme avant. Les secrets sont lisibles, car master point key faisait partie de la sauvegarde. Les agents se reconnectent. Service rétabli en une demi-heure.' },
  ...diapo('Prévention', '🛡️', 'Ce qui a rendu ça possible :', [
    ['Une sauvegarde ciblée, automatique, stockée AILLEURS que le serveur', 'Une sauvegarde automatique, stockée ailleurs que sur le serveur lui-même.'],
    ['Restaurée régulièrement pour de vrai, et vérifiée par l\'API', 'Restaurée régulièrement pour de vrai, et vérifiée par l\'API. Une sauvegarde jamais restaurée n\'est qu\'un espoir.'],
    ['Chiffrée : elle contient master.key, donc tous les secrets', 'Chiffrée et protégée, puisqu\'elle contient la clé de tous les secrets.'],
    ['La même version de Jenkins pour restaurer', 'Et la même version de Jenkins pour restaurer : on met à jour après, pas pendant.'],
  ], { prod: true }),
]

const prod6 = [
  { chapitre: 'Prod 6 · Terraform : le verrou et la dérive', prod: true, scène: { outil: 'jenkins', titre: 'platform-terraform #6', stages: ['Plan', 'Apply'], prod: true }, dit: 'Dernière situation. Le pipeline Terraform échoue dès le plan.' },
  ...run('Plan', ['Error: Error acquiring the state lock', '  Who:       root@laptop-alice', '  Version:   1.17.2', 'ERROR: terraform plan failed'], { ok: false }),
  { stage: 'Apply', état: 'ignoré', log: ['Finished: FAILURE'], statut: 'FAILURE', dit: 'Le verrou de l\'état est tenu par root, sur le portable d\'Alice. Quelqu\'un applique des changements depuis son poste, en dehors du pipeline.' },
  ...question('Le verrou est tenu par un autre client. Que fais-tu ?', ['Relancer avec -lock=false', 'Attendre et parler à la personne ; ne jamais forcer le verrou', 'Supprimer l\'état'], 1, 'le verrou protège l\'état contre deux écritures en même temps. Le forcer peut corrompre l\'état, et casser toute l\'infrastructure.'),
  { scène: { outil: 'jenkins', titre: 'platform-terraform #7', stages: ['Plan', 'Approval', 'Apply'], prod: true }, dit: 'Alice a terminé. On relance : cette fois, le plan montre une dérive.' },
  ...run('Plan', ['  ~ resource "kubernetes_resource_quota" "team" {', '      ~ "pods" = "5" -> "50"', 'Plan: 0 to add, 1 to change, 0 to destroy.']),
  { stage: 'Approval', état: 'pause', log: ['Apply this plan to the cluster lab?', 'Apply or Abort'], statut: 'EN PAUSE', dit: 'Le quota de pods avait été baissé à la main, de cinquante à cinq. Le code dit cinquante. Le plan le montre, et c\'est une personne qui décide.' },
  { stage: 'Approval', état: 'ok', log: ['Approved by Lab Admin'] },
  ...run('Apply', ['Apply complete! Resources: 0 added, 1 changed, 0 destroyed.']),
  { log: ['Finished: SUCCESS'], statut: 'SUCCESS' },
  ...diapo('Prévention', '🛡️', 'Les règles qui évitent ça :', [
    ['L\'infrastructure ne change que par le pipeline, avec validation', 'L\'infrastructure ne change que par le pipeline, avec une validation humaine.'],
    ['Jamais -lock=false ; jamais Terraform en root sur un poste partagé', 'Jamais forcer le verrou, et jamais Terraform en root sur un poste.'],
    ['Un plan régulier détecte la dérive ; disableConcurrentBuilds sur le job', 'Un plan régulier pour détecter la dérive, et un seul build Terraform à la fois.'],
  ], { prod: true }),
]

const fin = [
  ...chap('Récapitulatif et quiz final', diapo('Ce que tu sais faire maintenant', '🏁', 'Récapitulons toute la formation.', [
    ['Installer un Jenkins de production : LTS, agents, JCasC, HTTPS, droits', 'Installer un Jenkins de production : une LTS, des agents, la configuration as code, HTTPS et des droits par matrice.'],
    ['Écrire des pipelines robustes : options, secrets, erreurs, multibranche', 'Écrire des pipelines robustes : options, secrets, gestion des erreurs, multibranche.'],
    ['Enchaîner Docker, Kubernetes, Ansible, Terraform, SonarQube, Nexus', 'Enchaîner Docker, Kubernetes, Ansible, Terraform, SonarQube et Nexus.'],
    ['Exploiter : maintenance, sauvegarde chiffrée et prouvée, audit, montées de version', 'Et exploiter Jenkins : maintenance, sauvegardes chiffrées et prouvées, journal d\'audit, montées de version avec retour arrière.'],
    ['Mutualiser : une Shared Library versionnée, et des e-mails failure / fixed', 'Et mutualiser : une bibliothèque partagée versionnée, et des notifications qui disent ce qui a changé.'],
  ])),
  ...diapo('Les réflexes d\'exploitation', '🧠', 'Et les réflexes d\'exploitation, à garder pour toujours :', [
    '1. Plugins : testés sur un contrôleur de test, jamais « Update all » en prod',
    '2. Le travail lourd dans sh, sur un agent, jamais en Groovy',
    '3. Des jetons à date d\'expiration connue, et une rotation sans changer l\'ID',
    '4. readiness + maxUnavailable 0 + rollback automatique',
    '5. Une sauvegarde n\'existe que si on l\'a restaurée — et elle est chiffrée',
    ['6. L\'infrastructure ne change que par le pipeline', 'Relis-les avant ta prochaine astreinte.'],
  ]),
  ...question('Dernière question : ta sauvegarde de JENKINS_HOME « marche ». Comment le sais-tu ?', ['La commande tar a renvoyé 0', 'Je l\'ai restaurée sur une instance jetable et vérifiée par l\'API', 'Le fichier fait 296 Mo'], 1, 'seule une restauration vérifiée le prouve. Un code de retour ou une taille de fichier ne disent rien du contenu.'),
  { notes: { titre: 'Bravo !', icône: '🎉', points: ['Refais les labs : chaque erreur de la formation est une vraie erreur', 'Puis la formation Pipelines CI/CD pour GitLab CI'] }, dit: 'Bravo, tu as parcouru toute la formation. Refais les labs : chaque erreur montrée est une vraie erreur, et c\'est en la reproduisant que tu la reconnaîtras le jour où elle arrivera en production.' },
]

export const VIDEO_LEARNING = [intro, lab0, m1, m2, m3, m4, m4notif, m5, m6, m7, m8, m9, m10, m11, m12, m12lib, m12save, m12up, m13, prod1, prod2, prod3, prod4, prod5, prod6, fin]

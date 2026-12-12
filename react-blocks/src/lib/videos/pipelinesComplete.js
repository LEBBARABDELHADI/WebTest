// Vidéo complète de « Pipelines CI/CD par la pratique » (Jenkins et GitLab CI, en français) : les notions, les
// 8 projets et les 3 projets complets (explication + code + démo), puis six situations de production autour du
// déploiement. SIMULATION : écrans reconstitués ; les démos des leçons sont celles de la formation.
import { DEMOS } from '../pipelines/demos.js'
import { run, diapo, question, alerte, chap } from './aides.js'

const P1_JENKINS = `pipeline {
  agent any                              // où tourner : n'importe quel agent
  stages {
    stage('Build') {
      steps {
        echo "Build n°\${env.BUILD_NUMBER}"
        sh 'mvn -B -DskipTests compile'
      }
    }
    stage('Test') {
      steps { sh 'mvn -B test' }
    }
    stage('Package') {
      steps { sh 'mvn -B -DskipTests package' }
    }
  }
}`
const P1_GITLAB = `stages: [build, test, package]          # ordre des phases

default:
  image: maven:3.9-eclipse-temurin-21   # chaque job tourne dans ce conteneur

compiler:
  stage: build
  script:
    - mvn -B -DskipTests compile

tester:
  stage: test
  script: mvn -B test

empaqueter:
  stage: package
  script: mvn -B -DskipTests package`
const P2_GITLAB = `cache:                                  # dépendances gardées d'un pipeline à l'autre
  key: maven
  paths: [.m2/repository]

compiler:
  stage: build
  script: mvn -B -DskipTests package
  artifacts:                            # le .jar est transmis aux jobs suivants
    paths: [target/*.jar]
    expire_in: 1 week

tests:
  stage: test
  script: mvn -B test
  artifacts:
    when: always                        # même si les tests échouent
    reports:
      junit: target/surefire-reports/TEST-*.xml`
const P3_JENKINS = `stage('Analyse SonarQube') {
  steps {
    withSonarQubeEnv('sonarqube') {   // URL et jeton du serveur configuré
      sh 'mvn -B org.sonarsource.scanner.maven:sonar-maven-plugin:sonar -Dsonar.projectKey=demo'
    }
  }
}
stage('Quality Gate') {
  steps {
    timeout(time: 5, unit: 'MINUTES') {
      // attend le verdict envoyé par le webhook de SonarQube
      waitForQualityGate abortPipeline: true
    }
  }
}`
const P4_JENKINS = `environment {
  IMAGE = 'registry.gitlab.com/labo/demo'
  TAG   = "b\${env.BUILD_NUMBER}"          // tag traçable : numéro du build
}
stages {
  stage('Image') {
    steps { sh 'docker build -t "$IMAGE:$TAG" .' }
  }
  stage('Push') {
    steps {
      withCredentials([usernamePassword(credentialsId: 'registry-cred',
                       usernameVariable: 'REG_USER', passwordVariable: 'REG_PASS')]) {
        sh '''
          echo "$REG_PASS" | docker login -u "$REG_USER" --password-stdin registry.gitlab.com
          docker push "$IMAGE:$TAG"
        '''
      }
    }
  }
}`
const P5_JENKINS = `parameters {
  string(name: 'VERSION', defaultValue: '1.0.0', description: 'Version à livrer')
  choice(name: 'CIBLE', choices: ['dev', 'test', 'prod'], description: 'Environnement')
  booleanParam(name: 'SAUTER_TESTS', defaultValue: false, description: 'Sauter les tests ?')
}
environment {
  APP       = 'demo'                          // variable simple
  API_TOKEN = credentials('api-token')        // secret : masqué (****) dans les logs
}
stages {
  stage('Tests') {
    when { expression { !params.SAUTER_TESTS } }
    steps { sh 'mvn -B test' }
  }
  stage('Appel API') {
    steps {
      // guillemets simples : c'est le shell qui lit le secret, pas Groovy
      sh 'curl -sf -H "Authorization: Bearer $API_TOKEN" https://httpbin.org/bearer'
    }
  }
}`
const P6_JENKINS = `stage('DEV') {                             // toutes les branches
  steps { script { deployer('dev') } }
}
stage('TEST') {
  when { anyOf { branch 'main'; branch 'develop' } }
  steps { script { deployer('test') } }
}
stage('PROD') {
  when { branch 'main' }                   // seulement main
  steps { script { deployer('prod') } }
}`
const P7_JENKINS = `pipeline {
  agent none                                 // aucun exécuteur bloqué pendant l'attente
  stages {
    stage('PROD') {
      when { branch 'main' }
      options { timeout(time: 1, unit: 'DAYS') }   // abandon si personne ne valide
      input {
        message 'Déployer en production ?'
        ok 'Oui, déployer'
        submitter 'release-managers'         // qui a le droit de valider
        parameters { string(name: 'TICKET', description: 'Ticket de changement') }
      }
      agent any                              // l'agent n'est pris qu'après la validation
      steps { script { deployer('prod') } }
    }
  }
}`
const P8_JENKINS = `post {
  failure {
    slackSend channel: '#ci', color: 'danger',
              message: "❌ \${env.JOB_NAME} #\${env.BUILD_NUMBER} en échec : \${env.BUILD_URL}"
  }
  fixed {                                  // réussi après un échec
    slackSend channel: '#ci', color: 'good',
              message: "✅ \${env.JOB_NAME} est réparé (#\${env.BUILD_NUMBER})"
  }
}`

// Supervision de la production (taux d'erreurs 5xx) : avant, pendant et après l'incident.
const NORMAL = [0.2, 0.3, 0.2, 0.4, 0.3, 0.2, 0.3, 0.2, 0.3, 0.4, 0.2, 0.3, 0.2, 0.3, 0.2]
const PIC = [0.4, 3.5, 9.8, 14.2, 18.9, 21.4, 22.8]
const ERREURS = { titre: 'demo — production', légende: 'Erreurs HTTP 5xx (% des requêtes)', unité: '%', max: 30, seuil: 5, prod: true, largeur: 34 }

// ====================================================================================================
const intro = [
  ...chap('Bienvenue : ce que tu vas comprendre', diapo('Pipelines CI/CD — la vidéo complète', '🎬', 'Bienvenue dans la vidéo complète de la formation Pipelines CI/CD. Le même pipeline, écrit avec Jenkins et avec GitLab CI, du premier stage jusqu\'au déploiement en production.', [
    '1. Les notions : stage, job, runner, artefact, cache',
    '2. Les 8 projets : tests, qualité, Docker, variables, environnements, validation, notifications',
    '3. Les 3 projets complets, de Git à Kubernetes',
    ['🚨 6 situations de production autour du déploiement', 'Puis six situations de production, toutes autour du déploiement : ce qui casse vraiment, et comment on s\'en sort.'],
    ['🤔 Des questions pour vérifier que tu as compris', 'Et quelques questions en chemin, pour vérifier que tu as compris.'],
  ])),
]

const notions = [
  ...chap('Les notions communes à tous les outils', diapo('Un pipeline, c\'est quoi ?', '🧩', 'D\'abord, les notions. Elles sont les mêmes dans tous les outils de CI : seuls les mots changent.', [
    ['Stage : une grande phase (build, test, deploy), exécutée dans l\'ordre', 'Un stage est une grande phase : build, test, déploiement. Les stages s\'exécutent dans l\'ordre.'],
    ['Job / steps : le travail concret, les commandes', 'Dans un stage, les jobs, ou les steps, sont les commandes concrètes.'],
    ['Agent / runner : la machine qui exécute', 'L\'agent chez Jenkins, le runner chez GitLab : c\'est la machine qui exécute.'],
    ['Artefact : un fichier produit, gardé et transmis (le .jar, l\'image)', 'Un artefact, c\'est un fichier produit par le pipeline et qu\'on garde : le jar, le rapport, l\'image.'],
    ['Cache : de quoi aller plus vite (les dépendances), jamais indispensable', 'Et le cache sert seulement à aller plus vite, par exemple les dépendances Maven. Un pipeline doit marcher même avec un cache vide.'],
  ])),
  ...diapo('Le même vocabulaire, deux outils', '🔀', 'Voici la correspondance entre Jenkins et GitLab. Garde-la en tête pendant toute la vidéo.', [
    'Jenkinsfile  ↔  .gitlab-ci.yml',
    'agent  ↔  runner (+ image:)',
    'stage + steps  ↔  stage + job + script',
    'archiveArtifacts  ↔  artifacts:',
    'when { … }  ↔  rules:',
    'input  ↔  when: manual',
    ['post { failure }  ↔  stage .post + when: on_failure', 'Le principe est identique ; seule la syntaxe change.'],
  ]),
  ...question('Ton pipeline est très lent la première fois, puis rapide. Qu\'est-ce qui explique ça ?', ['Un artefact', 'Le cache des dépendances, vide au premier passage', 'Le webhook'], 1, 'au premier passage, le cache est vide : Maven télécharge tout. Les fois suivantes, les dépendances sont déjà là.'),
]

const labo = [
  ...chap('Étape 0 · Le labo', diapo('Le labo de la formation', '🧪', 'Étape zéro : le labo. Pour pratiquer, il faut trois choses.', [
    ['Jenkins dans Docker, avec Maven, Docker et kubectl', 'Un Jenkins dans Docker, qui contient déjà Maven, Docker et kubectl.'],
    ['Un runner GitLab enregistré sur ton projet', 'Un runner GitLab, enregistré sur ton projet.'],
    ['Une petite appli Java testée : demo', 'Et une petite application Java, avec un test : le projet demo.'],
  ])),
  ...DEMOS.labo,
]

const p1 = [
  { chapitre: 'Projet 1 · Le pipeline simple', fichier: { nom: 'Jenkinsfile', code: P1_JENKINS }, dit: 'Projet un : le squelette de tout pipeline. Côté Jenkins, un Jenkinsfile.' },
  { lignes: [2], dit: 'agent any : le pipeline peut tourner sur n\'importe quel agent.' },
  { lignes: [4, 5, 6, 7, 8, 9], dit: 'Le stage Build : son bloc steps contient les commandes. echo affiche le numéro du build, sh lance Maven.' },
  { lignes: [10, 13], dit: 'Puis Test et Package, dans l\'ordre.' },
  { fichier: { nom: '.gitlab-ci.yml', code: P1_GITLAB }, lignes: [1], dit: 'Le même pipeline dans GitLab. La première ligne fixe l\'ordre des stages.' },
  { lignes: [3, 4], dit: 'default image : chaque job démarre dans un conteneur neuf, avec Maven et Java.' },
  { lignes: [6, 7, 8, 9], dit: 'Et chaque job dit à quel stage il appartient, et quel script il lance.' },
  ...DEMOS.p1.slice(1),                  // le Jenkinsfile de la démo vient d'être montré
]

const p2 = [
  ...chap('Projet 2 · Les tests à chaque push', diapo('Pourquoi tester dans le pipeline ?', '🧪', 'Projet deux : les tests.', [
    ['Un test lancé par une machine ne s\'oublie jamais', 'Un test lancé par le pipeline ne s\'oublie jamais, même un vendredi soir.'],
    ['Le rapport JUnit dit QUEL test échoue, et pourquoi', 'Le rapport JUnit dit quel test échoue, et pourquoi, sans fouiller les logs.'],
    ['post { always } : on publie le rapport même en cas d\'échec', 'Et on publie le rapport même en cas d\'échec : c\'est justement là qu\'on en a besoin.'],
  ])),
  { fichier: { nom: '.gitlab-ci.yml (projet 2)', code: P2_GITLAB }, lignes: [1, 2, 3], dit: 'Côté GitLab, deux notions à ne pas confondre. Le cache garde les dépendances d\'un pipeline à l\'autre, pour aller plus vite.' },
  { lignes: [8, 9, 10], dit: 'L\'artefact, lui, transmet un fichier produit, ici le jar, aux jobs suivants. Sans lui, le job suivant ne le voit pas : chaque job repart d\'un conteneur neuf.' },
  { lignes: [15, 16, 17, 18], dit: 'Et when always publie le rapport JUnit même si les tests échouent.' },
  ...DEMOS.p2,
]

const p3 = [
  ...chap('Projet 3 · La qualité avec SonarQube', diapo('Le Quality Gate', '🚦', 'Projet trois : la qualité du code.', [
    ['SonarQube analyse le code : bugs, failles, duplications, couverture', 'SonarQube analyse le code : bugs, failles, duplications et couverture par les tests.'],
    ['Le Quality Gate est un seuil : passé ou non', 'Le Quality Gate est un seuil, par exemple quatre-vingts pour cent de couverture : passé, ou pas.'],
    ['S\'il échoue, le pipeline s\'arrête : rien n\'est livré', 'S\'il échoue, le pipeline s\'arrête, et rien n\'est livré.'],
  ])),
  { fichier: { nom: 'Jenkinsfile (projet 3)', code: P3_JENKINS }, lignes: [3, 4], dit: 'withSonarQube Env injecte l\'adresse et le jeton du serveur, puis Maven lance l\'analyse.' },
  { lignes: [10, 11, 12], dit: 'Le stage Quality Gate attend le verdict que SonarQube renvoie par webhook. Le timeout évite d\'attendre pour toujours si le webhook est mal configuré.' },
  ...DEMOS.p3,
]

const p4 = [
  ...chap('Projet 4 · L\'image Docker', diapo('Construire une image, et la tracer', '🐳', 'Projet quatre : Docker. Le livrable n\'est plus un jar, c\'est une image qui contient tout ce qu\'il faut pour tourner.', [
    ['On construit l\'image UNE fois, et on la teste avant de la publier', 'On construit l\'image une seule fois, et on la teste avant de la publier.'],
    ['Le tag dit d\'où vient l\'image : numéro de build ou commit', 'Son tag doit dire d\'où elle vient : un numéro de build, ou mieux, le commit.'],
    ['Le registry est l\'entrepôt des images', 'Et on la pousse dans un registry, l\'entrepôt des images.'],
  ])),
  { fichier: { nom: 'Jenkinsfile (projet 4)', code: P4_JENKINS }, lignes: [3], dit: 'Le tag vient du numéro de build : en production, on saura toujours quel build tourne.' },
  { lignes: [10, 11, 12, 13, 14, 15], dit: 'Le mot de passe du registry vient d\'un credential. Il passe par l\'entrée standard de docker login : il n\'apparaît jamais dans la ligne de commande.' },
  ...DEMOS.p4,
]

const p5 = [
  { chapitre: 'Projet 5 · Variables, paramètres et secrets', fichier: { nom: 'Jenkinsfile (projet 5)', code: P5_JENKINS }, lignes: [1, 2, 3, 4, 5], dit: 'Projet cinq : rendre le pipeline configurable. Les paramètres sont demandés au lancement : une version, un environnement, une case à cocher.' },
  { lignes: [8], dit: 'credentials, dans environment, charge un secret. Il sera masqué par des étoiles dans les logs.' },
  { lignes: [11, 12], dit: 'when saute un stage selon une condition, ici la case Sauter les tests.' },
  { lignes: [17, 18], dit: 'Et toujours des guillemets simples autour d\'une commande qui utilise un secret.' },
  ...DEMOS.p5,
]

const p6 = [
  { chapitre: 'Projet 6 · Plusieurs environnements', schéma: { titre: 'Construire une fois, déployer partout', boîtes: [{ id: 'img', texte: 'Image b8', sous: 'construite 1 fois' }, { id: 'dev', texte: 'DEV', sous: 'toutes les branches' }, { id: 'test', texte: 'TEST', sous: 'main et develop' }, { id: 'prod', texte: 'PROD', sous: 'main seulement' }] }, dit: 'Projet six : le principe le plus important du déploiement. On construit l\'image une seule fois…' },
  { actif: 'img', marque: { img: 'ok' }, d: 800 },
  { actif: ['dev', 'test', 'prod'], dit: '… et c\'est exactement la même image qui passe en DEV, puis en TEST, puis en PROD. Ce qu\'on a testé est donc exactement ce qui part en production.' },
  { marque: { dev: 'ok', test: 'ok', prod: 'ok' }, actif: null, dit: 'Si on reconstruisait l\'image pour chaque environnement, on livrerait autre chose que ce qu\'on a testé.' },
  { fichier: { nom: 'Jenkinsfile (projet 6)', code: P6_JENKINS }, lignes: [4, 5], dit: 'Les conditions when choisissent les environnements selon la branche : TEST pour main et develop…' },
  { lignes: [8, 9], dit: '… PROD pour main seulement.' },
  ...DEMOS.p6,
]

const p7 = [
  { chapitre: 'Projet 7 · Une validation humaine', fichier: { nom: 'Jenkinsfile (projet 7)', code: P7_JENKINS }, lignes: [7, 8, 9, 10, 11, 12], dit: 'Projet sept : avant la production, une personne valide. Le bloc input met le pipeline en pause, et submitter dit qui a le droit de valider.' },
  { lignes: [2, 13], dit: 'Détail essentiel : agent none en haut, et agent any seulement après la validation. Sinon, un exécuteur reste bloqué pendant toute l\'attente.' },
  { lignes: [6], dit: 'Et un timeout : si personne ne valide dans la journée, le pipeline est abandonné, au lieu de rester ouvert des jours.' },
  ...DEMOS.p7,
]

const p8 = [
  { chapitre: 'Projet 8 · Les notifications', fichier: { nom: 'Jenkinsfile (projet 8)', code: P8_JENKINS }, lignes: [2, 3, 4], dit: 'Projet huit : prévenir l\'équipe. post failure envoie un message dans Slack quand le pipeline échoue.' },
  { lignes: [6, 7, 8], dit: 'Et fixed annonce la réparation. Pas de message à chaque succès : une alerte utile est une alerte rare, sinon plus personne ne la lit.' },
  ...DEMOS.p8,
]

const pa = [
  ...chap('Projet complet A · Un pipeline de zéro', diapo('Un pipeline prêt pour l\'équipe', '🏗️', 'Projet complet A : un pipeline Jenkins écrit de zéro, propre et prêt pour une équipe.', [
    ['options : un délai maximum, l\'heure dans les logs, la rotation des vieux builds', 'Des options utiles : un délai maximum, l\'heure dans les logs, et la rotation des vieux builds.'],
    ['checkout scm visible : on sait quel commit est construit', 'Un checkout visible, pour savoir quel commit est construit.'],
    ['Le workspace vidé à la fin : aucun fichier périmé au build suivant', 'Et un workspace vidé à la fin, pour qu\'aucun fichier périmé ne pollue le build suivant.'],
  ])),
  ...DEMOS.a,
]
const pb = [
  ...chap('Projet complet B · Le contrôle qualité', diapo('Corriger le code, pas le contrôle', '🎯', 'Projet complet B : un Quality Gate strict qui bloque vraiment.', [
    ['On ajoute du code sans test : la couverture chute, le gate échoue', 'On ajoute du code sans test : la couverture chute, et le gate échoue.'],
    ['La tentation : baisser le seuil. La bonne réponse : écrire le test', 'La tentation, c\'est de baisser le seuil. La bonne réponse, c\'est d\'écrire le test.'],
  ])),
  ...DEMOS.b,
]
const pc = [
  ...chap('Projet complet C · Le déploiement GitLab jusqu\'à Kubernetes', diapo('De Git à Kubernetes', '🚀', 'Projet complet C : la chaîne entière avec GitLab.', [
    ['Build du jar, puis de l\'image, sauvegardée en artefact', 'Le jar, puis l\'image, sauvegardée en artefact.'],
    ['Trivy scanne CETTE image : failles graves = arrêt', 'Trivy scanne exactement cette image. Une faille grave, et tout s\'arrête.'],
    ['Seule une image propre part dans Harbor puis en production', 'Seule une image propre part dans le registry Harbor, puis en production.'],
  ])),
  ...DEMOS.c,
]

// ====================================================================================================
// Situations de production
const prod1 = [
  { chapitre: 'Prod 1 · Le déploiement casse la production', prod: true, graphe: { ...ERREURS, points: NORMAL }, dit: 'Place à la production. Situation numéro un. Vendredi, dix-sept heures. Tout va bien : moins d\'un demi pour cent d\'erreurs.' },
  { repère: 'déploiement b42', courbe: PIC, dit: 'Le pipeline vient de déployer la version b quarante-deux. En trois minutes, les erreurs cinq cents grimpent à plus de vingt pour cent.' },
  alerte('🚨 Astreinte — incident P1', ['demo-prod : 22,8 % de réponses 5xx (seuil 5 %)', 'Depuis 17:04, juste après le déploiement b42', 'Impact : le paiement échoue pour les clients'], 'L\'astreinte sonne. Priorité un : les clients ne peuvent plus payer.'),
  ...question('Les erreurs ont commencé juste après le déploiement. Que fais-tu en premier ?', ['Chercher le bug et livrer un correctif', 'Revenir à la version précédente, puis chercher la cause', 'Redémarrer tous les serveurs'], 1, 'on rétablit le service d\'abord. Revenir à la version qui marchait prend une minute ; chercher le bug pendant que la production brûle peut prendre des heures.'),
  { terminal: { titre: 'Retour arrière', prod: true, invite: 'ops@bastion:~$' }, dit: 'Avec Kubernetes, le retour arrière tient en une commande : rollout undo revient au déploiement précédent, donc à l\'image d\'avant.' },
  { tape: 'kubectl -n prod rollout undo deploy/demo' },
  { sortie: ['deployment.apps/demo rolled back'] },
  { tape: 'kubectl -n prod rollout status deploy/demo --timeout=120s' },
  { sortie: ['Waiting for deployment "demo" rollout to finish: 1 of 2 updated replicas are available...', 'deployment "demo" successfully rolled out'] },
  { graphe: { ...ERREURS, points: [...NORMAL, ...PIC] }, d: 1200 },
  { repère: 'rollback b41', courbe: [15.1, 6.2, 1.1, 0.4, 0.3, 0.2], dit: 'Trois minutes plus tard, les erreurs retombent. Le service est rétabli : maintenant, on a le temps de comprendre.' },
  { terminal: { titre: 'Pourquoi b42 cassait-il le paiement ?', prod: true, invite: 'ops@bastion:~$' }, dit: 'En TEST, b quarante-deux fonctionne. On compare les journaux de l\'incident.' },
  { tape: 'grep -m2 ERROR incident-17h04.log' },
  { sortie: ['17:04:12 ERROR PaymentClient - payment failed: java.net.ConnectException: Connection refused: localhost/127.0.0.1:8443', '17:04:12 WARN  Config - PAYMENT_URL not set, using default https://localhost:8443'] },
  { dit: 'La cause : b quarante-deux attend une nouvelle variable, PAYMENT URL. Elle existait en TEST, personne ne l\'avait ajoutée en PROD. L\'application a pris une valeur par défaut absurde, et a démarré quand même.' },
  { fichier: { nom: 'Jenkinsfile — stage PROD, la protection', diff: true, code: ` stage('PROD') {\n   when { branch 'main' }\n   steps {\n     script { deployer('prod') }\n+    // test de fumée : le parcours critique répond-il vraiment ?\n+    sh 'curl -sf --retry 5 --retry-delay 3 https://demo.exemple.fr/health/payments'\n   }\n+  post {\n+    failure { sh 'kubectl -n prod rollout undo deploy/demo' }   // retour arrière automatique\n+  }\n }` }, dit: 'Côté pipeline, deux protections. Un test de fumée juste après le déploiement, sur le parcours critique. Et s\'il échoue, un retour arrière automatique.' },
  ...diapo('Prévention', '🛡️', 'Et la prévention, en trois points.', [
    ['L\'appli refuse de démarrer si une variable obligatoire manque', 'L\'application doit refuser de démarrer si une variable obligatoire manque : sa sonde de disponibilité échoue, et Kubernetes garde les anciens pods.'],
    ['Test de fumée + retour arrière automatique dans le pipeline', 'Un test de fumée et un retour arrière automatique dans le pipeline.'],
    ['Déployer d\'abord sur une petite partie du trafic (canary)', 'Et pour aller plus loin, le canary : la nouvelle version ne reçoit d\'abord qu\'une petite partie du trafic.'],
  ], { prod: true }),
]

const prod2 = [
  { chapitre: 'Prod 2 · Le test qui échoue une fois sur cinq', prod: true, tableau: { titre: 'demo » main — Build History', menu: ['Status', 'Changes', 'Build History', 'Test Result Trend'], lignes: [{ statut: 'ok', météo: '⛅', nom: '#57', dernier: 'Success · relancé 1 fois' }, { statut: 'ko', météo: '⛅', nom: '#56', dernier: 'Failure · PanierTest' }, { statut: 'ok', météo: '⛅', nom: '#55', dernier: 'Success' }, { statut: 'ok', météo: '⛅', nom: '#54', dernier: 'Success' }, { statut: 'ko', météo: '⛅', nom: '#53', dernier: 'Failure · PanierTest' }], file: 'empty', exécuteurs: '2 idle' }, dit: 'Situation deux, plus sournoise. Un build sur cinq échoue, sans aucun changement de code. L\'équipe a pris l\'habitude : on relance, et ça passe.' },
  { surligne: 1, dit: 'Le danger : le jour où un vrai bug fait échouer le build, personne n\'y croira. Tout le monde relancera.' },
  { scène: { outil: 'jenkins', titre: 'demo » main #56', stages: ['Build', 'Tests'], prod: true } },
  ...run('Build', ['+ mvn -B -DskipTests package', '[INFO] BUILD SUCCESS']),
  ...run('Tests', ['+ mvn -B test', '[ERROR] Tests run: 38, Failures: 1', '[ERROR] PanierTest.expireApresTrenteMinutes -- expected: <true> but was: <false>', '[ERROR] BUILD FAILURE'], { ok: false, dit: 'Toujours le même test : un panier doit expirer après trente minutes.' }),
  { statut: 'FAILURE' },
  { fichier: { nom: 'src/main/java/fr/demo/Panier.java', langage: 'java', diff: true, code: ` public boolean estExpire() {\n-    return creeLe.plusMinutes(30).isBefore(LocalDateTime.now());\n+    return creeLe.plusMinutes(30).isBefore(LocalDateTime.now(horloge));\n }` }, dit: 'La cause : le code lit l\'heure réelle de la machine. Selon la seconde où le test tourne, il passe ou pas. La correction : injecter une horloge que le test contrôle.' },
  ...question('Un test échoue au hasard. Quelle est la bonne réaction ?', ['Mettre retry(3) autour de tous les tests', 'Le mettre en quarantaine avec un ticket, et corriger la cause', 'Supprimer le test'], 1, 'retry cache le problème, et supprimer le test retire une protection. La quarantaine garde le pipeline fiable pendant qu\'on corrige la vraie cause.'),
  ...diapo('Les causes classiques d\'un test instable', '🛡️', 'Les causes classiques d\'un test instable, à vérifier en premier :', [
    ['L\'heure et les délais (now(), sleep)', 'L\'heure, et les attentes avec sleep.'],
    ['L\'ordre des tests, ou des données partagées entre eux', 'L\'ordre des tests, ou des données partagées entre eux.'],
    ['Le réseau ou un service externe', 'Le réseau, ou un service externe appelé pour de vrai.'],
    ['Règle d\'équipe : un test instable = un ticket prioritaire', 'Et une règle d\'équipe : un test instable, c\'est un ticket prioritaire, pas une habitude.'],
  ], { prod: true }),
]

const prod3 = [
  { chapitre: 'Prod 3 · Deux déploiements en même temps', prod: true, schéma: { titre: 'Mardi 14 h : la course entre deux pipelines', prod: true, boîtes: [{ id: 'a', texte: '#101 démarre', sous: '14:02 · fonction A' }, { id: 'b', texte: '#102 démarre', sous: '14:03 · correctif B' }, { id: 'b2', texte: '#102 déploie', sous: '14:08 · plus rapide (cache)' }, { id: 'a2', texte: '#101 déploie', sous: '14:09 · écrase #102' }, { id: 'prod', texte: 'PROD = b101', sous: 'le correctif B a disparu' }] }, dit: 'Situation trois. Deux merge requests fusionnées à une minute d\'écart. Deux pipelines partent en parallèle.' },
  { actif: ['a', 'b'], d: 1200 },
  { actif: 'b2', marque: { b2: 'ok' }, dit: 'Le second, plus rapide grâce au cache, déploie le premier. Le correctif B est en production.' },
  { actif: 'a2', marque: { a2: 'alerte' }, dit: 'Une minute après, le premier pipeline termine… et déploie son image, plus ancienne. Il écrase le correctif.' },
  { actif: 'prod', marque: { prod: 'ko' }, dit: 'Résultat : la production tourne sur un code qui ne contient pas le correctif B. Et tous les pipelines sont verts.' },
  ...question('Comment empêcher ça ?', ['Demander aux développeurs de fusionner moins vite', 'Interdire deux déploiements en même temps, et abandonner les plus anciens', 'Désactiver le cache'], 1, 'c\'est au pipeline de garantir l\'ordre : un seul déploiement à la fois, et un build plus ancien ne doit jamais passer après un plus récent.'),
  { fichier: { nom: 'Jenkinsfile — un seul déploiement à la fois', diff: true, code: ` pipeline {\n   agent any\n+  options { disableConcurrentBuilds(abortPrevious: true) }\n   stages {\n     stage('PROD') {\n       steps {\n+        milestone(1)   // un build plus récent passé ici annule les anciens\n         script { deployer('prod') }\n       }\n     }\n   }\n }` }, dit: 'Côté Jenkins : disableConcurrentBuilds, avec abort Previous, annule l\'ancien build quand un nouveau démarre. Et milestone garantit qu\'un build ancien ne passe jamais après un plus récent.' },
  { fichier: { nom: '.gitlab-ci.yml — un seul déploiement à la fois', diff: true, code: ` deploy-prod:\n   extends: .deployer\n   stage: prod\n   environment: { name: production }\n+  resource_group: production   # un seul job à la fois sur cette ressource` }, dit: 'Côté GitLab : resource group sérialise les déploiements. Et le réglage Prevent outdated deployment jobs refuse de déployer un pipeline plus ancien que celui en place.' },
]

const prod4 = [
  { chapitre: 'Prod 4 · « latest » : qu\'est-ce qui tourne en prod ?', prod: true, terminal: { titre: 'Deux versions sous le même tag', prod: true, invite: 'ops@bastion:~$' }, dit: 'Situation quatre. Des clients voient deux comportements différents selon les requêtes. Pourtant, la production tourne sur une seule image : demo, tag latest.' },
  { tape: 'kubectl -n prod get pods -l app=demo -o custom-columns=POD:.metadata.name,IMAGE:.status.containerStatuses[0].imageID' },
  { sortie: ['POD                    IMAGE', 'demo-7c9f8d6b5-2xkqp   registry.gitlab.com/labo/demo@sha256:4be1…c09a', 'demo-7c9f8d6b5-9wlmt   registry.gitlab.com/labo/demo@sha256:e03d…77f1'], dit: 'Regarde les empreintes : deux images différentes sous le même tag latest. Quelqu\'un a poussé une image de test avec ce tag, et un pod redémarré cette nuit l\'a téléchargée.' },
  ...diapo('Pourquoi « latest » est un piège', '🏷️', 'Un tag n\'est qu\'une étiquette qu\'on peut déplacer. latest ne veut pas dire la dernière version : ça veut dire la dernière image poussée avec ce nom.', [
    ['On ne sait plus quel code tourne en production', 'On ne sait plus quel code tourne en production.'],
    ['Le retour arrière est impossible : revenir à quelle version ?', 'Le retour arrière devient impossible : revenir à quelle version ?'],
    ['Un simple redémarrage de pod change la version', 'Et un simple redémarrage de pod peut changer la version.'],
  ], { prod: true }),
  { fichier: { nom: 'k8s/deployment.yaml', diff: true, code: `     spec:\n       containers:\n         - name: demo\n-          image: registry.gitlab.com/labo/demo:latest\n+          image: registry.gitlab.com/labo/demo:4f2a91c3   # le commit : immuable et traçable` }, dit: 'La correction : le tag est le commit. Chaque image est unique, traçable jusqu\'au code, et le retour arrière consiste à redéployer le tag d\'avant.' },
  ...diapo('Prévention', '🛡️', 'Et dans le registry :', [
    ['Tags immuables : impossible de réécrire un tag existant', 'Activer les tags immuables : personne ne peut réécrire un tag existant.'],
    ['Seul le pipeline pousse vers le registry de production', 'Seul le pipeline a le droit de pousser vers le registry de production.'],
    ['Pour aller plus loin : déployer par empreinte (@sha256)', 'Et pour aller plus loin, déployer par empreinte, l\'identifiant que personne ne peut falsifier.'],
  ], { prod: true }),
]

const prod5 = [
  { chapitre: 'Prod 5 · La prod écrivait dans la base de test', prod: true, graphe: { titre: 'demo — production', légende: 'Commandes enregistrées en base PROD (par minute)', unité: '/min', max: 60, prod: true, largeur: 40, points: [38, 41, 40, 43, 39, 42, 44, 41, 40, 42, 43, 41] }, dit: 'Situation cinq. Lundi, dix heures. Les commandes s\'enregistrent normalement en production.' },
  { repère: 'déploiement 10:14', courbe: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], dit: 'À dix heures quatorze, après un déploiement, plus aucune commande n\'arrive dans la base de production. Pourtant, le site fonctionne, et les clients paient.' },
  alerte('💬 #support', ['« Ma commande de ce matin a disparu de mon compte »', '« Pareil pour moi, payée mais introuvable »', '12 tickets depuis 10 h 20'], 'Le support reçoit des plaintes : des commandes payées sont introuvables.', 'slack'),
  { terminal: { titre: 'Où écrit l\'application ?', prod: true, invite: 'ops@bastion:~$' }, dit: 'On vérifie la configuration réellement chargée par l\'application de production.' },
  { tape: 'kubectl -n prod exec deploy/demo -- printenv DB_URL' },
  { sortie: ['jdbc:postgresql://db-test.interne:5432/demo'], dit: 'La production écrit dans la base de test. Un nouvel arrivant a créé la variable DB URL dans GitLab pour tous les environnements, au lieu de la réserver au test.' },
  { popup: { type: 'paramètres', titre: 'GitLab → Settings → CI/CD → Variables → DB_URL', lignes: ['Value: jdbc:postgresql://db-prod.interne:5432/demo', 'Environment scope: * (All)  →  production', '☑ Protect variable   ☑ Mask variable'], boutons: ['Update variable'], clic: 0 }, dit: 'Correction immédiate : la bonne valeur, réservée à l\'environnement production, et protégée, donc lisible seulement par les branches protégées. Puis on redéploie.' },
  { dit: 'Et il reste un travail de fond : rapatrier dans la base de production les commandes écrites pendant deux heures dans la base de test.' },
  ...diapo('Prévention', '🛡️', 'Pour que ça n\'arrive plus :', [
    ['Une variable par environnement (environment scope), jamais « All » pour la prod', 'Une variable par environnement. Jamais la portée All pour une donnée de production.'],
    ['Variables de prod protégées : seules les branches protégées les lisent', 'Les variables de production sont protégées : seules les branches protégées peuvent les lire.'],
    ['Le test de fumée vérifie l\'environnement (/health renvoie « prod »)', 'Et le test de fumée vérifie que l\'application parle bien à la base de production, par exemple via sa page de santé.'],
  ], { prod: true }),
]

const prod6 = [
  { chapitre: 'Prod 6 · Bloqué trois jours sur une validation', prod: true, tableau: { titre: 'Jenkins — jeudi 9 h', menu: ['+ New Item', 'Build History', 'Manage Jenkins'], lignes: [{ statut: 'cours', météo: '☀️', nom: 'demo/main #87', dernier: 'En pause depuis lundi · input' }, { statut: 'cours', météo: '☀️', nom: 'demo/main #88', dernier: 'En attente' }, { statut: 'cours', météo: '⛅', nom: 'billing/main #212', dernier: 'En attente d\'un exécuteur' }], file: '9 waiting', exécuteurs: '4 busy (input) · 0 idle' }, dit: 'Dernière situation. Jeudi matin, plus aucun build ne démarre dans Jenkins, pour aucune équipe. Neuf builds attendent.' },
  { surligne: 0, dit: 'La cause est en haut : quatre pipelines attendent une validation de mise en production depuis lundi. La responsable des mises en production est en congé.' },
  { fichier: { nom: 'Jenkinsfile — la version qui bloque', code: `pipeline {\n  agent any                    // un exécuteur pris pour TOUT le pipeline\n  stages {\n    stage('PROD') {\n      steps {\n        input message: 'Déployer en production ?', submitter: 'alice'\n        script { deployer('prod') }\n      }\n    }\n  }\n}` }, lignes: [2], dit: 'Le problème est dans le Jenkinsfile : agent any en haut. Le pipeline garde son exécuteur pendant toute l\'attente. Quatre pipelines en pause, et les quatre exécuteurs sont pris.' },
  { lignes: [6], dit: 'Et une seule personne a le droit de valider. Si elle est absente, tout s\'arrête.' },
  ...question('Combien d\'exécuteurs un pipeline en attente de validation devrait-il bloquer ?', ['Un seul', 'Aucun', 'Tous'], 1, 'avec agent none en haut, et un agent pris seulement après la validation, l\'attente ne consomme aucun exécuteur.'),
  { fichier: { nom: 'Jenkinsfile — corrigé', diff: true, code: ` pipeline {\n-  agent any\n+  agent none\n   stages {\n     stage('PROD') {\n+      options { timeout(time: 1, unit: 'DAYS') }\n+      input { message 'Déployer en production ?'; submitter 'release-managers' }\n+      agent any                  // l'exécuteur n'est pris qu'après la validation\n       steps { script { deployer('prod') } }\n     }\n   }\n }` }, dit: 'La correction : agent none en haut, l\'agent seulement après la validation, un groupe de valideurs au lieu d\'une personne, et un délai d\'un jour, après lequel le pipeline est abandonné.' },
  ...diapo('Ce qu\'il faut retenir', '🛡️', 'À retenir :', [
    ['Une attente humaine ne doit jamais bloquer un exécuteur', 'Une attente humaine ne doit jamais bloquer un exécuteur.'],
    ['Un groupe de valideurs, jamais une seule personne', 'On valide à plusieurs possibles, jamais avec une seule personne.'],
    ['Un timeout sur chaque input', 'Et chaque validation a un délai maximum.'],
  ], { prod: true }),
]

const fin = [
  ...chap('Récapitulatif et quiz final', diapo('Ce que tu sais faire maintenant', '🏁', 'Récapitulons.', [
    ['Écrire un pipeline Jenkins ET GitLab : stages, jobs, artefacts, cache', 'Tu sais écrire un pipeline dans Jenkins et dans GitLab, avec des artefacts et du cache.'],
    ['Bloquer une livraison : tests, Quality Gate, scan de vulnérabilités', 'Tu sais bloquer une livraison sur les tests, la qualité et les failles.'],
    ['Construire une image une fois, la déployer partout, avec validation', 'Tu sais construire une image une fois, la déployer partout, avec une validation avant la production.'],
    ['En prod : revenir en arrière d\'abord, chercher ensuite', 'Et en production : revenir en arrière d\'abord, chercher la cause ensuite.'],
  ])),
  ...diapo('Les réflexes de production', '🧠', 'Les six réflexes de production à garder :', [
    '1. Test de fumée + retour arrière automatique après chaque déploiement',
    '2. Un test instable = quarantaine + ticket, jamais retry partout',
    '3. Un seul déploiement à la fois, jamais un ancien après un récent',
    '4. Jamais latest : le tag est le commit, et il est immuable',
    '5. Une variable par environnement, protégée en prod',
    ['6. Aucune attente humaine ne bloque un exécuteur', 'Prends le temps de les relire : ce sont eux qui font la différence le jour d\'un incident.'],
  ]),
  ...question('Dernière question : tu dois revenir à la version d\'hier en production. Qu\'est-ce qui rend ça simple ?', ['Une image taguée latest', 'Une image taguée par commit, gardée dans le registry', 'Reconstruire l\'image d\'hier'], 1, 'avec un tag par commit, revenir en arrière, c\'est redéployer le tag d\'hier, en une minute. Reconstruire prendrait du temps et ne donnerait pas forcément la même image.'),
  { notes: { titre: 'Bravo !', icône: '🎉', points: ['Refais les projets dans ton labo : c\'est en cassant qu\'on apprend', 'La fiche « Notions » de la formation résume tout'] }, dit: 'Bravo pour être allé jusqu\'au bout. Refais les projets dans ton labo : c\'est en cassant un pipeline qu\'on apprend à le réparer.' },
]

export const VIDEO_PIPELINES = [intro, notions, labo, p1, p2, p3, p4, p5, p6, p7, p8, pa, pb, pc, prod1, prod2, prod3, prod4, prod5, prod6, fin]

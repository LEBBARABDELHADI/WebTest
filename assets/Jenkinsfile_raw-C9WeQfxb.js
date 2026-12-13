var e=`// Pipeline du lab : chaque modification poussée sur main est vérifiée, déployée en préproduction (staging),
// testée, puis déployée en production après une validation humaine.

// Lance site.yml sur un inventaire. La clé SSH et le mot de passe Vault viennent des credentials Jenkins :
// le shell les lit dans des variables ($CLE_SSH…), Groovy ne voit jamais leur valeur.
def ansible(String inventaire, String options = '') {
  withCredentials([sshUserPrivateKey(credentialsId: 'ansible-ssh-key', keyFileVariable: 'CLE_SSH', usernameVariable: 'UTILISATEUR'),
                   file(credentialsId: 'ansible-vault-pass', variable: 'MOT_DE_PASSE_VAULT')]) {
    sh """ansible-playbook -i inventories/\${inventaire} site.yml \${options} \\\\
          --private-key "\\$CLE_SSH" -u "\\$UTILISATEUR" --vault-password-file "\\$MOT_DE_PASSE_VAULT" \\\\
          -e app_version=\\"\\$VERSION_SITE\\""""
  }
}

pipeline {
  agent none                              // un agent par stage : la validation n'occupe aucun exécuteur
  options {
    timestamps()
    ansiColor('xterm')
    disableConcurrentBuilds()             // un seul déploiement à la fois
    buildDiscarder(logRotator(numToKeepStr: '20'))
  }
  parameters {
    string(name: 'VERSION', defaultValue: '', description: 'Version à afficher. Vide : 1.0.<numéro du build>')
  }
  triggers {
    pollSCM('H/2 * * * *')                // Jenkins regarde Git toutes les 2 minutes (actif après le 1er build)
  }
  environment {
    ANSIBLE_FORCE_COLOR = '1'
    ANSIBLE_CONFIG = 'ansible.cfg'
    VERSION_SITE = "\${params.VERSION ?: '1.0.' + env.BUILD_NUMBER}"   // le shell la lit dans une variable, entre guillemets
  }
  stages {
    stage('Qualité') {
      agent { label 'ansible' }
      options { timeout(time: 10, unit: 'MINUTES') }        // un délai par stage : l'attente de la validation n'en fait pas partie
      environment { ANSIBLE_DEPRECATION_WARNINGS = 'false' }   // avertissements internes d'Ansible, sans rapport avec notre code
      steps {
        sh 'ansible --version | head -1'
        sh 'ansible-lint --offline -q site.yml && echo "ansible-lint : aucun problème (profil production)"'
        sh 'ansible-playbook -i inventories/staging site.yml --syntax-check'
      }
    }
    stage('Staging') {
      agent { label 'ansible' }
      options { timeout(time: 15, unit: 'MINUTES') }
      steps {
        ansible('staging', '--check --diff')   // simulation : ce qui va changer
        ansible('staging')
        sh 'curl -fsS http://stg-web1/ | grep -F "Version $VERSION_SITE"'   // test de fumée
      }
    }
    stage('Validation') {
      options { timeout(time: 1, unit: 'HOURS') }
      input {
        message 'Déployer en production ?'
        ok 'Déployer'
      }
      steps {
        echo "Validé : version \${env.VERSION_SITE} vers la production"
      }
    }
    stage('Production') {
      agent { label 'ansible' }
      options { timeout(time: 15, unit: 'MINUTES') }
      steps {
        ansible('production')                   // serial: 1 dans site.yml : un serveur web à la fois
        sh 'for i in 1 2 3 4; do curl -fsS http://lb1/ | grep -F "Version $VERSION_SITE"; done'
      }
    }
  }
  post {
    success { echo "Site en version \${env.VERSION_SITE} : http://localhost:8000 (production), http://localhost:8001 (staging)" }
    failure { echo 'Échec : lis la console à partir de la première erreur (en rouge).' }
  }
}
`;export{e as default};
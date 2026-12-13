var e=`# Configuration as Code : tout Jenkins est décrit ici. Au démarrage, Jenkins crée l'utilisateur admin, l'agent et
# les credentials. Les valeurs \${…} viennent des secrets Docker créés par preparer.sh. Le job « infra », lui, se crée
# dans l'interface (étape 5 du lab) : il garde ainsi ses paramètres et son déclencheur d'un redémarrage à l'autre.
jenkins:
  systemMessage: "Lab Jenkins + Ansible — configuré par du code (casc.yaml)"
  numExecutors: 0                       # on ne construit jamais sur le contrôleur
  securityRealm:
    local:
      allowsSignup: false
      users:
        - id: admin
          name: "Admin du lab"
          password: "\${admin_password}"
  authorizationStrategy:
    loggedInUsersCanDoAnything:
      allowAnonymousRead: false
  nodes:
    - permanent:
        name: agent-ansible
        nodeDescription: "Agent avec Ansible (conteneur lab-agent)"
        labelString: "ansible linux"
        remoteFS: /home/jenkins/agent
        numExecutors: 2
        retentionStrategy: always
        nodeProperties:
          - envVars:
              env:
                - key: PATH+ANSIBLE            # /opt/ansible/bin en tête du PATH des builds
                  value: /opt/ansible/bin
        launcher:
          ssh:
            host: agent
            port: 22
            credentialsId: agent-ssh-key
            javaPath: /opt/java/openjdk/bin/java
            launchTimeoutSeconds: 60
            maxNumRetries: 20
            retryWaitTime: 10
            sshHostKeyVerificationStrategy: knownHostsFileKeyVerificationStrategy   # empreinte épinglée (~/.ssh/known_hosts)

credentials:
  system:
    domainCredentials:
      - credentials:
          - basicSSHUserPrivateKey:
              scope: SYSTEM                         # réservé à Jenkins lui-même : connexion à l'agent
              id: agent-ssh-key
              username: jenkins
              description: "Clé SSH du contrôleur vers l'agent"
              privateKeySource:
                directEntry:
                  privateKey: "\${agent_ssh_key}"
          - basicSSHUserPrivateKey:
              scope: GLOBAL                         # utilisable par les pipelines
              id: ansible-ssh-key
              username: deploy
              description: "Clé SSH d'Ansible vers les serveurs (utilisateur deploy)"
              privateKeySource:
                directEntry:
                  privateKey: "\${ansible_ssh_key}"
          - file:
              scope: GLOBAL
              id: ansible-vault-pass
              fileName: vault_password
              description: "Mot de passe Ansible Vault"
              secretBytes: "\${base64:\${vault_password}}"

unclassified:
  location:
    url: "\${JENKINS_URL:-http://localhost:8080/}"

`;export{e as default};
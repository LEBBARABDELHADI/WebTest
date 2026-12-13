var e=`# Lab Jenkins + Ansible : un Jenkins configuré par du code, un agent qui contient Ansible, un serveur Git (Gitea)
# et quatre serveurs à configurer : un serveur de préproduction (staging) et une production avec deux serveurs web
# derrière un répartiteur de charge.
#   1. bash preparer.sh            (mots de passe, clés SSH, empreintes des serveurs)
#   2. docker compose up -d --build
# Les ports se changent dans le fichier .env (JENKINS_PORT, GITEA_PORT, PROD_PORT, STAGING_PORT).
name: lab-jenkins-ansible

x-noeud: &noeud                          # modèle commun aux quatre serveurs gérés par Ansible
  build:
    context: .
    dockerfile: noeud/Dockerfile
  image: lab-jenkins-ansible/noeud:debian13
  restart: unless-stopped
  environment:
    ANSIBLE_SSH_PUBKEY: \${ANSIBLE_SSH_PUBKEY:?lance d'abord bash preparer.sh}
  volumes:
    - ./secrets/hostkeys:/run/lab/hostkeys:ro   # la clé d'hôte SSH de chaque serveur (empreintes dans infra/known_hosts)

services:
  jenkins:
    build:
      context: .
      dockerfile: jenkins/Dockerfile
    image: lab-jenkins-ansible/jenkins:2.580.3
    container_name: lab-jenkins
    restart: unless-stopped
    ports:
      - "\${JENKINS_PORT:-8080}:8080"
    environment:
      JENKINS_URL: http://localhost:\${JENKINS_PORT:-8080}/
      AGENT_HOST_PUBKEY: \${AGENT_HOST_PUBKEY:?lance d'abord bash preparer.sh}   # empreinte de l'agent, épinglée
    secrets: [admin_password, agent_ssh_key, ansible_ssh_key, vault_password]
    volumes:
      - jenkins_home:/var/jenkins_home    # tout l'état de Jenkins (jobs, builds, plugins) : c'est lui qu'on sauvegarde
    depends_on: [agent, gitea]
    healthcheck:
      test: ["CMD", "curl", "-fsS", "-o", "/dev/null", "http://localhost:8080/login"]
      interval: 10s
      retries: 30
      start_period: 60s

  agent:                                 # l'agent Jenkins : Ansible, ansible-lint, git, curl. Jenkins s'y connecte en SSH.
    build:
      context: .
      dockerfile: agent/Dockerfile
    image: lab-jenkins-ansible/agent-ansible:9.10.0
    container_name: lab-agent
    hostname: agent
    restart: unless-stopped
    environment:
      JENKINS_AGENT_SSH_PUBKEY: \${AGENT_SSH_PUBKEY:?lance d'abord bash preparer.sh}
    secrets: [ansible_ssh_key, vault_password]
    volumes:
      - ./infra:/home/jenkins/infra      # le dépôt infra, pour les exercices Ansible « à la main »
      - ./secrets/hostkeys:/run/lab/hostkeys:ro   # sa clé d'hôte SSH : la même à chaque recréation du conteneur

  gitea:                                 # le serveur Git : le dépôt infra y est poussé, Jenkins le lit
    image: gitea/gitea:28.4.0
    container_name: lab-gitea
    restart: unless-stopped
    ports:
      - "\${GITEA_PORT:-3000}:3000"
    environment:
      GITEA__security__INSTALL_LOCK: "true"            # pas d'assistant d'installation
      GITEA__service__DISABLE_REGISTRATION: "true"     # les comptes sont créés par scripts/init-gitea.sh
      GITEA__server__ROOT_URL: http://localhost:\${GITEA_PORT:-3000}/
      GITEA__server__DISABLE_SSH: "true"
      GITEA__database__DB_TYPE: sqlite3
    volumes:
      - gitea_data:/data
    healthcheck:
      test: ["CMD", "curl", "-fsS", "-o", "/dev/null", "http://localhost:3000/api/healthz"]
      interval: 10s
      retries: 30

  stg-web1:                              # préproduction : un seul serveur web
    <<: *noeud
    container_name: lab-stg-web1
    hostname: stg-web1
    ports:
      - "\${STAGING_PORT:-8001}:80"

  web1:                                  # production : deux serveurs web…
    <<: *noeud
    container_name: lab-web1
    hostname: web1

  web2:
    <<: *noeud
    container_name: lab-web2
    hostname: web2

  lb1:                                   # … derrière un répartiteur de charge (le site de production)
    <<: *noeud
    container_name: lab-lb1
    hostname: lb1
    ports:
      - "\${PROD_PORT:-8000}:80"

secrets:                                 # créés par preparer.sh, jamais dans Git ni dans une image
  admin_password:
    file: ./secrets/admin_password
  agent_ssh_key:
    file: ./secrets/agent_ssh_key
  ansible_ssh_key:
    file: ./secrets/ansible_ssh_key
  vault_password:
    file: ./secrets/vault_password

volumes:
  jenkins_home:
  gitea_data:
`;export{e as default};
# Lab Jenkins + Ansible

Un lab complet sur ta machine, avec Docker :

- un **Jenkins 2.580.3 LTS** configuré par du code (Configuration as Code) : utilisateur, agent et credentials
  sont créés au démarrage ; le job du pipeline, tu le crées toi-même (étape 5) ;
- un **agent Jenkins** qui contient **Ansible 2.22** et **ansible-lint**, auquel Jenkins se connecte en SSH ;
- un **serveur Git** (Gitea 28.4) ;
- **4 serveurs Debian 13** gérés par Ansible : `stg-web1` (préproduction) et une production avec `web1`, `web2`
  derrière le répartiteur de charge `lb1`.

Le pipeline : `git push` → qualité (ansible-lint, syntaxe) → simulation et déploiement en staging → test de
fumée → **validation humaine** → production, **un serveur web à la fois** → test de fumée.

## Prérequis

- Docker avec Compose v2 (Docker Desktop sur Windows et macOS ; sous Windows, travaille dans **WSL 2**) ;
- environ 2 Go de mémoire libre (le lab en utilise 1,5 Go) et 4 Go de disque ;
- `git`, `bash`, `curl` et `ssh-keygen` (paquet openssh-client) ;
- les ports 8080, 3000, 8000 et 8001 libres (sinon, change-les dans `.env` après l'étape 1).

## Les étapes

1. `bash preparer.sh` : mots de passe, clés SSH et empreintes des serveurs (dossier `secrets/`).
2. `docker compose up -d --build` : construit et démarre le lab (5 à 10 minutes la première fois).
3. Ansible à la main : `docker compose exec -u jenkins agent bash`, puis `cd ~/infra` et
   `ansible all -m ansible.builtin.ping`, `ansible-playbook site.yml --check --diff`, `ansible-playbook site.yml`,
   puis une 2e fois : `changed=0`. La préproduction répond sur http://localhost:8001.
4. `bash scripts/init-gitea.sh` : crée le dépôt `lab/infra` dans Gitea (http://localhost:3000) et pousse `infra/`.
5. Jenkins : http://localhost:8080, utilisateur `admin`, mot de passe dans `secrets/admin_password`.
   Crée le job : **New Item** → `infra` → **Pipeline** → Definition **Pipeline script from SCM** → SCM **Git** →
   Repository URL `http://gitea:3000/lab/infra.git` → Branch Specifier `*/main` (au lieu de `*/master`) →
   Script Path `Jenkinsfile` → **Save**.
6. **Build Now** : qualité, staging, test de fumée, puis le build attend « Déployer en production ? » : clique
   **Déployer**. La production répond sur http://localhost:8000.
7. Modifie `infra/roles/web/templates/index.html.j2`, puis dans `infra/` : `git commit -am "…"` et `git push`.
   Jenkins voit le commit en 2 minutes maximum et relance le pipeline (version affichée : 1.0.<numéro du build>).
8. Pendant un déploiement en production, lance `bash scripts/sonde.sh` : aucune requête ne doit échouer.
9. Casse exprès la configuration nginx (enlève un `;` dans `roles/web/templates/nginx.conf.j2`) et pousse :
   `validate` bloque le déploiement en staging, le site reste en ligne. Une fois ce build en échec, annule avec
   `git revert --no-edit HEAD` et pousse.
10. Dérive : modifie la page de web2 à la main
    (`docker compose exec web2 sed -i 's/Boutique du lab/Boutique modifiée à la main/' /var/www/site/index.html`),
    puis dans l'agent : `ansible-playbook -i inventories/production site.yml --check --diff -e app_version=<version du site>`.
11. Secret avec Vault, depuis le dossier du lab :
    `docker compose exec -T -u jenkins agent ansible-vault encrypt_string --vault-password-file /home/jenkins/.vault_pass 'jeton-de-demo-42' --name api_token > infra/group_vars/all/vault.yml`,
    puis dans `infra/` : `git add group_vars/all/vault.yml`, commit et push. Le site affiche « Jeton d'API : configuré ».

Le guide complet, avec les sorties attendues et le dépannage, est dans la page « Lab Jenkins + Ansible » du site.

## Arrêter, reprendre, recommencer

- `docker compose stop` / `docker compose start` : pause et reprise, rien n'est perdu.
- `docker compose down` : supprime les conteneurs, garde les volumes (Jenkins, Gitea).
- `docker compose down -v` : supprime aussi les volumes. Tout recommence à zéro (garde `secrets/`).

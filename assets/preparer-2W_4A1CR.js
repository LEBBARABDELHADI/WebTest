var e=`#!/usr/bin/env bash
# Prépare le lab : mots de passe, clés SSH et empreintes des serveurs. Rien de tout ça n'est dans Git ni dans
# une image : tout reste dans le dossier secrets/ de ta machine.
#   bash preparer.sh           première fois
#   bash preparer.sh --force   tout recréer (puis : docker compose up -d --force-recreate)
set -euo pipefail
cd "$(dirname "$0")"

if [ -f secrets/.pret ] && [ "\${1:-}" != "--force" ]; then
  echo "Le lab est déjà préparé (secrets/). Pour tout recréer : bash preparer.sh --force"
  echo "Mot de passe Jenkins (admin) : $(cat secrets/admin_password)"
  exit 0
fi
for outil in ssh-keygen od; do
  command -v "$outil" >/dev/null || { echo "Il manque « $outil » (paquet openssh-client)." >&2; exit 1; }
done

rm -rf secrets
mkdir -p secrets/hostkeys
chmod 700 secrets
mdp() { od -An -tx1 -N"$1" /dev/urandom | tr -d ' \\n'; }   # mot de passe aléatoire, en hexadécimal

mdp 10 > secrets/admin_password          # Jenkins, utilisateur admin
mdp 10 > secrets/gitea_password          # Gitea, utilisateur lab
mdp 16 > secrets/vault_password          # Ansible Vault
ssh-keygen -q -t ed25519 -N '' -C 'jenkins-vers-agent (lab)' -f secrets/agent_ssh_key
ssh-keygen -q -t ed25519 -N '' -C 'ansible-vers-serveurs (lab)' -f secrets/ansible_ssh_key

# Une clé d'hôte par serveur, et son empreinte dans infra/known_hosts : Ansible vérifiera à qui il parle.
{
  echo "# Empreintes SSH des serveurs du lab (créées par preparer.sh). Ansible refuse un serveur qui n'est pas ici."
  for serveur in stg-web1 web1 web2 lb1; do
    ssh-keygen -q -t ed25519 -N '' -C "$serveur" -f "secrets/hostkeys/$serveur"
    echo "$serveur $(cut -d' ' -f1,2 "secrets/hostkeys/$serveur.pub")"
  done
} > infra/known_hosts
# La clé d'hôte de l'agent : Jenkins l'épingle à son tour (known_hosts du contrôleur), au lieu de la croire sur parole.
ssh-keygen -q -t ed25519 -N '' -C agent -f secrets/hostkeys/agent

cat > .env <<FIN
# Créé par preparer.sh : clés publiques (rien de secret) et ports du lab.
AGENT_SSH_PUBKEY="$(cat secrets/agent_ssh_key.pub)"
ANSIBLE_SSH_PUBKEY="$(cat secrets/ansible_ssh_key.pub)"
AGENT_HOST_PUBKEY="$(cut -d' ' -f1,2 secrets/hostkeys/agent.pub)"
JENKINS_PORT=8080
GITEA_PORT=3000
PROD_PORT=8000
STAGING_PORT=8001
FIN

touch secrets/.pret
echo "✅ Lab préparé."
echo "   Mot de passe Jenkins (admin) : $(cat secrets/admin_password)"
echo "   Étape suivante : docker compose up -d --build"
`;export{e as default};
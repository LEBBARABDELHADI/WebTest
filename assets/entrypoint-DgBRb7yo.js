var e=`#!/bin/sh
# Pour les exercices à la main (docker compose exec -u jenkins agent bash) : la clé SSH d'Ansible et le mot de
# passe Vault sont donnés à l'utilisateur jenkins. Dans les pipelines, Jenkins les fournit par ses credentials.
set -eu
# Clé d'hôte SSH fixe (créée par preparer.sh) : Jenkins la reconnaît même si le conteneur est recréé.
install -m 600 /run/lab/hostkeys/agent /etc/ssh/ssh_host_ed25519_key
install -m 644 /run/lab/hostkeys/agent.pub /etc/ssh/ssh_host_ed25519_key.pub
install -d -m 700 -o jenkins -g jenkins /home/jenkins/.ssh
[ -f /run/secrets/ansible_ssh_key ] && install -m 600 -o jenkins -g jenkins /run/secrets/ansible_ssh_key /home/jenkins/.ssh/id_ed25519
[ -f /run/secrets/vault_password ] && install -m 600 -o jenkins -g jenkins /run/secrets/vault_password /home/jenkins/.vault_pass
exec setup-sshd "$@"
`;export{e as default};
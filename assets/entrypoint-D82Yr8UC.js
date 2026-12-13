var e=`#!/bin/sh
# Démarrage d'un serveur du lab : sa clé d'hôte SSH (créée par preparer.sh, empreinte dans infra/known_hosts) et
# la clé publique d'Ansible pour l'utilisateur deploy, puis le serveur SSH.
set -eu
nom=$(cat /etc/hostname)
if [ ! -f "/run/lab/hostkeys/$nom" ]; then
  echo "Clé d'hôte introuvable pour $nom : lance d'abord « bash preparer.sh »." >&2
  exit 1
fi
install -m 600 "/run/lab/hostkeys/$nom" /etc/ssh/ssh_host_ed25519_key
install -m 644 "/run/lab/hostkeys/$nom.pub" /etc/ssh/ssh_host_ed25519_key.pub
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
printf '%s\\n' "$ANSIBLE_SSH_PUBKEY" > /home/deploy/.ssh/authorized_keys
chown deploy:deploy /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys
# Une fois installé par Ansible, nginx repart avec le serveur, comme un service activé au démarrage.
if [ -x /usr/sbin/nginx ]; then nginx || echo "nginx n'a pas démarré : lance le playbook pour le réparer." >&2; fi
exec /usr/sbin/sshd -D -e
`;export{e as default};
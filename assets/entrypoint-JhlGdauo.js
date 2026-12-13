var e=`#!/bin/sh
# Les secrets Docker (/run/secrets) gardent le propriétaire et les droits du fichier sur ta machine : Jenkins, qui
# tourne avec l'utilisateur 1000, ne pourrait pas toujours les lire. On les copie pour lui, en lecture seule.
set -eu
install -d -m 700 -o jenkins -g jenkins /run/lab-secrets
for s in /run/secrets/*; do
  [ -f "$s" ] && install -m 400 -o jenkins -g jenkins "$s" "/run/lab-secrets/$(basename "$s")"
done
# L'empreinte de l'agent (créée par preparer.sh) : Jenkins refusera tout autre serveur à cette adresse.
install -d -m 700 -o jenkins -g jenkins /var/jenkins_home/.ssh
printf 'agent %s\\n' "$AGENT_HOST_PUBKEY" > /var/jenkins_home/.ssh/known_hosts
chown jenkins:jenkins /var/jenkins_home/.ssh/known_hosts
export HOME=/var/jenkins_home
exec setpriv --reuid=jenkins --regid=jenkins --init-groups /usr/bin/tini -- /usr/local/bin/jenkins.sh "$@"
`;export{e as default};
var e=`# Un serveur géré par Ansible : Debian 13, SSH, Python et sudo pour l'utilisateur deploy. Rien d'Ansible n'y est
# installé (Ansible est « sans agent »). nginx et htop sont seulement téléchargés : c'est le playbook qui les installe,
# sans avoir besoin d'internet une fois l'image construite.
FROM debian:trixie-slim

RUN set -e; apt-get update; \\
    apt-get install -y --no-install-recommends openssh-server python3 python3-apt sudo; \\
    apt-get install -y --no-install-recommends --download-only nginx htop; \\
    useradd --create-home --shell /bin/bash deploy; \\
    echo 'deploy ALL=(ALL) NOPASSWD:ALL' > /etc/sudoers.d/deploy; chmod 440 /etc/sudoers.d/deploy; \\
    rm -f /etc/ssh/ssh_host_*; mkdir -p /run/sshd

COPY noeud/sshd-lab.conf /etc/ssh/sshd_config.d/lab.conf
COPY noeud/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod 755 /usr/local/bin/entrypoint.sh
EXPOSE 22 80
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
`;export{e as default};
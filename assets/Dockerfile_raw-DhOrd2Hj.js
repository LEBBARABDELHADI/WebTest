var e=`# Agent Jenkins du lab : l'image SSH officielle + Ansible et ansible-lint (versions figées), git et curl.
# Jenkins s'y connecte en SSH ; c'est aussi le « nœud de contrôle » Ansible pour les exercices à la main.
FROM jenkins/ssh-agent:9.10.0-jdk21

USER root
COPY certs/ /usr/local/share/ca-certificates/lab/
RUN set -e; apt-get update; \\
    apt-get install -y --no-install-recommends python3 python3-venv openssh-client git curl ca-certificates; \\
    find /usr/local/share/ca-certificates/lab -type f ! -name '*.crt' -delete; update-ca-certificates; \\
    python3 -m venv /opt/ansible; \\
    PIP_CERT=/etc/ssl/certs/ca-certificates.crt /opt/ansible/bin/pip install --no-cache-dir \\
      "ansible-core==2.22.1" "ansible-lint==26.11.1"; \\
    # Masque un avertissement de la bibliothèque cryptography (DSA) affiché par ansible-core à chaque commande.
    echo 'import warnings; warnings.filterwarnings("ignore", message="DSA is deprecated")' \\
      > "$(/opt/ansible/bin/python -c 'import site; print(site.getsitepackages()[0])')/lab-avertissements.pth"; \\
    ln -s /opt/ansible/bin/ansible /opt/ansible/bin/ansible-playbook /opt/ansible/bin/ansible-inventory \\
          /opt/ansible/bin/ansible-vault /opt/ansible/bin/ansible-doc /opt/ansible/bin/ansible-galaxy \\
          /opt/ansible/bin/ansible-config /opt/ansible/bin/ansible-lint /usr/local/bin/; \\
    rm -rf /var/lib/apt/lists/*

ENV PATH=/opt/ansible/bin:$PATH
COPY agent/sshd-lab.conf /etc/ssh/sshd_config.d/lab.conf
COPY agent/entrypoint.sh /usr/local/bin/lab-entrypoint.sh
RUN chmod 755 /usr/local/bin/lab-entrypoint.sh
ENTRYPOINT ["/usr/local/bin/lab-entrypoint.sh"]
`;export{e as default};
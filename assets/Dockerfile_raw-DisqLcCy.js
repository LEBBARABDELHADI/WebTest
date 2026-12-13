var e=`# Contrôleur Jenkins du lab : version LTS figée, plugins installés à la construction, configuration par du code
# (Configuration as Code) : utilisateur admin, agent et credentials sont créés au démarrage, sans clic (le job se crée dans l'interface).
FROM jenkins/jenkins:2.580.3-lts-jdk21

USER root
# Proxy d'entreprise qui inspecte le TLS : dépose son certificat (.crt) dans certs/ avant de construire.
COPY certs/ /usr/local/share/ca-certificates/lab/
RUN set -e; find /usr/local/share/ca-certificates/lab -type f ! -name '*.crt' -delete; update-ca-certificates; \\
    for c in /usr/local/share/ca-certificates/lab/*.crt; do \\
      if [ -e "$c" ]; then keytool -importcert -noprompt -cacerts -storepass changeit -alias "lab-$(basename "$c")" -file "$c"; fi; \\
    done

USER jenkins
COPY jenkins/plugins.txt /usr/share/jenkins/ref/plugins.txt
# Derrière un proxy, HTTPS_PROXY (passé automatiquement à la construction par Docker) est transmis à Java.
RUN set -e; p="\${HTTPS_PROXY:-\${https_proxy:-}}"; \\
    if [ -n "$p" ]; then p="\${p#*://}"; p="\${p%/}"; p="\${p##*@}"; \\
      export JAVA_OPTS="-Dhttps.proxyHost=\${p%:*} -Dhttps.proxyPort=\${p##*:}"; fi; \\
    jenkins-plugin-cli --plugin-file /usr/share/jenkins/ref/plugins.txt

COPY jenkins/casc.yaml /usr/share/jenkins/ref/casc.yaml
ENV JAVA_OPTS="-Djenkins.install.runSetupWizard=false -Xmx1g" \\
    CASC_JENKINS_CONFIG=/usr/share/jenkins/ref/casc.yaml \\
    SECRETS=/run/lab-secrets

# Le point d'entrée copie les secrets Docker pour l'utilisateur jenkins, puis lance Jenkins avec cet utilisateur.
USER root
COPY jenkins/entrypoint.sh /usr/local/bin/lab-entrypoint.sh
RUN chmod 755 /usr/local/bin/lab-entrypoint.sh
ENTRYPOINT ["/usr/local/bin/lab-entrypoint.sh"]
`;export{e as default};
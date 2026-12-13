var e=`---
- name: Installer nginx
  ansible.builtin.apt:
    name: nginx
    state: present
  register: web_installation_nginx

- name: Dossier du site
  ansible.builtin.file:
    path: "{{ web_racine }}"
    state: directory
    mode: "0755"

- name: Configuration de nginx
  ansible.builtin.template:
    src: nginx.conf.j2
    dest: /etc/nginx/nginx.conf
    mode: "0644"
    validate: nginx -t -c %s           # le nouveau fichier est testé AVANT de remplacer l'ancien
    backup: true
  notify: Recharger nginx

- name: Page d'accueil
  ansible.builtin.template:
    src: index.html.j2
    dest: "{{ web_racine }}/index.html"
    mode: "0644"

- name: Jeton d'API de l'application
  ansible.builtin.copy:
    content: "API_TOKEN={{ api_token }}\\n"
    dest: /etc/site-api.env
    mode: "0600"
  no_log: true                          # le secret n'apparaît jamais dans la sortie, même avec -v
  when: api_token | default('') | length > 0

- name: Nginx démarré
  ansible.builtin.service:
    name: nginx
    state: started
  # En simulation (--check) sur un serveur neuf, nginx n'est pas vraiment installé : son service n'existe pas encore.
  when: not (ansible_check_mode and web_installation_nginx is changed)

- name: Appliquer les handlers maintenant
  ansible.builtin.meta: flush_handlers

- name: Le serveur répond avant de passer au suivant
  ansible.builtin.uri:
    url: "http://{{ inventory_hostname }}/sante"
  delegate_to: localhost
  become: false
  when: not ansible_check_mode          # rien à contrôler pendant une simulation
  register: web_sante
  until: web_sante.status == 200
  retries: 10
  delay: 2
`;export{e as default};
var e=`---
- name: Installer nginx
  ansible.builtin.apt:
    name: nginx
    state: present
  register: lb_installation_nginx

- name: Configuration du répartiteur de charge
  ansible.builtin.template:
    src: nginx.conf.j2
    dest: /etc/nginx/nginx.conf
    mode: "0644"
    validate: nginx -t -c %s
    backup: true
  notify: Recharger nginx

- name: Nginx démarré
  ansible.builtin.service:
    name: nginx
    state: started
  # En simulation (--check) sur un serveur neuf, nginx n'est pas vraiment installé : son service n'existe pas encore.
  when: not (ansible_check_mode and lb_installation_nginx is changed)
`;export{e as default};
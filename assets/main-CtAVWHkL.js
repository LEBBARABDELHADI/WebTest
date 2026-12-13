var e=`---
- name: Message d'accueil des serveurs
  ansible.builtin.template:
    src: motd.j2
    dest: /etc/motd
    mode: "0644"

- name: Outils de diagnostic
  ansible.builtin.apt:
    name: htop
    state: present
`;export{e as default};
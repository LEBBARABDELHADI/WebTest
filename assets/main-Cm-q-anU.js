var e=`---
- name: Recharger nginx
  ansible.builtin.service:
    name: nginx
    state: reloaded
  when: not (ansible_check_mode and web_installation_nginx is changed)
`;export{e as default};
var e=`---
- name: Recharger nginx
  ansible.builtin.service:
    name: nginx
    state: reloaded
  when: not (ansible_check_mode and lb_installation_nginx is changed)
`;export{e as default};
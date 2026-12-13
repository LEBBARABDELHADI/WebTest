var e=`---
# Le site du lab : la base commune partout, puis les serveurs web UN PAR UN (le site reste en ligne pendant
# la mise à jour), puis le répartiteur de charge (seulement en production).
- name: Base commune
  hosts: all
  become: true
  roles:
    - commun

- name: Serveurs web
  hosts: web
  become: true
  serial: 1
  max_fail_percentage: 0
  roles:
    - web

- name: Répartiteur de charge
  hosts: lb
  become: true
  roles:
    - lb
`;export{e as default};
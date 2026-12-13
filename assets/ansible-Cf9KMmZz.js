var e=`[defaults]
# Par défaut, on vise la préproduction. La production se demande explicitement : -i inventories/production
inventory = inventories/staging
roles_path = roles
remote_user = deploy
forks = 5
retry_files_enabled = False
interpreter_python = auto_silent

[ssh_connection]
# Empreintes des serveurs épinglées dans known_hosts (créé par preparer.sh) : jamais StrictHostKeyChecking=no.
ssh_args = -o UserKnownHostsFile=known_hosts -o StrictHostKeyChecking=yes -o ControlMaster=auto -o ControlPersist=60s
pipelining = True
`;export{e as default};
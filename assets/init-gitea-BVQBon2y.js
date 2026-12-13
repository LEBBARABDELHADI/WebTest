var e=`#!/usr/bin/env bash
# Crée l'utilisateur « lab » dans Gitea, le dépôt lab/infra, puis pousse le dossier infra/ (premier commit).
# Ensuite, dans infra/ : git add, git commit, git push… comme dans n'importe quel projet.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f secrets/gitea_password ] || { echo "Lance d'abord : bash preparer.sh" >&2; exit 1; }
command -v git >/dev/null || { echo "Il manque git sur ta machine." >&2; exit 1; }
PORT=$(grep -E '^GITEA_PORT=' .env | cut -d= -f2 || true); PORT=\${PORT:-3000}
MDP=$(cat secrets/gitea_password)
URL="http://localhost:$PORT"

echo "⏳ Attente de Gitea sur $URL…"
for _ in $(seq 1 60); do curl -fsS -o /dev/null "$URL/api/healthz" && break; sleep 2; done

if ! docker compose exec -T -u git gitea gitea admin user list | grep -qw lab; then
  docker compose exec -T -u git gitea gitea admin user create --username lab --password "$MDP" \\
    --email lab@example.test --admin --must-change-password=false >/dev/null
  echo "✅ Utilisateur Gitea « lab » créé."
fi

# Dépôt public lab/infra (Jenkins le lit sans identifiant ; pousser demande le mot de passe).
code=$(curl -s -o /dev/null -w '%{http_code}' -u "lab:$MDP" "$URL/api/v1/repos/lab/infra")
if [ "$code" != 200 ]; then
  curl -fsS -u "lab:$MDP" -H 'Content-Type: application/json' -X POST "$URL/api/v1/user/repos" \\
    -d '{"name":"infra","description":"Ansible + Jenkinsfile du lab","private":false,"default_branch":"main"}' >/dev/null
  echo "✅ Dépôt lab/infra créé."
fi

# Le mot de passe est rangé dans secrets/ (aide git « store »), jamais dans l'URL du dépôt.
printf 'http://lab:%s@localhost:%s\\n' "$MDP" "$PORT" > secrets/git-credentials
chmod 600 secrets/git-credentials
cd infra
[ -d .git ] || git init -q -b main
git config credential.helper "store --file=$(cd .. && pwd)/secrets/git-credentials"
git config push.negotiate false        # évite un faux avertissement si push.negotiate est activé chez toi
git config user.name >/dev/null || git config user.name "Lab"
git config user.email >/dev/null || git config user.email "lab@example.test"
git remote get-url origin >/dev/null 2>&1 || git remote add origin "$URL/lab/infra.git"
git add -A
git diff --cached --quiet || git commit -q -m "Premier commit : Ansible + Jenkinsfile du lab"
git push -q -u origin main
echo "✅ infra/ poussé sur $URL/lab/infra"
echo "   Gitea : utilisateur lab, mot de passe $MDP"
`;export{e as default};
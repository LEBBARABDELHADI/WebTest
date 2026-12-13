var e=`#!/usr/bin/env bash
# Interroge le site de production 5 fois par seconde et affiche quel serveur web a répondu.
# Lance-la pendant un déploiement : avec serial: 1, aucune requête ne doit échouer. Ctrl+C pour le bilan.
PORT=$(grep -E '^PROD_PORT=' "$(dirname "$0")/../.env" 2>/dev/null | cut -d= -f2); PORT=\${PORT:-8000}
ok=0; ko=0
bilan() { echo; echo "Bilan : $ok réussies, $ko en échec"; exit 0; }
trap bilan INT TERM
while true; do
  reponse=$(curl -s -m 2 -D - -o /dev/null "http://localhost:$PORT/" | tr -d '\\r')
  code=$(printf '%s\\n' "$reponse" | awk 'NR==1 {print $2}')
  serveur=$(printf '%s\\n' "$reponse" | awk -F': ' 'tolower($1)=="x-servi-par" {print $2}')
  if [ "$code" = 200 ]; then ok=$((ok + 1)); printf '%s ' "\${serveur:-?}"; else ko=$((ko + 1)); printf '\\n❌ %s ' "\${code:-pas de réponse}"; fi
  sleep 0.2
done
`;export{e as default};
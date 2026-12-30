// Joue les TP du labo Akamai et garde les vraies sorties : { clé: { cmd, out } }. À lancer sur une COPIE du labo
// (il redémarre les conteneurs et crée des fichiers) : node outils/akamai/enregistrer.mjs <copie du labo> <sortie.json> [1|2]
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
const PARTIE = process.argv[4] ?? 'tout', LAB = process.argv[2], OUT = process.argv[3], sorties = {}
const sh = cmd => { try { return execFileSync('bash', ['-c', `. ./lab.sh; ${cmd}`], { cwd: LAB, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) } catch (e) { return (e.stdout ?? '') + (e.stderr ?? '') } }
const go = (clé, cmd, { faire, garder = x => x } = {}) => { const out = garder(sh(faire ?? cmd)).replace(/\n+$/, ''); sorties[clé] = { cmd, out }; console.log(`\n### ${clé}\n$ ${cmd}\n${out}`) }
const zz = s => sh(`sleep ${s}`)
const DC = 'docker compose', logs = (s, n = 1) => `${DC} logs --no-log-prefix ${s} | tail -${n}`
if (PARTIE !== '2') {
// ---------- Lab 0 ----------
sh(`${DC} down -v; rm -f config/staging.json config/production.json config/activations.log config/security.json`)
go('l0-up', 'docker compose up -d', { faire: 'docker compose up -d 2>&1', garder: x => x.split('\n').filter(l => /Started|Running/.test(l)).map(l => l.replace(/jeu\d-/, 'akamai-').trim()).join('\n') || x })
zz(3); go('l0-ps', "docker compose ps --format 'table {{.Service}}\\t{{.Status}}\\t{{.Ports}}'")
go('l0-origin', 'curl -s -i localhost:3000/product/42')
go('l0-no-property', '. ./lab.sh\nstaging /product/42', { faire: 'staging /product/42' })
go('l0-activate', './activate.sh 1 staging'); zz(1)
go('l0-staging', 'staging /product/42')
// ---------- M1 : le trajet ----------
sh('./activate.sh 1 production'); zz(1); sh('origin_reset')
go('m1-v1-hits', 'for i in 1 2 3 4 5; do paris /static/app.css | grep x-cache:; done\norigin_hits', { faire: 'for i in 1 2 3 4 5; do paris /static/app.css | grep x-cache:; done; origin_hits' })
sh('./activate.sh 2 production'); zz(1); sh('origin_reset')
go('m1-v2-hits', './activate.sh 2 production\norigin_reset\nfor i in 1 2 3 4 5; do paris /static/app.css | grep x-cache:; done\norigin_hits', { faire: 'echo "v2 is ACTIVE on production (before: v1)"; for i in 1 2 3 4 5; do paris /static/app.css | grep x-cache:; done; origin_hits' })
// ---------- M2 : en-têtes ----------
go('m2-raw', `curl -s -i --resolve www.shop.lab:8080:127.0.0.1 \\\n  -H "Pragma: akamai-x-cache-on, akamai-x-check-cacheable, akamai-x-get-cache-key, akamai-x-get-true-cache-key" \\\n  http://www.shop.lab:8080/product/42`)
go('m2-second', 'paris /product/42'); go('m2-tokyo', 'tokyo /product/42')
go('m2-account', 'paris /account')
go('m2-404', 'paris /product/abc\nparis /product/abc', { faire: 'paris /product/abc; echo; paris /product/abc' })
go('m2-host', 'curl -s -i -H "Host: www.other.lab" localhost:8080/ | grep -v "^date"')
// ---------- M3 : propriété ----------
go('m3-staging-v2', './activate.sh 2 staging\nstaging /static/app.css\nstaging /static/app.css', { faire: './activate.sh 2 staging; sleep 1; staging /static/app.css; echo; staging /static/app.css' })
go('m3-rules', 'curl -s -D - -o /dev/null --resolve www.shop.lab:8090:127.0.0.1 -H "Pragma: x-lab-rules" http://www.shop.lab:8090/static/app.css | grep x-lab-rules', {})
go('m3-broken', './activate.sh 5 staging\nstaging /account -H "Cookie: user=ana"\nstaging /account -H "Cookie: user=bob"', { faire: './activate.sh 5 staging; sleep 1; staging /account -H "Cookie: user=ana"; echo; staging /account -H "Cookie: user=bob"' })
go('m3-leak', 'curl -s --resolve www.shop.lab:8090:127.0.0.1 -H "Cookie: user=bob" http://www.shop.lab:8090/account')
go('m3-rollback', './activate.sh 2 staging\nstaging /account -H "Cookie: user=bob"\ncat config/activations.log', { faire: './activate.sh 2 staging; sleep 1; staging /account -H "Cookie: user=bob"; echo; cat config/activations.log' })
// ---------- M4 : cache ----------
sh(`${DC} restart edge-paris edge-tokyo parent`); zz(3); sh('./activate.sh 2 production'); zz(1); sh('origin_reset')
go('m4-query-bad', 'paris "/search?q=shoes&utm_source=mail"\nparis "/search?q=shoes&utm_source=ads"', { faire: 'paris "/search?q=shoes&utm_source=mail"; echo; paris "/search?q=shoes&utm_source=ads"' })
sh('./activate.sh 3 production'); zz(1); sh('origin_reset')
go('m4-query-good', './activate.sh 3 production\nparis "/search?q=shoes&utm_source=mail"\nparis "/search?q=shoes&utm_source=ads"', { faire: 'echo "v3 is ACTIVE on production (before: v2)"; paris "/search?q=shoes&utm_source=mail"; echo; paris "/search?q=shoes&utm_source=ads"' })
go('m4-vary', 'paris /legacy\nparis /legacy', { faire: 'paris /legacy; echo; paris /legacy' })
sh('paris /product/7'); zz(2)
go('m4-downstream', 'paris /product/7 | grep -E "x-cache|cache-control"')
sh('curl -s "localhost:3000/__lab?fail=1"'); 
go('m4-origin-down-fresh', 'curl -s "localhost:3000/__lab?fail=1"\nparis /product/7 | head -4', { faire: 'curl -s "localhost:3000/__lab?fail=1"; paris /product/7 | head -4' })
sh('curl -s "localhost:3000/__lab?fail=0"; paris "/search?q=boots"'); zz(11); sh('curl -s "localhost:3000/__lab?fail=1"')
go('m4-stale', '# 11 seconds later: the TTL (10 s) of this page is over, and the origin is down\nparis "/search?q=boots" | grep -E "HTTP|x-cache"\nparis "/search?q=never-seen" | grep -E "HTTP|x-cache"', { faire: 'paris "/search?q=boots" | grep -E "HTTP|x-cache"; echo; paris "/search?q=never-seen" | grep -E "HTTP|x-cache"' })
sh('curl -s "localhost:3000/__lab?fail=0"'); zz(11)
// ---------- M5 : purge ----------
sh('paris /product/42; tokyo /product/42; paris /static/app.css; paris /static/app.css'); sh('curl -s "localhost:3000/__lab?price=39"')
const prix = 'curl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/42'
go('m5-old-price', `curl -s "localhost:3000/__lab?price=39" > /dev/null   # the price changes at the origin\n${prix}`, { faire: prix })
go('m5-purge-tag', 'node purge.mjs invalidate tag production product-42')
go('m5-new-price', `${prix}\nparis /product/42 | grep x-cache:\ntokyo /product/42 | grep x-cache:`, { faire: `${prix}; paris /product/42 | grep x-cache:; tokyo /product/42 | grep x-cache:` })
sh('curl -s "localhost:3000/__lab?frozen=1&price=29"')
go('m5-frozen', `curl -s "localhost:3000/__lab?frozen=1&price=29" > /dev/null   # new price, but Last-Modified does not move\nnode purge.mjs invalidate tag production product-42 | head -1\n${prix}\nparis /product/42 | grep x-cache\ndocker compose logs --no-log-prefix origin | grep product/42 | tail -1`, { faire: `node purge.mjs invalidate tag production product-42 | head -1; paris /product/42 | grep x-cache; ${prix}; ${DC} logs --no-log-prefix origin | grep product/42 | tail -1` })
go('m5-frozen-delete', `node purge.mjs delete tag production product-42 | head -1\n${prix}`, { faire: `node purge.mjs delete tag production product-42 | head -1; ${prix}` })
sh('curl -s "localhost:3000/__lab?frozen=0"')
go('m5-invalidate-304', 'node purge.mjs invalidate url production http://www.shop.lab/static/app.css\nparis /static/app.css\ndocker compose logs --no-log-prefix origin | tail -1', { faire: `node purge.mjs invalidate url production http://www.shop.lab/static/app.css; paris /static/app.css; ${logs('origin')}` })
go('m5-delete', 'node purge.mjs delete url production http://www.shop.lab/static/app.css\nparis /static/app.css | grep x-cache:\ndocker compose logs --no-log-prefix origin | tail -1', { faire: `node purge.mjs delete url production http://www.shop.lab/static/app.css; paris /static/app.css | grep x-cache:; ${logs('origin')}` })
go('m5-logs', 'docker compose logs edge-tokyo | grep "by "', { garder: x => x.trim() })
}
if (PARTIE !== '1') {
// ---------- M6 : performance ----------
sh(`${DC} restart edge-paris edge-tokyo parent`); zz(3); sh('./activate.sh 3 production'); zz(1); sh('origin_reset')
go('m6-tiered', 'origin_reset\nparis /static/logo.svg\ntokyo /static/logo.svg\norigin_hits', { faire: 'paris /static/logo.svg; echo; tokyo /static/logo.svg; echo; origin_hits' })
go('m6-gzip-before', 'paris /static/app.css -H "Accept-Encoding: gzip" | grep content-')
sh('./activate.sh 4 production'); zz(1)
go('m6-gzip-after', './activate.sh 4 production\nparis /static/app.css -H "Accept-Encoding: gzip" | grep content-', { faire: 'echo "v4 is ACTIVE on production (before: v3)"; paris /static/app.css -H "Accept-Encoding: gzip" | grep content-' })
go('m6-redirect', 'paris /shop/old-page')
sh('curl -s "localhost:3000/__lab?slow=1500"')
go('m6-slow', `curl -s "localhost:3000/__lab?slow=1500" > /dev/null   # the origin needs 1.5 s\nfor p in 101 101 101; do curl -s -o /dev/null -w "%{time_total} s\\n" --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/$p; done`, { faire: 'for p in 101 101 101; do curl -s -o /dev/null -w "%{time_total} s\\n" --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/$p; done' })
sh('curl -s "localhost:3000/__lab?slow=0"')
// ---------- M8 : sécurité ----------
sh('cp security-alert.json config/security.json'); zz(1)
go('m8-alert', `cp security-alert.json config/security.json\nparis "/product/42?id=1%27%20OR%20%271%27=%271" | head -2\ndocker compose logs --no-log-prefix edge-paris | grep "security event" | tail -1`, { faire: `paris "/product/42?id=1%27%20OR%20%271%27=%271" | head -2; ${DC} logs --no-log-prefix edge-paris | grep "security event" | tail -1` })
go('m8-false-positive', `paris "/search?q=rock%27%20and%20%27roll" | head -1\ndocker compose logs --no-log-prefix edge-paris | grep "security event" | tail -1`, { faire: `paris "/search?q=rock%27%20and%20%27roll" | head -1; ${DC} logs --no-log-prefix edge-paris | grep "security event" | tail -1` })
sh('cp security-deny.json config/security.json'); zz(1)
go('m8-deny', `cp security-deny.json config/security.json\ncurl -s -i --resolve www.shop.lab:8080:127.0.0.1 "http://www.shop.lab:8080/product/42?id=1%27%20OR%20%271%27=%271" | grep -v "^date"\nparis "/search?q=rock%27%20and%20%27roll" | head -1`, { faire: `curl -s -i --resolve www.shop.lab:8080:127.0.0.1 "http://www.shop.lab:8080/product/42?id=1%27%20OR%20%271%27=%271" | grep -v "^date"; echo; paris "/search?q=rock%27%20and%20%27roll" | head -1` })
go('m8-rate', `for i in $(seq 1 70); do curl -s -o /dev/null -w "%{http_code}\\n" --resolve www.shop.lab:8080:127.0.0.1 -H "x-lab-client-ip: 198.51.100.7" "http://www.shop.lab:8080/search?q=$i"; done | sort | uniq -c`)
go('m8-rate-event', `docker compose logs --no-log-prefix edge-paris | grep "Login and search rate" | grep "security event" | head -1`)
sh('rm -f config/security.json'); zz(1)
// ---------- M9 : EdgeWorkers ----------
go('m9-test', 'npm test', { garder: x => x.split('\n').filter(l => /^(ok|not ok|✔|✖|# (tests|pass|fail)|ℹ (tests|pass|fail))/.test(l)).join('\n') })
sh('./activate.sh 6 production'); zz(1)
go('m9-geo', './activate.sh 6 production\ncurl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/geo\ncurl -s --resolve www.shop.lab:8081:127.0.0.1 http://www.shop.lab:8081/geo', { faire: 'echo "v6 is ACTIVE on production (before: v4)"; curl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/geo; echo; curl -s --resolve www.shop.lab:8081:127.0.0.1 http://www.shop.lab:8081/geo; echo' })
go('m9-today', 'paris /today\ncurl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/today', { faire: 'paris /today; curl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/today' })
sh("sed -i \"s/if (request.path === '\\/geo')/if (request.path.foo.bar === '\\/geo')/\" edgeworker/geo-banner/main.js"); zz(2)
go('m9-error', 'paris /today')
sh("sed -i \"s/if (request.path.foo.bar === '\\/geo')/if (request.path === '\\/geo')/\" edgeworker/geo-banner/main.js"); zz(1)
const essais = x => x.split('\n').filter(l => /^(ok|not ok|# (tests|pass|fail))|is cacheable/.test(l)).join('\n')
sh('./activate.sh 5 staging'); zz(1)
go('m11-tests-bad', './activate.sh 5 staging\nnpm run test:staging', { faire: 'npm run -s test:staging', garder: essais })
sh('./activate.sh 4 staging'); zz(1)
go('m11-tests-good', './activate.sh 4 staging\nnpm run test:staging', { faire: 'npm run -s test:staging', garder: essais })
// ---------- M10 : EdgeGrid ----------
go('m10-signed', 'VERBOSE=1 node purge.mjs invalidate cpcode staging 123456')
go('m10-bad-secret', "sed 's/^client_secret.*/client_secret = wrong/' config/edgerc > /tmp/edgerc-bad\nEDGERC=/tmp/edgerc-bad node purge.mjs invalidate cpcode staging 123456")
go('m10-no-auth', 'curl -s -X POST localhost:8080/ccu/v3/invalidate/tag/production -d \'{"objects":["home"]}\'')
// ---------- M12 : journaux et incidents ----------
sh('./activate.sh 4 production'); zz(1); sh('for i in 1 2 3 4 5 6; do paris /static/app.css; paris /product/42; done; paris /account; paris /product/zzz')
go('m12-log', logs('edge-paris').replace('| tail', '| tail'))
go('m12-offload', `docker compose logs --no-log-prefix edge-paris | grep '^{' | tail -40 | node -e '\n  const l = require("fs").readFileSync(0, "utf8").trim().split("\\n").map(JSON.parse)\n  const hits = l.filter(x => x.cacheStatus).length\n  console.log("requests", l.length, "| hits", hits, "| offload", Math.round(100 * hits / l.length) + " %")\n  const slow = l.filter(x => !x.cacheStatus)\n  for (const x of slow.slice(-4)) console.log(x.statusCode, x.cache, x.reqPath, x.turnAroundTimeMSec + " ms")'`)
sh(`${DC} stop origin`); zz(1)
go('m12-503', 'docker compose stop origin\ncurl -s -i --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/api/time | grep -v "^date"', { faire: 'curl -s -i --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/api/time | grep -v "^date"' })
go('m12-503-cached', 'paris /static/app.css | head -2')
sh(`${DC} start origin`); zz(2)
go('m12-grn', `ref=$(curl -s -D - -o /dev/null --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/account | tr -d '\\r' | sed -n 's/^akamai-grn: //p')\necho "$ref"\ndocker compose logs --no-log-prefix edge-paris | grep "$ref"`)
}
fs.writeFileSync(OUT, JSON.stringify(sorties, null, 1)); console.log('\n', Object.keys(sorties).length, 'sorties')

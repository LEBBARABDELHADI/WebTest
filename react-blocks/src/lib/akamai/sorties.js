// Sorties RÉELLES du labo (mini-edge du 30 décembre 2026), enregistrées en jouant chaque TP. Fichier généré : ne pas retoucher à la main.
export const SORTIES = {
 "l0-up": {
  "cmd": "docker compose up -d",
  "out": "Container akamai-origin-1 Started\nContainer akamai-parent-1 Started\nContainer akamai-edge-tokyo-1 Started\nContainer akamai-edge-paris-1 Started\nContainer akamai-edge-staging-1 Started"
 },
 "l0-ps": {
  "cmd": "docker compose ps --format 'table {{.Service}}\\t{{.Status}}\\t{{.Ports}}'",
  "out": "SERVICE        STATUS         PORTS\nedge-paris     Up 3 seconds   0.0.0.0:8080->8080/tcp\nedge-staging   Up 3 seconds   0.0.0.0:8090->8080/tcp\nedge-tokyo     Up 3 seconds   0.0.0.0:8081->8080/tcp\norigin         Up 3 seconds   0.0.0.0:3000->3000/tcp\nparent         Up 3 seconds   "
 },
 "l0-origin": {
  "cmd": "curl -s -i localhost:3000/product/42",
  "out": "HTTP/1.1 200 OK\r\nContent-Type: text/html\r\nCache-Control: max-age=60\r\nEdge-Cache-Tag: product,product-42\r\nLast-Modified: Tue, 29 Dec 2026 16:10:34 GMT\r\nContent-Length: 40\r\nDate: Wed, 30 Dec 2026 16:10:38 GMT\r\nConnection: keep-alive\r\nKeep-Alive: timeout=5\r\n\r\n<h1>Product 42</h1><p>Price: 49 EUR</p>"
 },
 "l0-no-property": {
  "cmd": ". ./lab.sh\nstaging /product/42",
  "out": "HTTP/1.1 400 Bad Request\ncache-control: max-age=0\ncontent-length: 189"
 },
 "l0-activate": {
  "cmd": "./activate.sh 1 staging",
  "out": "v1 is ACTIVE on staging (before: nothing)"
 },
 "l0-staging": {
  "cmd": "staging /product/42",
  "out": "HTTP/1.1 200 OK\ncache-control: max-age=0, no-cache, no-store\ncontent-length: 40\nx-cache: TCP_MISS from edge-staging (MiniEdge/1.0) (-)\nx-check-cacheable: NO\nx-cache-key: /L/11199/123456/000/www.shop.lab/product/42\nedge-cache-tag: product,product-42"
 },
 "m1-v1-hits": {
  "cmd": "for i in 1 2 3 4 5; do paris /static/app.css | grep x-cache:; done\norigin_hits",
  "out": "x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\n{\"hits\":5,\"byPath\":{\"/static/app.css\":5},\"fail\":false,\"slow\":0,\"price\":49,\"frozen\":false}"
 },
 "m1-v2-hits": {
  "cmd": "./activate.sh 2 production\norigin_reset\nfor i in 1 2 3 4 5; do paris /static/app.css | grep x-cache:; done\norigin_hits",
  "out": "v2 is ACTIVE on production (before: v1)\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)\nx-cache: TCP_MEM_HIT from edge-paris (MiniEdge/1.0) (-)\nx-cache: TCP_MEM_HIT from edge-paris (MiniEdge/1.0) (-)\nx-cache: TCP_MEM_HIT from edge-paris (MiniEdge/1.0) (-)\n{\"hits\":1,\"byPath\":{\"/static/app.css\":1},\"fail\":false,\"slow\":0,\"price\":49,\"frozen\":false}"
 },
 "m2-raw": {
  "cmd": "curl -s -i --resolve www.shop.lab:8080:127.0.0.1 \\\n  -H \"Pragma: akamai-x-cache-on, akamai-x-check-cacheable, akamai-x-get-cache-key, akamai-x-get-true-cache-key\" \\\n  http://www.shop.lab:8080/product/42",
  "out": "HTTP/1.1 200 OK\r\ncontent-type: text/html\r\ncache-control: max-age=60\r\nlast-modified: Tue, 29 Dec 2026 16:10:34 GMT\r\ncontent-length: 40\r\ndate: Wed, 30 Dec 2026 16:10:41 GMT\r\nakamai-grn: 0.d77889e2.1798647041.2166cb58\r\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\r\nx-check-cacheable: YES\r\nx-cache-key: /L/10993/123456/1m/www.shop.lab/product/42\r\nx-true-cache-key: /L/www.shop.lab/product/42\r\nConnection: keep-alive\r\nKeep-Alive: timeout=5\r\n\r\n<h1>Product 42</h1><p>Price: 49 EUR</p>"
 },
 "m2-second": {
  "cmd": "paris /product/42",
  "out": "HTTP/1.1 200 OK\ncache-control: max-age=60\ncontent-length: 40\nx-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/10993/123456/1m/www.shop.lab/product/42\nedge-cache-tag: product,product-42"
 },
 "m2-tokyo": {
  "cmd": "tokyo /product/42",
  "out": "HTTP/1.1 200 OK\ncache-control: max-age=60\ncontent-length: 40\nx-cache: TCP_MISS from edge-tokyo (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/11016/123456/1m/www.shop.lab/product/42\nedge-cache-tag: product,product-42"
 },
 "m2-account": {
  "cmd": "paris /account",
  "out": "HTTP/1.1 200 OK\ncache-control: max-age=0, no-cache, no-store\nset-cookie: sid=rk2qkkomzzd; Path=/; HttpOnly\ncontent-length: 21\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-check-cacheable: NO\nx-cache-key: /L/10993/123456/000/www.shop.lab/account"
 },
 "m2-404": {
  "cmd": "paris /product/abc\nparis /product/abc",
  "out": "HTTP/1.1 404 Not Found\ncontent-length: 16\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/10993/123456/10s/www.shop.lab/product/abc\n\nHTTP/1.1 404 Not Found\ncontent-length: 16\nx-cache: TCP_NEGATIVE_HIT from edge-paris (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/10993/123456/10s/www.shop.lab/product/abc"
 },
 "m2-host": {
  "cmd": "curl -s -i -H \"Host: www.other.lab\" localhost:8080/ | grep -v \"^date\"",
  "out": "HTTP/1.1 400 Bad Request\r\ncontent-type: text/html\r\ncache-control: max-age=0\r\ncontent-length: 191\r\nakamai-grn: 0.3b77679b.1798647041.954ba89b\r\nDate: Wed, 30 Dec 2026 16:10:41 GMT\r\nConnection: keep-alive\r\nKeep-Alive: timeout=5\r\n\r\n<HTML><HEAD>\n<TITLE>Invalid URL</TITLE>\n</HEAD><BODY>\n<H1>Invalid URL</H1>\nNo property is active for the hostname \"www.other.lab\".<P>\nReference #9.3b77679b.1798647041.954ba89b\n</BODY></HTML>"
 },
 "m3-staging-v2": {
  "cmd": "./activate.sh 2 staging\nstaging /static/app.css\nstaging /static/app.css",
  "out": "v2 is ACTIVE on staging (before: v1)\nHTTP/1.1 200 OK\ncontent-length: 8000\ncache-control: max-age=604800\nx-cache: TCP_MISS from edge-staging (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/11199/123456/7d/www.shop.lab/static/app.css\n\nHTTP/1.1 200 OK\ncontent-length: 8000\ncache-control: max-age=604800\nx-cache: TCP_HIT from edge-staging (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/11199/123456/7d/www.shop.lab/static/app.css"
 },
 "m3-rules": {
  "cmd": "curl -s -D - -o /dev/null --resolve www.shop.lab:8090:127.0.0.1 -H \"Pragma: x-lab-rules\" http://www.shop.lab:8090/static/app.css | grep x-lab-rules",
  "out": "x-lab-rules: default > Offload > Static files\r"
 },
 "m3-broken": {
  "cmd": "./activate.sh 5 staging\nstaging /account -H \"Cookie: user=ana\"\nstaging /account -H \"Cookie: user=bob\"",
  "out": "v5 is ACTIVE on staging (before: v2)\nHTTP/1.1 200 OK\ncache-control: max-age=0, no-cache, no-store\nset-cookie: sid=9tno2lbqb3c; Path=/; HttpOnly\ncontent-length: 19\nx-content-type-options: nosniff\nx-cache: TCP_MISS from edge-staging (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/11199/123456/10m/www.shop.lab/account\n\nHTTP/1.1 200 OK\ncache-control: max-age=0, no-cache, no-store\nset-cookie: sid=9tno2lbqb3c; Path=/; HttpOnly\ncontent-length: 19\nx-content-type-options: nosniff\nx-cache: TCP_HIT from edge-staging (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/11199/123456/10m/www.shop.lab/account"
 },
 "m3-leak": {
  "cmd": "curl -s --resolve www.shop.lab:8090:127.0.0.1 -H \"Cookie: user=bob\" http://www.shop.lab:8090/account",
  "out": "<h1>Hello ana</h1>"
 },
 "m3-rollback": {
  "cmd": "./activate.sh 2 staging\nstaging /account -H \"Cookie: user=bob\"\ncat config/activations.log",
  "out": "v2 is ACTIVE on staging (before: v5)\nHTTP/1.1 200 OK\ncache-control: max-age=0, no-cache, no-store\nset-cookie: sid=brbcqlu309; Path=/; HttpOnly\ncontent-length: 19\nx-cache: TCP_MISS from edge-staging (MiniEdge/1.0) (-)\nx-check-cacheable: NO\nx-cache-key: /L/11199/123456/000/www.shop.lab/account\n\n2026-12-30T16:10:38Z staging nothing -> v1\n2026-12-30T16:10:39Z production nothing -> v1\n2026-12-30T16:10:40Z production v1 -> v2\n2026-12-30T16:10:41Z staging v1 -> v2\n2026-12-30T16:10:42Z staging v2 -> v5\n2026-12-30T16:10:43Z staging v5 -> v2"
 },
 "m4-query-bad": {
  "cmd": "paris \"/search?q=shoes&utm_source=mail\"\nparis \"/search?q=shoes&utm_source=ads\"",
  "out": "HTTP/1.1 200 OK\ncache-control: max-age=10\ncontent-length: 29\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=shoes&utm_source=mail\n\nHTTP/1.1 200 OK\ncache-control: max-age=10\ncontent-length: 29\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=shoes&utm_source=ads"
 },
 "m4-query-good": {
  "cmd": "./activate.sh 3 production\nparis \"/search?q=shoes&utm_source=mail\"\nparis \"/search?q=shoes&utm_source=ads\"",
  "out": "v3 is ACTIVE on production (before: v2)\nHTTP/1.1 200 OK\ncache-control: max-age=10\ncontent-length: 29\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache-remote: TCP_MISS from parent (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=shoes\n\nHTTP/1.1 200 OK\ncache-control: max-age=10\ncontent-length: 29\nx-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=shoes"
 },
 "m4-vary": {
  "cmd": "paris /legacy\nparis /legacy",
  "out": "HTTP/1.1 200 OK\nvary: User-Agent\ncache-control: max-age=0, no-cache, no-store\ncontent-length: 18\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache-remote: TCP_MISS from parent (MiniEdge/1.0) (-)\nx-check-cacheable: NO\nx-cache-key: /L/10993/123456/000/www.shop.lab/legacy\n\nHTTP/1.1 200 OK\nvary: User-Agent\ncache-control: max-age=0, no-cache, no-store\ncontent-length: 18\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache-remote: TCP_MISS from parent (MiniEdge/1.0) (-)\nx-check-cacheable: NO\nx-cache-key: /L/10993/123456/000/www.shop.lab/legacy"
 },
 "m4-downstream": {
  "cmd": "paris /product/7 | grep -E \"x-cache|cache-control\"",
  "out": "cache-control: max-age=58\nx-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)\nx-cache-key: /L/10993/123456/1m/www.shop.lab/product/7"
 },
 "m4-origin-down-fresh": {
  "cmd": "curl -s \"localhost:3000/__lab?fail=1\"\nparis /product/7 | head -4",
  "out": "{\"hits\":4,\"byPath\":{\"/search\":1,\"/legacy\":2,\"/product/7\":1},\"fail\":true,\"slow\":0,\"price\":49,\"frozen\":false}\nHTTP/1.1 200 OK\ncache-control: max-age=58\ncontent-length: 39\nx-cache: TCP_MEM_HIT from edge-paris (MiniEdge/1.0) (-)"
 },
 "m4-stale": {
  "cmd": "# 11 seconds later: the TTL (10 s) of this page is over, and the origin is down\nparis \"/search?q=boots\" | grep -E \"HTTP|x-cache\"\nparis \"/search?q=never-seen\" | grep -E \"HTTP|x-cache\"",
  "out": "HTTP/1.1 200 OK\nx-cache: TCP_REFRESH_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache-remote: TCP_REFRESH_FAIL_HIT from parent (MiniEdge/1.0) (-)\nx-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=boots\n\nHTTP/1.1 503 Service Unavailable\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache-remote: TCP_MISS from parent (MiniEdge/1.0) (-)\nx-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=never-seen"
 },
 "m5-old-price": {
  "cmd": "curl -s \"localhost:3000/__lab?price=39\" > /dev/null   # the price changes at the origin\ncurl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/42",
  "out": "<h1>Product 42</h1><p>Price: 49 EUR</p>"
 },
 "m5-purge-tag": {
  "cmd": "node purge.mjs invalidate tag production product-42",
  "out": "201 {\n  \"httpStatus\": 201,\n  \"detail\": \"Request accepted\",\n  \"supportId\": \"lab-Gw2biEakzEt6Px5g\",\n  \"purgeId\": \"lab-Gw2biEakzEt6Px5g\",\n  \"estimatedSeconds\": 5\n}"
 },
 "m5-new-price": {
  "cmd": "curl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/42\nparis /product/42 | grep x-cache:\ntokyo /product/42 | grep x-cache:",
  "out": "<h1>Product 42</h1><p>Price: 39 EUR</p>\nx-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)\nx-cache: TCP_REFRESH_MISS from edge-tokyo (MiniEdge/1.0) (-)"
 },
 "m5-frozen": {
  "cmd": "curl -s \"localhost:3000/__lab?frozen=1&price=29\" > /dev/null   # new price, but Last-Modified does not move\nnode purge.mjs invalidate tag production product-42 | head -1\ncurl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/42\nparis /product/42 | grep x-cache\ndocker compose logs --no-log-prefix origin | grep product/42 | tail -1",
  "out": "201 {\nx-cache: TCP_REFRESH_HIT from edge-paris (MiniEdge/1.0) (-)\nx-cache-remote: TCP_REFRESH_HIT from parent (MiniEdge/1.0) (-)\nx-cache-key: /L/10993/123456/1m/www.shop.lab/product/42\n<h1>Product 42</h1><p>Price: 39 EUR</p>\nGET /product/42 304 via=1.1 parent(MiniEdge/1.0)"
 },
 "m5-frozen-delete": {
  "cmd": "node purge.mjs delete tag production product-42 | head -1\ncurl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/42",
  "out": "201 {\n<h1>Product 42</h1><p>Price: 29 EUR</p>"
 },
 "m5-invalidate-304": {
  "cmd": "node purge.mjs invalidate url production http://www.shop.lab/static/app.css\nparis /static/app.css\ndocker compose logs --no-log-prefix origin | tail -1",
  "out": "201 {\n  \"httpStatus\": 201,\n  \"detail\": \"Request accepted\",\n  \"supportId\": \"lab-Tix7IqXHj-B3Yk9Z\",\n  \"purgeId\": \"lab-Tix7IqXHj-B3Yk9Z\",\n  \"estimatedSeconds\": 5\n}\n\nHTTP/1.1 200 OK\ncontent-length: 8000\ncache-control: max-age=604800\nx-cache: TCP_REFRESH_HIT from edge-paris (MiniEdge/1.0) (-)\nx-cache-remote: TCP_REFRESH_HIT from parent (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/10993/123456/7d/www.shop.lab/static/app.css\nGET /static/app.css 304 via=1.1 parent(MiniEdge/1.0)"
 },
 "m5-delete": {
  "cmd": "node purge.mjs delete url production http://www.shop.lab/static/app.css\nparis /static/app.css | grep x-cache:\ndocker compose logs --no-log-prefix origin | tail -1",
  "out": "201 {\n  \"httpStatus\": 201,\n  \"detail\": \"Request accepted\",\n  \"supportId\": \"lab-ARx49GPGpyZdU6Qu\",\n  \"purgeId\": \"lab-ARx49GPGpyZdU6Qu\",\n  \"estimatedSeconds\": 5\n}\n\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nGET /static/app.css 200 via=1.1 parent(MiniEdge/1.0)"
 },
 "m5-logs": {
  "cmd": "docker compose logs edge-tokyo | grep \"by \"",
  "out": "edge-tokyo-1  | edge-tokyo: invalidate by tag [product-42] -> 1 object(s)\nedge-tokyo-1  | edge-tokyo: invalidate by tag [product-42] -> 1 object(s)\nedge-tokyo-1  | edge-tokyo: delete by tag [product-42] -> 1 object(s)\nedge-tokyo-1  | edge-tokyo: invalidate by url [http://www.shop.lab/static/app.css] -> 0 object(s)\nedge-tokyo-1  | edge-tokyo: delete by url [http://www.shop.lab/static/app.css] -> 0 object(s)"
 },
 "m6-tiered": {
  "cmd": "origin_reset\nparis /static/logo.svg\ntokyo /static/logo.svg\norigin_hits",
  "out": "HTTP/1.1 200 OK\ncontent-length: 95\ncache-control: max-age=604800\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-cache-remote: TCP_MISS from parent (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/10993/123456/7d/www.shop.lab/static/logo.svg\n\nHTTP/1.1 200 OK\ncontent-length: 95\ncache-control: max-age=604800\nx-cache: TCP_MISS from edge-tokyo (MiniEdge/1.0) (-)\nx-cache-remote: TCP_HIT from parent (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/11016/123456/7d/www.shop.lab/static/logo.svg\n\n{\"hits\":1,\"byPath\":{\"/static/logo.svg\":1},\"fail\":false,\"slow\":0,\"price\":29,\"frozen\":false}"
 },
 "m6-gzip-before": {
  "cmd": "paris /static/app.css -H \"Accept-Encoding: gzip\" | grep content-",
  "out": "content-length: 8000"
 },
 "m6-gzip-after": {
  "cmd": "./activate.sh 4 production\nparis /static/app.css -H \"Accept-Encoding: gzip\" | grep content-",
  "out": "v4 is ACTIVE on production (before: v3)\ncontent-length: 102\nx-content-type-options: nosniff\ncontent-encoding: gzip"
 },
 "m6-redirect": {
  "cmd": "paris /shop/old-page",
  "out": "HTTP/1.1 301 Moved Permanently\nlocation: http://www.shop.lab/\ncontent-length: 0\nx-content-type-options: nosniff"
 },
 "m6-slow": {
  "cmd": "curl -s \"localhost:3000/__lab?slow=1500\" > /dev/null   # the origin needs 1.5 s\nfor p in 101 101 101; do curl -s -o /dev/null -w \"%{time_total} s\\n\" --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/$p; done",
  "out": "1.512543 s\n0.002290 s\n0.002144 s"
 },
 "m8-alert": {
  "cmd": "cp security-alert.json config/security.json\nparis \"/product/42?id=1%27%20OR%20%271%27=%271\" | head -2\ndocker compose logs --no-log-prefix edge-paris | grep \"security event\" | tail -1",
  "out": "HTTP/1.1 200 OK\ncache-control: max-age=60\nedge-paris: security event [{\"policy\":\"shop_1\",\"rule\":\"SQL\",\"action\":\"alert\",\"detail\":\"SQL Injection\"}]"
 },
 "m8-false-positive": {
  "cmd": "paris \"/search?q=rock%27%20and%20%27roll\" | head -1\ndocker compose logs --no-log-prefix edge-paris | grep \"security event\" | tail -1",
  "out": "HTTP/1.1 200 OK\nedge-paris: security event [{\"policy\":\"shop_1\",\"rule\":\"SQL\",\"action\":\"alert\",\"detail\":\"SQL Injection\"}]"
 },
 "m8-deny": {
  "cmd": "cp security-deny.json config/security.json\ncurl -s -i --resolve www.shop.lab:8080:127.0.0.1 \"http://www.shop.lab:8080/product/42?id=1%27%20OR%20%271%27=%271\" | grep -v \"^date\"\nparis \"/search?q=rock%27%20and%20%27roll\" | head -1",
  "out": "HTTP/1.1 403 Forbidden\r\ncontent-type: text/html\r\ncache-control: max-age=0\r\nx-content-type-options: nosniff\r\ncontent-length: 225\r\nakamai-grn: 0.8349b157.1798647105.8a4e8658\r\nDate: Wed, 30 Dec 2026 16:11:45 GMT\r\nConnection: keep-alive\r\nKeep-Alive: timeout=5\r\n\r\n<HTML><HEAD>\n<TITLE>Access Denied</TITLE>\n</HEAD><BODY>\n<H1>Access Denied</H1>\nYou don't have permission to access \"http://www.shop.lab/product/42\" on this server.<P>\nReference #18.8349b157.1798647105.8a4e8658\n</BODY></HTML>\n\nHTTP/1.1 200 OK"
 },
 "m8-rate": {
  "cmd": "for i in $(seq 1 70); do curl -s -o /dev/null -w \"%{http_code}\\n\" --resolve www.shop.lab:8080:127.0.0.1 -H \"x-lab-client-ip: 198.51.100.7\" \"http://www.shop.lab:8080/search?q=$i\"; done | sort | uniq -c",
  "out": "     50 200\n     20 403"
 },
 "m8-rate-event": {
  "cmd": "docker compose logs --no-log-prefix edge-paris | grep \"Login and search rate\" | grep \"security event\" | head -1",
  "out": "edge-paris: security event [{\"policy\":\"shop_1\",\"rule\":\"Login and search rate\",\"action\":\"deny\",\"detail\":\"burst 10.2/s, average 0.4/s\"}]"
 },
 "m9-test": {
  "cmd": "npm test",
  "out": "ok 1 - /geo is answered at the edge, with the country of the visitor\nok 2 - /today is served from the product page, without a redirect\nok 3 - other pages are left alone\nok 4 - the country is unknown? The code must not crash\n# tests 4\n# pass 4\n# fail 0"
 },
 "m9-geo": {
  "cmd": "./activate.sh 6 production\ncurl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/geo\ncurl -s --resolve www.shop.lab:8081:127.0.0.1 http://www.shop.lab:8081/geo",
  "out": "v6 is ACTIVE on production (before: v4)\n{\"country\":\"FR\"}\n{\"country\":\"JP\"}"
 },
 "m9-today": {
  "cmd": "paris /today\ncurl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/today",
  "out": "HTTP/1.1 200 OK\ncache-control: max-age=56\ncontent-length: 40\nx-country: FR\nx-content-type-options: nosniff\nx-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)\nx-check-cacheable: YES\nx-cache-key: /L/10993/123456/1m/www.shop.lab/product/42\nedge-cache-tag: product,product-42\nx-akamai-edgeworker-onclientrequest-info: ew=4242 v1.0.0; status=Success\nx-akamai-edgeworker-onclientresponse-info: ew=4242 v1.0.0; status=Success\n<h1>Product 42</h1><p>Price: 29 EUR</p>"
 },
 "m9-error": {
  "cmd": "paris /today",
  "out": "HTTP/1.1 404 Not Found\ncontent-length: 10\nx-country: FR\nx-content-type-options: nosniff\nx-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\nx-check-cacheable: NO\nx-cache-key: /L/10993/123456/000/www.shop.lab/today\nx-akamai-edgeworker-onclientrequest-info: ew=4242 v1.0.0; status=ExecutionError\nx-akamai-edgeworker-onclientresponse-info: ew=4242 v1.0.0; status=Success"
 },
 "m11-tests-bad": {
  "cmd": "./activate.sh 5 staging\nnpm run test:staging",
  "out": "not ok 1 - static files are cached for 7 days\nnot ok 2 - product pages follow the origin (1 minute)\nok 3 - tracking parameters do not create copies\nnot ok 4 - PRIVATE pages are never cached\n    /account is cacheable!\nnot ok 5 - a customer never sees the account of another one\nok 6 - old addresses are redirected at the edge\n# tests 6\n# pass 2\n# fail 4"
 },
 "m11-tests-good": {
  "cmd": "./activate.sh 4 staging\nnpm run test:staging",
  "out": "ok 1 - static files are cached for 7 days\nok 2 - product pages follow the origin (1 minute)\nok 3 - tracking parameters do not create copies\nok 4 - PRIVATE pages are never cached\nok 5 - a customer never sees the account of another one\nok 6 - old addresses are redirected at the edge\n# tests 6\n# pass 6\n# fail 0"
 },
 "m10-signed": {
  "cmd": "VERBOSE=1 node purge.mjs invalidate cpcode staging 123456",
  "out": "POST http://localhost:8090/ccu/v3/invalidate/cpcode/staging\nAuthorization: EG1-HMAC-SHA256 client_token=lab-client-token;access_token=lab-access-token;timestamp=20261230T16:11:54+0000;nonce=52994405-903f-46da-afa2-76f6fe26a4fc;signature=FTGvAI9KEuTvkCKyLxBaLBJqBy2QDJwz3WblizU5Dwo=\n{\"objects\":[123456]}\n\n201 {\n  \"httpStatus\": 201,\n  \"detail\": \"Request accepted\",\n  \"supportId\": \"lab-7j72bd2Dsv2CqJnH\",\n  \"purgeId\": \"lab-7j72bd2Dsv2CqJnH\",\n  \"estimatedSeconds\": 5\n}"
 },
 "m10-bad-secret": {
  "cmd": "sed 's/^client_secret.*/client_secret = wrong/' config/edgerc > /tmp/edgerc-bad\nEDGERC=/tmp/edgerc-bad node purge.mjs invalidate cpcode staging 123456",
  "out": "401 {\n  \"type\": \"https://problems.luna.akamaiapis.net/-/pep-authn/deny\",\n  \"title\": \"Not authorized\",\n  \"status\": 401,\n  \"detail\": \"The signature does not match\"\n}"
 },
 "m10-no-auth": {
  "cmd": "curl -s -X POST localhost:8080/ccu/v3/invalidate/tag/production -d '{\"objects\":[\"home\"]}'",
  "out": "{\n  \"type\": \"https://problems.luna.akamaiapis.net/-/pep-authn/deny\",\n  \"title\": \"Not authorized\",\n  \"status\": 401,\n  \"detail\": \"Missing or unsupported Authorization header\"\n}"
 },
 "m12-log": {
  "cmd": "docker compose logs --no-log-prefix edge-paris | tail -1",
  "out": "{\"time\":\"2026-12-30T16:11:56.072Z\",\"edge\":\"edge-paris\",\"cliIP\":\"172.20.0.1\",\"reqMethod\":\"GET\",\"reqHost\":\"www.shop.lab\",\"reqPath\":\"/product/zzz\",\"queryStr\":\"\",\"statusCode\":404,\"cacheStatus\":0,\"cache\":\"TCP_MISS\",\"bytes\":16,\"turnAroundTimeMSec\":7,\"cp\":123456,\"reqId\":\"0.f1348ec4.1798647116.55993eb4\"}"
 },
 "m12-offload": {
  "cmd": "docker compose logs --no-log-prefix edge-paris | grep '^{' | tail -40 | node -e '\n  const l = require(\"fs\").readFileSync(0, \"utf8\").trim().split(\"\\n\").map(JSON.parse)\n  const hits = l.filter(x => x.cacheStatus).length\n  console.log(\"requests\", l.length, \"| hits\", hits, \"| offload\", Math.round(100 * hits / l.length) + \" %\")\n  const slow = l.filter(x => !x.cacheStatus)\n  for (const x of slow.slice(-4)) console.log(x.statusCode, x.cache, x.reqPath, x.turnAroundTimeMSec + \" ms\")'",
  "out": "requests 40 | hits 14 | offload 35 %\n200 NONE /geo 2 ms\n404 TCP_MISS /today 5 ms\n200 TCP_MISS /account 5 ms\n404 TCP_MISS /product/zzz 7 ms"
 },
 "m12-503": {
  "cmd": "docker compose stop origin\ncurl -s -i --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/api/time | grep -v \"^date\"",
  "out": "HTTP/1.1 503 Service Unavailable\r\ncontent-type: text/html\r\ncache-control: max-age=0\r\nx-content-type-options: nosniff\r\ncontent-length: 234\r\nakamai-grn: 0.1b934006.1798647127.688ea9d7\r\nDate: Wed, 30 Dec 2026 16:12:07 GMT\r\nConnection: keep-alive\r\nKeep-Alive: timeout=5\r\n\r\n<HTML><HEAD>\n<TITLE>Service Unavailable</TITLE>\n</HEAD><BODY>\n<H1>Service Unavailable</H1>\nThe server is temporarily unable to service your request. Please try again later.<P>\nReference #30.1b934006.1798647127.688ea9d7\n</BODY></HTML>"
 },
 "m12-503-cached": {
  "cmd": "paris /static/app.css | head -2",
  "out": "HTTP/1.1 200 OK\ncontent-length: 8000"
 },
 "m12-grn": {
  "cmd": "ref=$(curl -s -D - -o /dev/null --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/account | tr -d '\\r' | sed -n 's/^akamai-grn: //p')\necho \"$ref\"\ndocker compose logs --no-log-prefix edge-paris | grep \"$ref\"",
  "out": "0.48e6ce6b.1798647130.c1e08cec\n{\"time\":\"2026-12-30T16:12:10.070Z\",\"edge\":\"edge-paris\",\"cliIP\":\"172.20.0.1\",\"reqMethod\":\"GET\",\"reqHost\":\"www.shop.lab\",\"reqPath\":\"/account\",\"queryStr\":\"\",\"statusCode\":200,\"cacheStatus\":0,\"cache\":\"TCP_MISS\",\"bytes\":21,\"turnAroundTimeMSec\":9,\"cp\":123456,\"reqId\":\"0.48e6ce6b.1798647130.c1e08cec\"}"
 },
 "m11-init": {
  "cmd": "cd terraform\nterraform init\nterraform fmt -check\nterraform validate",
  "out": "Initializing the backend...\n\nInitializing provider plugins...\n- Reusing version 12.1.0 of akamai/akamai from the dependency lock file\n- Using previously-installed akamai/akamai v12.1.0\n\nTerraform has been successfully initialized!\n\nSuccess! The configuration is valid."
 },
 "m11-ttl": {
  "cmd": "terraform plan -var static_ttl=7days",
  "out": "Planning failed. Terraform encountered an error while generating this plan.\n\n\nError: Invalid value for variable\n\n  on variables.tf line 17:\n  17: variable \"static_ttl\" {\n    ├────────────────\n    │ var.static_ttl is \"7days\"\n\nUse a number and a unit: 30s, 10m, 6h or 7d.\n\nThis was checked by the validation rule at variables.tf:20,3-13."
 },
 "m11-typo": {
  "cmd": "terraform validate",
  "out": "Error: Unsupported argument\n\n  on rules.tf line 25, in data \"akamai_property_rules_builder\" \"default\":\n  25:         behaviour = \"NO_STORE\" # safe by default: nothing is cached unless a rule says so\n\nAn argument named \"behaviour\" is not expected here. Did you mean \"behavior\"?"
 },
 "m11-diff": {
  "cmd": "terraform apply   # once, to store the current rules in the state\nterraform plan -var static_ttl=1h | grep -E \"^ +[~+-] .*(ttl|Version)|to change|will be\"",
  "out": "~ ttl            = \"7d\" -> \"1h\""
 },
 "m11-json": {
  "cmd": "terraform output -json property > ../property/v7.json\ncd ..\n./activate.sh 7 staging\nstaging /static/app.css | grep -E \"HTTP|x-cache\"",
  "out": "v7 is ACTIVE on staging (before: v2)\nHTTP/1.1 200 OK\nx-cache: TCP_REFRESH_HIT from edge-staging (MiniEdge/1.0) (-)\nx-cache-key: /L/11199/123456/7d/www.shop.lab/static/app.css"
 }
}

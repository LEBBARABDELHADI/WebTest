var e={"l0-up":{cmd:`docker compose up -d`,out:`Container akamai-origin-1 Started
Container akamai-parent-1 Started
Container akamai-edge-tokyo-1 Started
Container akamai-edge-paris-1 Started
Container akamai-edge-staging-1 Started`},"l0-ps":{cmd:`docker compose ps --format 'table {{.Service}}\\t{{.Status}}\\t{{.Ports}}'`,out:`SERVICE        STATUS         PORTS
edge-paris     Up 3 seconds   0.0.0.0:8080->8080/tcp
edge-staging   Up 3 seconds   0.0.0.0:8090->8080/tcp
edge-tokyo     Up 3 seconds   0.0.0.0:8081->8080/tcp
origin         Up 3 seconds   0.0.0.0:3000->3000/tcp
parent         Up 3 seconds   `},"l0-origin":{cmd:`curl -s -i localhost:3000/product/42`,out:`HTTP/1.1 200 OK\r
Content-Type: text/html\r
Cache-Control: max-age=60\r
Edge-Cache-Tag: product,product-42\r
Last-Modified: Tue, 29 Dec 2026 16:10:34 GMT\r
Content-Length: 40\r
Date: Wed, 30 Dec 2026 16:10:38 GMT\r
Connection: keep-alive\r
Keep-Alive: timeout=5\r
\r
<h1>Product 42</h1><p>Price: 49 EUR</p>`},"l0-no-property":{cmd:`. ./lab.sh
staging /product/42`,out:`HTTP/1.1 400 Bad Request
cache-control: max-age=0
content-length: 189`},"l0-activate":{cmd:`./activate.sh 1 staging`,out:`v1 is ACTIVE on staging (before: nothing)`},"l0-staging":{cmd:`staging /product/42`,out:`HTTP/1.1 200 OK
cache-control: max-age=0, no-cache, no-store
content-length: 40
x-cache: TCP_MISS from edge-staging (MiniEdge/1.0) (-)
x-check-cacheable: NO
x-cache-key: /L/11199/123456/000/www.shop.lab/product/42
edge-cache-tag: product,product-42`},"m1-v1-hits":{cmd:`for i in 1 2 3 4 5; do paris /static/app.css | grep x-cache:; done
origin_hits`,out:`x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
{"hits":5,"byPath":{"/static/app.css":5},"fail":false,"slow":0,"price":49,"frozen":false}`},"m1-v2-hits":{cmd:`./activate.sh 2 production
origin_reset
for i in 1 2 3 4 5; do paris /static/app.css | grep x-cache:; done
origin_hits`,out:`v2 is ACTIVE on production (before: v1)
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)
x-cache: TCP_MEM_HIT from edge-paris (MiniEdge/1.0) (-)
x-cache: TCP_MEM_HIT from edge-paris (MiniEdge/1.0) (-)
x-cache: TCP_MEM_HIT from edge-paris (MiniEdge/1.0) (-)
{"hits":1,"byPath":{"/static/app.css":1},"fail":false,"slow":0,"price":49,"frozen":false}`},"m2-raw":{cmd:`curl -s -i --resolve www.shop.lab:8080:127.0.0.1 \\
  -H "Pragma: akamai-x-cache-on, akamai-x-check-cacheable, akamai-x-get-cache-key, akamai-x-get-true-cache-key" \\
  http://www.shop.lab:8080/product/42`,out:`HTTP/1.1 200 OK\r
content-type: text/html\r
cache-control: max-age=60\r
last-modified: Tue, 29 Dec 2026 16:10:34 GMT\r
content-length: 40\r
date: Wed, 30 Dec 2026 16:10:41 GMT\r
akamai-grn: 0.d77889e2.1798647041.2166cb58\r
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)\r
x-check-cacheable: YES\r
x-cache-key: /L/10993/123456/1m/www.shop.lab/product/42\r
x-true-cache-key: /L/www.shop.lab/product/42\r
Connection: keep-alive\r
Keep-Alive: timeout=5\r
\r
<h1>Product 42</h1><p>Price: 49 EUR</p>`},"m2-second":{cmd:`paris /product/42`,out:`HTTP/1.1 200 OK
cache-control: max-age=60
content-length: 40
x-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/10993/123456/1m/www.shop.lab/product/42
edge-cache-tag: product,product-42`},"m2-tokyo":{cmd:`tokyo /product/42`,out:`HTTP/1.1 200 OK
cache-control: max-age=60
content-length: 40
x-cache: TCP_MISS from edge-tokyo (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/11016/123456/1m/www.shop.lab/product/42
edge-cache-tag: product,product-42`},"m2-account":{cmd:`paris /account`,out:`HTTP/1.1 200 OK
cache-control: max-age=0, no-cache, no-store
set-cookie: sid=rk2qkkomzzd; Path=/; HttpOnly
content-length: 21
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-check-cacheable: NO
x-cache-key: /L/10993/123456/000/www.shop.lab/account`},"m2-404":{cmd:`paris /product/abc
paris /product/abc`,out:`HTTP/1.1 404 Not Found
content-length: 16
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/10993/123456/10s/www.shop.lab/product/abc

HTTP/1.1 404 Not Found
content-length: 16
x-cache: TCP_NEGATIVE_HIT from edge-paris (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/10993/123456/10s/www.shop.lab/product/abc`},"m2-host":{cmd:`curl -s -i -H "Host: www.other.lab" localhost:8080/ | grep -v "^date"`,out:`HTTP/1.1 400 Bad Request\r
content-type: text/html\r
cache-control: max-age=0\r
content-length: 191\r
akamai-grn: 0.3b77679b.1798647041.954ba89b\r
Date: Wed, 30 Dec 2026 16:10:41 GMT\r
Connection: keep-alive\r
Keep-Alive: timeout=5\r
\r
<HTML><HEAD>
<TITLE>Invalid URL</TITLE>
</HEAD><BODY>
<H1>Invalid URL</H1>
No property is active for the hostname "www.other.lab".<P>
Reference #9.3b77679b.1798647041.954ba89b
</BODY></HTML>`},"m3-staging-v2":{cmd:`./activate.sh 2 staging
staging /static/app.css
staging /static/app.css`,out:`v2 is ACTIVE on staging (before: v1)
HTTP/1.1 200 OK
content-length: 8000
cache-control: max-age=604800
x-cache: TCP_MISS from edge-staging (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/11199/123456/7d/www.shop.lab/static/app.css

HTTP/1.1 200 OK
content-length: 8000
cache-control: max-age=604800
x-cache: TCP_HIT from edge-staging (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/11199/123456/7d/www.shop.lab/static/app.css`},"m3-rules":{cmd:`curl -s -D - -o /dev/null --resolve www.shop.lab:8090:127.0.0.1 -H "Pragma: x-lab-rules" http://www.shop.lab:8090/static/app.css | grep x-lab-rules`,out:`x-lab-rules: default > Offload > Static files\r`},"m3-broken":{cmd:`./activate.sh 5 staging
staging /account -H "Cookie: user=ana"
staging /account -H "Cookie: user=bob"`,out:`v5 is ACTIVE on staging (before: v2)
HTTP/1.1 200 OK
cache-control: max-age=0, no-cache, no-store
set-cookie: sid=9tno2lbqb3c; Path=/; HttpOnly
content-length: 19
x-content-type-options: nosniff
x-cache: TCP_MISS from edge-staging (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/11199/123456/10m/www.shop.lab/account

HTTP/1.1 200 OK
cache-control: max-age=0, no-cache, no-store
set-cookie: sid=9tno2lbqb3c; Path=/; HttpOnly
content-length: 19
x-content-type-options: nosniff
x-cache: TCP_HIT from edge-staging (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/11199/123456/10m/www.shop.lab/account`},"m3-leak":{cmd:`curl -s --resolve www.shop.lab:8090:127.0.0.1 -H "Cookie: user=bob" http://www.shop.lab:8090/account`,out:`<h1>Hello ana</h1>`},"m3-rollback":{cmd:`./activate.sh 2 staging
staging /account -H "Cookie: user=bob"
cat config/activations.log`,out:`v2 is ACTIVE on staging (before: v5)
HTTP/1.1 200 OK
cache-control: max-age=0, no-cache, no-store
set-cookie: sid=brbcqlu309; Path=/; HttpOnly
content-length: 19
x-cache: TCP_MISS from edge-staging (MiniEdge/1.0) (-)
x-check-cacheable: NO
x-cache-key: /L/11199/123456/000/www.shop.lab/account

2026-12-30T16:10:38Z staging nothing -> v1
2026-12-30T16:10:39Z production nothing -> v1
2026-12-30T16:10:40Z production v1 -> v2
2026-12-30T16:10:41Z staging v1 -> v2
2026-12-30T16:10:42Z staging v2 -> v5
2026-12-30T16:10:43Z staging v5 -> v2`},"m4-query-bad":{cmd:`paris "/search?q=shoes&utm_source=mail"
paris "/search?q=shoes&utm_source=ads"`,out:`HTTP/1.1 200 OK
cache-control: max-age=10
content-length: 29
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=shoes&utm_source=mail

HTTP/1.1 200 OK
cache-control: max-age=10
content-length: 29
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=shoes&utm_source=ads`},"m4-query-good":{cmd:`./activate.sh 3 production
paris "/search?q=shoes&utm_source=mail"
paris "/search?q=shoes&utm_source=ads"`,out:`v3 is ACTIVE on production (before: v2)
HTTP/1.1 200 OK
cache-control: max-age=10
content-length: 29
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache-remote: TCP_MISS from parent (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=shoes

HTTP/1.1 200 OK
cache-control: max-age=10
content-length: 29
x-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=shoes`},"m4-vary":{cmd:`paris /legacy
paris /legacy`,out:`HTTP/1.1 200 OK
vary: User-Agent
cache-control: max-age=0, no-cache, no-store
content-length: 18
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache-remote: TCP_MISS from parent (MiniEdge/1.0) (-)
x-check-cacheable: NO
x-cache-key: /L/10993/123456/000/www.shop.lab/legacy

HTTP/1.1 200 OK
vary: User-Agent
cache-control: max-age=0, no-cache, no-store
content-length: 18
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache-remote: TCP_MISS from parent (MiniEdge/1.0) (-)
x-check-cacheable: NO
x-cache-key: /L/10993/123456/000/www.shop.lab/legacy`},"m4-downstream":{cmd:`paris /product/7 | grep -E "x-cache|cache-control"`,out:`cache-control: max-age=58
x-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)
x-cache-key: /L/10993/123456/1m/www.shop.lab/product/7`},"m4-origin-down-fresh":{cmd:`curl -s "localhost:3000/__lab?fail=1"
paris /product/7 | head -4`,out:`{"hits":4,"byPath":{"/search":1,"/legacy":2,"/product/7":1},"fail":true,"slow":0,"price":49,"frozen":false}
HTTP/1.1 200 OK
cache-control: max-age=58
content-length: 39
x-cache: TCP_MEM_HIT from edge-paris (MiniEdge/1.0) (-)`},"m4-stale":{cmd:`# 11 seconds later: the TTL (10 s) of this page is over, and the origin is down
paris "/search?q=boots" | grep -E "HTTP|x-cache"
paris "/search?q=never-seen" | grep -E "HTTP|x-cache"`,out:`HTTP/1.1 200 OK
x-cache: TCP_REFRESH_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache-remote: TCP_REFRESH_FAIL_HIT from parent (MiniEdge/1.0) (-)
x-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=boots

HTTP/1.1 503 Service Unavailable
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache-remote: TCP_MISS from parent (MiniEdge/1.0) (-)
x-cache-key: /L/10993/123456/10s/www.shop.lab/search?q=never-seen`},"m5-old-price":{cmd:`curl -s "localhost:3000/__lab?price=39" > /dev/null   # the price changes at the origin
curl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/42`,out:`<h1>Product 42</h1><p>Price: 49 EUR</p>`},"m5-purge-tag":{cmd:`node purge.mjs invalidate tag production product-42`,out:`201 {
  "httpStatus": 201,
  "detail": "Request accepted",
  "supportId": "lab-Gw2biEakzEt6Px5g",
  "purgeId": "lab-Gw2biEakzEt6Px5g",
  "estimatedSeconds": 5
}`},"m5-new-price":{cmd:`curl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/42
paris /product/42 | grep x-cache:
tokyo /product/42 | grep x-cache:`,out:`<h1>Product 42</h1><p>Price: 39 EUR</p>
x-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)
x-cache: TCP_REFRESH_MISS from edge-tokyo (MiniEdge/1.0) (-)`},"m5-frozen":{cmd:`curl -s "localhost:3000/__lab?frozen=1&price=29" > /dev/null   # new price, but Last-Modified does not move
node purge.mjs invalidate tag production product-42 | head -1
curl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/42
paris /product/42 | grep x-cache
docker compose logs --no-log-prefix origin | grep product/42 | tail -1`,out:`201 {
x-cache: TCP_REFRESH_HIT from edge-paris (MiniEdge/1.0) (-)
x-cache-remote: TCP_REFRESH_HIT from parent (MiniEdge/1.0) (-)
x-cache-key: /L/10993/123456/1m/www.shop.lab/product/42
<h1>Product 42</h1><p>Price: 39 EUR</p>
GET /product/42 304 via=1.1 parent(MiniEdge/1.0)`},"m5-frozen-delete":{cmd:`node purge.mjs delete tag production product-42 | head -1
curl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/42`,out:`201 {
<h1>Product 42</h1><p>Price: 29 EUR</p>`},"m5-invalidate-304":{cmd:`node purge.mjs invalidate url production http://www.shop.lab/static/app.css
paris /static/app.css
docker compose logs --no-log-prefix origin | tail -1`,out:`201 {
  "httpStatus": 201,
  "detail": "Request accepted",
  "supportId": "lab-Tix7IqXHj-B3Yk9Z",
  "purgeId": "lab-Tix7IqXHj-B3Yk9Z",
  "estimatedSeconds": 5
}

HTTP/1.1 200 OK
content-length: 8000
cache-control: max-age=604800
x-cache: TCP_REFRESH_HIT from edge-paris (MiniEdge/1.0) (-)
x-cache-remote: TCP_REFRESH_HIT from parent (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/10993/123456/7d/www.shop.lab/static/app.css
GET /static/app.css 304 via=1.1 parent(MiniEdge/1.0)`},"m5-delete":{cmd:`node purge.mjs delete url production http://www.shop.lab/static/app.css
paris /static/app.css | grep x-cache:
docker compose logs --no-log-prefix origin | tail -1`,out:`201 {
  "httpStatus": 201,
  "detail": "Request accepted",
  "supportId": "lab-ARx49GPGpyZdU6Qu",
  "purgeId": "lab-ARx49GPGpyZdU6Qu",
  "estimatedSeconds": 5
}

x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
GET /static/app.css 200 via=1.1 parent(MiniEdge/1.0)`},"m5-logs":{cmd:`docker compose logs edge-tokyo | grep "by "`,out:`edge-tokyo-1  | edge-tokyo: invalidate by tag [product-42] -> 1 object(s)
edge-tokyo-1  | edge-tokyo: invalidate by tag [product-42] -> 1 object(s)
edge-tokyo-1  | edge-tokyo: delete by tag [product-42] -> 1 object(s)
edge-tokyo-1  | edge-tokyo: invalidate by url [http://www.shop.lab/static/app.css] -> 0 object(s)
edge-tokyo-1  | edge-tokyo: delete by url [http://www.shop.lab/static/app.css] -> 0 object(s)`},"m6-tiered":{cmd:`origin_reset
paris /static/logo.svg
tokyo /static/logo.svg
origin_hits`,out:`HTTP/1.1 200 OK
content-length: 95
cache-control: max-age=604800
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-cache-remote: TCP_MISS from parent (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/10993/123456/7d/www.shop.lab/static/logo.svg

HTTP/1.1 200 OK
content-length: 95
cache-control: max-age=604800
x-cache: TCP_MISS from edge-tokyo (MiniEdge/1.0) (-)
x-cache-remote: TCP_HIT from parent (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/11016/123456/7d/www.shop.lab/static/logo.svg

{"hits":1,"byPath":{"/static/logo.svg":1},"fail":false,"slow":0,"price":29,"frozen":false}`},"m6-gzip-before":{cmd:`paris /static/app.css -H "Accept-Encoding: gzip" | grep content-`,out:`content-length: 8000`},"m6-gzip-after":{cmd:`./activate.sh 4 production
paris /static/app.css -H "Accept-Encoding: gzip" | grep content-`,out:`v4 is ACTIVE on production (before: v3)
content-length: 102
x-content-type-options: nosniff
content-encoding: gzip`},"m6-redirect":{cmd:`paris /shop/old-page`,out:`HTTP/1.1 301 Moved Permanently
location: http://www.shop.lab/
content-length: 0
x-content-type-options: nosniff`},"m6-slow":{cmd:`curl -s "localhost:3000/__lab?slow=1500" > /dev/null   # the origin needs 1.5 s
for p in 101 101 101; do curl -s -o /dev/null -w "%{time_total} s\\n" --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/product/$p; done`,out:`1.512543 s
0.002290 s
0.002144 s`},"m8-alert":{cmd:`cp security-alert.json config/security.json
paris "/product/42?id=1%27%20OR%20%271%27=%271" | head -2
docker compose logs --no-log-prefix edge-paris | grep "security event" | tail -1`,out:`HTTP/1.1 200 OK
cache-control: max-age=60
edge-paris: security event [{"policy":"shop_1","rule":"SQL","action":"alert","detail":"SQL Injection"}]`},"m8-false-positive":{cmd:`paris "/search?q=rock%27%20and%20%27roll" | head -1
docker compose logs --no-log-prefix edge-paris | grep "security event" | tail -1`,out:`HTTP/1.1 200 OK
edge-paris: security event [{"policy":"shop_1","rule":"SQL","action":"alert","detail":"SQL Injection"}]`},"m8-deny":{cmd:`cp security-deny.json config/security.json
curl -s -i --resolve www.shop.lab:8080:127.0.0.1 "http://www.shop.lab:8080/product/42?id=1%27%20OR%20%271%27=%271" | grep -v "^date"
paris "/search?q=rock%27%20and%20%27roll" | head -1`,out:`HTTP/1.1 403 Forbidden\r
content-type: text/html\r
cache-control: max-age=0\r
x-content-type-options: nosniff\r
content-length: 225\r
akamai-grn: 0.8349b157.1798647105.8a4e8658\r
Date: Wed, 30 Dec 2026 16:11:45 GMT\r
Connection: keep-alive\r
Keep-Alive: timeout=5\r
\r
<HTML><HEAD>
<TITLE>Access Denied</TITLE>
</HEAD><BODY>
<H1>Access Denied</H1>
You don't have permission to access "http://www.shop.lab/product/42" on this server.<P>
Reference #18.8349b157.1798647105.8a4e8658
</BODY></HTML>

HTTP/1.1 200 OK`},"m8-rate":{cmd:`for i in $(seq 1 70); do curl -s -o /dev/null -w "%{http_code}\\n" --resolve www.shop.lab:8080:127.0.0.1 -H "x-lab-client-ip: 198.51.100.7" "http://www.shop.lab:8080/search?q=$i"; done | sort | uniq -c`,out:`     50 200
     20 403`},"m8-rate-event":{cmd:`docker compose logs --no-log-prefix edge-paris | grep "Login and search rate" | grep "security event" | head -1`,out:`edge-paris: security event [{"policy":"shop_1","rule":"Login and search rate","action":"deny","detail":"burst 10.2/s, average 0.4/s"}]`},"m9-test":{cmd:`npm test`,out:`ok 1 - /geo is answered at the edge, with the country of the visitor
ok 2 - /today is served from the product page, without a redirect
ok 3 - other pages are left alone
ok 4 - the country is unknown? The code must not crash
# tests 4
# pass 4
# fail 0`},"m9-geo":{cmd:`./activate.sh 6 production
curl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/geo
curl -s --resolve www.shop.lab:8081:127.0.0.1 http://www.shop.lab:8081/geo`,out:`v6 is ACTIVE on production (before: v4)
{"country":"FR"}
{"country":"JP"}`},"m9-today":{cmd:`paris /today
curl -s --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/today`,out:`HTTP/1.1 200 OK
cache-control: max-age=56
content-length: 40
x-country: FR
x-content-type-options: nosniff
x-cache: TCP_HIT from edge-paris (MiniEdge/1.0) (-)
x-check-cacheable: YES
x-cache-key: /L/10993/123456/1m/www.shop.lab/product/42
edge-cache-tag: product,product-42
x-akamai-edgeworker-onclientrequest-info: ew=4242 v1.0.0; status=Success
x-akamai-edgeworker-onclientresponse-info: ew=4242 v1.0.0; status=Success
<h1>Product 42</h1><p>Price: 29 EUR</p>`},"m9-error":{cmd:`paris /today`,out:`HTTP/1.1 404 Not Found
content-length: 10
x-country: FR
x-content-type-options: nosniff
x-cache: TCP_MISS from edge-paris (MiniEdge/1.0) (-)
x-check-cacheable: NO
x-cache-key: /L/10993/123456/000/www.shop.lab/today
x-akamai-edgeworker-onclientrequest-info: ew=4242 v1.0.0; status=ExecutionError
x-akamai-edgeworker-onclientresponse-info: ew=4242 v1.0.0; status=Success`},"m11-tests-bad":{cmd:`./activate.sh 5 staging
npm run test:staging`,out:`not ok 1 - static files are cached for 7 days
not ok 2 - product pages follow the origin (1 minute)
ok 3 - tracking parameters do not create copies
not ok 4 - PRIVATE pages are never cached
    /account is cacheable!
not ok 5 - a customer never sees the account of another one
ok 6 - old addresses are redirected at the edge
# tests 6
# pass 2
# fail 4`},"m11-tests-good":{cmd:`./activate.sh 4 staging
npm run test:staging`,out:`ok 1 - static files are cached for 7 days
ok 2 - product pages follow the origin (1 minute)
ok 3 - tracking parameters do not create copies
ok 4 - PRIVATE pages are never cached
ok 5 - a customer never sees the account of another one
ok 6 - old addresses are redirected at the edge
# tests 6
# pass 6
# fail 0`},"m10-signed":{cmd:`VERBOSE=1 node purge.mjs invalidate cpcode staging 123456`,out:`POST http://localhost:8090/ccu/v3/invalidate/cpcode/staging
Authorization: EG1-HMAC-SHA256 client_token=lab-client-token;access_token=lab-access-token;timestamp=20261230T16:11:54+0000;nonce=52994405-903f-46da-afa2-76f6fe26a4fc;signature=FTGvAI9KEuTvkCKyLxBaLBJqBy2QDJwz3WblizU5Dwo=
{"objects":[123456]}

201 {
  "httpStatus": 201,
  "detail": "Request accepted",
  "supportId": "lab-7j72bd2Dsv2CqJnH",
  "purgeId": "lab-7j72bd2Dsv2CqJnH",
  "estimatedSeconds": 5
}`},"m10-bad-secret":{cmd:`sed 's/^client_secret.*/client_secret = wrong/' config/edgerc > /tmp/edgerc-bad
EDGERC=/tmp/edgerc-bad node purge.mjs invalidate cpcode staging 123456`,out:`401 {
  "type": "https://problems.luna.akamaiapis.net/-/pep-authn/deny",
  "title": "Not authorized",
  "status": 401,
  "detail": "The signature does not match"
}`},"m10-no-auth":{cmd:`curl -s -X POST localhost:8080/ccu/v3/invalidate/tag/production -d '{"objects":["home"]}'`,out:`{
  "type": "https://problems.luna.akamaiapis.net/-/pep-authn/deny",
  "title": "Not authorized",
  "status": 401,
  "detail": "Missing or unsupported Authorization header"
}`},"m12-log":{cmd:`docker compose logs --no-log-prefix edge-paris | tail -1`,out:`{"time":"2026-12-30T16:11:56.072Z","edge":"edge-paris","cliIP":"172.20.0.1","reqMethod":"GET","reqHost":"www.shop.lab","reqPath":"/product/zzz","queryStr":"","statusCode":404,"cacheStatus":0,"cache":"TCP_MISS","bytes":16,"turnAroundTimeMSec":7,"cp":123456,"reqId":"0.f1348ec4.1798647116.55993eb4"}`},"m12-offload":{cmd:`docker compose logs --no-log-prefix edge-paris | grep '^{' | tail -40 | node -e '
  const l = require("fs").readFileSync(0, "utf8").trim().split("\\n").map(JSON.parse)
  const hits = l.filter(x => x.cacheStatus).length
  console.log("requests", l.length, "| hits", hits, "| offload", Math.round(100 * hits / l.length) + " %")
  const slow = l.filter(x => !x.cacheStatus)
  for (const x of slow.slice(-4)) console.log(x.statusCode, x.cache, x.reqPath, x.turnAroundTimeMSec + " ms")'`,out:`requests 40 | hits 14 | offload 35 %
200 NONE /geo 2 ms
404 TCP_MISS /today 5 ms
200 TCP_MISS /account 5 ms
404 TCP_MISS /product/zzz 7 ms`},"m12-503":{cmd:`docker compose stop origin
curl -s -i --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/api/time | grep -v "^date"`,out:`HTTP/1.1 503 Service Unavailable\r
content-type: text/html\r
cache-control: max-age=0\r
x-content-type-options: nosniff\r
content-length: 234\r
akamai-grn: 0.1b934006.1798647127.688ea9d7\r
Date: Wed, 30 Dec 2026 16:12:07 GMT\r
Connection: keep-alive\r
Keep-Alive: timeout=5\r
\r
<HTML><HEAD>
<TITLE>Service Unavailable</TITLE>
</HEAD><BODY>
<H1>Service Unavailable</H1>
The server is temporarily unable to service your request. Please try again later.<P>
Reference #30.1b934006.1798647127.688ea9d7
</BODY></HTML>`},"m12-503-cached":{cmd:`paris /static/app.css | head -2`,out:`HTTP/1.1 200 OK
content-length: 8000`},"m12-grn":{cmd:`ref=$(curl -s -D - -o /dev/null --resolve www.shop.lab:8080:127.0.0.1 http://www.shop.lab:8080/account | tr -d '\\r' | sed -n 's/^akamai-grn: //p')
echo "$ref"
docker compose logs --no-log-prefix edge-paris | grep "$ref"`,out:`0.48e6ce6b.1798647130.c1e08cec
{"time":"2026-12-30T16:12:10.070Z","edge":"edge-paris","cliIP":"172.20.0.1","reqMethod":"GET","reqHost":"www.shop.lab","reqPath":"/account","queryStr":"","statusCode":200,"cacheStatus":0,"cache":"TCP_MISS","bytes":21,"turnAroundTimeMSec":9,"cp":123456,"reqId":"0.48e6ce6b.1798647130.c1e08cec"}`},"m11-init":{cmd:`cd terraform
terraform init
terraform fmt -check
terraform validate`,out:`Initializing the backend...

Initializing provider plugins...
- Reusing version 12.1.0 of akamai/akamai from the dependency lock file
- Using previously-installed akamai/akamai v12.1.0

Terraform has been successfully initialized!

Success! The configuration is valid.`},"m11-ttl":{cmd:`terraform plan -var static_ttl=7days`,out:`Planning failed. Terraform encountered an error while generating this plan.


Error: Invalid value for variable

  on variables.tf line 17:
  17: variable "static_ttl" {
    ├────────────────
    │ var.static_ttl is "7days"

Use a number and a unit: 30s, 10m, 6h or 7d.

This was checked by the validation rule at variables.tf:20,3-13.`},"m11-typo":{cmd:`terraform validate`,out:`Error: Unsupported argument

  on rules.tf line 25, in data "akamai_property_rules_builder" "default":
  25:         behaviour = "NO_STORE" # safe by default: nothing is cached unless a rule says so

An argument named "behaviour" is not expected here. Did you mean "behavior"?`},"m11-diff":{cmd:`terraform apply   # once, to store the current rules in the state
terraform plan -var static_ttl=1h | grep -E "^ +[~+-] .*(ttl|Version)|to change|will be"`,out:`~ ttl            = "7d" -> "1h"`},"m11-json":{cmd:`terraform output -json property > ../property/v7.json
cd ..
./activate.sh 7 staging
staging /static/app.css | grep -E "HTTP|x-cache"`,out:`v7 is ACTIVE on staging (before: v2)
HTTP/1.1 200 OK
x-cache: TCP_REFRESH_HIT from edge-staging (MiniEdge/1.0) (-)
x-cache-key: /L/11199/123456/7d/www.shop.lab/static/app.css`}},t=(t,n,r=`Terminal, in the lab folder`)=>{let i=e[t];if(!i)throw Error(`Sortie inconnue : ${t}`);return{t:`cmd`,where:r,cmd:i.cmd,out:i.out,...n?{note:n}:{}}},n=(e,t,n=`Terminal, in the lab folder`)=>({t:`cmd`,where:n,cmd:e,...t?{note:t}:{}}),r=(e,t,n,r=`With an Akamai account`)=>({t:`cmd`,where:r,cmd:e,...t?{out:t}:{},doc:!0,...n?{note:n}:{}}),i=(e,t)=>({t:`h`,id:e,text:t}),a=e=>({t:`h3`,text:e}),o=e=>({t:`p`,text:e}),s=(...e)=>({t:`ul`,items:e}),c=(...e)=>({t:`ol`,items:e}),l=(e,...t)=>({t:`table`,head:e,rows:t}),u=(e,t,n)=>({t:`callout`,kind:e,title:t,text:n}),d=(e,t,n,r)=>({q:e,choix:t,bonne:n,pourquoi:r});export{t as a,o as c,s as d,a as i,d as l,r as n,u as o,i as r,c as s,n as t,l as u};
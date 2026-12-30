// Module 2 — DNS, noms d'hôte, en-têtes de débogage.
import { joué, cmd, h, h3, p, ul, ol, table, note, q } from './aides.js'

export const DNS_RÉEL = `www.microsoft.com.                    3077  CNAME  www.microsoft.com-c-3.edgekey.net.
www.microsoft.com-c-3.edgekey.net.    239  CNAME  e13678.dscb.akamaiedge.net.
e13678.dscb.akamaiedge.net.            20  A      23.220.200.101`

export default [
  { t: 'objectives', items: ['Follow the DNS chain that leads a visitor to Akamai', 'Tell the three kinds of hostnames apart', 'Read the main debug headers without hesitating', 'Test one precise server without changing the DNS'] },

  h('m2-dns', 'It all starts with DNS'),
  p('Nothing on your visitor\'s computer mentions Akamai. The magic is in your DNS zone: the name of your site is a **CNAME** (an alias) to an *edge hostname*, which belongs to Akamai.'),
  { t: 'diagram', id: 'dns', caption: 'You control only the first line. Akamai controls the rest and can change it every few seconds.' },
  p('Here is a real example, recorded with a public DNS resolver while writing this course:'),
  { t: 'cmd', where: 'Real DNS answer, 2026-12-30', cmd: 'dig www.microsoft.com A +noall +answer', out: DNS_RÉEL, note: 'Read it from top to bottom. The numbers are lifetimes in seconds: the last one, **20**, lets Akamai send you to another server almost immediately. (Recorded through a DNS web service and laid out like `dig`; the address you get depends on where you are.)' },
  note('tip', 'Find who serves any site', 'Run `dig www.site.com` and read the aliases: `edgekey.net`, `edgesuite.net` or `akamaiedge.net` mean Akamai; `cloudfront.net` means Amazon; `fastly.net` means Fastly.'),

  h('m2-names', 'Three hostnames, three jobs'),
  table(['Name', 'Example', 'Who uses it'],
    ['**Property hostname**', '`www.shop.example`', 'Your visitors. Declared in the property.'],
    ['**Edge hostname**', '`www.shop.example.edgekey.net`', 'Your DNS, as the target of the CNAME.'],
    ['**Origin hostname**', '`1hkeh1g76-www.shop.example`', 'Akamai only, to find your servers.']),
  p('The documentation recommends a **random string** in the origin hostname, as above, to hide it from curious people. It must resolve publicly to a routable address: Akamai cannot reach `10.x`, `172.16.x` or `192.168.x`.'),
  h3('The ending of the edge hostname tells you the network'),
  table(['Ending', 'Network'],
    ['`.edgekey.net`', '**Enhanced TLS**: HTTPS with your own certificate, for traffic that needs PCI compliance (payment cards).'],
    ['`.edgesuite.net`', '**Standard TLS** or plain HTTP.'],
    ['`.akamaized.net`', 'Shared certificate owned by Akamai: no certificate to manage, but the hostname is not yours.'],
    ['`-staging` before `.net`', 'The staging network: `www.shop.example.edgekey-staging.net`.']),

  h('m2-headers', 'The debug headers'),
  p('An edge server explains itself if you ask politely. With the classic method, you add a `Pragma` header with the information you want:'),
  joué('m2-raw'),
  table(['Response header', 'Question it answers'],
    ['`X-Cache`', 'From the cache or not? On which server?'],
    ['`X-Check-Cacheable`', 'Is this response allowed in the cache? (`YES` or `NO`)'],
    ['`X-Cache-Key`', 'Which key, which CP code, which TTL?'],
    ['`X-True-Cache-Key`', 'The exact identity of the object in the cache.'],
    ['`X-Cache-Remote`', 'What did the parent server say?'],
    ['`Akamai-GRN`', 'The unique number of this request, to find it in the logs.']),
  h3('Reading X-Cache-Key'),
  p('`/L/10993/123456/1m/www.shop.lab/product/42` contains, in order: the serial number of the server, the **CP code** (`123456`), the **TTL** (`1m`; `000` means "not stored"), then the hostname and the path. When somebody asks "why is this page cached for a week?", the answer is in this line.'),

  h('m2-states', 'The values of X-Cache'),
  table(['Value', 'Meaning', 'Origin contacted?'],
    ['`TCP_HIT`', 'Fresh copy, from the disk.', 'No'],
    ['`TCP_MEM_HIT`', 'Fresh copy, from memory.', 'No'],
    ['`TCP_MISS`', 'Not in the cache.', 'Yes, full download'],
    ['`TCP_REFRESH_HIT`', 'Expired copy, confirmed by the origin.', 'Yes, a tiny exchange'],
    ['`TCP_REFRESH_MISS`', 'Expired copy, replaced by a new one.', 'Yes, full download'],
    ['`TCP_REFRESH_FAIL_HIT`', 'Expired copy served because the origin did not answer.', 'Tried, failed'],
    ['`TCP_IMS_HIT`', 'The browser asked "has it changed?" and the copy was fresh.', 'No'],
    ['`TCP_NEGATIVE_HIT`', 'An error (for example a 404) served from the cache.', 'No']),

  { t: 'lab', id: 'ak-lab21', titre: 'Lab 2.1 — read the headers', durée: '15 min', objectif: 'recognise four situations from the headers only', étapes: [
    p('Version 2 must be active on production. The command above was the first visit; now ask again, in Paris and in Tokyo.'),
    joué('m2-second'),
    joué('m2-tokyo'),
    p('**Question A.** Why is it a hit in Paris and a miss in Tokyo?'),
    joué('m2-account'),
    p('**Question B.** Which two headers prove that this page is not cached?'),
    joué('m2-404'),
    p('**Question C.** The second answer is an error served from the cache. For how long?'),
  ], solution: [
    p('**A.** Each edge server has its **own cache**. Paris already had the page, Tokyo had never seen it. Module 6 reduces this effect with a parent server.'),
    p('**B.** `X-Check-Cacheable: NO` and the TTL `000` inside `X-Cache-Key`. The page also sends a session cookie: a cached copy would give the session of one customer to another.'),
    p('**C.** Ten seconds: the key contains `10s`. By default Akamai caches the codes 204, 305, 404, 405, 414 and 501 for ten seconds, which protects the origin from repeated errors.'),
  ] },

  h('m2-resolve', 'Test a server without touching the DNS'),
  p('Before going live, `www.shop.example` still points to your old server. How do you test Akamai? You tell `curl` which address to use, while keeping the right hostname:'),
  cmd('# 1. find an address of the edge hostname (here, staging)\ndig +short www.shop.example.edgekey-staging.net\n\n# 2. ask that address for your site: Host header and certificate stay correct\ncurl -I --resolve www.shop.example:443:203.0.113.10 https://www.shop.example/', 'For a browser, add the same pair to your `hosts` file, and **remove it afterwards**: a forgotten line is a classic source of "it works on my machine".', 'Terminal, with your own hostname'),
  p('The documentation adds one rule: resolve the address again before each test session. Addresses on the staging network change over time.'),
  h3('Why not use the edge hostname directly in the browser?'),
  p('Because the server would receive `Host: www.shop.example.edgekey.net`, which no property contains. Try the equivalent in the lab:'),

  { t: 'lab', id: 'ak-lab22', titre: 'Lab 2.2 — the wrong hostname', durée: '5 min', objectif: 'recognise the "Invalid URL" error', étapes: [
    p('**1.** Send a hostname that belongs to no property.'),
    joué('m2-host'),
    p('**2.** Note the reference number at the bottom of the page: first digit `9` in this lab.'),
    p('**3.** Send the same request with `-H "Host: www.shop.lab"` and compare.'),
  ], solution: [
    p('The server reads the `Host` header first. Without a matching property it can do nothing else, not even contact an origin. In real life this error appears when a hostname was forgotten in the property, when the version that contains it is not active on this network, or when somebody tests with an IP address in the browser.'),
  ] },

  h('m2-enhanced', 'Enhanced Debug: the modern way'),
  p('With `Pragma` headers anybody can read your cache keys and TTLs. Akamai therefore recommends **Enhanced Debug**: a behavior with a secret key. You create a short-lived token and send it in an `Akamai-Debug` header; without it, the server stays silent.'),
  { t: 'cmd', where: 'With an Akamai account', doc: true, cmd: 'curl "http://www.example.com" -H "Akamai-Debug: exp=1562789819~acl=%2f*~hmac=06b2...37cf ew" -sD -', note: 'The token has an expiry (`exp`), a scope (`acl`) and a signature (`hmac`); the last word chooses the information (`ew` for EdgeWorkers, `cache` for the cache).' },
  note('info', 'No headers at all on a real site?', 'That is normal: most companies hide them. During the preparation of this course, `www.microsoft.com` and `www.apple.com`, both behind Akamai, returned none of these headers.'),

  { t: 'exercise', titre: 'Exercise 2.3 — five headers, five stories', énoncé: [
    p('Say what happened in each case:'),
    ol('`X-Cache: TCP_REFRESH_HIT`', '`X-Cache: TCP_MISS`, `X-Check-Cacheable: YES`', '`X-Cache: TCP_MISS`, `X-Check-Cacheable: NO`', '`X-Cache-Key: /L/2314/987654/30d/www.shop.example/app.js?v=12`', '`X-Cache: TCP_REFRESH_FAIL_HIT`'),
  ], solution: [
    ol('The copy had expired; the origin answered "not modified" and the server kept it.', 'First visit on this server: the next one should be a hit.', 'This page will **never** be a hit: check whether that is intended.', 'CP code 987654, kept 30 days, and the query string `v=12` is part of the key.', 'The origin did not answer, visitors received an old copy. Nobody complained yet, but you have an incident.'),
  ] },
  { t: 'errors', rows: [
    ['`Invalid URL`, reference starting with 9', 'The hostname is not in an active property.', 'Check the hostnames of the version that is active on **this** network.'],
    ['A visitor still reaches the old server after the change', 'The old DNS record is cached until its TTL ends.', 'Lower the TTL some days before a change; then wait.'],
    ['Akamai cannot reach the origin', 'Origin hostname with a private address, or a firewall.', 'Public address, port open for Akamai.'],
    ['Loop between Akamai and itself', 'The origin hostname points to the edge hostname.', 'The origin hostname must lead to your own servers.'],
  ] },
  { t: 'recap', items: ['A CNAME to the edge hostname is all it takes to move traffic to Akamai.', 'Property hostname for visitors, edge hostname for DNS, origin hostname for Akamai.', '`X-Cache` says where the answer came from; `X-Cache-Key` shows the CP code and the TTL.', '`curl --resolve` tests one server without changing the DNS.'] },
  { t: 'quiz', id: 'ak-m2', questions: [
    q('In `/L/10993/123456/1m/www.shop.lab/product/42`, what is `1m`?', ['The size', 'The TTL', 'The age', 'The server'], 1, 'One minute: the lifetime of the object in this cache.'),
    q('Which name goes into the CNAME of `www.shop.example`?', ['The origin hostname', 'The edge hostname', 'An IP address', 'The CP code'], 1, 'The edge hostname, for example `www.shop.example.edgekey.net`.'),
    q('Why is the last DNS record valid only 20 seconds?', ['To save memory', 'So that Akamai can quickly move visitors to another server', 'Because DNS is slow', 'For security'], 1, 'The mapping changes with load and network conditions.'),
    q('`X-Check-Cacheable: YES` with `TCP_MISS`: what do you expect next time on the same server?', ['Another miss', 'A hit', 'An error', 'A redirect'], 1, 'The object may be stored, so the next request should find it.'),
    q('What is the advantage of Enhanced Debug over Pragma headers?', ['It is faster', 'Only people with a token see the information', 'It works without a property', 'It clears the cache'], 1, 'The token is signed with a secret and expires.'),
  ] },
  { t: 'checklist', id: 'ak-m2', items: ['I followed a real CNAME chain with `dig`', 'I can read each part of `X-Cache-Key`', 'I can explain the hit in Paris and the miss in Tokyo', 'I can test an edge server with `curl --resolve`'] },
  ul('Next: **Module 3**, where you decide what the servers do.'),
]

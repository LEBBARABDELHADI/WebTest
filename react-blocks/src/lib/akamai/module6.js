// Module 6 — origine et performance.
import { joué, cmd, h, h3, p, ul, ol, table, note, q } from './aides.js'

export const FAILOVER = `{
  "name": "Origin failure",
  "criteria": [
    { "name": "matchResponseCode", "options": { "matchOperator": "IS_BETWEEN", "lowerBound": 500, "upperBound": 504 } },
    { "name": "originTimeout", "options": { "matchOperator": "ORIGIN_TIMED_OUT" } }
  ],
  "criteriaMustSatisfy": "any",
  "behaviors": [
    { "name": "failAction", "options": { "enabled": true, "actionType": "SERVE_STALE" } }
  ]
}
`

export default [
  { t: 'objectives', items: ['Configure the connection to the origin without surprises', 'Divide the origin load with a parent tier', 'Choose between tiered distribution and SureRoute', 'Decide what visitors see when the origin fails'] },

  h('m6-origin', 'The origin, setting by setting'),
  table(['Setting', 'Meaning', 'Advice'],
    ['Origin Server Hostname', 'Where Akamai goes', 'A dedicated, discreet name. Never an IP address.'],
    ['Forward Host Header', 'Name sent to your server', 'Same as the visitor in general; the origin name for an S3 bucket or a hosted service.'],
    ['Cache Key Hostname', 'Name used in the cache key', 'The name of the visitor if several sites share one origin.'],
    ['True Client IP', 'Address of the visitor in a header', 'Enable it, and make your logs use it.'],
    ['Origin certificate', 'Which certificates are accepted', 'Verify it. Never "accept everything".'],
    ['Ports', '80 and 443 by default', 'Must be open for Akamai.']),
  note('warning', 'Trust True-Client-IP only from Akamai', 'Anybody can send this header directly to your origin. It is reliable only if your firewall accepts nothing but Akamai (Site Shield, Module 8).'),

  h('m6-tiers', 'Tiered distribution: fewer trips to the origin'),
  p('Akamai has a very large number of servers. Each one has its own cache, and each one could ask your origin for the same file. **Tiered distribution** adds a level: the edge asks a *parent* server, close to your origin, and only the parent goes to the origin.'),
  { t: 'diagram', id: 'tiers', caption: 'The parent collects the misses of the edges.' },
  { t: 'lab', id: 'ak-lab61', titre: 'Lab 6.1 — one origin request for two cities', durée: '10 min', objectif: 'prove the role of the parent', étapes: [
    p('**1.** Restart the caches: `docker compose restart edge-paris edge-tokyo parent`, with version 3 active.'),
    p('**2.** Ask for the logo in Paris, then in Tokyo, and count.'),
    joué('m6-tiered'),
    p('**3.** Repeat with version 2, which has no tiered distribution. How many requests reach the origin?'),
  ], solution: [
    p('Tokyo had a miss, but `X-Cache-Remote` shows `TCP_HIT from parent`: the origin worked **once** for two cities. With version 2 you count two requests, one per city.'),
    p('With hundreds of locations, this difference decides whether the origin survives a purge or the first minutes of a sale.'),
  ] },
  h3('Global or local map?'),
  p('With Standard TLS you can choose the map. **Global**: parents everywhere, better response time for users worldwide. **Local**: parents in one region near the origin, better protection of the origin. With Enhanced TLS you only switch the feature on or off.'),

  h('m6-sureroute', 'SureRoute: speed for what cannot be cached'),
  p('A basket or a payment must reach your origin. The caches do not help; the **road** does. SureRoute regularly tests several paths through the Akamai network, downloads a small test file from your origin on each one, and uses the winner. If a path breaks, it takes another one.'),
  p('You must put this **test object** on your origin, and keep it reachable. By default, the results of a race are used for 30 minutes.'),
  table(['', 'Tiered distribution', 'SureRoute'],
    ['For', 'Cacheable content', 'Non-cacheable content'],
    ['Benefit', 'Fewer requests at the origin', 'A faster and more reliable path'],
    ['Typical rule', 'Static files, public pages', '`/api/*`, `/basket`, `/account`']),

  h('m6-compress', 'Compression, HTTP/2, HTTP/3'),
  p('Text compresses very well: HTML, CSS, JavaScript, JSON, SVG. Images, videos and ZIP files are already compressed: leave them alone.'),
  { t: 'lab', id: 'ak-lab62', titre: 'Lab 6.2 — compression and redirects', durée: '10 min', objectif: 'measure two easy improvements', étapes: [
    p('**1.** Size of the CSS file with version 3, then with version 4.'),
    joué('m6-gzip-before'),
    joué('m6-gzip-after', 'This file repeats the same line 200 times, so the gain is exaggerated. On real files, expect about 70 to 80 % less.'),
    p('**2.** Version 4 also redirects old addresses, directly at the edge.'),
    joué('m6-redirect', 'No `X-Cache`: the edge wrote this answer itself, the origin knows nothing.'),
    p('**3.** Make the origin slow and compare three visits.'),
    joué('m6-slow', 'The first visitor waits 1.5 second; the next ones, about 2 thousandths of a second.'),
  ], solution: [
    p('Three lessons: compression costs one behavior; a redirect at the edge saves a full trip to the origin; and the first visitor always pays for the others. That is what *prefresh* and *tiered distribution* reduce.'),
    p('Put the origin back to normal: `curl "localhost:3000/__lab?slow=0"`.'),
  ] },
  ul('**HTTP/2**: many files on one connection. Enabled by the certificate settings.', '**HTTP/3**: works on QUIC instead of TCP; it helps mobile users on poor networks. It needs a secure hostname, TLS 1.3 in the certificate settings, and the behavior *HTTP/3*.', '**Brotli**: better than gzip for text; Akamai can serve Brotli content coming from the origin or produced by its optimizations, depending on the product.'),
  p('A public example: the home page of Akamai announces HTTP/3 to browsers with the header `Alt-Svc: h3=":443"; ma=93600`.'),

  h('m6-redirects', 'Redirects at the edge'),
  table(['Need', 'Tool'],
    ['A few fixed redirects', 'The behavior *Redirect* in the property'],
    ['Hundreds, managed by marketing', 'The **Edge Redirector** Cloudlet: a list, without a new property version'],
    ['Calculated redirects (language, cookie)', 'An EdgeWorker (Module 9)']),
  p('Akamai does not cache the redirects it produces: the rule is evaluated for each request, so a correction is immediate at the edge. But browsers keep a **301** for a long time. While you hesitate, use a 302.'),

  h('m6-fail', 'When the origin fails'),
  p('Decide now, not during the incident. The behavior **Site Failover** offers: serve stale content, redirect to another address, or serve a page from another hostname (a static copy, or a "we are coming back" page).'),
  { t: 'code', file: 'A failover rule (not used by the lab)', lang: 'json', code: FAILOVER, lignes: [
    [4, 'The origin answers with an error between 500 and 504…'],
    [5, '…or does not answer in time.'],
    [7, '`any`: one of the two is enough.'],
    [9, 'Serve the old copy. The documentation says it clearly: this only works for 5xx errors, not for a 404 or a 429.'],
  ] },
  p('**Origin Health Detection** completes it: after several consecutive failures, the edge server stops trying a dead address for a while. Visitors get the plan B immediately instead of waiting for a timeout. Configure it carefully: badly applied, it can multiply requests to the origin.'),

  { t: 'exercise', titre: 'Exercise 6.3 — which feature?', énoncé: [
    ol('The basket is slow for customers in Brazil, the origin is in Paris', 'After each purge, the origin is overloaded', 'The API of the mobile app returns 200 KB of JSON', 'The marketing team changes 40 redirects each week', 'When the origin restarts, visitors see an error for two minutes'),
  ], solution: [
    ol('**SureRoute**: the basket cannot be cached, so you improve the road.', '**Tiered distribution**, with *invalidate* and tags.', '**Compression** of `application/json`; then ask whether the app needs 200 KB.', '**Edge Redirector** Cloudlet: no property version for each change.', '**Serve stale** for public pages, and a **Site Failover** page for the rest.'),
  ] },
  { t: 'errors', rows: [
    ['All visitors have the same address in the origin logs', 'You log the address of the edge server.', 'Enable True Client IP and log this header.'],
    ['The origin answers with the wrong website', 'Wrong *Forward Host Header*.', 'Send the name expected by the server.'],
    ['502 / 503 only through Akamai', 'Expired or unexpected certificate at the origin, blocked port.', 'Test the origin directly with `curl -v` and the same hostname.'],
    ['504 on long reports', 'The origin needs more time than the timeout.', 'Make the work asynchronous; raise the timeout only for this path.'],
    ['SureRoute gives nothing', 'The test object is missing (404).', 'Publish it, and monitor it.'],
  ] },
  cmd('./activate.sh 4 staging\n./activate.sh 4 production', 'Version 4 is the reference for the next modules.'),
  { t: 'recap', items: ['Tiered distribution for what is cacheable, SureRoute for what is not.', 'Compress text only.', 'A redirect at the edge costs nothing to the origin.', 'Prepare what visitors see when the origin fails: stale copy, then backup page.'] },
  { t: 'quiz', id: 'ak-m6', questions: [
    q('`X-Cache: TCP_MISS` and `X-Cache-Remote: TCP_HIT`. Who worked?', ['The origin', 'The parent only', 'Nobody', 'The browser'], 1, 'The edge did not have the object, the parent did.'),
    q('Which feature speeds up an API that cannot be cached?', ['Tiered distribution', 'SureRoute', 'Prefresh', 'ECCU'], 1, 'It chooses the best path to the origin.'),
    q('Which file should NOT be compressed again?', ['HTML', 'JSON', 'JPEG', 'SVG'], 2, 'It is already compressed: you would spend time for nothing.'),
    q('Serve stale (Site Failover) applies when the origin returns…', ['404', '429', '503', '301'], 2, 'Only 5xx errors.'),
    q('Why prefer a 302 when you are not sure?', ['It is faster', 'Browsers keep a 301 for a long time', 'Akamai refuses 301', '301 is not secure'], 1, 'A wrong 301 stays in the browsers of your visitors.'),
  ] },
  { t: 'checklist', id: 'ak-m6', items: ['I proved that one origin request serves two cities', 'I can explain Forward Host Header', 'I know where the SureRoute test object goes', 'I have a written plan for an origin failure'] },
]

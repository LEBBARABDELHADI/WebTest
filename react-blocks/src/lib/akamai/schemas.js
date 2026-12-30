// Descriptions des schémas de la formation Akamai (dessinés par src/components/akamai/Schemas.jsx).
// boites : [x, y, largeur, hauteur, titre, lignes, couleur, plein] · fleches : [tracé, libellé, x, y, tirets, double]
// cadres : [x, y, largeur, hauteur, titre] · textes : [x, y, texte, gras]. Les tests vérifient que rien ne dépasse.
export const SCHÉMAS = {
  lab0: {
    vue: [820, 360], aria: 'Lab 0: from your terminal, requests go to edge-paris, edge-tokyo or edge-staging; the production edges use a parent server, which asks the origin',
    cadres: [[10, 10, 800, 340, 'YOUR COMPUTER (DOCKER)']],
    boites: [
      [28, 130, 150, 86, 'Your terminal', ['paris /page', 'tokyo /page', 'staging /page'], 'nuit'],
      [250, 48, 170, 66, 'edge-paris', ['production · port 8080'], 'bleu', true],
      [250, 140, 170, 66, 'edge-tokyo', ['production · port 8081'], 'bleu', true],
      [250, 262, 170, 66, 'edge-staging', ['staging · port 8090'], 'orange', true],
      [486, 94, 130, 66, 'parent', ['tiered distribution'], 'bleu'],
      [668, 140, 126, 86, 'origin', ['your web server', 'port 3000'], 'vert', true],
    ],
    fleches: [['M178,150 L246,86'], ['M178,172 L246,172'], ['M178,198 L246,290'], ['M420,82 L482,116'], ['M420,172 L482,138'], ['M616,128 L664,166'], ['M420,296 L700,296 L728,230', 'staging goes straight to the origin', 560, 316]],
  },
  carte: {
    vue: [820, 330], aria: 'Without a CDN every visitor crosses the world to reach the origin; with a CDN each visitor talks to a nearby edge server',
    boites: [
      [20, 50, 146, 50, 'Visitor, Tokyo'], [20, 130, 146, 50, 'Visitor, Paris'], [20, 210, 146, 50, 'Visitor, São Paulo'],
      [250, 50, 150, 50, 'Edge, Tokyo', [], 'bleu', true], [250, 130, 150, 50, 'Edge, Paris', [], 'bleu', true], [250, 210, 150, 50, 'Edge, São Paulo', [], 'bleu', true],
      [620, 112, 180, 86, 'Origin, Frankfurt', ['one place in the world', 'asked only when needed'], 'vert', true],
    ],
    fleches: [['M166,75 L246,75', 'a few ms', 206, 66], ['M166,155 L246,155', 'a few ms', 206, 146], ['M166,235 L246,235', 'a few ms', 206, 226], ['M400,75 L616,140', '', 0, 0, true], ['M400,155 L616,155', 'only cache misses', 508, 147, true], ['M400,235 L616,172', '', 0, 0, true]],
    textes: [[410, 300, 'The visitor always gets the shortest road; the origin receives a small part of the traffic.', true]],
  },
  flux: {
    vue: [820, 300], aria: 'Two separate connections: client to edge with the edge certificate, edge to origin with the origin certificate',
    boites: [
      [20, 80, 160, 96, 'Browser', ['asks for', 'www.shop.example'], 'nuit'],
      [310, 60, 200, 136, 'Edge server', ['1. finds the property', '2. runs the rules', '3. looks in its cache', '4. answers or goes forward'], 'bleu', true],
      [640, 80, 160, 96, 'Origin server', ['origin-www', '.shop.example'], 'vert', true],
    ],
    fleches: [['M184,128 L306,128', 'connection 1', 245, 118, false, true], ['M514,128 L636,128', 'connection 2', 575, 118, false, true]],
    textes: [[245, 150, 'edge certificate'], [575, 150, 'origin certificate'], [410, 240, 'Two connections, two certificates, two sets of timeouts:', true], [410, 262, 'most Akamai incidents become simple once you know which of the two is broken.']],
  },
  dns: {
    vue: [820, 330], aria: 'DNS resolution: www.shop.example is a CNAME to the edge hostname, which leads to the address of a nearby edge server',
    boites: [
      [14, 118, 140, 70, 'Browser', ['www.shop.example']],
      [210, 118, 130, 70, 'DNS resolver', ['of the visitor']],
      [420, 20, 380, 62, 'DNS zone of shop.example (yours)', ['www  CNAME  www.shop.example.edgekey.net'], 'vert'],
      [420, 122, 380, 62, 'Akamai DNS: edge hostname', ['CNAME  e1234.a.akamaiedge.net'], 'bleu'],
      [420, 224, 380, 62, 'Akamai mapping system', ['A  address of a good edge server · TTL 20 s'], 'bleu', true],
    ],
    fleches: [['M154,153 L206,153', '', 0, 0, false, true], ['M340,136 L416,60', '1', 368, 88, false, true], ['M340,153 L416,153', '2', 378, 145, false, true], ['M340,170 L416,248', '3', 368, 226, false, true]],
    textes: [[210, 262, 'The short TTL lets Akamai move visitors'], [210, 280, 'to another server in seconds.']],
  },
  regles: {
    vue: [820, 380], aria: 'Rule tree of the shop: default, then Offload with three children, Compress text, Security headers and Old addresses',
    boites: [
      [300, 14, 220, 66, 'default', ['origin · CP code · no store'], 'nuit', true],
      [20, 130, 200, 66, 'Offload', ['tiering · error caching'], 'bleu', true],
      [240, 130, 170, 66, 'Compress text', ['gzip'], 'bleu', true],
      [430, 130, 180, 66, 'Security headers', ['nosniff'], 'bleu', true],
      [630, 130, 170, 66, 'Old addresses', ['redirect 301'], 'bleu', true],
      [20, 262, 180, 84, 'HTML pages', ['if path is / or', '/product/* … → as origin'], 'orange'],
      [220, 262, 180, 84, 'Static files', ['if extension is css, js…', '→ 7 days'], 'orange'],
      [420, 262, 190, 84, 'Never cached', ['if /account*, /api/*', 'or not GET → no store'], 'orange'],
    ],
    fleches: [['M340,80 L130,126'], ['M390,80 L326,126'], ['M440,80 L510,126'], ['M490,80 L706,126'], ['M80,196 L100,258'], ['M130,196 L300,258'], ['M190,196 L500,258']],
    textes: [[690, 300, 'Read top to bottom,', true], [690, 320, 'left to right:'], [690, 340, 'the last match wins.', true]],
  },
  cycle: {
    vue: [820, 260], aria: 'Life of a property version: edit a new version, activate on staging, test, activate on production, and roll back by activating the previous version',
    boites: [
      [14, 60, 140, 76, 'New version', ['copy of the', 'active one'], 'nuit'],
      [184, 60, 140, 76, 'Staging', ['usually under', '3 minutes'], 'orange', true],
      [354, 60, 130, 76, 'Test', ['headers, pages,', 'regression'], 'nuit'],
      [514, 60, 140, 76, 'Production', ['live servers in', 'under 4 minutes'], 'vert', true],
      [684, 60, 122, 76, 'Watch', ['errors, offload,', 'origin load'], 'nuit'],
    ],
    fleches: [['M154,98 L180,98'], ['M324,98 L350,98'], ['M484,98 L510,98'], ['M654,98 L680,98'], ['M745,136 L745,190 L584,190 L584,140', 'problem? activate the previous version', 664, 210], ['M419,136 L419,190 L84,190 L84,140', 'test failed: fix in a new version', 250, 210]],
  },
  cache: {
    vue: [820, 400], aria: 'Cache decision: not cacheable goes to the origin; cached and fresh is a hit; cached but expired is revalidated; not in cache is a miss',
    boites: [
      [20, 20, 190, 62, 'Request + rules', ['build the cache key']],
      [20, 130, 190, 62, 'May I cache it?', ['no-store, POST, Vary…'], 'orange'],
      [20, 240, 190, 62, 'Is the key in my cache?', ['this server only'], 'orange'],
      [300, 240, 190, 62, 'Still fresh?', ['age below the TTL'], 'orange'],
      [580, 130, 220, 62, 'TCP_MISS', ['the origin sends everything'], 'rouge', true],
      [580, 240, 220, 62, 'TCP_HIT / TCP_MEM_HIT', ['no contact with the origin'], 'vert', true],
      [300, 332, 190, 56, 'Ask: "modified since?"', ['conditional request'], 'bleu'],
      [580, 332, 220, 56, 'TCP_REFRESH_HIT / _MISS', ['304: keep · 200: replace'], 'bleu', true],
    ],
    fleches: [['M115,82 L115,126'], ['M115,192 L115,236', 'yes', 134, 218], ['M210,161 L576,161', 'no', 390, 153], ['M210,271 L296,271', 'yes', 252, 263], ['M150,240 C160,206 480,206 576,178', 'no', 300, 202], ['M490,271 L576,271', 'yes', 532, 263], ['M395,302 L395,328', 'no', 412, 319], ['M490,360 L576,360']],
  },
  purge: {
    vue: [820, 330], aria: 'Invalidate keeps the object and asks the origin whether it changed; delete removes it and downloads it again',
    boites: [
      [20, 40, 170, 70, 'Invalidate', ['the default choice'], 'vert', true],
      [250, 40, 230, 70, 'Object kept, marked stale', ['still usable if the origin is down'], 'nuit'],
      [560, 40, 240, 70, 'Next: If-Modified-Since', ['304 → a few bytes · 200 → new copy'], 'nuit'],
      [20, 180, 170, 70, 'Delete', ['legal or urgent removal'], 'rouge', true],
      [250, 180, 230, 70, 'Object gone', ['nothing to serve if origin is down'], 'nuit'],
      [560, 180, 240, 70, 'Next: full download', ['more load on the origin'], 'nuit'],
    ],
    fleches: [['M190,75 L246,75'], ['M480,75 L556,75'], ['M190,215 L246,215'], ['M480,215 L556,215']],
    textes: [[410, 296, 'Both reach every edge server in seconds, and are forgotten once executed.', true]],
  },
  tiers: {
    vue: [820, 330], aria: 'Tiered distribution: many edge servers ask a parent server close to the origin, which asks the origin once',
    boites: [
      [20, 30, 150, 48, 'edge, Paris', [], 'bleu', true], [20, 96, 150, 48, 'edge, Tokyo', [], 'bleu', true], [20, 162, 150, 48, 'edge, New York', [], 'bleu', true], [20, 228, 150, 48, '… hundreds more', [], 'bleu'],
      [340, 110, 190, 84, 'Parent server', ['close to the origin', 'has the object: HIT'], 'violet', true],
      [640, 110, 160, 84, 'Origin', ['one request', 'instead of hundreds'], 'vert', true],
    ],
    fleches: [['M170,54 L336,132'], ['M170,120 L336,146'], ['M170,186 L336,162'], ['M170,252 L336,178'], ['M530,152 L636,152', 'first time only', 584, 142, true]],
    textes: [[410, 310, 'Cacheable content: tiered distribution. Non-cacheable content: SureRoute finds the fastest road.', true]],
  },
  certificat: {
    vue: [820, 270], aria: 'Certificate workflow in CPS: request, validation by the authority, staging, test, production, automatic renewal',
    boites: [
      [14, 50, 130, 76, 'CSR in CPS', ['private key stays', 'at Akamai']],
      [176, 50, 130, 76, 'Validation', ['DV: prove the', 'domain is yours'], 'orange', true],
      [338, 50, 130, 76, 'Issued', ['signed by', 'the authority']],
      [500, 50, 130, 76, 'Staging', ['optional test'], 'orange'],
      [662, 50, 144, 76, 'Production', ['on edge servers'], 'vert', true],
    ],
    fleches: [['M144,88 L172,88'], ['M306,88 L334,88'], ['M468,88 L496,88'], ['M630,88 L658,88'], ['M734,126 L734,190 L80,190 L80,130', 'renewal starts 60 days before the end (20 days for a DV certificate)', 410, 212]],
  },
  gtm: {
    vue: [820, 300], aria: 'Global Traffic Management answers DNS queries with the address of a live data center, checked by liveness tests',
    boites: [
      [20, 106, 150, 76, 'DNS query', ['origin.shop.example ?']],
      [270, 96, 190, 96, 'GTM', ['ranked failover', 'answers with a data', 'center that is alive'], 'bleu', true],
      [600, 30, 200, 72, 'Data center A (rank 1)', ['liveness test: DOWN'], 'rouge', true],
      [600, 190, 200, 72, 'Data center B (rank 2)', ['liveness test: UP'], 'vert', true],
    ],
    fleches: [['M170,144 L266,144', '', 0, 0, false, true], ['M460,124 L596,72', 'liveness test', 508, 80, true], ['M460,164 L596,220', 'answer: B', 508, 212]],
  },
  securite: {
    vue: [820, 330], aria: 'Order of the protections: network lists, rate controls, web application firewall, bots; then cache; then the origin protected by Site Shield',
    cadres: [[180, 20, 440, 200, 'EDGE SERVER']],
    boites: [
      [14, 90, 140, 70, 'Requests', ['visitors, bots,', 'attackers']],
      [196, 56, 125, 66, 'IP / Geo', ['network lists'], 'orange', true], [337, 56, 125, 66, 'Rate', ['too fast?'], 'orange', true], [478, 56, 125, 66, 'WAF', ['SQLi, XSS…'], 'orange', true],
      [196, 140, 125, 60, 'Bots', ['who are you?'], 'orange'], [337, 140, 266, 60, 'Cache and rules', ['only clean requests arrive here'], 'bleu'],
      [668, 90, 138, 70, 'Origin', ['firewall: only', 'Site Shield IPs'], 'vert', true],
    ],
    fleches: [['M154,125 L176,125'], ['M321,88 L333,88'], ['M462,88 L474,88'], ['M624,125 L664,125']],
    textes: [[400, 254, 'Denied here = never seen by your servers.', true], [400, 280, 'Attackers who know the address of the origin can walk around the edge: Site Shield closes that door.']],
  },
  edgeworkers: {
    vue: [820, 300], aria: 'EdgeWorkers events: onClientRequest before the cache, onOriginRequest and onOriginResponse on a miss, onClientResponse before the answer',
    boites: [
      [14, 110, 110, 70, 'Client', []],
      [196, 40, 170, 60, 'onClientRequest', ['every request'], 'violet', true],
      [196, 190, 170, 60, 'onClientResponse', ['every response'], 'violet', true],
      [414, 110, 100, 70, 'Cache', [], 'bleu', true],
      [534, 40, 160, 60, 'onOriginRequest', ['misses only'], 'violet'],
      [534, 190, 160, 60, 'onOriginResponse', ['misses only'], 'violet'],
      [716, 110, 92, 70, 'Origin', [], 'vert', true],
    ],
    fleches: [['M80,110 L192,72'], ['M366,72 L440,106'], ['M490,110 L530,76'], ['M694,72 L748,106'], ['M748,180 L698,218'], ['M534,218 L486,184'], ['M440,184 L370,218'], ['M196,218 L80,184']],
    textes: [[410, 286, 'responseProvider can replace the origin and build the whole response.', true]],
  },
  edgegrid: {
    vue: [820, 330], aria: 'EdgeGrid: the client computes a signature with its secret; the server recomputes it and compares',
    boites: [
      [20, 30, 230, 150, 'Your script', ['reads ~/.edgerc', 'key = HMAC(secret, timestamp)', 'signature = HMAC(key, request)', 'the secret never leaves', 'your machine'], 'nuit'],
      [570, 30, 230, 150, 'Akamai API', ['finds your secret', 'computes the same signature', 'same → 200 / 201', 'different → 401', 'clock over 30 s off → 401'], 'bleu', true],
      [300, 230, 220, 76, 'What is signed', ['method, host, path, body,', 'timestamp, nonce'], 'orange'],
    ],
    fleches: [['M250,104 L566,104', 'Authorization: EG1-HMAC-SHA256 …;signature=…', 408, 92], ['M140,180 L140,268 L296,268', '', 0, 0, true]],
  },
  chaine: {
    vue: [820, 300], aria: 'Delivery chain: commit, validate and plan, staging, automated tests, approval, production, watch',
    boites: [
      [14, 60, 118, 76, 'Git', ['pull request', 'and review']],
      [158, 60, 128, 76, 'Validate', ['fmt, validate,', 'plan'], 'nuit'],
      [312, 60, 118, 76, 'Staging', ['apply'], 'orange', true],
      [456, 60, 118, 76, 'Tests', ['cache, headers,', 'redirects'], 'bleu', true],
      [600, 60, 90, 76, 'Approval', ['a person'], 'nuit'],
      [716, 60, 92, 76, 'Production', ['apply'], 'vert', true],
    ],
    fleches: [['M132,98 L154,98'], ['M286,98 L308,98'], ['M430,98 L452,98'], ['M574,98 L596,98'], ['M690,98 L712,98'], ['M515,136 L515,196 L104,196 L104,140', 'a red test stops the chain: production is not touched', 310, 218], ['M762,136 L762,250 L42,250 L42,140', 'rollback = the same chain with the previous commit', 402, 272, true]],
  },
  methode: {
    vue: [820, 390], aria: 'Troubleshooting method: who answered, edge or origin; then read the reference, test the origin directly, compare',
    boites: [
      [290, 14, 240, 62, 'A user sees an error', ['collect: URL, time, reference, IP'], 'rouge', true],
      [290, 116, 240, 62, 'Who wrote this response?', ['reference number? Akamai-GRN? logs?'], 'orange'],
      [20, 226, 230, 78, 'The edge', ['deny, invalid URL, timeout', '→ translate the reference'], 'bleu', true],
      [570, 226, 230, 78, 'The origin', ['your own error page, 500', '→ your application logs'], 'vert', true],
      [290, 226, 240, 78, 'The cache', ['old or wrong content', '→ X-Cache, X-Cache-Key'], 'violet', true],
    ],
    fleches: [['M410,76 L410,112'], ['M340,178 L180,222'], ['M410,178 L410,222'], ['M480,178 L640,222']],
    textes: [[410, 344, 'Then prove it: ask the origin directly, ask staging, compare the two answers.', true], [410, 368, 'Change one thing at a time, in a new version, tested on staging.']],
  },
  golive: {
    vue: [820, 270], aria: 'Go-live timeline: a week before, lower the DNS TTL and test staging; on the day, change the CNAME and watch; to back out, restore the old record',
    boites: [
      [14, 50, 180, 92, 'One week before', ['DNS TTL down to 5 min', 'staging tests green', 'certificate deployed'], 'nuit'],
      [222, 50, 180, 92, 'The day before', ['activated on production', 'tested without DNS', '(curl --resolve)'], 'orange', true],
      [430, 50, 170, 92, 'Go-live', ['CNAME to the', 'edge hostname'], 'vert', true],
      [628, 50, 178, 92, 'Next hours', ['errors, offload,', 'origin load', 'then Site Shield'], 'bleu', true],
    ],
    fleches: [['M194,96 L218,96'], ['M402,96 L426,96'], ['M600,96 L624,96'], ['M717,142 L717,200 L515,200 L515,146', 'back out: restore the old DNS record', 616, 222]],
  },
}
export const SCHÉMAS_IDS = Object.keys(SCHÉMAS)

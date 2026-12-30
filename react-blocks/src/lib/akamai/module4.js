// Module 4 — le cache en détail.
import { joué, h, h3, p, ul, ol, table, note, q } from './aides.js'

export default [
  { t: 'objectives', items: ['Build a cache key that is neither too large nor too small', 'Choose between a fixed TTL and the headers of the origin', 'Explain refresh, 304 and stale content', 'Control what browsers keep'] },

  h('m4-decision', 'The decision, step by step'),
  { t: 'diagram', id: 'cache', caption: 'Every value of X-Cache corresponds to one path in this drawing.' },
  p('Three questions explain almost everything: *may I store it?* *under which name?* *for how long?*'),

  h('m4-key', 'Under which name? The cache key'),
  p('The cache key is the identity of an object. Two requests with the same key receive the same object; two different keys mean two copies and two trips to the origin.'),
  table(['Part of the key', 'By default', 'You can change it with'],
    ['Hostname', 'Yes: the name of the visitor or of the origin', 'The option *Cache Key Hostname* of the origin'],
    ['Path', 'Yes, always', 'Nothing: it is mandatory'],
    ['Query string', '**Yes, complete**', '*Cache Key Query Parameters*'],
    ['Headers, cookies', 'No', '*Cache ID Modification*']),
  p('The default behavior with the query string is careful, but expensive. Marketing links add parameters such as `utm_source`, which do not change the page at all:'),

  { t: 'lab', id: 'ak-lab41', titre: 'Lab 4.1 — clean the cache key', durée: '15 min', objectif: 'serve the same search page from one copy', étapes: [
    p('**1.** With version 2, ask for the same search from two campaigns.'),
    joué('m4-query-bad', 'Two keys, two misses. With 200 campaigns: 200 copies of the same page.'),
    p('**2.** Version 3 keeps only the parameters `q` and `page` in the key.'),
    joué('m4-query-good', 'The second visitor gets a hit. Look at the key: `utm_source` is gone. (`x-cache-remote` appears because version 3 also uses a parent server.)'),
    p('**3.** Which option would you choose for static files? And what would break if you ignored *all* parameters for `/search`?'),
  ], solution: [
    p('For static files, `IGNORE_ALL` is right, unless you use a version in the query string (`app.js?v=12`): in that case the parameter **must** stay in the key, otherwise the new version is never served.'),
    p('For `/search`, ignoring everything would give everybody the results of the first search. A key that is too small shows wrong content; a key that is too large wastes the cache. When you hesitate, prefer the larger one: it is slow, not wrong.'),
    p('Rule: put in the key **what changes the response**, and nothing else.'),
  ] },

  h('m4-ttl', 'For how long? The Caching behavior'),
  table(['Option', 'In JSON', 'Use it for'],
    ['Cache', '`MAX_AGE` + `ttl`', 'You decide: `7d` for images'],
    ['Honor origin `Cache-Control`', '`CACHE_CONTROL`', 'The application knows best: news, products'],
    ['Honor origin `Expires` (and both)', '`EXPIRES`, `CACHE_CONTROL_AND_EXPIRES`', 'Older applications'],
    ['No store', '`NO_STORE`', 'Private or unique content; also removes an existing copy'],
    ['Bypass cache', '`BYPASS_CACHE`', 'Go to the origin **without** removing the stored copy']),
  note('warning', 'The surprise of beginners', 'By default Akamai does **not** obey the `Cache-Control` header of your origin. Without a caching rule that says "honor", your `max-age=60` is ignored and the platform keeps content as long as it can. Always write the caching rule explicitly.'),
  h3('No store or bypass cache?'),
  p('Imagine a page in the cache, and one visitor who must be sent to a sign-in page at the same address. With *no store*, this visit removes the copy that serves everybody else. With *bypass cache*, the visitor goes to the origin and the copy stays.'),
  h3('max-age=0 is not no-store'),
  p('A TTL of `0` means "keep it, but check with the origin each time". The check is cheap if nothing changed. It suits content that must always be right but rarely changes.'),

  h('m4-refresh', 'When the copy expires'),
  p('An expired object is not thrown away. The edge server asks a **conditional question**: `If-Modified-Since: <date>`, "do you have something newer?".'),
  ul('**304 Not Modified**: a few bytes. The copy starts a new life: `TCP_REFRESH_HIT`.', '**200** with new content: the copy is replaced: `TCP_REFRESH_MISS`.', '**No answer or 5xx**: the edge server can serve the old copy: `TCP_REFRESH_FAIL_HIT`.'),
  p('Your origin must play the game: send a correct `Last-Modified` or `ETag`. Lab 5.2 shows what happens when it lies.'),
  h3('Prefresh: nobody waits'),
  p('With **Cache Prefreshing** at 90 %, an object with a TTL of 10 minutes is refreshed in the background from the 9th minute, while visitors still receive the current copy. Akamai refuses it together with "honor origin Cache-Control and Expires", because the TTL must be known in advance.'),

  h('m4-stale', 'When the origin is down'),
  { t: 'lab', id: 'ak-lab42', titre: 'Lab 4.2 — survive a dead origin', durée: '15 min', objectif: 'see what visitors get while the origin fails', étapes: [
    p('**1.** Visit `/product/7`, then break the origin. The page is still fresh, so nothing changes for the visitor.'),
    joué('m4-origin-down-fresh'),
    p('**2.** Now with an expired page (the search page lives 10 seconds in this lab), and with a page that nobody visited before.'),
    joué('m4-stale'),
    p('**3.** Explain the two lines `x-cache` and `x-cache-remote` of the first page. Which option of the property allowed this?'),
    p('**4.** Repair the origin: `curl "localhost:3000/__lab?fail=0"`.'),
  ], solution: [
    p('The copy of the edge had expired, so it asked the **parent**. The parent asked the origin, received a 503, and preferred its old copy: `TCP_REFRESH_FAIL_HIT`. The edge received a complete page from the parent and stored it: `TCP_REFRESH_MISS`. The visitor sees a normal page.'),
    p('The page `never-seen` has no old copy: the visitor receives the 503.'),
    p('Two options make this possible: `mustRevalidate: false` in *Caching* ("serve stale if unable to validate") and `preserveStale: true` in *Cache HTTP Error Responses*.'),
    p('Which pages must **not** be served stale? Prices with a legal value, stock at the moment of payment, medical data… For those, force the validation.'),
  ] },

  h('m4-vary', 'Vary: the silent cache killer'),
  p('With `Vary`, an origin says "my answer depends on this request header". Akamai then refuses to store the response, **even if your rule says 7 days**. The only exception is `Vary: Accept-Encoding` with a compressed response.'),
  joué('m4-vary', 'The rule asks for caching, yet `X-Check-Cacheable` says `NO`, twice. The culprit is on the second line.'),
  p('The best fix is to remove the header at the origin. If you cannot, add the behavior **Remove Vary Header**, after checking that the page really is the same for everybody. If it is not, put the header in the cache key with *Cache ID Modification*.'),

  h('m4-errors', 'Errors are cached too'),
  table(['Codes', 'By default'],
    ['204, 305, 404, 405, 414, 501', 'Cached **10 seconds**'],
    ['500, 502, 503, 504', 'Not cached, unless you enable *Cache HTTP Error Responses*'],
    ['301, 308 from the origin', 'Cached like ordinary content'],
    ['302, 307 from the origin', 'Not cached by default with the web delivery products']),
  p('Caching errors for a few seconds protects a struggling origin: ten thousand visitors on a broken page cost one request every ten seconds instead of ten thousand. Never cache errors for hours: the page would stay broken after the repair.'),

  h('m4-down', 'What the browser keeps'),
  p('There is another cache after Akamai: the browser. The behavior **Downstream Cacheability** controls it. By default, Akamai sends the smaller of two values: the time left at the edge, and the value of the origin.'),
  joué('m4-downstream', 'The object lives 60 seconds at the edge and is 2 seconds old: the browser receives 58.'),
  note('why', 'You can purge Akamai, not a phone', 'A purge empties the edge servers in seconds. It does nothing for the copy in the pocket of your visitor. Hence the classic recipe: **long at the edge, short in the browser**, and versioned names for static files.'),

  { t: 'exercise', titre: 'Exercise 4.3 — write the caching policy', énoncé: [
    p('An online newspaper asks for a policy. Fill in: rule, edge TTL, browser TTL, cache key.'),
    ol('Home page, updated every few minutes', 'Article, sometimes corrected', 'Images', '`main.8c1f.js`', '`/live/score` (JSON, changes every second during a match)', '`/subscriber/*`'),
  ], solution: [
    table(['Content', 'Edge', 'Browser', 'Key'],
      ['Home page', '60 s, stale allowed, prefresh', '0 to 60 s', 'No query string'],
      ['Article', '1 day + purge by tag when corrected', '60 s', 'No `utm_*`'],
      ['Images', '30 days', '1 day', 'Only the resize parameters'],
      ['`main.8c1f.js`', '1 year', '1 year', 'Path only'],
      ['Live score', '1 to 2 s', '0', 'Match identifier'],
      ['Subscribers', 'No store', 'No store', 'Not applicable']),
    p('Look at the live score: caching for **one second** turns 50,000 requests per second into one per second and per server. Very short TTLs are an underrated tool.'),
  ] },
  { t: 'errors', rows: [
    ['`max-age` of the origin has no effect', 'The property does not honor the origin.', 'Caching: *Honor origin Cache-Control*.'],
    ['`X-Check-Cacheable: NO` despite a rule', '`Vary`, `no-store` honored, or a method other than GET.', 'Read the headers of the origin directly.'],
    ['Low offload although everything is cacheable', 'Cache key too large: tracking parameters, random numbers.', 'Compare several `X-Cache-Key` of the same page.'],
    ['Wrong language or wrong currency', 'Cache key too small.', 'Add the header or cookie that changes the page.'],
    ['Visitors keep the old CSS after a purge', 'Browser cache.', 'Versioned file names; shorter downstream TTL.'],
  ] },
  { t: 'recap', items: ['The key contains what changes the response, and nothing else.', 'Without a rule, Akamai does not follow the `Cache-Control` of the origin.', 'Expired does not mean lost: 304, replacement, or stale copy.', '`Vary` prevents caching; errors are cached briefly.', 'Long at the edge, short in the browser.'] },
  { t: 'quiz', id: 'ak-m4', questions: [
    q('Which part of the cache key can never be removed?', ['The query string', 'The path', 'The cookies', 'The User-Agent'], 1, 'The hostname and the path are always there.'),
    q('A page returns `Vary: User-Agent` and has a 7-day rule. Result?', ['Cached 7 days', 'Cached per browser', 'Not cached', 'Error 400'], 2, 'Only `Vary: Accept-Encoding` with a compressed response is accepted.'),
    q('What does `TCP_REFRESH_HIT` cost the origin?', ['Nothing', 'A small 304 answer', 'The full page', 'Two pages'], 1, 'The copy expired, the origin confirmed it without sending it again.'),
    q('`BYPASS_CACHE` differs from `NO_STORE` because…', ['It is faster', 'It keeps the stored copy', 'It encrypts the content', 'It only works on staging'], 1, 'The visitor goes to the origin, the copy stays for the others.'),
    q('Default lifetime of a 404 at the edge?', ['0', '10 seconds', '1 hour', '7 days'], 1, 'Long enough to protect the origin, short enough to be harmless.'),
    q('Why keep a short browser TTL?', ['To save disk space', 'Because a purge does not reach browsers', 'To avoid HTTPS errors', 'Akamai requires it'], 1, 'Once the copy is in the browser, only time or a new name removes it.'),
  ] },
  { t: 'checklist', id: 'ak-m4', items: ['I can write the right key for a page', 'I tested a page while the origin was down', 'I know why `Vary` prevents caching', 'I wrote a caching policy with edge and browser TTL'] },
]

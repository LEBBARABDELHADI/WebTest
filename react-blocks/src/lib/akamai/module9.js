// Module 9 — EdgeWorkers et EdgeKV.
import { joué, cmd, doc, h, h3, p, ul, ol, table, note, q } from './aides.js'

// Copie exacte de labs/akamai/edgeworker/geo-banner/main.js (vérifiée par les tests).
export const MAIN_JS = `// EdgeWorker 4242 — answers /geo at the edge, serves the product of the day, and tags every response.
const PRODUCT_OF_THE_DAY = 42

export function onClientRequest(request) {
  if (request.path === '/geo') {
    // No origin involved: the edge server writes the response itself.
    const country = request.userLocation.country ?? 'unknown'
    request.respondWith(200, { 'Content-Type': ['application/json'] }, JSON.stringify({ country }))
    return
  }
  if (request.path === '/today') {
    // The visitor still sees /today; the content comes from another path.
    request.route({ path: \`/product/\${PRODUCT_OF_THE_DAY}\` })
  }
}

export function onClientResponse(request, response) {
  response.setHeader('X-Country', request.userLocation.country ?? 'unknown')
}
`
export const KV_JS = `import { EdgeKV } from './edgekv.js'
import { logger } from 'log'

const kv = new EdgeKV({ namespace: 'shop', group: 'redirects' })

export async function onClientRequest(request) {
  try {
    const target = await kv.getText({ item: request.path.slice(1).replaceAll('/', '_'), default_value: '' })
    if (target) request.respondWith(302, { Location: [target] }, '')
  } catch (error) {
    logger.error('EdgeKV unavailable: %s', error.toString()) // no answer? the site must go on
  }
}
`

export default [
  { t: 'objectives', items: ['Choose the right event for a need', 'Write, test and deploy an EdgeWorker', 'Know the limits, and design with them', 'Decide when a simple rule is better than code'] },

  h('m9-what', 'JavaScript on the edge servers'),
  p('Property Manager covers most needs with rules. When the logic becomes too particular (calculate, combine, call an API), you can write **JavaScript executed on the edge servers**: an *EdgeWorker*. No server to manage, no cold machine to start, close to the visitor.'),
  { t: 'diagram', id: 'edgeworkers', caption: 'The events, in the order of a request.' },
  table(['Event', 'When', 'Typical use'],
    ['`onClientRequest`', 'Every request, **before** the cache', 'Redirect, answer directly, change the path or the cache key'],
    ['`onOriginRequest`', 'Only before going to the origin', 'Add an authentication header for the origin'],
    ['`onOriginResponse`', 'Only when the origin answers', 'Clean the headers **before** the object is stored'],
    ['`onClientResponse`', 'Every response, just before sending', 'Add a header or a cookie for this visitor'],
    ['`responseProvider`', 'When the response is not in the cache', 'Build the whole response: assemble several APIs'],
    ['`onBotSegmentAvailable`', 'After the bot analysis', 'React to the bot score (with Bot Manager Premier)']),
  note('tip', 'Fewer executions, same result', 'With 98 % offload, code in `onOriginResponse` runs 50 times less often than the same code in `onClientResponse`. If the result can be stored with the object, use the *origin* events.'),

  h('m9-code', 'A first EdgeWorker'),
  p('A **code bundle** is an archive with two files: `main.js` (the code) and `bundle.json` (the version and the description).'),
  { t: 'code', file: 'edgeworker/geo-banner/main.js', lang: 'javascript', code: MAIN_JS, lignes: [
    [4, 'Each exported function is an event. Events that you do not write cost nothing.'],
    [7, 'Akamai knows the location of the visitor. Always foresee the absence of the value.'],
    [8, '`respondWith` ends the request: neither the cache nor the origin is used. The body is limited (16,384 characters).'],
    [13, '`route` changes the path **inside**: the address in the browser does not move, unlike a redirect.'],
    [18, 'Runs for every response of the rule, even for a cache hit.'],
  ] },
  h3('Test before deploying'),
  p('An event is a simple function: give it a fake request and look at what it does. The lab uses the test runner of Node.js; Akamai also publishes ready-made mocks for Jest and Mocha.'),
  joué('m9-test', 'The fourth test is the most valuable: *what if the country is unknown?*'),

  { t: 'lab', id: 'ak-lab91', titre: 'Lab 9.1 — answer at the edge', durée: '15 min', objectif: 'an endpoint without any server', étapes: [
    p('**1.** Version 6 of the property adds a rule with the behavior *EdgeWorkers* and the identifier 4242. Activate it, and ask from two cities.'),
    joué('m9-geo', 'Two answers, no origin.'),
    p('**2.** Check it: `origin_reset`, call `/geo` ten times, `origin_hits`.'),
    p('**3.** Add a field `time` with `new Date().toISOString()`, write its test first, then save: the edge servers of the lab reload the file.'),
  ], solution: [
    p('`origin_hits` shows 0 for `/geo`. For the new field, the test must not compare an exact time: check that the text is a valid date.'),
    p('Note that the rule limits the EdgeWorker to three paths (`/geo`, `/today`, `/`). An EdgeWorker placed on the whole site would run for each image: cost and latency for nothing.'),
  ] },
  { t: 'lab', id: 'ak-lab92', titre: 'Lab 9.2 — another page, without a redirect', durée: '10 min', objectif: 'understand route and the debug headers', étapes: [
    p('**1.** Ask for `/today`.'),
    joué('m9-today'),
    p('**2.** What does the cache key contain? Why is that good news?'),
    p('**3.** Break the code: in the first `if` of `main.js`, write `request.path.foo.bar`, save, and ask again. Then repair it.'),
    joué('m9-error', 'Two clues: `ExecutionError`, and a 404.'),
  ], solution: [
    p('The key contains `/product/42`, not `/today`: both addresses share the same copy. The purge of the tag `product-42` also updates `/today`.'),
    p('The handler stopped before `route`, so the lab continued with the original path, and the origin does not know `/today`: 404. The other pages still work.'),
    p('The lab behaves like the option **Continue on error**. At Akamai, **by default the request is halted** when an EdgeWorker fails. Choose explicitly between *Continue on error* and a site failover, then test it: it is the difference between a missing comfort and a breakdown.'),
  ] },

  h('m9-limits', 'The limits, and what they mean'),
  table(['Limit', 'Basic Compute', 'Dynamic Compute', 'Enterprise Compute'],
    ['CPU per event', '10 ms', '20 ms', '70 ms'],
    ['Total time per event', '4 s', '5.5 s', '10 s'],
    ['Memory per event', '1.5 MB', '2.5 MB', '4 MB'],
    ['Sub-requests per event', '2', '4', '10'],
    ['CPU of `responseProvider`', '100 ms', '200 ms', '300 ms']),
  ul('Only **one** EdgeWorker identifier per request.', 'Bundle: 512 KB compressed, 1 MB uncompressed.', 'CPU time and total time are different: waiting for an API consumes total time, not CPU.', 'These figures come from the documentation of December 2026: check them before designing.'),

  h('m9-deploy', 'Deploy and debug at Akamai'),
  ol('Create an EdgeWorker identifier and choose a resource tier.', 'Upload the bundle: this creates a **version**.', 'Activate this version on staging, then on production, **independently of the property**.', 'Add the *EdgeWorkers* behavior in a rule that is as precise as possible.'),
  doc('akamai edgeworkers upload --bundle geo-banner.tgz 4242\nakamai edgeworkers activate 4242 STAGING 1.0.0\nakamai edgeworkers status 4242', null, 'The commands of the official CLI. The `edgeworkers` package is included in the Docker image `akamai/shell`.'),
  doc('curl "http://www.example.com" -H "Pragma: akamai-x-ew-debug" -sD -', 'HTTP/1.1 200\nX-Akamai-EdgeWorker-onClientRequest-Info: ew=9 v7.0: EW for example.com; status=Success\nX-Akamai-EdgeWorker-onClientResponse-Info: ew=9 v7.0:EW for example.com; status=Success', 'Extract of the example given in the documentation. The lab imitates these headers.'),
  p('To read your own messages, use the `log` module and send them with DataStream 2.'),

  h('m9-kv', 'EdgeKV: data at the edge'),
  p('An EdgeWorker has no memory between two requests. **EdgeKV** is a key-value store readable from the edge: `namespace > group > item`. Good uses: redirect tables, prices per country, feature switches.'),
  { t: 'code', file: 'main.js with EdgeKV (needs an account, not run by the course)', lang: 'javascript', code: KV_JS, lignes: [
    [1, 'Helper library published by Akamai, added to the bundle with an access token.'],
    [8, 'Reads one item, with a default value if it does not exist.'],
    [11, 'If the store does not answer, the site continues. A comfort feature must never become a breakdown.'],
  ] },
  table(['Point', 'What to remember'],
    ['Consistency', 'A write is not visible everywhere at the same instant: do not use it for stock or payments.'],
    ['Read/write ratio', 'Designed for at least 98 reads for 2 writes.'],
    ['Size', 'One value: just under 1 MB. One namespace: 10 million items recommended at most.'],
    ['Writes', '50 per second for small values, all EdgeWorkers together.'],
    ['`default` namespace', 'Data kept 6 months: for tests only.']),

  h('m9-when', 'Code or rule?'),
  table(['Need', 'Best tool'],
    ['Redirect `/old` to `/new`', 'Redirect behavior'],
    ['500 redirects changed every week', 'Edge Redirector, or EdgeWorker + EdgeKV'],
    ['Add a security header', 'Header behavior'],
    ['A/B test with calculation and cookie', 'EdgeWorker'],
    ['Assemble three APIs into one answer', '`responseProvider`'],
    ['Resize images', 'Image & Video Manager'],
    ['Long calculation, large file', 'Your origin or a cloud function: not the edge']),
  note('why', 'Prefer rules', 'A rule is maintained by Akamai, visible to the whole team and never exceeds a CPU limit. Code must be tested, monitored and understood by the next person.'),

  { t: 'exercise', titre: 'Exercise 9.3 — choose the event', énoncé: [
    ol('Delete the header `X-Powered-By` sent by the origin', 'Send visitors from Morocco to `/ma/`', 'Add a signed token for the origin', 'Set a cookie "group A or B" for each visitor', 'Merge the product, the stock and the reviews in a single JSON'),
  ], solution: [
    ol('`onOriginResponse` (or, simpler, a header behavior in the property).', '`onClientRequest`, with a cookie to respect the choice of the visitor.', '`onOriginRequest`: only when the origin is really contacted.', 'Choice in `onClientRequest`, cookie in `onClientResponse`; and the group must be in the cache key if the page differs.', '`responseProvider`, with a short cache for the result.'),
  ] },
  { t: 'errors', rows: [
    ['`status=ExecutionError`', 'Exception in the code.', 'Unit test with missing values; read the logs.'],
    ['CPU limit exceeded', 'Heavy loop, large JSON, costly regular expression.', 'Simplify; use the Code Profiler; higher tier only at the end.'],
    ['The EdgeWorker does not run', 'The rule does not match, or this version is not active on this network.', 'Debug headers, then list of activations.'],
    ['Everybody sees the same variant', 'The variant is not in the cache key.', 'Add it with `request.cacheKey`.'],
    ['Header added, but absent on hits', 'It was added in the wrong event.', '`onClientResponse` for a value specific to the visitor.'],
  ] },
  cmd('./activate.sh 4 production', 'Back to version 4 for the next modules.'),
  { t: 'recap', items: ['Client events run each time; origin events run on misses only.', 'A bundle = `main.js` + `bundle.json`, versioned and activated separately.', 'Limits of CPU, memory and time are strict: test.', 'EdgeKV suits data that is read a lot and written rarely.', 'If a rule can do it, use the rule.'] },
  { t: 'quiz', id: 'ak-m9', questions: [
    q('Which event runs only on cache misses?', ['onClientRequest', 'onClientResponse', 'onOriginResponse', 'All of them'], 2, 'Origin events happen only when the origin is contacted.'),
    q('What does `request.route({ path })` do?', ['A 302 redirect', 'Changes the path internally', 'Calls an API', 'Purges a page'], 1, 'The visitor keeps the same address.'),
    q('An EdgeWorker waits 3 seconds for an API. What does it consume?', ['3 s of CPU', 'Total (wall) time', 'Memory only', 'Nothing'], 1, 'Waiting is not calculating, but the total time is limited too.'),
    q('Bad use of EdgeKV?', ['Redirect table', 'Feature switches', 'Exact stock at the moment of payment', 'Labels per country'], 2, 'Writes take time to reach every location.'),
    q('You need to add `X-Frame-Options` on all pages. You choose…', ['An EdgeWorker', 'A header behavior', 'EdgeKV', 'GTM'], 1, 'A simple rule is enough.'),
  ] },
  { t: 'checklist', id: 'ak-m9', items: ['I can place the five events on the drawing', 'I ran and extended the unit tests', 'I saw an ExecutionError and repaired it', 'I can defend "a rule is enough" in a meeting'] },
]

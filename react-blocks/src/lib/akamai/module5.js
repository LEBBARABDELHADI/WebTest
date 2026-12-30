// Module 5 — purges et mises à jour de contenu.
import { joué, cmd, doc, h, h3, p, ol, table, note, q } from './aides.js'

export const JENKINS_PURGE = `stage('Purge the CDN') {
    steps {
        withCredentials([file(credentialsId: 'akamai-edgerc', variable: 'EDGERC')]) {
            // after the deployment, never before
            sh 'akamai purge --edgerc "$EDGERC" --section default invalidate --tag release-html'
        }
    }
}
`

export default [
  { t: 'objectives', items: ['Choose between invalidate and delete', 'Purge by URL, CP code or cache tag', 'Respect the limits of the API', 'Understand why a purge can succeed and change nothing'] },

  h('m5-why', 'Long TTL and fresh content: having both'),
  p('Long TTLs give the best offload, but a price can change now. The answer is a **purge**: you keep content for days, and you tell Akamai when it changed.'),
  { t: 'diagram', id: 'purge', caption: 'The two methods, and what the next visitor causes.' },
  table(['', 'Invalidate (default)', 'Delete'],
    ['The object', 'Kept, marked as out of date', 'Removed'],
    ['Next visit', 'Conditional request: 304 or 200', 'Complete download'],
    ['Origin down', 'The old copy can still be served', 'Nothing to serve'],
    ['Load on the origin', 'Low', 'Higher'],
    ['Choose it for', 'Almost everything', 'Legal or copyright removal, leaked data, an origin with wrong dates']),

  h('m5-what', 'What to purge'),
  table(['By', 'Example', 'Good for', 'Watch out'],
    ['**URL**', '`https://www.shop.example/product/42`', 'A few known pages', 'All the variants of the cache key must be listed'],
    ['**Cache tag**', '`product-42`', 'Content spread over many pages', 'The origin must send the header `Edge-Cache-Tag`'],
    ['**CP code**', '`123456`', 'A whole section or a whole site', 'Everything goes back to the origin at the same time'],
    ['**ECCU**', 'All `/docs/*.pdf`', 'Directories, extensions, wildcards', 'Slower: up to 40 minutes; invalidates only']),
  p('The first three belong to **Fast Purge**: the edge servers receive the order within seconds. In Control Center, the tool is called **Purge Cache**.'),
  h3('Cache tags: think in content, not in addresses'),
  p('Product 42 appears on its own page, on the home page, in search results and in "you may also like". Which URLs should you purge? With tags, you do not need to know: every page says what it contains, and you purge `product-42`.'),
  { t: 'code', file: 'Header sent by the origin', lang: 'text', code: 'Edge-Cache-Tag: product, product-42\n', lignes: [[1, 'Several tags, separated by commas. The edge server stores them with the object and does not show them to visitors, unless you ask for it.']] },

  { t: 'lab', id: 'ak-lab51', titre: 'Lab 5.1 — change a price', durée: '15 min', objectif: 'update a page everywhere in a few seconds', étapes: [
    p('Version 3 must be active on production. Visit `/product/42` in Paris and in Tokyo, then change the price at the origin.'),
    joué('m5-old-price', 'The origin says 39, the cache still says 49. Nothing is broken: the TTL is not over.'),
    p('**1.** Invalidate the tag of the product.'),
    joué('m5-purge-tag', 'The answer has the shape of the real API: status **201**, a purge identifier, an estimated time.'),
    joué('m5-new-price', 'Paris and Tokyo now have the new price.'),
    p('**2.** Compare *invalidate* and *delete* on a file that did not change, by reading the log of the origin.'),
    joué('m5-invalidate-304'),
    joué('m5-delete'),
    p('**3.** What do the logs of Tokyo say?'),
    joué('m5-logs'),
  ], solution: [
    p('After *invalidate*, the origin answered **304**: a few bytes, and the 8,000 bytes of the file were not sent again. After *delete*, it answered **200** with the complete file. Multiply by a million objects, and you understand why invalidate is the default.'),
    p('Tokyo reports `0 object(s)` for the CSS file: it did not hold it. A purge is sent to **every** server, whether it has the object or not, and each one forgets the order after executing it.'),
  ] },

  h('m5-trap', 'The purge that changes nothing'),
  { t: 'lab', id: 'ak-lab52', titre: 'Lab 5.2 — a real trap', durée: '15 min', objectif: 'diagnose a successful purge without effect', étapes: [
    p('This trap appeared for real while this course was being written. The origin has a defect: the price changes, but the date `Last-Modified` does not.'),
    joué('m5-frozen', 'The purge is accepted (201), and the page still shows 39 instead of 29.'),
    p('**1.** Explain it with the last line, written by the origin.'),
    p('**2.** Find the immediate solution, then the lasting one.'),
  ], solution: [
    p('*Invalidate* only makes the edge ask: "do you have something newer than this date?". The origin compares dates, finds the same one, and answers **304**: "no, keep your copy". Akamai obeys. The purge worked; the origin lied.'),
    p('**Immediately**: use *delete*, which downloads everything again.'),
    joué('m5-frozen-delete'),
    p('**For good**: repair the origin, so that `Last-Modified` or `ETag` follows the content, or remove these headers if they cannot be trusted. Typical causes: files copied with old dates, several web servers with different dates, a page built from a database but dated like its template.'),
  ] },

  h('m5-limits', 'Limits to know'),
  table(['Limit of the Fast Purge API', 'Value'],
    ['Requests', 'Burst of 100, refilled at 50 per second'],
    ['URLs', '10,000, refilled at 12,000 per minute'],
    ['Cache tags', '5,000, refilled at 500 per minute'],
    ['CP codes', '300, refilled at 30 per minute'],
    ['Size of a request', '50,000 bytes: beyond that, error **413**'],
    ['Too fast', 'Error **429**; the limits are shared by the whole account']),
  p('One request contains only one kind of object. Group: one request with 200 URLs is better than 200 requests.'),
  note('warning', 'Purging everything is an event', 'A purge by CP code on a large site sends all the traffic back to the origin at once. Prefer tags. If you must do it, do it at a quiet hour, with *invalidate*, and watch the origin.'),

  h('m5-auto', 'Automate it'),
  p('A purge belongs in the deployment, **after** the new version is online. Too early, the edge servers would store the old page again for a whole TTL.'),
  { t: 'code', file: 'Jenkinsfile (extract)', lang: 'groovy', code: JENKINS_PURGE, lignes: [
    [3, 'The `.edgerc` file is a secret: Jenkins writes it in a temporary file and removes it afterwards.'],
    [5, 'The official purge command. `--section` chooses the credentials inside the file.'],
  ] },
  doc('curl -X POST https://{host}/ccu/v3/invalidate/url/production \\\n  -H "Content-Type: application/json" \\\n  -d \'{"objects": ["https://foo1.bar.com/some/path", "http://foo2.bar.com/some/other/path"]}\'', '{\n  "detail": "Request accepted",\n  "estimatedSeconds": 5,\n  "httpStatus": 201,\n  "purgeId": "edcp-NZbXzFpHBjcJeryhw6PVgG",\n  "supportId": "edcp-NZbXzFpHBjcJeryhw6PVgG"\n}', 'The same call at Akamai. The EdgeGrid signature is added by a library or by the CLI (Module 10).'),
  h3('Even better: nothing to purge'),
  p('Put a fingerprint in the names of static files: `app.3f9a1c.css`. New content = new name = new object. You can cache for a year, everywhere, including browsers. Only the HTML page that contains the name needs a short TTL or a purge. Vite and Webpack do it by default.'),

  { t: 'exercise', titre: 'Exercise 5.3 — which purge?', énoncé: [
    ol('A wrong price on one product, visible on forty pages', 'A photo that a court orders you to remove', 'A new logo, same file name, on the whole site', 'A complete redesign of the site', 'All the PDF files of `/reports/`'),
  ], solution: [
    ol('**Invalidate by tag** `product-…`: no list of URLs to write.', '**Delete by URL**: no copy may remain. Check the variants of the key and the parent images, and keep the proof (purge identifier, time).', '**Invalidate by URL**, and next time a versioned name: browsers will keep the old logo.', 'Purge by **CP code** or by a general tag, at a quiet hour, by sections, while watching the origin.', '**ECCU**, which understands directories and extensions, or a tag if the origin can add one.'),
  ] },
  { t: 'errors', rows: [
    ['201, but the page is still old', 'Another variant of the cache key, wrong dates at the origin, or the browser cache.', 'Read `X-Cache-Key`, test with `curl`, try *delete*.'],
    ['401 or 403', 'Bad signature, or the client has no right on this CP code.', 'Check the clock, the `.edgerc` section, the grants *CCU APIs*, read-write.'],
    ['413', 'Request over 50,000 bytes.', 'Split, or use tags.'],
    ['429', 'Too many objects.', 'Wait, group, prefer tags or CP codes.'],
    ['The origin falls after a purge', 'Everything purged at once with *delete*.', 'Invalidate, by parts, with tiered distribution.'],
  ] },
  cmd('curl -s "localhost:3000/__lab?frozen=0" > /dev/null', 'Puts the origin of the lab back to normal.'),
  { t: 'recap', items: ['Invalidate asks the origin; delete downloads again.', 'Tags describe content, and free you from lists of URLs.', 'Fast Purge acts in seconds; ECCU accepts wildcards but is slower.', 'A purge comes after the deployment.', 'With versioned names, there is nothing to purge.'] },
  { t: 'quiz', id: 'ak-m5', questions: [
    q('A purge by invalidation returns 201 but the content does not change. Typical cause?', ['The API is down', 'The origin answers 304 because its dates did not move', 'The CP code is too long', 'Staging is inactive'], 1, 'The edge asks, the origin says "nothing new".'),
    q('You must make sure an image disappears for legal reasons. You use…', ['Invalidate by URL', 'Delete by URL', 'A TTL of 10 s', 'A redirect'], 1, 'Invalidate could still serve the copy if the origin did not answer.'),
    q('How do edge servers learn the tags of a page?', ['From Property Manager only', 'From the `Edge-Cache-Tag` header of the origin', 'From the file name', 'From the browser'], 1, 'The origin describes its content.'),
    q('When should a deployment purge?', ['Before copying the files', 'After the new version is online', 'At the same time', 'The day after'], 1, 'Otherwise the old content is stored again.'),
    q('What is the maximum size of a Fast Purge request?', ['5 KB', '50 KB', '5 MB', 'No limit'], 1, 'Beyond 50,000 bytes the API answers 413.'),
  ] },
  { t: 'checklist', id: 'ak-m5', items: ['I purged a price by tag and checked two cities', 'I saw the difference between 304 and 200 in the log of the origin', 'I can explain the purge that changes nothing', 'I know where to put the purge in a pipeline'] },
]

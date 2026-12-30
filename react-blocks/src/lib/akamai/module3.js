// Module 3 — Property Manager : arbre de règles, ordre, versions, activation, retour arrière.
import { joué, cmd, h, h3, p, ul, ol, table, note, q } from './aides.js'

// Extrait exact de property/v1.json (vérifié par les tests).
export const RÈGLE_DEFAUT = `{
  "name": "default",
  "comments": "Applies to every request, unless a rule below overrides it.",
  "behaviors": [
    {
      "name": "origin",
      "options": {
        "cacheKeyHostname": "REQUEST_HOST_HEADER",
        "enableTrueClientIp": true,
        "forwardHostHeader": "REQUEST_HOST_HEADER",
        "hostname": "origin-www.shop.lab",
        "httpPort": 3000,
        "originType": "CUSTOMER"
      }
    },
    { "name": "cpCode", "options": { "value": { "id": 123456 } } },
    { "name": "caching", "options": { "behavior": "NO_STORE" } }
  ]
}
`
export const RÈGLE_STATIQUE = `{
  "name": "Static files",
  "criteria": [
    {
      "name": "fileExtension",
      "options": {
        "matchCaseSensitive": false,
        "matchOperator": "IS_ONE_OF",
        "values": ["css", "js", "svg", "png", "jpg", "webp", "woff2"]
      }
    }
  ],
  "criteriaMustSatisfy": "all",
  "behaviors": [
    { "name": "caching", "options": { "behavior": "MAX_AGE", "mustRevalidate": false, "ttl": "7d" } }
  ]
}
`

export default [
  { t: 'objectives', items: ['Read a rule tree and predict its result', 'Use criteria, behaviors and nested rules', 'Move a version from staging to production', 'Roll back quickly, and find a rule that breaks everything'] },

  h('m3-idea', 'One idea: "if this, then that"'),
  p('A **property** is the configuration of one or several hostnames. Its heart is a **rule tree**. Each rule has two parts:'),
  ul('**Criteria** (or matches), the *if*: the path is `/api/*`, the extension is `css`, the method is `POST`, the country is `FR`…', '**Behaviors**, the *then*: cache for 7 days, redirect, add a header, choose another origin…'),
  p('A rule without criteria always applies. In Control Center, you find all this in **Content delivery > CDN > Properties**. Behind the screens, a property is a JSON document: the one you read and write in this course.'),

  h('m3-default', 'The Default Rule'),
  p('The first rule is called `default`. It applies to every request and must contain at least an **origin** and a **CP code**.'),
  { t: 'code', file: 'property/v1.json (the default rule)', lang: 'json', code: RÈGLE_DEFAUT, lignes: [
    [9, '`REQUEST_HOST_HEADER`: the name asked by the visitor is part of the cache key.'],
    [10, 'Sends the address of the visitor to the origin in the header `True-Client-IP`. Without it, your logs only contain Akamai addresses.'],
    [11, 'The `Host` header sent to the origin. `REQUEST_HOST_HEADER` keeps the name of the visitor; `ORIGIN_HOSTNAME` sends the origin name (useful for an S3 bucket, for example).'],
    [12, 'Where to go. Never an IP address, never the edge hostname.'],
    [17, 'The CP code: reports, billing and purges.'],
    [18, '**Safe by default**: nothing is cached unless another rule says so.'],
  ] },
  note('tip', 'Why start with NO_STORE', 'If you forget a rule, the worst result is a slow page. With "cache everything" as the default, the worst result is the account page of a customer shown to everybody. Start safe, then open.'),

  h('m3-tree', 'The tree, and the rule that wins'),
  { t: 'diagram', id: 'regles', caption: 'The complete tree of version 4 of the shop.' },
  ol('Rules are read from **top to bottom**.', 'A rule first checks its criteria. If they match, it applies its behaviors, then its children.', 'If the parent does not match, its children are **not even read**.', 'When the same behavior appears several times, **the last one applied wins**.', 'Some behaviors add up instead of replacing each other: for example, two header changes on two different headers are both applied.'),
  { t: 'code', file: 'property/v2.json (one child of the rule "Offload")', lang: 'json', code: RÈGLE_STATIQUE, lignes: [
    [5, 'The criterion looks at the extension of the file.'],
    [13, '`all`: every criterion must be true. `any`: one is enough.'],
    [15, 'Replaces the `NO_STORE` of the default rule, but only for these files.'],
  ] },
  p('Example with version 2: `/static/app.css` matches `default`, then `Offload` (no criteria), then `Static files`. The `caching` behavior was set twice, `NO_STORE` then `MAX_AGE 7d`: the last one wins. The lab can print the rules that matched:'),
  joué('m3-rules', '`x-lab-rules` is a help of the lab; it does not exist at Akamai. At work, the Trace tool of Property Manager and the debug headers play this role.'),

  h('m3-match', 'Criteria you will use every week'),
  table(['In Control Center', 'In JSON', 'Example'],
    ['Path', '`path`', '`/product/*`; `*` = any text, `?` = one character'],
    ['File Extension', '`fileExtension`', '`css`, `js`; `EMPTY_STRING` = no extension'],
    ['Hostname', '`hostname`', 'A different origin for `m.shop.example`'],
    ['Request Method', '`requestMethod`', '`POST` is never cached'],
    ['Request Header / Cookie', '`requestHeader`, `requestCookie`', 'A visitor with a session cookie'],
    ['Query String Parameter', '`queryStringParameter`', '`?preview=1` bypasses the cache'],
    ['User Location Data', '`userLocation`', 'Country, region'],
    ['Response Status Code', '`matchResponseCode`', 'What to do when the origin answers 503']),
  note('warning', 'Request time or response time?', 'Some criteria are known immediately (path, header), others only after the answer of the origin (status code, content type). A behavior that must act **before** going to the origin, such as choosing the origin or the cache key, cannot depend on the answer of this origin.'),

  h('m3-versions', 'Versions and networks'),
  { t: 'diagram', id: 'cycle', caption: 'A version that has been activated is never modified again: you create a new one.' },
  table(['', 'Staging', 'Production'],
    ['Who uses it', 'You', 'Your visitors'],
    ['Usual activation time', 'Under 3 minutes', 'Under 4 minutes for the servers that receive your traffic; the rest of the network follows'],
    ['Purpose', 'Does the configuration do what I want?', 'The real thing'],
    ['Not suitable for', 'Performance or load tests: it is a small network', 'Experiments']),
  p('Akamai pushes to production in **two phases**: first the servers that serve your traffic, while errors are monitored, then all the others. You can cancel during the activation, which brings back the previous version.'),
  note('why', 'The most useful habit', 'Write a clear note in each version: what, why, ticket number. Six months later, "v87: test" helps nobody; "v87: honor origin TTL on /news, ticket CDN-412" saves an evening.'),

  { t: 'lab', id: 'ak-lab31', titre: 'Lab 3.1 — from version 1 to version 2', durée: '15 min', objectif: 'deliver a change as in production', étapes: [
    p('**1.** Compare the two versions: `diff property/v1.json property/v2.json`. Three child rules appear.'),
    p('**2.** Activate version 2 on staging and test a static file twice.'),
    joué('m3-staging-v2'),
    p('**3.** Write your test list **before** going to production. Which pages must be cached, which must not?'),
    p('**4.** Activate on production with `./activate.sh 2 production`, and run the same tests with `paris`.'),
  ], solution: [
    table(['Page', 'Expected', 'Why it is in the list'],
      ['`/static/app.css`', 'Cacheable, `7d`', 'The change itself'],
      ['`/product/42`', 'Cacheable, `1m`', 'The origin decides with `max-age=60`'],
      ['`/account`', '`NO`, `000`', '**The most important test**: private pages must stay private'],
      ['`/api/time`', '`NO`, `000`', 'Live data']),
    p('Always test what must **not** have changed. The incidents of this trade come from there.'),
  ] },
  { t: 'lab', id: 'ak-lab32', titre: 'Lab 3.2 — the bug of version 5', durée: '20 min', objectif: 'find a rule that shows a customer the account of another one', étapes: [
    p('A colleague prepared version 5 "for Black Friday": *cache everything for ten minutes*. Activate it on staging, and visit the account page as Ana, then as Bob.'),
    joué('m3-broken', 'Bob gets a hit, with the **same session cookie** as Ana.'),
    joué('m3-leak', 'Bob reads "Hello ana". On a real shop: her address, her orders.'),
    p('**1.** Open `property/v5.json`, compare it with version 4, and explain why the rule `Never cached` no longer protects `/account`.'),
    p('**2.** Repair the staging network first, look for the elegant fix later.'),
    joué('m3-rollback', 'Rolling back = activating the previous version. The log keeps the trace of every activation.'),
    p('**3.** Propose a correct rule for Black Friday.'),
  ], solution: [
    p('The rule `Cache everything for Black Friday` was added **at the end** of the tree with the path `/*`. It matches every request, so its `caching` behavior is the last one applied: it wins over `Never cached`.'),
    p('Two lessons: the position of a rule is part of its meaning, and a rule that matches `/*` near the bottom deserves suspicion.'),
    p('A correct version either places the rule **before** `Never cached`, or limits it to public pages (`/`, `/product/*`). Best: both.'),
    p('In production you would also **purge** immediately (Module 5): rolling back stops new copies, but the wrong ones could stay in caches. You would then warn the security team, because personal data was exposed.'),
  ] },

  h('m3-more', 'Going further: variables, includes, rule formats'),
  h3('Variables'),
  p('A variable keeps a value during a request: built-in ones such as `{{builtin.AK_PATH}}` or `{{builtin.AK_CLIENT_IP}}`, or your own, whose name starts with `PMUSER_`. You read them in behaviors, for example to send the country to the origin in a header.'),
  h3('Includes'),
  p('An include is a piece of rule tree with its own versions and its own activations. The team "search" can own the include `/search/*` while the CDN team keeps the parent property. The documentation still marks them as *Limited Availability*: ask your Akamai contact.'),
  h3('Rule formats'),
  p('Akamai regularly improves behaviors. A property can follow `latest`, or stay on a **dated format** such as `v2026-09-30`. With an API or Terraform, choose a dated format: your code will not break one morning because an option changed.'),

  { t: 'exercise', titre: 'Exercise 3.3 — which rule wins?', énoncé: [
    p('A tree contains, in this order:'),
    ol('`default`: caching `NO_STORE`', 'Rule A, path `/docs/*`: caching `1h`', 'Rule B, extension `pdf`: caching `30d`, and inside it a child, path `/docs/private/*`: caching `NO_STORE`', 'Rule C, request header `X-Preview` exists: caching `BYPASS_CACHE`'),
    p('What happens to: **(a)** `/docs/guide.html`, **(b)** `/docs/guide.pdf`, **(c)** `/docs/private/salary.pdf`, **(d)** `/docs/private/index.html`, **(e)** `/docs/guide.pdf` with `X-Preview: 1`?'),
  ], solution: [
    table(['Request', 'Result', 'Reason'],
      ['(a)', '1 hour', 'Only A matches.'],
      ['(b)', '30 days', 'A, then B: the last one wins.'],
      ['(c)', 'Not stored', 'A, B, then the child of B.'],
      ['(d)', '**1 hour!**', 'B does not match (not a PDF), so its child is never read. A private page is cached: a real bug, invisible at first sight.'],
      ['(e)', 'Cache bypassed', 'C comes last. The stored copy stays available for the others.']),
    p('Correction for (d): take the rule for private pages out of B and put it at the end of the tree.'),
  ] },
  { t: 'errors', rows: [
    ['The change has no effect', 'A later rule overrides it, or the version is active only on staging.', 'Read the tree from the bottom; check the active version of each network.'],
    ['A child rule never applies', 'Its parent does not match.', 'Move it, or widen the parent.'],
    ['`/product` is not matched by `/product/*`', 'The pattern requires the slash.', 'List both: `/product` and `/product/*`.'],
    ['Activation refused', 'Validation errors in the rule tree.', 'Errors block; warnings must be read, then acknowledged.'],
    ['Two people overwrite each other', 'Same version edited in parallel.', 'One version per change; with the API, use the ETag (Module 10).'],
  ] },
  h('m3-best', 'Good practices'),
  ul('`NO_STORE` in the default rule, then open explicitly.', 'Group rules by purpose (offload, performance, security headers, redirects) and give them real names.', 'Put the protection of private pages **last** among the caching rules.', 'Never activate on production a version that was not tested on staging.', 'One change per version: rollback stays simple.'),
  cmd('./activate.sh 2 staging\n./activate.sh 2 production', 'Keep version 2 active on both networks: the next module starts from there.'),
  { t: 'recap', items: ['A rule = criteria + behaviors + children.', 'Top to bottom, parents before children, and the last match wins.', 'An activated version is frozen: change = new version, rollback = previous version.', 'Test on staging what must change **and** what must not.'] },
  { t: 'quiz', id: 'ak-m3', questions: [
    q('Two matching rules set `caching`. Which one applies?', ['The first', 'The last one applied', 'The longest TTL', 'The one in the default rule'], 1, 'For this kind of behavior, the last match replaces the previous ones.'),
    q('A parent rule does not match. What about its children?', ['They are evaluated anyway', 'They are ignored', 'Only the first is evaluated', 'It is an error'], 1, 'The children are read only if the parent matched.'),
    q('What are the two mandatory behaviors of the default rule?', ['Caching and gzip', 'Origin and CP code', 'Redirect and origin', 'Site Shield and WAF'], 1, 'Akamai needs to know where to go and how to count the traffic.'),
    q('What is the staging network NOT made for?', ['Checking redirects', 'Checking headers', 'Load tests', 'Checking a certificate'], 2, 'It is a small network, for functional tests.'),
    q('Version 12 breaks production. What is the fastest safe action?', ['Edit version 12', 'Create version 13 with a fix', 'Activate version 11 again', 'Delete the property'], 2, 'The previous version is known and tested. Study the fix calmly afterwards.'),
    q('Why choose a dated rule format with Terraform?', ['It is faster', 'Options do not change without warning', 'It is mandatory for HTTPS', 'It costs less'], 1, 'With `latest`, a change made by Akamai can suddenly make your code invalid.'),
  ] },
  { t: 'checklist', id: 'ak-m3', items: ['I can explain why version 5 leaks an account page', 'I can predict the winner between two rules', 'I activated, tested and rolled back a version', 'I write a note in each version'] },
]

// Module 1 — pourquoi un CDN, le vocabulaire, les produits Akamai.
import { joué, h, h3, p, ul, ol, table, note, q } from './aides.js'

export default [
  { t: 'objectives', items: ['Explain the two problems a CDN solves', 'Describe what an edge server does with a request', 'Name the main Akamai products', 'Say when Akamai is a good choice, and when it is not'] },

  h('m1-why', 'Two problems: distance and load'),
  p('Your website lives in one place. Your visitors do not. A request from Tokyo to Frankfurt crosses the planet, and a secure page needs several round trips before the first byte arrives. That is **distance**, and no faster server fixes it.'),
  p('The second problem is **load**. If one million people open the same product page, your servers build the same page one million times. If those people are robots, your site simply falls.'),
  p('A **Content Delivery Network** (CDN) puts servers everywhere, close to visitors. They keep copies of your content, answer directly when they can, and stop bad traffic before it reaches you.'),
  { t: 'diagram', id: 'carte', caption: 'The visitor talks to a nearby server; the origin is asked only when needed.' },

  h('m1-words', 'The words you need'),
  table(['Word', 'Meaning'],
    ['**Origin**', 'Your own server: the only place that holds the truth.'],
    ['**Edge server**', 'An Akamai server close to visitors. It applies your configuration and keeps copies.'],
    ['**Hit / miss**', 'Hit: answered from the cache. Miss: the edge server had to ask further.'],
    ['**TTL**', 'Time To Live: how long a copy is considered fresh.'],
    ['**Offload**', 'The share of requests (or bytes) that never reached your origin. 95 % offload = your servers see 5 requests out of 100.'],
    ['**Property**', 'The configuration of one or several hostnames at Akamai.'],
    ['**CP code**', 'Content Provider code: a number attached to traffic, used for reports, billing and purges.']),

  h('m1-flow', 'What an edge server does'),
  { t: 'diagram', id: 'flux', caption: 'The two connections are independent: each has its own certificate and its own timeouts.' },
  ol('The visitor opens a secure connection with an edge server. This is **connection 1**.', 'The server reads the `Host` header and finds the property that owns this hostname.', 'It runs the rules of the property: security, redirect, cache settings, headers…', 'It builds a **cache key** and looks in its own cache.', 'On a hit, it answers. On a miss, it opens or reuses **connection 2**, towards your origin (or a parent server).', 'It stores the answer if the rules allow it, applies the response rules, and replies.'),
  note('why', 'Remember the two connections', 'A certificate error seen by visitors concerns connection 1. A certificate error between Akamai and your servers concerns connection 2. Same words, different owners, different fixes. This single idea solves many incidents.'),

  { t: 'lab', id: 'ak-lab11', titre: 'Lab 1.1 — measure what the cache saves', durée: '10 min', objectif: 'compare five visits without and with a cache', étapes: [
    p('**1.** Version 1 sends everything to the origin. Activate it on production (`./activate.sh 1 production`), then ask the same file five times.'),
    joué('m1-v1-hits', 'Five misses, five requests at the origin.'),
    p('**2.** Version 2 keeps static files for seven days.'),
    joué('m1-v2-hits', 'One miss, four hits, and **one** request at the origin.'),
    p('**3.** Which offload did you get in each case? Work it out before opening the solution.'),
  ], solution: [
    p('Offload = requests not sent to the origin / all requests. Version 1: 0 / 5 = **0 %**. Version 2: 4 / 5 = **80 %**. With five hundred visits instead of five, version 2 reaches 99.8 %: popularity makes a CDN more efficient.'),
    p('`TCP_HIT` means "found on disk", `TCP_MEM_HIT` means "found in memory". Both are hits: the origin did not work.'),
  ] },

  h('m1-products', 'The Akamai product map'),
  p('You will meet many names. Most belong to one of five families.'),
  table(['Family', 'Products', 'Job'],
    ['**Delivery**', 'Ion, Dynamic Site Accelerator, Adaptive Media Delivery, Download Delivery, Object Delivery, API Acceleration', 'Serve sites, videos, large files and APIs fast.'],
    ['**Security**', 'App & API Protector, Bot Manager, Account Protector, Site Shield, Prolexic', 'Block attacks, bots, fraud and floods.'],
    ['**DNS and traffic**', 'Edge DNS, Global Traffic Management', 'Answer DNS queries, send users to the right data center.'],
    ['**Compute**', 'EdgeWorkers, EdgeKV, Cloudlets, Akamai Cloud (formerly Linode)', 'Run logic at the edge; run full machines in the cloud.'],
    ['**Operations**', 'Property Manager, CPS, Edge Diagnostics, DataStream 2, mPulse', 'Configure, certify, troubleshoot, observe.']),
  note('info', 'Start with Ion', 'If a job offer says "Akamai", it usually means: Property Manager with Ion, purge, certificates, App & API Protector and troubleshooting. That is the core of this course.'),

  h('m1-compare', 'Akamai compared with its competitors'),
  table(['', 'Akamai', 'Amazon CloudFront', 'Cloudflare', 'Fastly'],
    ['Configuration', 'Rule tree (Property Manager)', 'Distribution and behaviors', 'Rules in a dashboard', 'VCL code or UI'],
    ['Code at the edge', 'EdgeWorkers', 'CloudFront Functions, Lambda@Edge', 'Workers', 'Compute'],
    ['Test network', '**Dedicated staging network**', 'Continuous deployment (staging distribution)', 'Version management on some plans', 'Draft versions, staging'],
    ['Typical customers', 'Large companies, media, banks, retail', 'Teams already on AWS', 'All sizes, free plan', 'Developer-driven companies'],
    ['Entry', 'Sales contract', 'Pay as you go', 'Free plan', 'Trial, then pay as you go']),
  p('Every concept of this course (cache key, TTL, purge, origin protection, firewall tuning) exists in the others under another name. Learning one CDN well makes the next one easy.'),
  h3('When a CDN does not help'),
  ul('An internal application used from one office: no distance, no load.', 'Pages that are different for every user *and* slow to build: the CDN shortens the road, not the work. Fix the application first.', 'Data that must never leave a country or your own servers: ask the legal team before the technical one.'),

  { t: 'exercise', titre: 'Exercise 1.2 — cacheable or not?', énoncé: [
    p('For each item, decide: cached for long, cached briefly, or never cached.'),
    ol('A company logo', 'The basket of a customer', 'The home page of a newspaper', 'The answer of `POST /payment`', 'A product page whose stock changes every minute', 'A CSS file named `app.3f9a1c.css`'),
  ], solution: [
    table(['Item', 'Answer', 'Reason'],
      ['Logo', 'Long', 'Rarely changes, same for everybody.'],
      ['Basket', 'Never', 'Private: caching it would show it to somebody else.'],
      ['Newspaper home page', 'Briefly (30 s to a few minutes)', 'Even 30 seconds removes most of the load during a peak.'],
      ['`POST /payment`', 'Never', 'By default only `GET` responses are cacheable, and this one changes money.'],
      ['Product page', 'Briefly, or long with a purge', 'Load the stock separately, or purge when it changes (Module 5).'],
      ['`app.3f9a1c.css`', 'Very long (a year)', 'The name changes with the content, so an old copy is never wrong.']),
  ] },

  { t: 'errors', rows: [
    ['"The CDN is slow"', 'The page is not cached: each visit waits for the origin.', 'Read `X-Cache`. If you always see `TCP_MISS`, the subject is caching, not the network.'],
    ['"We have a CDN, so we are protected"', 'The origin is still reachable directly.', 'Hide and filter the origin (Module 8, Site Shield).'],
    ['"We cannot use a CDN, our site is dynamic"', 'Confusing "dynamic" with "different for everyone".', 'Cache shared pages briefly; accelerate the rest without caching it (Module 6).'],
  ] },
  h('m1-real', 'In a company'),
  p('A retailer prepares a big sale. Normal traffic: 2,000 requests per second. Expected peak: 40,000. Without a CDN the origin must grow twenty times for one day. With 95 % offload, the origin receives 2,000 requests per second during the peak: **the same as an ordinary day**. The project then becomes a caching project, not a hardware project.'),
  { t: 'recap', items: ['A CDN fights distance and load.', 'Every request uses two connections: client to edge, edge to origin.', 'Offload measures what your origin did not have to do.', 'Delivery, security, DNS, compute and operations are the five families of products.'] },
  { t: 'quiz', id: 'ak-m1', questions: [
    q('A site receives 10,000 requests; 600 reach the origin. What is the offload?', ['6 %', '60 %', '94 %', '99.4 %'], 2, '(10,000 − 600) / 10,000 = 94 %.'),
    q('How many connections serve a cache miss?', ['One', 'Two', 'None', 'It depends on the browser'], 1, 'Client to edge, then edge to origin (sometimes through a parent, which adds one more).'),
    q('Visitors see a certificate error, but the origin works. Which connection do you check first?', ['Client to edge', 'Edge to origin', 'Origin to database', 'DNS'], 0, 'Visitors only see the certificate of the edge server.'),
    q('What is a CP code mainly used for?', ['Encrypting traffic', 'Reports, billing and purges', 'Choosing the edge server', 'Compressing files'], 1, 'It labels traffic, so that you can measure it, bill it or purge it separately.'),
    q('Which content benefits least from a cache?', ['A logo', 'A public article', 'A customer basket', 'A versioned CSS file'], 2, 'It is private and changes all the time: it must not be cached.'),
  ] },
  { t: 'checklist', id: 'ak-m1', items: ['I can explain a CDN in two sentences', 'I can draw the two connections', 'I measured an 80 % offload in the lab', 'I can place Ion, App & API Protector and Edge DNS in the right family'] },
]

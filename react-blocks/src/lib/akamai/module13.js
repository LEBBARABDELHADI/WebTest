// Module 13 — projet final : mise en ligne, cas de production, entretien.
import { cmd, h, h3, p, ul, ol, table, note, q } from './aides.js'

export default [
  { t: 'objectives', items: ['Plan a migration to Akamai, with a way back', 'Deliver a complete configuration and its tests', 'Handle realistic production cases', 'Answer interview questions with examples'] },

  h('m13-project', 'The project'),
  p('The company *Shop* moves `www.shop.example` to Akamai in three weeks. You lead the technical part. The site makes 60 % of its sales between 18:00 and 22:00. A failed migration would cost a lot; an endless migration too.'),

  h('m13-discovery', 'Week 1: ask before configuring'),
  table(['Question', 'Why'],
    ['Which hostnames, including forgotten ones (`m.`, `static.`, `api.`)?', 'The forgotten hostname is the classic of go-live evenings'],
    ['Which pages are private? How does the site recognise a customer?', 'Never cache a private page'],
    ['Which cookies, which query parameters change the page?', 'Cache key'],
    ['Where is the origin? One or several data centers?', 'Origin, parent map, GTM'],
    ['Who calls the site without a browser? (apps, partners, monitoring)', 'They can be blocked by the bot protection'],
    ['Which addresses are allowed today in the firewall?', 'Site Shield'],
    ['Traffic: peak, volume, countries', 'Contract, rate policies'],
    ['Who can change the DNS, and how fast?', 'The day of the cutover depends on this person']),

  h('m13-build', 'Week 2: configure'),
  ol('**Certificate**: Default DV or CPS. Start on the first day, validation takes time.', '**Origin**: a new, discreet hostname; port 443; a valid certificate; `True-Client-IP` in the logs.', '**Property** with Terraform: default `NO_STORE`, static files, public pages, private pages last, compression, headers, redirects, failover.', '**Security**: hostnames added, everything in **alert**.', '**Logs**: DataStream 2 before the go-live, not after.', '**Tests**: the contract of Module 11, completed with your private pages.'),

  h('m13-cutover', 'Week 3: go live'),
  { t: 'diagram', id: 'golive', caption: 'The cutover is a DNS change: easy to do, easy to undo, on condition that you prepared the TTL.' },
  h3('Test production without the visitors'),
  p('The property is active on production, but the DNS does not point to it yet. You can already test everything:'),
  cmd('ip=$(dig +short www.shop.example.edgekey.net | tail -1)\ncurl -sI --resolve "www.shop.example:443:$ip" https://www.shop.example/ | head -20', 'If this fails, visitors would have failed too. Repeat for each hostname.', 'Terminal, with your own hostname'),
  h3('Runbook of the day'),
  table(['Time', 'Action', 'Who', 'Way back'],
    ['D-7', 'DNS TTL lowered to 300 seconds', 'DNS', 'Raise it again'],
    ['D-1', 'Production active, tests green with `--resolve`', 'CDN', 'Nothing visible'],
    ['10:00', 'Everybody in the call; freeze of all other changes', 'Lead', ''],
    ['10:10', 'CNAME changed on `static.` first', 'DNS', 'Old record'],
    ['10:40', 'Checks: errors, offload, origin load', 'CDN', ''],
    ['11:00', 'CNAME changed on `www.`', 'DNS', 'Old record, effective in 5 minutes'],
    ['11:00-13:00', 'Reinforced monitoring, test purchase', 'All', ''],
    ['D+7', 'Security: first groups to deny', 'Security', 'Back to alert'],
    ['D+10', 'Site Shield, then firewall closed', 'Network', 'Reopen'],
    ['D+14', 'DNS TTL raised, review meeting', 'Lead', '']),
  note('why', 'Why a Tuesday at 10:00', 'Everybody is present, traffic is moderate, and there are still two working days to repair. Never on a Friday, never just before the sales.'),
  h3('Criteria for going back, written in advance'),
  p('Example: "errors above 2 % for 10 minutes, or payment impossible for 5 minutes: we restore the old DNS record, without discussion". Written on Monday, this sentence avoids a debate on Tuesday at 11:07.'),

  { t: 'lab', id: 'ak-capstone', titre: 'Capstone — the shop goes live', durée: '2 h', objectif: 'deliver a version 8 that satisfies all these requests', étapes: [
    p('Start from the Terraform folder of the lab. The shop asks for:'),
    ol('A new section `/news/*`: 5 minutes at the edge, stale allowed, no query string in the key.', '`/product/*?preview=1` must bypass the cache.', 'The header `Strict-Transport-Security` on all pages.', '`/summer` redirects to `/search?q=summer` with a **302**.', 'A purge by tag must update a news article.', 'The existing contract must remain green, with one new test for each request.'),
    p('**1.** Write the tests **first**. They must be red.'),
    p('**2.** Modify the rules, `terraform validate`, export the JSON to `property/v8.json` and activate it on staging.'),
    p('**3.** Green? Activate on production, then `npm run test:production`.'),
    p('**4.** Prepare a five-minute presentation: what, why, how to go back.'),
  ], solution: [
    p('**Order of the rules.** `/news/*` goes in *Offload*, before *Never cached*. The preview rule must come **after** *HTML pages*, otherwise it is overridden.'),
    { t: 'code', file: 'terraform/rules.tf (to add)', lang: 'hcl', code: 'data "akamai_property_rules_builder" "preview" {\n  rules_v2026_09_30 {\n    name = "Preview"\n    criterion {\n      path {\n        match_operator       = "MATCHES_ONE_OF"\n        match_case_sensitive = false\n        values               = ["/product/*"]\n      }\n    }\n    criterion {\n      query_string_parameter {\n        match_operator             = "IS_ONE_OF"\n        parameter_name             = "preview"\n        values                     = ["1"]\n        match_case_sensitive_name  = true\n        match_case_sensitive_value = true\n        match_wildcard_name        = false\n        match_wildcard_value       = false\n        escape_value               = false\n      }\n    }\n    behavior {\n      caching {\n        behavior = "BYPASS_CACHE"\n      }\n    }\n  }\n}\n', lignes: [[11, 'Two criteria, both required (`all` is the default).'], [25, '*Bypass*, not *no store*: a preview must not remove the public copy.']] },
    p('**Trap 1**: the origin of the lab does not know `/news/*` and answers 404. Add a page to `origin/server.js`, with its `Edge-Cache-Tag`.'),
    p('**Trap 2**: a 302 with a query string: use the redirect option for the destination path and check the final address with `curl -I`.'),
    p('**Trap 3**: `Strict-Transport-Security` is a promise to browsers for months. Start with a short `max-age`, and add `includeSubDomains` only when **all** subdomains work with HTTPS.'),
    p('**Presentation**: one slide "what changes for the customer", one "tests", one "way back". Decision makers mostly read the third.'),
  ] },

  h('m13-cases', 'Production case studies'),
  p('These stories are invented for the course from typical situations of the trade. Read the facts, stop, decide, then read on.'),
  { t: 'exercise', titre: 'Case A — "I can see somebody else\'s basket"', énoncé: [p('Friday, 18:10. Two customers send a screenshot with the basket of a stranger. A property version was activated at 17:55. What do you do in the first five minutes?')], solution: [
    ol('**Roll back** immediately to the previous version: do not look for the cause first.', '**Purge** the pages concerned with *delete*: wrong copies may remain.', '**Warn** the security and data protection officers: it is a personal data incident, with legal deadlines (72 hours in the European Union for a notification to the authority).', 'Then look for the cause: a caching rule placed too low, or the absence of the private pages in the tests.', 'Add the test "a customer never sees the account of another one" to the pipeline, as in Module 11.'),
  ] },
  { t: 'exercise', titre: 'Case B — the purge that felled the origin', énoncé: [p('Monday, 9:00. The marketing team purges the whole CP code to change a logo. At 9:02, the origin no longer answers.')], solution: [
    ol('Relieve the origin: serve stale (it was an *invalidate*: the copies still exist), limit the requests of robots, temporarily lengthen the TTL.', 'Once stable, explain: one million objects to verify at the same time.', 'Prevent: right to purge a CP code reserved to a few people, tags for the others, tiered distribution, versioned names for logos.'),
  ] },
  { t: 'exercise', titre: 'Case C — random 503 errors in one region', énoncé: [p('For two days, 3 % of the visitors in Asia get a 503. The origin seems healthy. Nothing was deployed.')], solution: [
    ol('Compare the references: they all come from a few edge servers.', 'The logs show failed connections to the origin, from addresses that are **new**.', 'The Site Shield list changed; the firewall of the origin did not. Add the ranges, then acknowledge the change.', 'Prevent: notifications to a shared address, automatic comparison between the list and the firewall every day.'),
  ] },
  { t: 'exercise', titre: 'Case D — the offload fell on a Thursday', énoncé: [p('The offload goes from 95 to 71 %. No property change. The number of visitors is stable.')], solution: [
    ol('Sort the misses by path, then look at the cache keys: `?fbclid=…` appears everywhere, different for each visitor.', 'A campaign on a social network adds this parameter. The key *includes all parameters*.', 'Correct: include only the useful parameters, as in version 3 of the lab. An "include" list is safer than an "exclude" list, because you cannot know the parameters of tomorrow.'),
  ] },
  { t: 'exercise', titre: 'Case E — black Friday in three weeks', énoncé: [p('The management asks: "Are we ready?" What do you answer, and what do you check?')], solution: [
    ul('Offload of the pages most visited last year, and the capacity of the origin for what remains.', 'A backup page for the basket, a waiting room if necessary (Akamai offers Cloudlets for this).', 'Rate policies checked against the peak of last year, so as not to block real customers.', 'Certificates valid well after the event.', 'A freeze of changes, with a list of people available, and a rehearsal of the rollback.', 'A load test **agreed with Akamai**: never launch one against the network without warning them.'),
  ] },

  h('m13-interview', 'Interview questions'),
  table(['Question', 'What a good answer contains'],
    ['What happens between the click and the page?', 'DNS and CNAME, edge server, property, rules, cache key, hit or miss, parent, origin, response rules'],
    ['Invalidate or delete?', 'Conditional request against complete download; load; behavior when the origin is down'],
    ['A page is not cached. How do you proceed?', '`X-Check-Cacheable`, rule that won, `Vary`, method, `no-store` honored; test on staging'],
    ['How do you change a property without risk?', 'New version, staging, tests, production in a quiet hour, rollback ready'],
    ['How do you put a WAF in service?', 'Alert, study, precise exceptions, deny by group, monitoring of the 403'],
    ['How do you protect the origin?', 'Site Shield, firewall, discreet hostname, certificate verification'],
    ['What is the difference between tiered distribution and SureRoute?', 'Cacheable against non-cacheable; fewer requests against a better path'],
    ['Tell me about an incident.', 'Facts, decision, result, and **what you changed so that it does not happen again**']),
  note('tip', 'Talk about the lab', 'You can honestly say: "I built a small CDN that executes Property Manager rule trees, I wrote the rules with Terraform and I tested them on a staging network. I have not yet worked on a customer account." It is precise, true, and it opens a good discussion.'),

  h('m13-next', 'What comes next'),
  ul('Read the documentation of the behaviors one by one: ten minutes a day, `techdocs.akamai.com`.', 'Request the EdgeWorkers trial to work on the real platform.', 'Build the same shop with Amazon CloudFront: you will recognise everything (origin, behaviors, invalidation, WAF, Functions).', 'Ask Akamai or your employer about official training and certifications: offers change, check their current list.'),
  { t: 'errors', rows: [
    ['"It works with curl but not in the browser"', 'Old DNS or a forgotten line in `hosts`.', 'Empty the DNS cache, check `hosts`.'],
    ['The partner cannot call the API any more', 'Blocked by the bot or country protection.', 'List of partners before the go-live.'],
    ['Going back does not work', 'The old origin was already modified.', 'Keep it intact until D+14.'],
    ['The mobile app breaks', 'It does not follow redirects, or checks a precise certificate (pinning).', 'Test the app on staging.'],
  ] },
  { t: 'recap', items: ['Ask, configure, test, switch, watch: in this order.', 'The cutover is a DNS change; the way back too, if the TTL is low.', 'Write the criteria for going back before the day.', 'Stop the damage first, look for the cause afterwards.', 'Each incident becomes a test.'] },
  { t: 'quiz', id: 'ak-m13', questions: [
    q('Why lower the DNS TTL a week before?', ['To speed up the site', 'So that the change, and the way back, take effect quickly', 'Akamai requires it', 'To save money'], 1, 'Resolvers keep the old value for the whole old TTL.'),
    q('A private page appears for another customer. First action?', ['Look for the cause', 'Roll back, then purge with delete', 'Restart the origin', 'Wait for the TTL'], 1, 'Stop the leak first.'),
    q('How do you test production before the DNS change?', ['Impossible', 'With `curl --resolve` and the address of the edge hostname', 'By asking the customers', 'With staging only'], 1, 'The server receives the right hostname, without any visitor.'),
    q('In which mode does the firewall start on the day of the go-live?', ['Deny', 'Alert', 'None', 'It depends on the country'], 1, 'You must first see the real traffic.'),
    q('Include list or exclude list for the parameters of the cache key?', ['Include', 'Exclude', 'No difference', 'Neither'], 0, 'New tracking parameters are then ignored without any action.'),
  ] },
  { t: 'checklist', id: 'ak-m13', items: ['My version 8 is green on staging and production', 'I have a runbook with a way back on each line', 'I solved the five cases before reading the answers', 'I can present my lab honestly in an interview'] },
]

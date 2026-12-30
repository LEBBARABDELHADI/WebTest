// Module 8 — sécurité : pare-feu applicatif, débit, robots, protection de l'origine.
import { joué, cmd, h, h3, p, ul, ol, table, note, q } from './aides.js'

export const POLITIQUE = `{
  "configName": "shop security",
  "policyId": "shop_1",
  "ipGeo": { "blockIPs": ["203.0.113.66"], "blockCountries": [], "action": "deny" },
  "ratePolicy": { "name": "Login and search rate", "path": "/search", "averageThreshold": 5, "burstThreshold": 10, "action": "deny" },
  "attackGroups": {
    "SQL":  { "action": "deny", "exceptions": [{ "path": "/search", "parameter": "q" }] },
    "XSS":  { "action": "deny" },
    "LFI":  { "action": "deny" },
    "CMD":  { "action": "deny" },
    "WAT":  { "action": "deny" }
  }
}
`

export default [
  { t: 'objectives', items: ['Describe the protections and their order', 'Go from alert to deny without blocking customers', 'Write and test a rate policy', 'Close the back door: direct access to the origin'] },
  note('warning', 'Only on your own systems', 'The attack strings of this module are harmless examples for the lab on your machine. Sending them to a site you do not own, without written permission, is illegal in most countries.'),

  h('m8-where', 'Why protect at the edge'),
  p('A flood of requests, a search for SQL injection, a robot that tries stolen passwords: all this reaches the edge before your servers. Stopping it there means that your origin **never sees it**. The product for websites and APIs is **App & API Protector**.'),
  { t: 'diagram', id: 'securite', caption: 'Simplified order. The Akamai documentation of your product gives the exact sequence.' },

  h('m8-words', 'The pieces of a security configuration'),
  table(['Piece', 'Role'],
    ['**Security configuration**', 'The container, with its own versions and its own activation on staging and production. It is **separate from the property**.'],
    ['**Security policy**', 'The set of protections with their actions. For example one policy for pages, another for the API.'],
    ['**Match target**', 'Which hostnames and paths receive which policy (with Advanced Security Management). Without a match target, nothing is protected.'],
    ['**Shared resources**', 'Network lists, rate policies, reputation profiles: defined once, used in several policies.']),
  note('why', 'Two configurations, two activations', 'You add a hostname to the property and everything works… but it is not in the security configuration: the site is online **without a firewall**. Put this check in your go-live list.'),
  h3('Actions'),
  ul('**Alert**: let the request pass, write an event.', '**Deny**: refuse with a 403 (you can customise the page).', '**None**: rule disabled.', 'Bot products add others: slow down, serve alternative content, challenge.'),

  h('m8-protections', 'The protections'),
  table(['Protection', 'Question', 'Example'],
    ['**IP / Geo**', 'Do I want this source?', 'Block an address, a country, the Tor network'],
    ['**Rate policies**', 'Is it too fast to be a person?', 'More than 10 searches per second'],
    ['**Slow POST**', 'Is it deliberately slow?', 'A form sent byte by byte to block a server'],
    ['**Attack groups (WAF)**', 'Does the content look like an attack?', 'SQL injection, cross-site scripting, command injection, file inclusion'],
    ['**Custom rules**', 'A need specific to your site', 'Block a vulnerable address while the developers write the patch'],
    ['**API constraints**', 'Does the request respect the contract?', 'Unknown fields, body too large'],
    ['**Client reputation**', 'Is this source known for attacks elsewhere?', 'With Advanced Security Management'],
    ['**Bots**', 'Which robot is it?', 'Search engine, monitoring, price scraper']),

  h('m8-method', 'The method: alert, study, except, deny'),
  ol('**Alert** for one or two weeks, on real traffic.', '**Study** the events: which ones concern real customers?', '**Except** precisely: this parameter, on this path, for this attack group. Never "disable the rule for the whole site".', '**Deny**, group by group, starting with the clearest.', '**Watch** the 403 after each step, and prepare the return to alert.'),
  note('warning', 'False positives cost money', 'A firewall that refuses 1 payment out of 500 is an incident, even if no server is down. The security team sees "attacks blocked", the shop sees "sales down". Compare both curves.'),

  { t: 'lab', id: 'ak-lab81', titre: 'Lab 8.1 — from alert to deny', durée: '25 min', objectif: 'block an attack without blocking a music fan', étapes: [
    p('**1.** Install the policy in alert mode, then simulate an SQL injection.'),
    joué('m8-alert', 'The request passes (200), and an event is written.'),
    p('**2.** A customer searches for `rock\' and \'roll`.'),
    joué('m8-false-positive', 'The same group reacts. In deny mode, this customer would have been blocked: a **false positive**.'),
    p('**3.** Read `security-deny.json`: where is the exception, and what is its exact scope?'),
    { t: 'code', file: 'security-deny.json', lang: 'json', code: POLITIQUE, lignes: [
      [4, 'A network list and its action. `203.0.113.66` is an address reserved for documentation.'],
      [5, 'The rate policy of Lab 8.2.'],
      [7, 'The exception: only the parameter `q`, only on `/search`, only for the SQL group.'],
    ] },
    p('**4.** Activate it and repeat both requests.'),
    joué('m8-deny', 'The attack receives a 403 with a reference; the search works.'),
  ], solution: [
    p('The exception is as small as possible: the same text on `/product/42?id=…` is still refused, and an XSS attack in `/search?q=` is still refused by another group.'),
    p('Is the search page now without protection against SQL injection? At the edge, yes for this parameter. This is acceptable **only if** the application uses parameterised queries. A firewall is an extra wall, not a replacement for correct code. Write this reasoning in the ticket.'),
    p('The format of this file belongs to the lab. At Akamai you do the same in **Security > Web app & API protection**, with the API or with Terraform.'),
  ] },

  h('m8-rate', 'Rate policies'),
  p('A rate policy counts requests per client and compares two thresholds:'),
  ul('**Burst**: over a few seconds. Catches sudden attacks.', '**Average**: over a longer period (two minutes in this lab). Catches patient robots.'),
  p('Counting is done per edge server, or aggregated over several servers. You also choose **what** to count: all requests, only those that go to the origin, only some paths. Counting requests forwarded to the origin is clever: it protects your servers without punishing visitors who read cached pages.'),
  { t: 'lab', id: 'ak-lab82', titre: 'Lab 8.2 — a rate policy in action', durée: '15 min', objectif: 'see a fast client being refused', étapes: [
    p('**1.** Send 70 searches as fast as possible, from a fictitious address (the header `x-lab-client-ip` exists only in the lab).'),
    joué('m8-rate', '50 accepted, 20 refused.'),
    joué('m8-rate-event'),
    p('**2.** Explain the number 50 from the threshold and the measuring window of 5 seconds.'),
    p('**3.** Which threshold would you set for a login page?'),
  ], solution: [
    p('10 requests per second over a window of 5 seconds = 50 requests. The 51st exceeds the threshold.'),
    p('For a login page, a person sends perhaps one request every few seconds: a threshold of 2 or 3 per second is generous. But beware of offices and mobile networks, where **thousands of people share one address**. Start in alert mode, look at the real traffic, then choose.'),
    p('Against robots that try stolen passwords slowly, from thousands of addresses, a rate policy is not enough: that is the work of Bot Manager and Account Protector.'),
    cmd('rm config/security.json', 'Removes the policy before the next module.'),
  ] },

  h('m8-bots', 'Bots: friends, neutral, enemies'),
  table(['Kind', 'Example', 'Usual decision'],
    ['Known and useful', 'Search engines, monitoring', 'Allow; guide them with `robots.txt`'],
    ['Your own', 'Partner, internal script', 'Declare it as a custom bot'],
    ['Unwanted', 'Price scrapers', 'Slow down, limit, alternative content'],
    ['Hostile', 'Stolen passwords, purchase of limited stock', 'Bot Manager Premier, Account Protector']),
  p('A name in the `User-Agent` proves nothing: anybody can write "Googlebot". Akamai verifies the known robots itself.'),

  h('m8-origin', 'Site Shield: close the back door'),
  p('Your firewall at the edge is perfect… and an attacker discovers the address of your origin, in an old DNS record or an e-mail header. They connect directly, without passing through Akamai.'),
  p('**Site Shield** gives you a limited list of Akamai address ranges. Your origin firewall accepts **only these**. Everything else is refused, whatever the attacker knows.'),
  ol('Create the map in **Security > Web app & API protection > Site Shield**.', 'Allow the ranges in the firewall of the origin.', 'Add the *Site Shield* behavior to the property, and activate.', 'Check that everything works, **then** refuse all other addresses.', 'Keep the list up to date: when it changes, update the firewall **first**, then acknowledge the change.'),
  note('warning', 'The forgotten list', 'If the ranges change and your firewall does not, some requests are refused by your own origin: random 503 errors, in one region, on a Tuesday. Several people must receive the notifications. The *Stable CIDRs* option of Site Shield exists to reduce these changes.'),
  p('Without Site Shield, protect the origin at least with a secret header added by the property, or with mutual TLS.'),

  { t: 'exercise', titre: 'Exercise 8.3 — tune the policy', énoncé: [
    p('After a week in alert mode, you read this summary. Decide for each line.'),
    table(['Group', 'Events', 'Detail'],
      ['Command injection', '1,240', '3 addresses, unknown paths such as `/cgi-bin/`'],
      ['XSS', '310', '300 of them on `/admin/articles`, from the office'],
      ['SQL', '95', '95 different customers, on `/search`'],
      ['Rate', '12', 'All from the monitoring server']),
  ], solution: [
    table(['Group', 'Decision'],
      ['Command injection', '**Deny** now: clear attacks, no customer.'],
      ['XSS', 'The authors write HTML in the articles: exception for the body of `/admin/articles`, and restrict `/admin` to the addresses of the company. Then deny.'],
      ['SQL', '95 customers: a false positive. Exception on the search parameter, check the code, then deny.'],
      ['Rate', 'Add the monitoring server to an allowed list, do not raise the threshold for everybody.']),
  ] },
  { t: 'errors', rows: [
    ['403 "Access Denied" for a real customer', 'A rule in deny mode.', 'Take the reference, find the rule (Module 12), create a precise exception.'],
    ['No event at all', 'The hostname is not in the security configuration, or no match target.', 'Compare the hostnames of the property and of the security configuration.'],
    ['A whole company is blocked', 'One shared address, one rate policy.', 'Use a finer counter or an exception.'],
    ['Attacks reach the origin anyway', 'Direct access to the origin.', 'Site Shield and firewall.'],
    ['The mobile app is blocked after an update', 'New header or new body format.', 'Include the app in the tests on staging.'],
  ] },
  { t: 'recap', items: ['The security configuration is separate from the property.', 'Alert, study, except, deny: in this order.', 'An exception must be as small as possible.', 'Rate policies count in burst and on average.', 'Without protection of the origin, the edge can be bypassed.'] },
  { t: 'quiz', id: 'ak-m8', questions: [
    q('You add a hostname to the property only. What is the risk?', ['It will be slow', 'It is online without firewall protection', 'It is refused', 'None'], 1, 'The security configuration has its own list of hostnames.'),
    q('First action when you install a new protection?', ['Deny', 'Alert', 'None', 'Block all countries'], 1, 'You must see the real traffic before refusing anything.'),
    q('Best exception for a false positive on the parameter `q` of `/search`?', ['Disable the WAF', 'Disable the SQL group', 'Exclude `q` on `/search` for the SQL group', 'Allow the address of the customer'], 2, 'The smallest scope that solves the problem.'),
    q('What does Site Shield prevent?', ['Slow pages', 'Direct connections to the origin', 'Certificate errors', 'Purges'], 1, 'Your firewall accepts only the listed Akamai ranges.'),
    q('Why is "block after 100 requests per minute per address" dangerous?', ['It is illegal', 'Many people can share one address', 'It is too slow', 'IPv6 forbids it'], 1, 'Companies, schools and mobile networks use shared addresses.'),
  ] },
  { t: 'checklist', id: 'ak-m8', items: ['I blocked an attack and kept a legitimate search', 'I can explain the number 50 in the rate lab', 'I check both hostname lists before a go-live', 'I know how to protect the origin'] },
]

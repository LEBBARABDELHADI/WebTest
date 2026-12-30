// Module 12 — surveillance et dépannage.
import { joué, cmd, doc, h, h3, p, ul, ol, table, note, q } from './aides.js'

export const REFUS_RÉEL = `HTTP/2 403
content-type: text/html
akamai-grn: 0.0ea4c017.1798645382.d74923df
server-timing: cdn-cache; desc=HIT
server-timing: edge; dur=1
alt-svc: h3=":443"; ma=93600

<H1>Access Denied</H1>
You don't have permission to access "http://www.akamai.com/" on this server.<P>
Reference #18.ea4c017.1798645382.d74923df`

export default [
  { t: 'objectives', items: ['Decide in one minute who produced an error', 'Use a reference number', 'Measure offload and find what lowers it', 'Apply a calm method, even under pressure'] },

  h('m12-method', 'The method: who wrote this response?'),
  { t: 'diagram', id: 'methode', caption: 'Three possible authors: the edge, the cache, the origin.' },
  p('Do not start with "Akamai or not Akamai?" as an accusation. Ask a factual question: **who wrote this page?** An Akamai error page is very plain, with a line `Reference #…`. Your application has its own look.'),
  ol('**Collect**: exact address, time with the time zone, reference number, address of the visitor, screenshot.', '**Reproduce** with `curl` and the debug headers.', '**Compare**: through Akamai, then directly at the origin with the same hostname.', '**Read** the logs of the guilty side.', '**Correct** one thing, in a new version, tested on staging.', '**Write** what happened, and add a test.'),
  cmd('# through Akamai\ncurl -s -o /dev/null -w "%{http_code} %{time_total}s\\n" https://www.shop.example/page\n\n# directly at the origin, with the same name\ncurl -s -o /dev/null -w "%{http_code} %{time_total}s\\n" --resolve www.shop.example:443:ORIGIN_IP https://www.shop.example/page', 'Two lines that decide most discussions. If the origin accepts only Akamai (Site Shield), run the second one from an allowed machine.', 'Terminal, with your own hostname'),

  h('m12-ref', 'Reference number and GRN'),
  p('Here is a real refusal, received by the machine of this course when it asked for a page of the Akamai site (cookies removed):'),
  { t: 'cmd', where: 'Real answer of www.akamai.com, 2026-12-30 (extract)', cmd: 'curl -i https://www.akamai.com/', out: REFUS_RÉEL, note: 'The protections of the site refused an automatic request coming from a data center. The reference of the page and the header `Akamai-GRN` contain the same number.' },
  table(['Part of `18.ea4c017.1798645382.d74923df`', 'Meaning'],
    ['`18`', 'The family of the error'],
    ['`ea4c017`', 'The edge server, encoded'],
    ['`1798645382`', 'The **time**, in seconds since 1970: `date -u -d @1798645382`'],
    ['`d74923df`', 'The request on this server']),
  p('In Control Center, open **Test & troubleshoot > Edge Diagnostics > Translate Error String** and paste the reference. You receive the reason and the logs. **Be quick**: the logs of edge servers are kept for 6 to 24 hours only.'),
  note('tip', 'Prepare the support team', 'Ask the person who answers customers to always note the reference and the time. A screenshot without a reference costs an hour of search.'),

  h('m12-tools', 'The Edge Diagnostics toolbox'),
  table(['Tool', 'Question'],
    ['Translate Error String', 'What does this reference mean?'],
    ['Request Content (CURL)', 'What does an edge server in Tokyo answer?'],
    ['View Logs (GREP)', 'What did this server write? (up to 5,000 lines)'],
    ['Get Error Statistics', 'Which errors on this hostname, from the edge or from the origin?'],
    ['Get Domain Details (DIG)', 'What does the DNS answer from this city?'],
    ['Test Network Connectivity (MTR)', 'Where are packets lost?'],
    ['Problem scenarios', 'Several tools launched together: URL Health Check, Content Problems, Connectivity Problems']),
  p('In the logs, a line **r** is a request from a client to the edge; a line **f** is a request going *forward*, to a parent or the origin. No `f` line: the origin was not contacted.'),

  { t: 'lab', id: 'ak-lab121', titre: 'Lab 12.1 — an incident, start to finish', durée: '20 min', objectif: 'find the cause from the headers and the logs', étapes: [
    p('**1.** Stop the origin, and ask for live data.'),
    joué('m12-503'),
    p('**2.** Ask for a static file. Why does it still work?'),
    joué('m12-503-cached'),
    p('**3.** Start the origin again (`docker compose start origin`). Then follow **one** request, from the header to the log.'),
    joué('m12-grn', 'The request number leads to the exact line: time, client, status, cache, duration.'),
    p('**4.** Write the message you would send to the team after five minutes.'),
  ], solution: [
    p('The CSS file is in the cache for 7 days: the cache hides the breakdown. That is why "the home page works for me" proves nothing during an incident.'),
    p('Example of a good message: *"Since 15:58 UTC, pages that are not cached (basket, account, API) answer 503. The edge servers cannot reach the origin. Cached pages still work. The operations team is checking the origin servers. Next update at 16:15."*'),
    p('It says **what**, **since when**, **who is affected**, **who is acting**, and **when** the next news comes. It accuses nobody.'),
  ] },

  h('m12-logs', 'Logs at scale: DataStream 2'),
  p('Edge Diagnostics is a magnifying glass; **DataStream 2** is the archive. It sends the logs of the edge servers, almost in real time, to S3, Splunk, Datadog, Elasticsearch, New Relic… in JSON or in columns. You choose the fields and the properties.'),
  joué('m12-log', 'One line of the lab. The names of the fields (`cliIP`, `reqPath`, `statusCode`, `cacheStatus`, `turnAroundTimeMSec`) follow those of DataStream 2.'),
  h3('Offload, the figure to follow'),
  { t: 'lab', id: 'ak-lab122', titre: 'Lab 12.2 — offload from the logs', durée: '15 min', objectif: 'calculate the offload and find the guilty pages', étapes: [
    joué('m12-offload', 'Your figures depend on what you did before: count your own.'),
    p('**1.** The offload is low. Which lines should not be counted as "misses"?'),
    p('**2.** List the paths with the most misses. Which ones could be cached?'),
  ], solution: [
    p('Lines with `NONE` never needed the origin: requests refused by the firewall, answers written by the edge. A correct offload separates them. **Always check how a figure is calculated before discussing it.**'),
    p('Look first at misses that are both **frequent** and **cacheable**: a page asked 100,000 times a day with a 50 % hit rate deserves more attention than ten rare pages.'),
  ] },

  h('m12-watch', 'What to watch'),
  table(['Signal', 'Why', 'Example of an alert'],
    ['5xx at the edge', 'What customers suffer', '> 1 % for 5 minutes'],
    ['5xx at the origin', 'Often hidden by the cache', '> 2 % for 5 minutes'],
    ['Offload', 'A drop announces an overload', '10 points lower than yesterday'],
    ['Response time of the origin', 'It slows down before it falls', '95th percentile doubled'],
    ['403', 'Attack… or false positive after a change', 'Three times the usual level'],
    ['Certificate', 'Avoids the night of Module 7', 'Less than 21 days']),
  p('Akamai also offers alerts in Control Center, and **mPulse** to measure what real visitors feel in their browsers.'),

  h('m12-sheets', 'Incident sheets'),
  h3('403 Access Denied'),
  ul('**Look**: reference, then security events at that time.', '**Causes**: attack group, rate policy, country blocked, or a refusal by the origin itself.', '**Act**: precise exception; never "disable everything" without a time limit.'),
  h3('503 Service Unavailable'),
  ul('**Look**: does the origin answer directly?', '**Causes**: origin down, firewall that refuses new Site Shield addresses, origin certificate expired, DNS of the origin.', '**Act**: restore the origin; meanwhile serve stale or a backup page.'),
  h3('504 Gateway Timeout'),
  ul('**Look**: response time of the origin for this path.', '**Causes**: slow query, saturated server, timeout too short.', '**Act**: repair the slowness; do not simply raise the timeout.'),
  h3('Redirect loop'),
  ul('**Look**: `curl -sIL --max-redirs 5 URL`, read each `Location`.', '**Causes**: Akamai redirects to HTTPS while the origin redirects to HTTP; or a rule redirects to a path that it also matches.', '**Act**: decide who redirects, one place only.'),
  h3('Old content'),
  ul('**Look**: `X-Cache`, `X-Cache-Key`, dates at the origin, private window of the browser.', '**Causes**: no purge, another key, 304 from an origin with wrong dates, browser cache.', '**Act**: purge the right key; Module 5.'),

  { t: 'exercise', titre: 'Exercise 12.3 — five tickets', énoncé: [
    ol('"The site is down!" — only for employees in the Lyon office', 'Since 14:02, one product page shows 503, all others work', 'The new banner appears for some visitors only', 'The payment fails for 2 % of customers since yesterday\'s security update', 'The origin receives three times more traffic since this morning; the number of visitors has not changed'),
  ], solution: [
    ol('One shared address: probably a **rate policy** or a network list. Ask for the reference.', 'A single path: look at the origin (error in this page). Has the error itself been cached? Check `X-Cache-Key` and its TTL.', 'Each edge server and browser has its own copy: a missing or partial purge, or two variants of the key.', 'Compare the date with the 403: **false positive**. Return this group to alert, then write the exception.', 'The **offload** fell: a property version activated this morning (cache key? TTL?), a new campaign parameter, or a global purge.'),
  ] },
  { t: 'errors', rows: [
    ['"No logs found" for a reference', 'Too late: 6 to 24 hours.', 'DataStream 2 for the long term; act quickly.'],
    ['The headers contradict the logs', 'You tested another edge server.', 'Use the same address, and the GRN.'],
    ['The error disappears when you test', 'You test from another country, or a cached page.', 'Same city, same path, same cookies.'],
    ['Everybody changes something at the same time', 'No coordinator.', 'One person decides, one person writes the log.'],
  ] },
  doc('POST /edge-diagnostics/v1/error-translator\n{ "errorCode": "18.ea4c017.1798645382.d74923df", "traceForwardLogs": true }', null, 'The Edge Diagnostics API does the same thing as the tool: you send the reference, then read the result of the request. Useful for a chat bot: a colleague pastes a reference, the bot answers.'),
  { t: 'recap', items: ['First question: who wrote this response?', 'The reference gives the server, the time and the request.', 'Logs of the edge: 6 to 24 hours; DataStream 2 for the rest.', 'The cache hides breakdowns: watch the origin too.', 'A drop in offload announces trouble.'] },
  { t: 'quiz', id: 'ak-m12', questions: [
    q('What does the third part of a reference contain?', ['The CP code', 'The time', 'The status', 'The country'], 1, 'Seconds since 1970: `date -u -d @…` translates it.'),
    q('The home page works, the basket answers 503. First hypothesis?', ['DNS', 'The origin is down; the home page comes from the cache', 'Certificate', 'Browser'], 1, 'Only uncached pages need the origin.'),
    q('In the logs, no `f` line for a request. What does it mean?', ['The log is corrupted', 'The origin was not contacted', 'The client left', 'The firewall is off'], 1, '`f` = forward request.'),
    q('The offload drops from 94 % to 80 %. The origin receives…', ['14 % more', 'More than three times as many requests', 'Half', 'The same'], 1, 'From 6 to 20 requests out of 100: 3.3 times more.'),
    q('After an incident, the most useful action is…', ['Forbidding changes', 'An automatic test that would have detected it', 'A longer timeout', 'A new dashboard'], 1, 'It protects you for all the following versions.'),
  ] },
  { t: 'checklist', id: 'ak-m12', items: ['I followed a request from its GRN to its log line', 'I can read the time in a reference', 'I calculated an offload', 'I wrote a five-line incident message'] },
]

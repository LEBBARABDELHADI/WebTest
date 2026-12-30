// Module 7 — certificats, DNS, gestion du trafic.
import { cmd, h, h3, p, ul, ol, table, note, q } from './aides.js'

export default [
  { t: 'objectives', items: ['Tell the edge certificate and the origin certificate apart', 'Follow a certificate from the request to the renewal', 'Prevent the classic "expired certificate" night', 'Choose between Edge DNS and GTM features'] },

  h('m7-two', 'Two connections, two certificates'),
  { t: 'diagram', id: 'flux', caption: 'The same drawing as in Module 1, now read with certificates in mind.' },
  table(['', 'Edge certificate', 'Origin certificate'],
    ['Protects', 'Visitor ↔ Akamai', 'Akamai ↔ your server'],
    ['Who sees it', 'Everybody', 'Akamai only'],
    ['Where it lives', 'On the edge servers, managed by Akamai or by you', 'On your load balancer or web server'],
    ['If it expires', 'All visitors see a browser warning', 'Visitors see an error page (502, 503) while the lock of the browser is fine'],
    ['Must contain', 'The property hostname', 'The name expected by the origin settings']),

  h('m7-networks', 'Standard TLS or Enhanced TLS'),
  table(['', 'Standard TLS', 'Enhanced TLS'],
    ['Edge hostname', '`….edgesuite.net`', '`….edgekey.net`'],
    ['For', 'Traffic without PCI requirements', 'Traffic that must be PCI compliant (payment), sensitive data'],
    ['In the property', '`is_secure: false`', '`is_secure: true`']),
  p('The certificate, the edge hostname and the property must agree on the network. A mismatch is a frequent cause of activation errors.'),

  h('m7-get', 'Where does the certificate come from?'),
  table(['Method', 'Who does the work', 'When'],
    ['**Default DV**', 'Akamai creates and renews it when you add the hostname', 'The simplest choice for most new sites'],
    ['**CPS**, DV', 'You order it in the Certificate Provisioning System; Let\'s Encrypt signs it', 'Several names in one certificate, special settings'],
    ['**CPS**, OV or EV', 'The authority also checks your company', 'Banks, public services, internal rules'],
    ['**Third-party**', 'Your own authority; you bring the signed certificate', 'Company policy, and **you** must think of the renewal'],
    ['**Shared**', 'The certificate of Akamai, with an `akamaized.net` name', 'Technical names, files']),
  { t: 'diagram', id: 'certificat', caption: 'The CPS workflow. The private key is generated and kept by Akamai.' },
  h3('Validation: prove that the domain is yours'),
  p('Before signing, the authority wants proof. For a **Default DV** certificate, Akamai recommends the **CNAME method**: you create one DNS record, once, and it serves both to validate the certificate and to prove that you own the domain. In CPS, you choose for each domain between a DNS token (a TXT record), an HTTP token (a file on your site) and a URL redirect.'),
  h3('Renewal, the dates to remember'),
  ul('An Akamai-managed DV certificate lives **90 days**; an OV certificate from CPS, one year.', 'CPS starts the renewal **60 days** before the end, **20 days** for a DV certificate.', 'With *Always test on staging*, the new certificate waits for **your** approval. But 7 days before the end, CPS deploys it to production anyway, unless you set a deployment date.'),
  note('warning', 'The classic incident', 'The DNS record used for the validation is deleted during a "cleaning of old records". Nothing happens for weeks. Then the renewal cannot validate, the e-mails go to somebody who left the company, and the certificate expires on a Saturday. Protection: a comment on the DNS record, a **shared** notification address, and an external monitor that warns 21 days before the end.'),

  { t: 'lab', id: 'ak-lab71', titre: 'Lab 7.1 — inspect a real certificate', durée: '10 min', objectif: 'read the four useful facts of a certificate', étapes: [
    p('The lab uses plain HTTP, so this exercise uses a public site. Run these commands with the site of your choice.'),
    cmd('site=www.akamai.com\necho | openssl s_client -connect "$site:443" -servername "$site" 2>/dev/null |\n  openssl x509 -noout -subject -issuer -dates -ext subjectAltName', 'Who is it for, who signed it, until when, and for which names.', 'Terminal, anywhere'),
    p('**1.** How many days are left?'),
    p('**2.** Does the certificate contain the name you typed?'),
    p('**3.** Now test a precise address, as before a go-live: use `curl -v --resolve name:443:address https://name/`.'),
    cmd('echo | openssl s_client -connect "$site:443" -servername "$site" 2>/dev/null |\n  openssl x509 -noout -checkend $((21*24*3600)) && echo "more than 21 days left" || echo "RENEW NOW"', 'A complete expiry monitor in two lines: run it every morning from Jenkins or cron.', 'Terminal, anywhere'),
  ], solution: [
    p('`notAfter` gives the end date. The names are in *Subject Alternative Name*: a browser compares the address bar with this list, wildcards included (`*.shop.example` covers `www.shop.example`, but not `shop.example` nor `a.b.shop.example`).'),
    p('`-servername` is important: without it, the server does not know which site you want and may present another certificate. This mechanism is called **SNI**.'),
  ] },

  h('m7-dns', 'Edge DNS, and the problem of the bare domain'),
  p('**Edge DNS** is the authoritative DNS service of Akamai: thousands of servers, anycast addresses, primary and secondary zones, DNSSEC as an option.'),
  p('It also solves a famous problem. DNS forbids a CNAME on the bare domain, `shop.example` without `www`. How do you send it to Akamai then?'),
  table(['Solution', 'Idea'],
    ['**Zone apex mapping** (Edge DNS)', 'Edge DNS answers directly with the address of a good edge server. Nothing else to manage.'],
    ['Redirect', 'A small server redirects `shop.example` to `www.shop.example`. Simple, but you must keep this server alive.'],
    ['ALIAS / ANAME record', 'Some DNS providers offer an equivalent.']),
  note('tip', 'Dangling CNAME', 'A DNS record that still points to a service you deleted is a security hole: somebody else could take the name. Edge DNS includes a detection of dangling CNAMEs. When you delete a property, delete its record too.'),

  h('m7-gtm', 'GTM: which data center answers?'),
  p('**Global Traffic Management** is a DNS that thinks. It tests your data centers, then answers each query with the right one. Akamai can use it for your visitors, or to choose the **origin** behind the edge servers.'),
  { t: 'diagram', id: 'gtm', caption: 'Ranked failover: A is preferred, B answers because A does not pass its tests.' },
  table(['Property type', 'Behavior'],
    ['Ranked Failover', 'Always the best-ranked data center that is alive'],
    ['Weighted Random Load Balancing', 'For example 80 % / 20 %, useful for a progressive migration'],
    ['Performance-Based Load Balancing', 'The fastest data center for each user'],
    ['Map by geographic location, AS number or CIDR', 'Chosen by the location or the network of the user; no liveness test']),
  p('**Liveness tests** are requests sent regularly by several Akamai agents: HTTP, HTTPS, TCP, DNS… Test a page that says "I can really work" (`/health` that checks the database), not the home page of the web server.'),
  h3('GTM or Site Failover?'),
  ul('**Site Failover** (Module 6) reacts to **one request** that fails.', '**GTM** moves **all the traffic** when a data center is down.', 'Serious sites use both.'),

  { t: 'exercise', titre: 'Exercise 7.2 — four cases', énoncé: [
    ol('Browsers show a warning; the certificate expired yesterday; the origin is fine.', 'The lock is fine, but every page answers 503 since the operations team renewed "a certificate" this morning.', 'You want to send 10 % of the traffic to a new data center.', '`www.shop.example` works, `shop.example` does not answer.'),
  ], solution: [
    ol('**Edge certificate**: open CPS, look at the pending validation, fix the DNS record, deploy. Then find out why nobody was warned.', '**Origin certificate**: the new one has another name or another authority than the one accepted by the property. Compare them, correct one of the two sides.', '**GTM weighted** 90/10 at the origin level (or the Phased Release Cloudlet, which keeps a visitor on the same side).', 'The bare domain is not mapped: zone apex mapping with Edge DNS, or a redirect.'),
  ] },
  { t: 'errors', rows: [
    ['`NET::ERR_CERT_COMMON_NAME_INVALID`', 'The hostname is not in the edge certificate.', 'Add the name, wait for the deployment, then change the DNS.'],
    ['Validation stays "pending"', 'DNS record missing, or a CAA record forbids this authority.', 'Check the record with `dig`; allow the authority in CAA.'],
    ['Works in production, not on staging', 'The certificate was not deployed to staging.', 'Push it to staging in CPS.'],
    ['Old devices cannot connect', 'The cipher profile is too strict for them.', 'Choose the profile from real traffic data, not by habit.'],
    ['GTM sends users to a broken site', 'The liveness test checks a page that always works.', 'Test a page that depends on the application.'],
  ] },
  { t: 'recap', items: ['Edge certificate for visitors, origin certificate for Akamai.', 'Default DV is the simplest; third-party certificates are your responsibility.', 'Keep the validation record and a shared notification address.', 'Zone apex mapping solves the bare domain.', 'GTM chooses a data center with DNS answers and liveness tests.'] },
  { t: 'quiz', id: 'ak-m7', questions: [
    q('The origin certificate expired. What do visitors see?', ['A browser warning', 'An error page over a valid HTTPS connection', 'Nothing', 'A DNS error'], 1, 'Connection 1 is fine, connection 2 fails.'),
    q('How long before the end does CPS start the renewal of a DV certificate?', ['7 days', '20 days', '60 days', '90 days'], 1, '20 days for DV, 60 days for the others.'),
    q('Which ending corresponds to Enhanced TLS?', ['edgesuite.net', 'edgekey.net', 'akamaized.net', 'akamai.com'], 1, '`edgekey.net`: HTTPS suitable for PCI traffic.'),
    q('Why is a CNAME impossible on `shop.example`?', ['Akamai forbids it', 'DNS does not allow a CNAME on the zone apex', 'The certificate prevents it', 'It is too short'], 1, 'The apex already holds SOA and NS records, which cannot live with a CNAME.'),
    q('Best page for a liveness test?', ['The logo', 'A `/health` page that checks the application', 'The home page in cache', 'A 404 page'], 1, 'It must fail when the application cannot work.'),
  ] },
  { t: 'checklist', id: 'ak-m7', items: ['I read the dates and names of a real certificate', 'I know the renewal dates by heart', 'I can explain the bare domain problem', 'I can choose between Site Failover and GTM'] },
]

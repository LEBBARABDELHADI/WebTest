// Lab 0 — le petit CDN du cours. Fichiers : react-blocks/labs/akamai (zip créé à la construction du site).
import { joué, cmd, h, h3, p, ul, ol, table, note, q } from './aides.js'

export const COMPOSE_EXTRAIT = `services:
  origin:                            # your own web server
    image: node:24-alpine
    command: node /app/server.js
    ports: ["3000:3000"]             # only to look behind the scenes
  edge-paris:                        # the edge server near a user in Paris
    <<: *edge
    environment: { NAME: edge-paris, NETWORK: production, COUNTRY: FR, PARENT: "parent:8080" }
    ports: ["8080:8080"]
  edge-tokyo:                        # the edge server near a user in Tokyo
    <<: *edge
    environment: { NAME: edge-tokyo, NETWORK: production, COUNTRY: JP, PARENT: "parent:8080" }
    ports: ["8081:8080"]
  parent:                            # a server close to the origin (tiered distribution)
    <<: *edge
    environment: { NAME: parent, NETWORK: production, COUNTRY: FR }
  edge-staging:                      # the staging network: same software, no real users
    <<: *edge
    environment: { NAME: edge-staging, NETWORK: staging, COUNTRY: FR }
    ports: ["8090:8080"]
`

export default [
  { t: 'objectives', items: ['Start a complete small CDN on your machine', 'Say what each of the five servers does', 'Activate a first property and read its debug headers', 'Say precisely what is real and what is simulated in this course'] },
  p('Akamai is a paid platform: without a contract there is no Control Center and no property of your own. This course solves the problem with a **small CDN that runs on your machine** and executes the *same configuration files* as Akamai. You learn the real vocabulary, the real rule format and the real debug headers, and you can break everything for free.'),

  h('l0-honest', 'What is real, what is simulated'),
  table(['Part of the course', 'Status'],
    ['The rule trees (`property/v1.json` to `v6.json`)', '**Real Property Manager format** (rule format `v2026-09-30`). Version 4 comes out of the official Terraform provider, which refuses any unknown behavior or option.'],
    ['The Terraform commands', '**Real**: Terraform and the official `akamai/akamai` provider, run by the course. Only the steps that create something at Akamai need a contract.'],
    ['The EdgeGrid signature', '**Real algorithm**. The official Python library of Akamai signs a request and the lab accepts it.'],
    ['The debug headers (`X-Cache`, `X-Cache-Key`…)', '**Same names and same values** as Akamai documents them.'],
    ['The edge servers', '**Simulated** by a small program written for the course. It is not Akamai software. It supports the behaviors used here, not the hundreds that exist.'],
    ['Control Center screens', '**Never imitated.** When a screen matters, the course gives the menu path from the documentation.'],
    ['Commands marked 📖', 'Taken from the Akamai documentation, **not run** by the course.']),
  note('info', 'Have access at work?', 'If your company uses Akamai, ask for a read-only account and compare each module with a real property. EdgeWorkers also offers a free trial that includes a delivery product; Akamai has to approve the request.'),

  h('l0-pieces', 'The five servers'),
  { t: 'diagram', id: 'lab0', caption: 'Two production edges to compare two cities, one parent, one staging edge and your origin.' },
  table(['Server', 'Role', 'Address'],
    ['`origin`', 'The shop: a small website. It counts every request it receives, so you can see what the CDN saves.', '`localhost:3000`'],
    ['`edge-paris`, `edge-tokyo`', 'Two servers of the **production** network, each with its own cache and its own country.', '`localhost:8080`, `localhost:8081`'],
    ['`parent`', 'A server close to the origin, used by tiered distribution (Module 6).', 'internal'],
    ['`edge-staging`', 'The **staging** network, where every change is tried first.', '`localhost:8090`']),

  h('l0-start', 'Download and start'),
  p('You need Docker with Docker Compose, `curl` and Node.js 20 or later (for the purge tool and the tests). On Windows, use a WSL terminal.'),
  cmd('curl -LO https://lebbarabdelhadi.github.io/WebTest/labs/lab-akamai.zip\nunzip lab-akamai.zip\ncd lab-akamai', 'The same zip is available from the course plan page.', 'Terminal, anywhere'),
  joué('l0-up', 'No image to build: the five containers use the official `node` image and mount the course files.'),
  { t: 'code', file: 'docker-compose.yml (extract)', lang: 'yaml', code: COMPOSE_EXTRAIT, lignes: [
    [2, 'Your web server. In real life it is a load balancer, a Kubernetes ingress, an S3 bucket…'],
    [7, '`<<: *edge` reuses the common settings: same image, same program, same configuration folder.'],
    [8, '`NETWORK` decides which file is active: `config/production.json` or `config/staging.json`. `PARENT` is the next server when tiered distribution is on.'],
    [16, 'The parent has no public port: visitors never talk to it directly.'],
    [19, 'Staging runs the same software, but nobody visits it by accident.'],
  ] },
  joué('l0-ps'),

  h('l0-helpers', 'Four helpers to save typing'),
  p('The file `lab.sh` adds small commands to your terminal. Load it in each new terminal with `. ./lab.sh`.'),
  table(['Command', 'What it does'],
    ['`paris /page`', 'Asks edge-paris and shows only the useful headers. Any `curl` option can follow.'],
    ['`tokyo /page`', 'The same, near Tokyo.'],
    ['`staging /page`', 'The same, on the staging network.'],
    ['`origin_hits`, `origin_reset`', 'Shows or resets the number of requests the origin really received.']),
  note('why', 'What hides behind `paris`', 'It is a plain `curl` with `--resolve`, which sends the request for `www.shop.lab` to your machine without touching the DNS. Module 2 explains this trick: you will use it at work to test a server before going live.'),

  { t: 'lab', id: 'ak-lab0', titre: 'Lab 0 — start the CDN and serve a first page', durée: '15 min', objectif: 'get a first answer through the staging edge', étapes: [
    p('**1.** Ask the origin directly. It is just a website, with a price and two interesting headers.'),
    joué('l0-origin', '`Cache-Control` says "one minute", `Edge-Cache-Tag` names the content. Nothing uses them yet.'),
    p('**2.** Ask the staging edge. It refuses: a server without an active property does not know what to do with a hostname.'),
    joué('l0-no-property'),
    p('**3.** Activate version 1 of the property on staging, then ask again.'),
    joué('l0-activate'),
    joué('l0-staging', 'It works. `TCP_MISS` and `NO`: version 1 caches nothing, every request goes to the origin.'),
  ], solution: [
    p('If step 3 still answers 400, look at the logs of the edge server: `docker compose logs edge-staging`. You should read `property "www.shop.lab" v1 is active on staging`. The servers check the configuration folder twice a second.'),
    p('What you just did has exact equivalents at Akamai: creating version 1 of a property, activating it on staging, and testing it with debug headers.'),
  ] },

  h('l0-daily', 'Daily operations'),
  table(['Need', 'Command'],
    ['See what a server does', '`docker compose logs -f edge-paris`'],
    ['Empty all caches', '`docker compose restart edge-paris edge-tokyo parent edge-staging`'],
    ['Make the origin fail / recover', '`curl "localhost:3000/__lab?fail=1"` / `fail=0`'],
    ['Make the origin slow', '`curl "localhost:3000/__lab?slow=1500"` (milliseconds)'],
    ['Stop without losing anything', '`docker compose stop`'],
    ['Remove everything', '`docker compose down`, then delete the folder']),
  { t: 'errors', rows: [
    ['`port is already allocated`', 'Another program uses 8080, 8081, 8090 or 3000 (the Jenkins lab uses 8080).', 'Stop it, or change the left-hand number in `docker-compose.yml` and in `lab.sh`.'],
    ['`paris: command not found`', 'The helpers are loaded per terminal.', 'Run `. ./lab.sh` again (dot, space, file).'],
    ['400 `Invalid URL`', 'No property is active on this network, or the hostname is not in the property.', '`./activate.sh 1 staging`, and use `www.shop.lab`.'],
    ['503 `Service Unavailable`', 'The origin is stopped, or still in "fail" mode.', '`docker compose start origin`, then `curl "localhost:3000/__lab?fail=0"`.'],
  ] },
  h3('Before you continue'),
  ol('Open `property/v1.json` and read it: it is short.', 'Open `edge/rules.js`: about 50 lines that apply a rule tree. Reading them is the fastest way to understand Module 3.', 'Keep one terminal with `docker compose logs -f edge-paris` during the course.'),
  { t: 'recap', items: ['The lab contains an origin, two production edges, a parent and a staging edge.', 'The configuration files are in the real Property Manager format; the servers are simulated.', 'Nothing is served until a property version is active on a network.', '`paris`, `tokyo` and `staging` show the debug headers you will read all along the course.'] },
  { t: 'quiz', id: 'ak-lab0', questions: [
    q('What is simulated in this lab?', ['The rule format', 'The edge servers', 'Terraform', 'The EdgeGrid algorithm'], 1, 'The servers are a small program of the course. The rule format, Terraform and EdgeGrid are the real ones.'),
    q('Why does staging answer 400 before the first activation?', ['The origin is down', 'No active property covers this hostname', 'The cache is empty', 'The certificate is missing'], 1, 'An edge server only serves the hostnames of an active property.'),
    q('What does `parent` do?', ['It serves visitors when Paris is down', 'It stands between the edges and the origin', 'It stores the property versions', 'It tests new versions'], 1, 'It collects the misses of the edges, so that the origin is asked less often.'),
  ] },
  { t: 'checklist', id: 'ak-lab0', items: ['The five containers are running', '`. ./lab.sh` works in my terminal', 'Version 1 is active on staging', 'I can say what is real and what is simulated'] },
  ul('Next: **Module 1** explains why all this exists.'),
]

// Learning Akamai — course plan (English content): Lab 0 and 13 modules, same structure as Learning Jenkins.
export const LAB = {
  edge: 'Mini edge server of the course (Node.js, about 300 lines, readable)',
  image: 'node:24-alpine',
  regles: 'Property Manager rule trees, rule format v2026-09-30',
  terraform: 'Terraform 1.17.3, provider akamai/akamai 12.1.0',
  docker: 'Docker Engine 29.9.3 with Docker Compose',
  date: '2026-12-30',
  zip: 'labs/lab-akamai.zip',
}

export const NIVEAUX = {
  débutant: { nom: 'Beginner', couleur: '#2e9e6b' },
  intermédiaire: { nom: 'Intermediate', couleur: '#2563eb' },
  avancé: { nom: 'Advanced', couleur: '#d97706' },
  expert: { nom: 'Expert', couleur: '#c2410c' },
}

export const PLAN = [
  {
    id: 'lab0', num: 'Lab 0', titre: 'Your own small CDN', niveau: 'débutant', durée: '30 min', disponible: true,
    résumé: 'Start an origin, two production edges, a parent and a staging edge on your machine with Docker, then activate a first property.',
    objectifs: ['Start the lab with Docker Compose', 'Know what each of the five servers does', 'Activate a property and read your first debug headers', 'Know what is real and what is simulated'],
    sujets: ['What is real, what is simulated', 'Download and start', 'The helpers paris, tokyo and staging', 'First activation', 'Daily operations'],
    tp: ['Lab 0 — start the CDN and serve a first page'],
  },
  {
    id: 'm1', num: 'Module 1', titre: 'CDN and Akamai: the big picture', niveau: 'débutant', durée: '1 h 30', disponible: true,
    résumé: 'Why a CDN exists, what an edge server does, the Akamai products and vocabulary, and the two connections behind every request.',
    objectifs: ['Explain what a CDN solves', 'Describe the path of a request through an edge server', 'Name the main Akamai products and their job', 'Compare Akamai with CloudFront, Cloudflare and Fastly'],
    sujets: ['Distance and load', 'Edge, origin, parent', 'The two connections', 'Product map', 'Comparison', 'Glossary'],
    tp: ['Lab 1.1 — measure what the cache saves', 'Exercise: cacheable or not?'],
  },
  {
    id: 'm2', num: 'Module 2', titre: 'How a request reaches Akamai', niveau: 'débutant', durée: '2 h', disponible: true,
    résumé: 'DNS and the edge hostname, the mapping system, the Host header, and the debug headers you will read every day.',
    objectifs: ['Follow a CNAME chain to an edge server', 'Tell the origin, property and edge hostnames apart', 'Read X-Cache, X-Cache-Key and X-Check-Cacheable', 'Test a server without changing the DNS'],
    sujets: ['CNAME chain', 'Three hostnames', 'edgekey, edgesuite, akamaized', 'Debug headers', 'curl --resolve', 'Enhanced Debug'],
    tp: ['Lab 2.1 — read the headers', 'Lab 2.2 — the wrong hostname', 'Exercise: find who serves a site'],
  },
  {
    id: 'm3', num: 'Module 3', titre: 'Property Manager', niveau: 'débutant', durée: '3 h', disponible: true,
    résumé: 'The heart of the job: rule trees, matches and behaviors, the order that decides everything, versions, activation and rollback.',
    objectifs: ['Read and write a rule tree', 'Predict which behavior wins', 'Activate on staging, then production', 'Roll back in one command'],
    sujets: ['Default Rule', 'Criteria and behaviors', 'Last match wins', 'CP codes', 'Versions and networks', 'Variables, includes, rule formats'],
    tp: ['Lab 3.1 — from version 1 to version 2', 'Lab 3.2 — find the bug of version 5', 'Exercise: which rule wins?'],
  },
  {
    id: 'm4', num: 'Module 4', titre: 'Caching in depth', niveau: 'intermédiaire', durée: '3 h', disponible: true,
    résumé: 'Cache key, TTL, honoring the origin, revalidation, stale content, Vary, errors, prefresh and what browsers keep.',
    objectifs: ['Build a clean cache key', 'Choose between a fixed TTL and the origin headers', 'Explain each X-Cache value', 'Keep serving when the origin is down'],
    sujets: ['Cache key', 'Caching behavior', 'Refresh and 304', 'Serve stale', 'Vary', 'Error caching', 'Downstream caching'],
    tp: ['Lab 4.1 — clean the cache key', 'Lab 4.2 — survive a dead origin', 'Exercise: a caching policy'],
  },
  {
    id: 'm5', num: 'Module 5', titre: 'Purge and content updates', niveau: 'intermédiaire', durée: '2 h', disponible: true,
    résumé: 'Invalidate or delete, by URL, CP code or cache tag, the API limits, and why a purge sometimes changes nothing.',
    objectifs: ['Choose between invalidate and delete', 'Purge by tag', 'Automate the purge after a deployment', 'Diagnose a purge without effect'],
    sujets: ['Fast Purge and ECCU', 'Invalidate vs delete', 'URL, CP code, cache tag', 'Rate limits', 'Versioned file names'],
    tp: ['Lab 5.1 — change a price', 'Lab 5.2 — the purge that changes nothing', 'Exercise: choose the purge'],
  },
  {
    id: 'm6', num: 'Module 6', titre: 'Origin and performance', niveau: 'intermédiaire', durée: '2 h 30', disponible: true,
    résumé: 'Origin settings, tiered distribution, SureRoute, compression, HTTP/3, redirects at the edge, failover and health detection.',
    objectifs: ['Configure the origin safely', 'Reduce the origin load with a parent tier', 'Choose between tiered distribution and SureRoute', 'Plan what users see when the origin fails'],
    sujets: ['Origin Server', 'Tiered Distribution', 'SureRoute', 'Compression', 'HTTP/2 and HTTP/3', 'Redirects', 'Site Failover'],
    tp: ['Lab 6.1 — one origin request for two cities', 'Lab 6.2 — compression and redirects', 'Exercise: which feature?'],
  },
  {
    id: 'm7', num: 'Module 7', titre: 'Certificates, DNS and traffic management', niveau: 'intermédiaire', durée: '2 h 30', disponible: true,
    résumé: 'Edge and origin certificates, CPS and Default DV, Standard and Enhanced TLS, Edge DNS and Global Traffic Management.',
    objectifs: ['Tell the two certificates apart', 'Follow a certificate from request to renewal', 'Avoid the classic renewal incident', 'Choose a GTM property type'],
    sujets: ['Two TLS connections', 'Standard and Enhanced TLS', 'Default DV and CPS', 'Renewal', 'Edge DNS and zone apex', 'GTM'],
    tp: ['Lab 7.1 — inspect a real certificate', 'Exercise: certificate and failover cases'],
  },
  {
    id: 'm8', num: 'Module 8', titre: 'Security at the edge', niveau: 'avancé', durée: '3 h', disponible: true,
    résumé: 'App & API Protector: network lists, rate policies, attack groups, bots; the alert-then-deny method; Site Shield to close the back door.',
    objectifs: ['Explain the order of the protections', 'Tune a firewall without blocking customers', 'Write a rate policy', 'Protect the origin from direct access'],
    sujets: ['Security configuration, policy, match target', 'Alert and deny', 'False positives and exceptions', 'Rate policies', 'Bot Manager', 'Site Shield'],
    tp: ['Lab 8.1 — from alert to deny', 'Lab 8.2 — a rate policy in action', 'Exercise: tune the policy'],
  },
  {
    id: 'm9', num: 'Module 9', titre: 'EdgeWorkers and EdgeKV', niveau: 'avancé', durée: '2 h 30', disponible: true,
    résumé: 'Run JavaScript on the edge servers: events, limits, unit tests, deployment, debugging, and EdgeKV for the data.',
    objectifs: ['Choose the right event handler', 'Write and unit-test an EdgeWorker', 'Stay inside the CPU, memory and time limits', 'Know when not to use one'],
    sujets: ['The five events', 'Code bundle', 'Resource tiers and limits', 'Unit tests', 'Debug headers', 'EdgeKV'],
    tp: ['Lab 9.1 — answer at the edge', 'Lab 9.2 — change the page without a redirect', 'Exercise: EdgeWorker or not?'],
  },
  {
    id: 'm10', num: 'Module 10', titre: 'APIs, CLI and EdgeGrid', niveau: 'avancé', durée: '2 h', disponible: true,
    résumé: 'How Akamai authenticates API clients, the Property Manager API from version to activation, the CLI, and safe credentials.',
    objectifs: ['Explain an EdgeGrid signature', 'Activate a property with the API', 'Use the official CLI and Docker image', 'Protect .edgerc files'],
    sujets: ['API clients', '.edgerc', 'EdgeGrid step by step', 'PAPI', 'ETag and concurrency', 'CLI'],
    tp: ['Lab 10.1 — sign, then break, a request', 'Lab 10.2 — the official toolbox', 'Exercise: fix the 401'],
  },
  {
    id: 'm11', num: 'Module 11', titre: 'Akamai as code: Terraform and CI/CD', niveau: 'avancé', durée: '3 h', disponible: true,
    résumé: 'The rule tree in Terraform, checked against the real Akamai schema, then a Jenkins pipeline: staging, tests, approval, production.',
    objectifs: ['Write rules with the Terraform rules builder', 'Import an existing property', 'Build a pipeline with an automatic test on staging', 'Roll back with Git'],
    sujets: ['Provider and authentication', 'Rules builder', 'Variables and validation', 'Activation resources', 'Pipeline', 'Drift'],
    tp: ['Lab 11.1 — build the property with Terraform', 'Lab 11.2 — an automated test of the rules', 'Exercise: review a plan'],
  },
  {
    id: 'm12', num: 'Module 12', titre: 'Monitoring and troubleshooting', niveau: 'expert', durée: '3 h', disponible: true,
    résumé: 'Edge or origin? Reference numbers, Edge Diagnostics, DataStream 2, offload, and a method that works under pressure.',
    objectifs: ['Decide in a minute who produced an error', 'Translate a reference number', 'Compute the offload from the logs', 'Handle 403, 503, 504 and redirect loops'],
    sujets: ['The method', 'Reference and GRN', 'Edge Diagnostics', 'DataStream 2', 'Offload', 'Alerts', 'Incident sheets'],
    tp: ['Lab 12.1 — an incident, start to finish', 'Lab 12.2 — offload from the logs', 'Exercise: five tickets'],
  },
  {
    id: 'm13', num: 'Module 13', titre: 'Final project: go live', niveau: 'expert', durée: '4 h', disponible: true,
    résumé: 'Bring a site onto Akamai from the first question to the day after: plan, configuration, tests, cutover, back-out, and interview questions.',
    objectifs: ['Plan a migration with a back-out', 'Deliver a complete, tested configuration', 'Present your choices', 'Answer the usual interview questions'],
    sujets: ['Discovery', 'Target configuration', 'Test plan', 'Cutover', 'Runbook', 'Interview questions'],
    tp: ['Capstone — the shop goes live', 'Production case studies'],
  },
]

export const STRUCTURE = [
  'Learning objectives', 'Clear explanations, from simple to precise', 'Diagrams', 'Real Property Manager rules, explained', 'Commands with their recorded output', 'Labs with solutions',
  'Exercises', 'Common errors and fixes', 'Best practices', 'Enterprise use cases', 'Recap', 'Quiz with answers', 'Checklist',
]

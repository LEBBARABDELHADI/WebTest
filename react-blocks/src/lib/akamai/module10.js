// Module 10 — API, CLI, EdgeGrid.
import { joué, cmd, doc, h, h3, p, ul, ol, table, q } from './aides.js'

export const EDGERC = `[default]
client_secret = C113nt53KR3TN6N90yVuAgICxIRwsObLi0E67/N8eRN=
host = akab-h05tnam3wl42son7nktnlnnx-kbob3i3v.luna.akamaiapis.net
access_token = akab-acc35t0k3nodujqunph3w7hzp7-gtm6ij
client_token = akab-c113ntt0k3n4qtari252bfxxbsl-yvsdj
`
// Extrait exact de labs/akamai/edge/edgegrid.js (vérifié par les tests).
export const SIGNATURE = `const hmac = (key, data) => createHmac('sha256', key).update(data).digest('base64')

export function signature({ method, scheme, host, path, body, header, timestamp, secret, maxBody = 131072 }) {
  const contentHash = method === 'POST' && body?.length ? createHash('sha256').update(body.subarray(0, maxBody)).digest('base64') : ''
  const dataToSign = [method.toUpperCase(), scheme, host, path, '', contentHash, header].join('\\t')
  return hmac(hmac(secret, timestamp), dataToSign) // 1. a key for this second   2. the signature with that key
}
`

export default [
  { t: 'objectives', items: ['Create and protect API credentials', 'Explain an EdgeGrid signature, and read a 401', 'Follow the life of a property through the API', 'Use the official CLI without installing it'] },

  h('m10-why', 'Everything has an API'),
  p('Everything you do in Control Center also exists as an API: properties, purges, certificates, security, reports. That is what makes automation possible: scripts, Terraform, pipelines.'),
  table(['API', 'Purpose'],
    ['**PAPI** (Property Manager API)', 'Properties, versions, rules, activations'],
    ['**CCU** (Fast Purge)', 'Purges'],
    ['**CPS**', 'Certificates'],
    ['**Application Security**', 'Security configurations'],
    ['**Edge Diagnostics**', 'Translate errors, read logs'],
    ['**DataStream 2**, **Reporting**', 'Logs and figures']),

  h('m10-client', 'API client and .edgerc'),
  p('You create an **API client** in *Identity and Access Management*. It has rights like a person. Download its four values into a file named `.edgerc`, in your home folder.'),
  { t: 'code', file: '~/.edgerc (example values from the documentation)', lang: 'ini', code: EDGERC, lignes: [
    [1, 'A section. One file can contain several: `[staging]`, `[purge]`, `[customer-b]`.'],
    [2, 'The **secret**. It never travels on the network, and is shown only once.'],
    [3, 'Your private API address: each client has its own.'],
    [4, 'Identifies the rights.'],
    [5, 'Identifies the client.'],
  ] },
  ul('One client per use: "Jenkins purge" only has the right to purge.', 'Rights as small as possible, in particular on CP codes and groups.', '`chmod 600 ~/.edgerc`, and **never** in Git.', 'Renew the credentials regularly; delete those of people who leave.'),

  h('m10-edgegrid', 'EdgeGrid, step by step'),
  p('EdgeGrid proves two things: **who** is speaking, and that the message was not **changed** on the way. The secret itself is never sent.'),
  { t: 'diagram', id: 'edgegrid', caption: 'Both sides calculate; only the result travels.' },
  { t: 'code', file: 'edge/edgegrid.js (extract)', lang: 'javascript', code: SIGNATURE, lignes: [
    [4, 'A fingerprint of the body, for a POST. One changed character changes everything.'],
    [5, 'The method, the address and the header, separated by tabs.'],
    [6, 'A temporary key for this exact timestamp, then the signature. A stolen signature is useless a minute later.'],
  ] },
  { t: 'lab', id: 'ak-lab101', titre: 'Lab 10.1 — sign, then break, a request', durée: '15 min', objectif: 'recognise the three causes of a 401', étapes: [
    p('**1.** Display a signed request.'),
    joué('m10-signed', 'Four values and a signature, in a single header.'),
    p('**2.** The same request with a wrong secret.'),
    joué('m10-bad-secret'),
    p('**3.** Without any signature.'),
    joué('m10-no-auth'),
    p('**4.** A colleague gets `Invalid timestamp`. What do you ask them to check?'),
  ], solution: [
    p('The three causes of a 401: **no** signature or a wrong one, a **clock** that is wrong by more than 30 seconds, or credentials from **another** client. For the fourth question: the time of the machine (`date -u`). Virtual machines waking up from sleep are frequent victims.'),
    p('A **403** is different: the signature is correct, but this client has no right to do this. Change the grants, not the file.'),
    p('Curious? The official Python library signs the same request and the lab accepts it: `pip install edgegrid-python`, then `EdgeGridAuth.from_edgerc(...)`.'),
  ] },

  h('m10-papi', 'A property through PAPI'),
  p('The API follows exactly the steps of Module 3. Its answers contain identifiers with a prefix: `ctr_` contract, `grp_` group, `prp_` property, `cpc_` CP code, `ehn_` edge hostname, `atv_` activation.'),
  table(['Step', 'Request'],
    ['List the properties', '`GET /papi/v1/properties?contractId=…&groupId=…`'],
    ['Create a version from the active one', '`POST /papi/v1/properties/{id}/versions`'],
    ['Read the rules', '`GET /papi/v1/properties/{id}/versions/{v}/rules`'],
    ['Save the rules', '`PUT /papi/v1/properties/{id}/versions/{v}/rules`'],
    ['Activate', '`POST /papi/v1/properties/{id}/activations`'],
    ['Follow the activation', '`GET /papi/v1/properties/{id}/activations/{atv}`']),
  doc('PUT /papi/v1/properties/prp_175780/versions/3/rules/?contractId=ctr_1-1TJZH5&groupId=grp_15225', null, 'The body is the rule tree, in the format of `property/v2.json`.'),
  h3('Two people, one version: the ETag'),
  p('When you read the rules, the API also gives an **ETag**: a fingerprint of the current content. Send it back when you save. If somebody changed the rules in the meantime, the API answers **412** instead of erasing their work.'),
  h3('Limits and errors'),
  ul('PAPI: 100 requests per minute and per account; beyond that, **429**.', 'Errors use a standard format: `type`, `title`, `detail`, `status`. Read `detail`: it often contains the solution.', 'A rule tree can be saved with *warnings*, but *errors* prevent the activation.'),

  h('m10-cli', 'The official CLI, without installing it'),
  p('The CLI is a launcher; each product is a package. The Docker image `akamai/shell` contains almost everything: CLI, packages, HTTPie, Terraform.'),
  { t: 'lab', id: 'ak-lab102', titre: 'Lab 10.2 — the official toolbox', durée: '10 min', objectif: 'explore the CLI without an account', étapes: [
    p('**1.** Open a terminal in the image. With an account, you would add `-v ~/.edgerc:/root/.edgerc:ro`.'),
    cmd('docker run -it --rm akamai/shell', 'About ten seconds after the download, you get a prompt.'),
    p('**2.** Inside the container, explore.'),
    { t: 'cmd', where: 'Inside the akamai/shell container', cmd: 'akamai --version\nakamai purge invalidate --help', out: 'akamai version 2.0.6\n\nUsage: \n   akamai purge invalidate [command options] [URL]... or [CP Code]... or [Cache Tag]...\n\nFlags: \n   --cpcode      Purge by CPCode\n   --tag         Purge by cache tag\n   --production  (default)\n   --staging' },
    p('**3.** With `akamai property-manager --help`, find the command that activates a version, and the one that shows the rule tree.'),
  ], solution: [
    p('`activate-version` (or `activate` for the latest one), and `show-ruletree`. Note `--production (default)` for the purge: without an option, you act on **production**.'),
  ] },
  doc('akamai purge --section purge invalidate --tag product-42\nakamai property-manager activate-version --property www.shop.example --network staging --propver 12\nakamai terraform export-property www.shop.example', null, 'Three commands you will use: purge a tag, activate a version, export a property to Terraform. Check the options with `--help` for your version of the packages.'),

  { t: 'exercise', titre: 'Exercise 10.3 — fix the call', énoncé: [
    ol('401 since this morning, only from one virtual machine', '403 on the purge of a new CP code', '412 when saving the rules', '429 during a big import', 'The secret was pushed to a public Git repository ten minutes ago'),
  ], solution: [
    ol('Clock: synchronise the time.', 'The client has no right on this CP code: extend the grant.', 'Somebody else modified the version: read again, merge, send with the new ETag.', 'Slow down: respect the waiting time, group the calls.', '**Revoke the credential now**, create a new one, then study the activity. Deleting the commit is not enough: robots read public repositories in seconds.'),
  ] },
  { t: 'errors', rows: [
    ['`Invalid timestamp`', 'Clock more than 30 seconds off.', 'NTP; `date -u`.'],
    ['`The signature does not match`', 'Truncated secret, wrong section, request changed by a proxy.', 'Copy the four values again; print the section used.'],
    ['`.edgerc` not found in the container', 'The file was not mounted.', '`-v ~/.edgerc:/root/.edgerc:ro`, or `--edgerc path`.'],
    ['The script works by hand, not in Jenkins', 'Another user, another home folder.', 'Give the path explicitly, with a "secret file" credential.'],
  ] },
  { t: 'recap', items: ['Four values in `.edgerc`; the secret never travels.', '401 = identity problem, 403 = missing right, 412 = somebody else changed it, 429 = too fast.', 'PAPI repeats the steps of Property Manager.', 'The image `akamai/shell` gives you all the tools.', 'One client per use, with minimal rights.'] },
  { t: 'quiz', id: 'ak-m10', questions: [
    q('What does an EdgeGrid request never contain?', ['The client token', 'The timestamp', 'The client secret', 'The signature'], 2, 'The secret is used to calculate, and stays on your machine.'),
    q('401 `Invalid timestamp`: first check?', ['The firewall', 'The clock of the machine', 'The CP code', 'The property version'], 1, 'The tolerance is 30 seconds.'),
    q('What is the ETag used for?', ['Speeding up the API', 'Not overwriting the work of a colleague', 'Encrypting', 'Counting requests'], 1, 'A different fingerprint gives a 412 error.'),
    q('Default network of `akamai purge invalidate`?', ['Staging', 'Production', 'Both', 'It asks'], 1, 'Its help says it: `--production (default)`.'),
    q('A purge credential for Jenkins should have…', ['All rights', 'Only the right to purge the useful CP codes', 'The rights of the administrator', 'No expiry'], 1, 'If it leaks, the damage stays limited.'),
  ] },
  { t: 'checklist', id: 'ak-m10', items: ['I can draw the EdgeGrid exchange', 'I provoked and explained a 401', 'I used the official CLI in Docker', 'My `.edgerc` files are not in Git'] },
]

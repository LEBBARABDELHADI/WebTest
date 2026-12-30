// Mini edge server for learning. It is NOT Akamai software: it is a small HTTP cache that executes a real
// Property Manager rule tree and answers with the debug headers an Akamai edge server uses.
import http from 'node:http'
import { readFileSync, watchFile, existsSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { randomBytes } from 'node:crypto'
import { evaluate, seconds } from './rules.js'
import { purgeApi } from './purge.js'
import { inspect } from './waf.js'
import { runHandler, loadWorkers } from './workers.js'

const { NAME = 'edge', NETWORK = 'production', PARENT = '', COUNTRY = 'FR', PORT = 8080, CONFIG = '/config' } = process.env
const cache = new Map() // each edge server has its OWN cache
const serial = 10000 + [...NAME].reduce((n, c) => n + c.charCodeAt(0), 0)
let property = null
const load = () => {
  try { property = JSON.parse(readFileSync(`${CONFIG}/${NETWORK}.json`, 'utf8')); console.log(`${NAME}: property "${property.propertyName}" v${property.propertyVersion} is active on ${NETWORK}`) }
  catch (e) { console.log(`${NAME}: no property active on ${NETWORK} (${e.code ?? e.message})`) }
}
load(); watchFile(`${CONFIG}/${NETWORK}.json`, { interval: 500 }, load)

const now = () => Date.now() / 1000
const newGrn = () => `0.${randomBytes(4).toString('hex')}.${Math.floor(now())}.${randomBytes(4).toString('hex')}`
const errorPage = (status, title, text, code, grn) => { const ref = grn.replace(/^0/, code); return { status, headers: { 'content-type': 'text/html', 'cache-control': 'max-age=0' }, body: Buffer.from(`<HTML><HEAD>\n<TITLE>${title}</TITLE>\n</HEAD><BODY>\n<H1>${title}</H1>\n${text}<P>\nReference #${ref}\n</BODY></HTML>\n`) } }
const age = t => (t >= 86400 && t % 86400 === 0 ? `${t / 86400}d` : t >= 3600 && t % 3600 === 0 ? `${t / 3600}h` : t >= 60 && t % 60 === 0 ? `${t / 60}m` : `${t}s`)

// ---------- cache key: host + path + the query parameters chosen by the property ----------
function cacheKey(r, b, host) {
  const o = b.cacheKeyQueryParams ?? { behavior: 'INCLUDE_ALL_PRESERVE_ORDER' }, all = [...r.query.entries()], named = (o.parameters ?? [])
  const inList = ([k]) => named.some(p => (o.exactMatch === false ? k.startsWith(p) : k === p))
  const kept = { INCLUDE_ALL_PRESERVE_ORDER: all, INCLUDE_ALL_ALPHABETIZE_ORDER: [...all].sort((a, c) => (a[0] < c[0] ? -1 : 1)), IGNORE_ALL: [], INCLUDE: all.filter(inList), IGNORE: all.filter(x => !inList(x)) }[o.behavior]
  let k = `${host}${r.path}${kept.length ? `?${kept.map(([n, v]) => `${n}=${v}`).join('&')}` : ''}`
  if (b.cacheId?.rule === 'INCLUDE_HEADERS') k += ` ${b.cacheId.elements.map(h => `${h.toLowerCase()}=${r.headers[h.toLowerCase()] ?? ''}`).join(' ')}`
  return k
}
// ---------- how long? The property decides; the origin only if the property says so ----------
function lifetime(b, res) {
  const c = b.caching ?? { behavior: 'MAX_AGE', ttl: '7d' }, cc = res.headers['cache-control'] ?? '', max = Number(/max-age=(\d+)/.exec(cc)?.[1] ?? NaN)
  if (c.behavior === 'NO_STORE' || c.behavior === 'BYPASS_CACHE') return -1
  if (/^CACHE_CONTROL/.test(c.behavior)) {
    if ((c.honorNoStore !== false && /no-store/.test(cc)) || (c.honorPrivate && /private/.test(cc))) return -1
    return Number.isNaN(max) ? seconds(c.defaultTtl) : max
  }
  return seconds(c.ttl)
}
const NEGATIVE = new Set([204, 305, 404, 405, 414, 501]), FAILURES = new Set([500, 502, 503, 504])
// The TTL of a response under the CURRENT rules (-1 = do not store). It is computed again at every request:
// a new property version therefore also applies to the objects that are already in the cache.
function ttlOf(b, x) {
  const ttl = lifetime(b, x)
  if (ttl < 0) return -1
  if (NEGATIVE.has(x.status) || FAILURES.has(x.status)) return b.cacheError?.enabled ? seconds(b.cacheError.ttl) : NEGATIVE.has(x.status) ? 10 : -1
  if ([302, 307].includes(x.status) && !b.cacheRedirect?.enabled) return -1
  if (x.headers.vary && !/^accept-encoding$/i.test(x.headers.vary) && !b.removeVary?.enabled) return -1 // Vary prevents caching
  return ttl
}

// ---------- going forward: to the parent (tiered distribution) or to the origin ----------
function forward(r, b, extra, up) {
  const o = b.origin, parent = PARENT && b.tieredDistribution?.enabled && !r.headers['x-mini-parent'] && up.cacheable
  const [host, port] = parent ? PARENT.split(':') : [o.hostname, o.httpPort ?? 80]
  const headers = { ...r.headers, host: o.forwardHostHeader === 'ORIGIN_HOSTNAME' ? o.hostname : r.host, via: `1.1 ${NAME}(MiniEdge/1.0)`, 'x-forwarded-for': r.ip, ...extra }
  for (const h of ['accept-encoding', 'connection', 'if-none-match', 'if-modified-since', 'pragma']) delete headers[h]
  if (o.enableTrueClientIp) headers[(o.trueClientIpHeader ?? 'True-Client-IP').toLowerCase()] ??= r.ip
  if (parent) { headers['x-mini-parent'] = '1'; headers.host = r.host; headers.pragma = 'akamai-x-cache-on' }
  if (up.old?.etag) headers['if-none-match'] = up.old.etag
  if (up.old?.lastModified) headers['if-modified-since'] = up.old.lastModified
  const wait = seconds(b.readTimeout?.value ?? '120s') * 1000
  return new Promise((ok, ko) => {
    const q = http.request({ host, port, path: r.url, method: r.method, headers, timeout: wait }, res => { const d = []; res.on('data', c => d.push(c)); res.on('end', () => ok({ status: res.statusCode, headers: res.headers, body: Buffer.concat(d), remote: parent ? res.headers['x-cache'] : null })) })
    q.on('timeout', () => q.destroy(Object.assign(new Error('timeout'), { timedOut: true }))); q.on('error', ko)
    q.end(r.body)
  })
}
async function serve(r, b, extra) {
  const host = b.origin.cacheKeyHostname === 'ORIGIN_HOSTNAME' ? b.origin.hostname : r.host, key = cacheKey(r, b, host), old = cache.get(key), c = b.caching ?? {}
  const cacheable = ['GET', 'HEAD'].includes(r.method) && !['NO_STORE', 'BYPASS_CACHE'].includes(c.behavior)
  const info = { key, ttl: null, cacheable: cacheable ? 'YES' : 'NO' }, ttl = old && cacheable ? ttlOf(b, old.res) : -1, valid = old && !old.invalid && now() < old.at + ttl
  if (cacheable && valid) {
    const p = b.prefreshCache, late = p?.enabled && now() > old.at + ttl * p.prefreshval / 100
    if (late && !old.refreshing) { old.refreshing = true; fetchAndStore(r, b, extra, key, old).catch(() => {}).finally(() => { old.refreshing = false }) }
    return { ...old.res, info: { ...info, ttl, age: Math.floor(now() - old.at) }, state: old.negative ? 'TCP_NEGATIVE_HIT' : old.memory++ ? 'TCP_MEM_HIT' : 'TCP_HIT' }
  }
  try {
    const x = await fetchAndStore(r, b, extra, key, cacheable ? old : null)
    return { ...x.res, info: { ...info, ttl: x.ttl > 0 ? x.ttl : null, cacheable: x.ttl >= 0 && cacheable ? 'YES' : 'NO', remote: x.remote }, state: x.stale ? 'TCP_REFRESH_FAIL_HIT' : !old || !cacheable ? 'TCP_MISS' : x.same ? 'TCP_REFRESH_HIT' : 'TCP_REFRESH_MISS' }
  } catch (e) {
    // the origin cannot be reached: a stale copy is better than an error, if the property allows it
    if (cacheable && old && c.mustRevalidate !== true) return { ...old.res, info: { ...info, ttl }, state: 'TCP_REFRESH_FAIL_HIT' }
    return { ...errorPage(e.timedOut ? 504 : 503, e.timedOut ? 'Gateway Timeout - In read' : 'Service Unavailable', e.timedOut ? 'The proxy server did not receive a timely response from the upstream server.' : 'The server is temporarily unable to service your request. Please try again later.', e.timedOut ? '1' : '30', r.grn), info, state: 'TCP_MISS', timedOut: e.timedOut }
  }
}
async function fetchAndStore(r, b, extra, key, old) {
  const c = b.caching ?? {}, cacheable = !['NO_STORE', 'BYPASS_CACHE'].includes(c.behavior) && ['GET', 'HEAD'].includes(r.method)
  const x = await forward(r, b, extra, { old, cacheable })
  if (x.status === 304 && old) { old.at = now(); old.invalid = false; return { res: old.res, ttl: ttlOf(b, old.res), same: true, remote: x.remote } }
  if (FAILURES.has(x.status) && old && b.cacheError?.preserveStale !== false && c.mustRevalidate !== true) return { res: old.res, ttl: ttlOf(b, old.res), stale: true }
  for (const h of ['transfer-encoding', 'connection', 'keep-alive', 'x-cache']) delete x.headers[h]
  const ttl = cacheable ? ttlOf(b, x) : -1
  if (b.removeVary?.enabled && !/^accept-encoding$/i.test(x.headers.vary ?? '')) delete x.headers.vary
  const res = { status: x.status, headers: x.headers, body: x.body }
  if (ttl >= 0) cache.set(key, { res, at: now(), etag: x.headers.etag, lastModified: x.headers['last-modified'], tags: (x.headers['edge-cache-tag'] ?? '').split(',').map(t => t.trim()).filter(Boolean), url: `http://${r.host}${r.path}`, cp: b.cpCode?.value?.id, negative: x.status >= 400, memory: 0, invalid: false })
  else if (c.behavior === 'NO_STORE') cache.delete(key)
  return { res, ttl, remote: x.remote }
}

// ---------- one request ----------
async function handle(req, res) {
  const u = new URL(req.url, 'http://edge'), chunks = []; for await (const d of req) chunks.push(d)
  if (u.pathname.startsWith('/ccu/v3/')) return purgeApi(req, res, Buffer.concat(chunks), cache, NETWORK, NAME)
  const r = { method: req.method, url: req.url, path: decodeURIComponent(u.pathname), query: u.searchParams, headers: { ...req.headers }, host: (req.headers.host ?? '').split(':')[0], scheme: 'http', ip: req.headers['x-lab-client-ip'] ?? req.socket.remoteAddress.replace('::ffff:', ''), country: req.headers['x-lab-country'] ?? COUNTRY, body: Buffer.concat(chunks), grn: newGrn() }
  const t0 = performance.now(), pragma = `${req.headers.pragma ?? ''}`; let e = null, waf = { denied: false, events: [] }
  const debug = {}, extra = {}
  if (!property) return finish({ ...errorPage(400, 'Invalid URL', 'The requested URL "&#91;no&#32;URL&#93;", is invalid.', '9', r.grn), info: {}, state: 'NONE' })
  if (!property.hostnames.includes(r.host)) return finish({ ...errorPage(400, 'Invalid URL', `No property is active for the hostname "${r.host}".`, '9', r.grn), info: {}, state: 'NONE' })
  e = evaluate(property.rules, r)
  // the firewall comes first: a denied request never reaches the cache or the origin
  waf = inspect(r, NAME)
  if (waf.denied) { const x = errorPage(403, 'Access Denied', `You don't have permission to access "http://${r.host}${r.path.replace(/[<>&]/g, '')}" on this server.`, '18', r.grn); return finish({ ...x, info: {}, state: 'NONE' }) }
  if (e.behaviors.denyAccess?.enabled !== false && e.behaviors.denyAccess) return finish({ ...errorPage(403, 'Access Denied', 'You don\'t have permission to access this resource.', '18', r.grn), info: {}, state: 'NONE' })
  const worker = e.behaviors.edgeWorker?.enabled ? e.behaviors.edgeWorker.edgeWorkerId : null
  if (worker) { const w = await runHandler(worker, 'onClientRequest', r, null, debug); if (w?.response) return finish({ ...w.response, info: {}, state: 'NONE' }); if (w?.changed) e = evaluate(property.rules, r) }
  const rd = e.behaviors.redirect
  if (rd) { const to = `${rd.destinationProtocol === 'HTTPS' ? 'https' : rd.destinationProtocol === 'HTTP' ? 'http' : r.scheme}://${rd.destinationHostname === 'OTHER' ? rd.destinationHostnameOther : r.host}${rd.destinationPath === 'OTHER' ? rd.destinationPathOther : r.path}${rd.queryString === 'APPEND' ? u.search : ''}`; return finish({ status: rd.responseCode ?? 302, headers: { location: to, 'content-length': '0' }, body: Buffer.alloc(0), info: {}, state: 'NONE' }) }
  for (const h of e.headers.filter(h => /^modify(Incoming|Outgoing)RequestHeader$/.test(h.name)).map(h => h.options)) { const n = (h.customHeaderName ?? h.standardAddHeaderName ?? '').toLowerCase(); if (h.action === 'DELETE') delete r.headers[n]; else extra[n] = h.headerValue ?? h.newHeaderValue }
  const x = await serve(r, e.behaviors, extra)
  if (x.status >= 400) e = evaluate(property.rules, { ...r, status: x.status, timedOut: x.timedOut }) // response-side criteria
  if (worker) await runHandler(worker, 'onClientResponse', r, x, debug)
  return finish(x)

  function finish(x) {
    const h = { ...x.headers }, b = e?.behaviors ?? {}, forParent = req.headers['x-mini-parent']
    for (const m of (e?.headers ?? []).filter(m => m.name === 'modifyOutgoingResponseHeader').map(m => m.options)) { const n = (m.customHeaderName ?? { STRICT_TRANSPORT_SECURITY: 'strict-transport-security', CACHE_CONTROL: 'cache-control' }[m.standardModifyHeaderName ?? m.standardAddHeaderName ?? m.standardDeleteHeaderName] ?? '').toLowerCase(); if (!forParent) { if (m.action === 'DELETE') delete h[n]; else h[n] = m.headerValue ?? m.newHeaderValue } }
    // downstream: what the browser may keep. By default the smaller of the time left at the edge and the origin's value
    const d = b.downstreamCache, left = x.info.ttl == null ? null : Math.max(0, x.info.ttl - (x.info.age ?? 0))
    if (!forParent && x.status === 200) {
      if (d?.behavior === 'BUST' || (left == null && !d)) h['cache-control'] = 'max-age=0, no-cache, no-store'
      else if (d?.behavior === 'ALLOW' && d.ttl) h['cache-control'] = `max-age=${seconds(d.ttl)}`
      else if (!d && left != null) h['cache-control'] = `max-age=${Math.min(left, Number(/max-age=(\d+)/.exec(h['cache-control'] ?? '')?.[1] ?? left))}`
    }
    // the client (or a child edge server) already holds this version: 304, without the body
    if (x.status === 200 && ((h.etag && req.headers['if-none-match'] === h.etag) || (!req.headers['if-none-match'] && h['last-modified'] && req.headers['if-modified-since'] === h['last-modified']))) { x = { ...x, status: 304, body: Buffer.alloc(0), state: !forParent && /^TCP_(MEM_)?HIT$/.test(x.state) ? 'TCP_IMS_HIT' : x.state } }
    let body = x.body
    if (!forParent) delete h['edge-cache-tag']
    if (!forParent && b.gzipResponse?.behavior === 'ALWAYS' && /gzip/.test(req.headers['accept-encoding'] ?? '') && body.length > 860) { body = gzipSync(body); h['content-encoding'] = 'gzip'; h.vary = 'Accept-Encoding' }
    h['content-length'] = body.length; h['akamai-grn'] = r.grn
    if (pragma.includes('akamai-x-cache-on') && x.state !== 'NONE') h['x-cache'] = `${x.state} from ${NAME} (MiniEdge/1.0) (-)`
    if (pragma.includes('akamai-x-cache-remote-on') && x.info.remote) h['x-cache-remote'] = x.info.remote
    if (pragma.includes('akamai-x-check-cacheable') && x.info.cacheable) h['x-check-cacheable'] = x.info.cacheable
    if (pragma.includes('akamai-x-get-cache-key') && x.info.key) h['x-cache-key'] = `/L/${serial}/${b.cpCode?.value?.id ?? 0}/${x.info.ttl == null ? '000' : age(x.info.ttl)}/${x.info.key}`
    if (pragma.includes('akamai-x-get-true-cache-key') && x.info.key) h['x-true-cache-key'] = `/L/${x.info.key}`
    if (pragma.includes('akamai-x-get-cache-tags') && x.headers['edge-cache-tag']) h['edge-cache-tag'] = x.headers['edge-cache-tag']
    if (pragma.includes('akamai-x-ew-debug')) Object.assign(h, debug)
    if (pragma.includes('x-lab-rules')) h['x-lab-rules'] = (e?.path ?? []).join(' > ')
    res.writeHead(x.status, h); res.end(r.method === 'HEAD' ? '' : body)
    console.log(JSON.stringify({ time: new Date().toISOString(), edge: NAME, cliIP: r.ip, reqMethod: r.method, reqHost: r.host, reqPath: r.path, queryStr: u.search.slice(1), statusCode: x.status, cacheStatus: /HIT/.test(x.state) ? 1 : 0, cache: x.state, bytes: body.length, turnAroundTimeMSec: Math.round(performance.now() - t0), cp: b.cpCode?.value?.id, reqId: r.grn, ...(waf.events.length ? { securityRules: waf.events } : {}) }))
  }
}
await loadWorkers()
http.createServer((q, s) => handle(q, s).catch(e => { console.error(e); s.writeHead(500); s.end(`mini edge error: ${e.message}\n`) })).listen(PORT, () => console.log(`${NAME} (${NETWORK}) listening on :${PORT}${PARENT ? `, parent ${PARENT}` : ''}${existsSync(`${CONFIG}/${NETWORK}.json`) ? '' : ' — activate a property first'}`))

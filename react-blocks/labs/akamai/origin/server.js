// The origin: a tiny online shop. It knows nothing about the CDN, except the headers it sends.
import http from 'node:http'
import { createHash } from 'node:crypto'

const started = new Date(Date.now() - 86400000).toUTCString() // Last-Modified of the static files
const state = { hits: 0, byPath: {}, fail: false, slow: 0, price: 49, frozen: false }
let priceChanged = started // Last-Modified of the product pages
const css = 'body{font-family:sans-serif;color:#123}\n'.repeat(200)
const logo = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg>'

function answer(req, url) {
  const p = url.pathname
  if (p === '/') return { type: 'text/html', body: `<h1>Shop</h1><p>Generated at ${new Date().toISOString()}</p>\n`, headers: { 'Cache-Control': 'max-age=60', 'Edge-Cache-Tag': 'home' } }
  if (p.startsWith('/product/')) {
    const id = p.split('/')[2]
    if (!/^\d+$/.test(id)) return { status: 404, type: 'text/plain', body: 'No such product\n' }
    return { type: 'text/html', body: `<h1>Product ${id}</h1><p>Price: ${state.price} EUR</p>\n`, headers: { 'Cache-Control': 'max-age=60', 'Edge-Cache-Tag': `product,product-${id}`, 'Last-Modified': priceChanged } }
  }
  if (p === '/static/app.css') return { type: 'text/css', body: css, etag: true }
  if (p === '/static/logo.svg') return { type: 'image/svg+xml', body: logo, etag: true }
  if (p === '/search') return { type: 'text/html', body: `<h1>Results for "${(url.searchParams.get('q') ?? '').replace(/[<>&]/g, '')}"</h1>\n`, headers: { 'Cache-Control': 'max-age=10' } }
  if (p === '/account') return { type: 'text/html', body: `<h1>Hello ${/user=(\w+)/.exec(req.headers.cookie ?? '')?.[1] ?? 'guest'}</h1>\n`, headers: { 'Cache-Control': 'private, no-store', 'Set-Cookie': `sid=${Math.random().toString(36).slice(2)}; Path=/; HttpOnly` } }
  if (p === '/api/time') return { type: 'application/json', body: JSON.stringify({ now: Date.now(), via: req.headers.via ?? null, clientIp: req.headers['true-client-ip'] ?? null }) + '\n', headers: { 'Cache-Control': 'no-store' } }
  if (p === '/legacy') return { type: 'text/html', body: '<h1>Old page</h1>\n', headers: { Vary: 'User-Agent', 'Cache-Control': 'max-age=60' } }
  return { status: 404, type: 'text/plain', body: 'Not found\n' }
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://origin')
  // Control panel of the lab: http://localhost:3000/__lab?fail=1&slow=3000&price=39&frozen=1&reset=1
  if (url.pathname === '/__lab') {
    const q = url.searchParams
    if (q.has('fail')) state.fail = q.get('fail') === '1'
    if (q.has('slow')) state.slow = Number(q.get('slow'))
    if (q.has('frozen')) state.frozen = q.get('frozen') === '1' // a badly written origin: the date does not follow the content
    if (q.has('price')) { state.price = Number(q.get('price')); if (!state.frozen) priceChanged = new Date().toUTCString() }
    if (q.has('reset')) { state.hits = 0; state.byPath = {} }
    res.setHeader('Content-Type', 'application/json'); return res.end(JSON.stringify(state) + '\n')
  }
  state.hits++; state.byPath[url.pathname] = (state.byPath[url.pathname] ?? 0) + 1
  if (state.slow) await new Promise(r => setTimeout(r, state.slow))
  if (state.fail) { res.writeHead(503, { 'Content-Type': 'text/plain' }); console.log(`${req.method} ${req.url} 503`); return res.end('Origin is down\n') }
  const a = answer(req, url), h = { 'Content-Type': a.type, ...a.headers }
  if (a.etag) h['Last-Modified'] = started
  if (a.etag) h.ETag = `"${createHash('md5').update(a.body).digest('hex').slice(0, 12)}"`
  // conditional request: "do you have something newer than this?" -> 304 means "no, keep your copy"
  const fresh = (a.status ?? 200) === 200 && h['Last-Modified'] && !/no-store/.test(h['Cache-Control'] ?? '') && (req.headers['if-none-match'] ? req.headers['if-none-match'] === h.ETag : req.headers['if-modified-since'] === h['Last-Modified'])
  const status = fresh ? 304 : a.status ?? 200
  if (!fresh) h['Content-Length'] = Buffer.byteLength(a.body)
  console.log(`${req.method} ${req.url} ${status} via=${req.headers.via ?? '-'}`)
  res.writeHead(status, h); res.end(fresh || req.method === 'HEAD' ? '' : a.body)
}).listen(3000, () => console.log('origin listening on :3000'))

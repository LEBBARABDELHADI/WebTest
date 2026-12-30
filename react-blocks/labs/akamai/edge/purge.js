// The Fast Purge API v3, as documented by Akamai: POST /ccu/v3/{invalidate|delete}/{url|cpcode|tag}/{network}
// Every request must carry a valid EdgeGrid signature (see edgegrid.js).
import http from 'node:http'
import { randomBytes } from 'node:crypto'
import { verify } from './edgegrid.js'

const send = (res, status, o) => { res.writeHead(status, { 'Content-Type': status < 300 ? 'application/json' : 'application/problem+json' }); res.end(JSON.stringify(o, null, 2) + '\n') }
export function purge(cache, method, type, objects) {
  let n = 0
  for (const [key, x] of cache) {
    const hit = type === 'url' ? objects.some(u => u.replace(/^https?:\/\//, '').replace(/^([^/:]+):\d+/, '$1') === key.split(' ')[0]) : type === 'cpcode' ? objects.map(Number).includes(x.cp) : objects.some(t => x.tags.includes(t))
    if (!hit) continue
    n++; if (method === 'delete') cache.delete(key); else x.invalid = true
  }
  return n
}
export async function purgeApi(req, res, body, cache, network, name) {
  const [, , , method, type, target = 'production'] = new URL(req.url, 'http://x').pathname.split('/')
  if (!req.headers['x-mini-relay']) {
    const bad = verify(req, body); if (bad) return send(res, 401, { type: 'https://problems.luna.akamaiapis.net/-/pep-authn/deny', title: 'Not authorized', status: 401, detail: bad })
    if (!['invalidate', 'delete'].includes(method) || !['url', 'cpcode', 'tag'].includes(type)) return send(res, 404, { title: 'Not Found', status: 404 })
    if (body.length > 50000) return send(res, 413, { title: 'Request Entity Too Large', status: 413, detail: 'The request body must not exceed 50000 bytes.' })
  }
  let objects; try { objects = JSON.parse(body).objects } catch { /* handled below */ }
  if (!Array.isArray(objects) || !objects.length) return send(res, 400, { title: 'Bad Request', status: 400, detail: 'Expected {"objects": [...]}' })
  if (target === network) console.log(`${name}: ${method} by ${type} [${objects.join(', ')}] -> ${purge(cache, method, type, objects)} object(s)`)
  // a purge goes to EVERY edge server, whether it holds the object or not
  if (!req.headers['x-mini-relay']) await Promise.all((process.env.PEERS ?? '').split(',').filter(Boolean).map(p => new Promise(ok => { const [h, port] = p.split(':'), q = http.request({ host: h, port, method: 'POST', path: req.url, headers: { 'x-mini-relay': '1', 'content-length': body.length } }, r => { r.resume(); r.on('end', ok) }); q.on('error', ok); q.end(body) })))
  const id = `lab-${randomBytes(12).toString('base64url')}`
  send(res, 201, { httpStatus: 201, detail: 'Request accepted', supportId: id, purgeId: id, estimatedSeconds: 5 })
}

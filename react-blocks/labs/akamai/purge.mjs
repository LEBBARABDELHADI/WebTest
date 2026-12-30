// Usage: node purge.mjs <invalidate|delete> <url|cpcode|tag> <staging|production> <object> [more objects]
// Signs the request with EdgeGrid, exactly like a real API client, and calls the Fast Purge API of the lab.
import { randomUUID } from 'node:crypto'
import { edgerc, signature } from './edge/edgegrid.js'
const [method, type, network, ...objects] = process.argv.slice(2)
if (!objects.length) { console.error('Usage: node purge.mjs <invalidate|delete> <url|cpcode|tag> <staging|production> <object>...'); process.exit(2) }
const c = edgerc(process.env.EDGERC ?? 'config/edgerc'), path = `/ccu/v3/${method}/${type}/${network}`, host = network === 'staging' ? 'localhost:8090' : c.host
const body = JSON.stringify({ objects: type === 'cpcode' ? objects.map(Number) : objects })
const timestamp = new Date().toISOString().replace(/[-]/g, '').replace(/\.\d+Z$/, '+0000')
const header = `EG1-HMAC-SHA256 client_token=${c.client_token};access_token=${c.access_token};timestamp=${timestamp};nonce=${randomUUID()};`
const auth = header + 'signature=' + signature({ method: 'POST', scheme: 'http', host, path, body: Buffer.from(body), header, timestamp, secret: c.client_secret })
if (process.env.VERBOSE) console.log(`POST http://${host}${path}\nAuthorization: ${auth}\n${body}\n`)
const r = await fetch(`http://${host}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: auth }, body })
console.log(r.status, await r.text()); process.exit(r.ok ? 0 : 1)

// EdgeGrid (EG1-HMAC-SHA256): how Akamai APIs recognise a client. The secret never travels; only a signature does.
import { createHmac, createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
const hmac = (key, data) => createHmac('sha256', key).update(data).digest('base64')

export function signature({ method, scheme, host, path, body, header, timestamp, secret, maxBody = 131072 }) {
  const contentHash = method === 'POST' && body?.length ? createHash('sha256').update(body.subarray(0, maxBody)).digest('base64') : ''
  const dataToSign = [method.toUpperCase(), scheme, host, path, '', contentHash, header].join('\t')
  return hmac(hmac(secret, timestamp), dataToSign) // 1. a key for this second   2. the signature with that key
}
export const edgerc = (file, section = 'default') => { const o = {}; let s = ''; for (const l of readFileSync(file, 'utf8').split('\n')) { const t = /^\[(.+)\]$/.exec(l.trim()), kv = /^([a-z_-]+)\s*=\s*(.+)$/.exec(l.trim()); if (t) s = t[1]; else if (kv && s === section) o[kv[1]] = kv[2] } return o }

// Returns null when the request is authentic, otherwise the reason of the refusal.
export function verify(req, body) {
  const a = req.headers.authorization ?? '', c = edgerc(process.env.EDGERC ?? '/config/edgerc'), f = Object.fromEntries([...a.matchAll(/([a-z_]+)=([^;]+);/g)].map(m => [m[1], m[2]]))
  if (!a.startsWith('EG1-HMAC-SHA256 ')) return 'Missing or unsupported Authorization header'
  if (f.client_token !== c.client_token || f.access_token !== c.access_token) return 'The client does not have the grant needed for the request'
  const t = Date.parse(f.timestamp.replace(/^(\d{4})(\d\d)(\d\d)T/, '$1-$2-$3T').replace(/\+0000$/, 'Z'))
  if (Math.abs(Date.now() - t) > 30000) return 'Invalid timestamp'
  const header = a.slice(0, a.indexOf('signature=')), good = signature({ method: req.method, scheme: 'http', host: req.headers.host, path: req.url, body, header, timestamp: f.timestamp, secret: c.client_secret })
  return a.slice(a.indexOf('signature=') + 10) === good ? null : 'The signature does not match'
}

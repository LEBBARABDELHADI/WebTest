// Contract of the property: what must be cached, what must never be, on the network of your choice.
//   npm run test:staging        npm run test:production
import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'

const PORT = process.env.NETWORK === 'production' ? 8080 : 8090
const ask = (path, headers = {}) => new Promise((ok, ko) => http.get({ host: '127.0.0.1', port: PORT, path, headers: { Host: 'www.shop.lab', Pragma: 'akamai-x-cache-on, akamai-x-check-cacheable, akamai-x-get-cache-key', ...headers } }, r => { let body = ''; r.on('data', d => { body += d }); r.on('end', () => ok({ status: r.statusCode, h: r.headers, body, ttl: r.headers['x-cache-key']?.split('/')[4] })) }).on('error', ko))

test('static files are cached for 7 days', async () => {
  const r = await ask('/static/app.css'); assert.equal(r.status, 200); assert.equal(r.ttl, '7d')
})
test('product pages follow the origin (1 minute)', async () => {
  const r = await ask('/product/42'); assert.equal(r.ttl, '1m')
})
test('tracking parameters do not create copies', async () => {
  const [a, b] = [await ask('/search?q=hat&utm_source=mail'), await ask('/search?q=hat&utm_source=ads')]
  assert.equal(a.h['x-cache-key'], b.h['x-cache-key'])
})
test('PRIVATE pages are never cached', async () => {
  for (const path of ['/account', '/api/time']) { const r = await ask(path); assert.equal(r.h['x-check-cacheable'], 'NO', `${path} is cacheable!`) }
})
test('a customer never sees the account of another one', async () => {
  await ask('/account', { Cookie: 'user=ana' }); assert.match((await ask('/account', { Cookie: 'user=bob' })).body, /bob/)
})
test('old addresses are redirected at the edge', async () => {
  const r = await ask('/shop/old'); assert.equal(r.status, 301); assert.equal(r.h.location, 'http://www.shop.lab/')
})

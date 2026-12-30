// Unit tests of the EdgeWorker, without any network:  npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import { onClientRequest, onClientResponse } from './main.js'

const fakeRequest = (path, country = 'FR') => {
  const calls = []
  return { path, userLocation: { country }, respondWith: (...a) => calls.push(['respondWith', ...a]), route: o => calls.push(['route', o]), calls }
}

test('/geo is answered at the edge, with the country of the visitor', () => {
  const r = fakeRequest('/geo', 'JP'); onClientRequest(r)
  assert.deepEqual(r.calls, [['respondWith', 200, { 'Content-Type': ['application/json'] }, '{"country":"JP"}']])
})
test('/today is served from the product page, without a redirect', () => {
  const r = fakeRequest('/today'); onClientRequest(r)
  assert.deepEqual(r.calls, [['route', { path: '/product/42' }]])
})
test('other pages are left alone', () => {
  const r = fakeRequest('/account'); onClientRequest(r); assert.deepEqual(r.calls, [])
})
test('the country is unknown? The code must not crash', () => {
  const r = fakeRequest('/geo', undefined), h = {}; r.userLocation = {}
  onClientRequest(r); onClientResponse(r, { setHeader: (n, v) => { h[n] = v } })
  assert.equal(r.calls[0][3], '{"country":"unknown"}'); assert.deepEqual(h, { 'X-Country': 'unknown' })
})

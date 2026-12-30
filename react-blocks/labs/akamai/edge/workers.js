// Runs an EdgeWorkers bundle (main.js + bundle.json) with the parts of the request and response objects used in the course.
import { readFileSync, watchFile } from 'node:fs'
import { pathToFileURL } from 'node:url'
const DIR = process.env.EDGEWORKERS ?? '/edgeworkers'
const LIMIT = 20 // ms of CPU per event handler: the Dynamic Compute tier
const workers = {}
export async function loadWorkers() {
  let list; try { list = JSON.parse(readFileSync(`${DIR}/activated.json`, 'utf8')) } catch { return }
  for (const [id, dir] of Object.entries(list)) {
    const load = async () => { try { workers[id] = { code: await import(`${pathToFileURL(`${DIR}/${dir}/main.js`)}?v=${Date.now()}`), version: JSON.parse(readFileSync(`${DIR}/${dir}/bundle.json`, 'utf8'))['edgeworker-version'] }; console.log(`EdgeWorker ${id} v${workers[id].version} loaded`) } catch (e) { workers[id] = { error: e.message }; console.log(`EdgeWorker ${id} failed to load: ${e.message}`) } }
    await load(); watchFile(`${DIR}/${dir}/main.js`, { interval: 500 }, load)
  }
}
export async function runHandler(id, event, r, x, debug) {
  const w = workers[id], out = {}, info = s => { debug[`x-akamai-edgeworker-${event.toLowerCase()}-info`] = `ew=${id} v${w?.version ?? '?'}; status=${s}` }
  if (!w || w.error) { info('InitError'); return }
  if (typeof w.code[event] !== 'function') return
  const read = h => n => { const v = h[n.toLowerCase()]; return v == null ? null : [].concat(v) }
  const request = {
    host: r.host, method: r.method, path: r.path, url: r.url, scheme: r.scheme, query: r.query.toString(), userLocation: { country: r.country },
    getHeader: read(r.headers), setHeader: (n, v) => { r.headers[n.toLowerCase()] = String(v); out.changed = true }, addHeader: (n, v) => { r.headers[n.toLowerCase()] = String(v); out.changed = true }, removeHeader: n => { delete r.headers[n.toLowerCase()]; out.changed = true },
    route: o => { if (o.path) r.path = o.path; if (o.query != null) r.query = new URLSearchParams(o.query); r.url = r.path + (r.query.toString() ? `?${r.query}` : ''); out.changed = true },
    respondWith: (status, headers, body) => { out.response = { status, headers: Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])), body: Buffer.from(body ?? '') } },
  }
  const response = x && { status: x.status, getHeader: read(x.headers), setHeader: (n, v) => { x.headers = { ...x.headers, [n.toLowerCase()]: v } }, addHeader: (n, v) => { x.headers = { ...x.headers, [n.toLowerCase()]: [].concat(x.headers[n.toLowerCase()] ?? [], v) } }, removeHeader: n => { const { [n.toLowerCase()]: _gone, ...rest } = x.headers; void _gone; x.headers = rest } }
  const cpu = process.cpuUsage()
  try { await w.code[event](request, response) } catch (e) { console.log(`EdgeWorker ${id} ${event}: ${e.message}`); info('ExecutionError'); return }
  const ms = (process.cpuUsage(cpu).user) / 1000
  info(ms > LIMIT ? `CPUTimeout (${ms.toFixed(1)} ms > ${LIMIT} ms)` : 'Success')
  return out
}

// A tiny "security configuration": network lists, a rate policy and a few attack groups, each in alert or deny mode.
// Real App & API Protector protections are far richer; the way you tune them (alert, study, exception, deny) is the same.
import { readFileSync, watchFile } from 'node:fs'
const FILE = `${process.env.CONFIG ?? '/config'}/security.json`
let policy = null
const load = () => { try { policy = JSON.parse(readFileSync(FILE, 'utf8')) } catch { policy = null } }
load(); watchFile(FILE, { interval: 500 }, load)

const GROUPS = {
  SQL: { name: 'SQL Injection', re: /('|%27)\s*(or|and)\s+['"\d]|union\s+(all\s+)?select|;\s*drop\s+table/i },
  XSS: { name: 'Cross Site Scripting', re: /<script|javascript:|onerror\s*=/i },
  LFI: { name: 'Local File Inclusion', re: /\.\.\/|\/etc\/passwd/i },
  CMD: { name: 'Command Injection', re: /[;|`]\s*(cat|ls|wget|curl|bash)\b/i },
  WAT: { name: 'Web Attack Tool', re: /sqlmap|nikto|nessus/i },
}
const seen = new Map() // client IP -> times of its requests
export function inspect(r, edge) {
  const events = []
  if (!policy) return { denied: false, events }
  const note = (rule, action, detail) => { events.push({ policy: policy.policyId, rule, action, detail }); return action === 'deny' }
  let denied = false
  const l = policy.ipGeo ?? {}
  if (l.allowIPs?.includes(r.ip)) return { denied, events }
  if (l.blockIPs?.includes(r.ip) || l.blockCountries?.includes(r.country)) denied = note('IPBLOCK', l.action ?? 'deny', `${r.ip} ${r.country}`) || denied
  const p = policy.ratePolicy
  if (p && (!p.path || r.path.startsWith(p.path))) {
    const t = Date.now(), w = (seen.get(r.ip) ?? []).filter(x => t - x < 120000); w.push(t); seen.set(r.ip, w)
    const burst = w.filter(x => t - x < 5000).length / 5, average = w.length / 120
    if (burst > p.burstThreshold || average > p.averageThreshold) denied = note(p.name, p.action, `burst ${burst.toFixed(1)}/s, average ${average.toFixed(1)}/s`) || denied
  }
  const text = [r.path, ...[...r.query.values()], r.headers['user-agent'] ?? '', r.body?.toString('utf8', 0, 16384) ?? ''].join('\n')
  for (const [id, g] of Object.entries(GROUPS)) {
    const s = policy.attackGroups?.[id]; if (!s || s.action === 'none' || !g.re.test(text)) continue
    if (s.exceptions?.some(e => (!e.path || r.path === e.path) && (!e.parameter || g.re.test(r.query.get(e.parameter) ?? '')))) continue
    denied = note(id, s.action, g.name) || denied
  }
  if (events.length) console.log(`${edge}: security event ${JSON.stringify(events)}`)
  return { denied, events }
}

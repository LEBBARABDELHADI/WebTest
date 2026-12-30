// Reads a REAL Property Manager rule tree (the JSON of PAPI and Terraform) and answers one question:
// "for this request, which behaviors apply?" Rules run top to bottom; a child runs only if its parent
// matched; when the same behavior appears twice, the LAST one wins (header changes add up instead).
const ADDITIVE = new Set(['modifyOutgoingResponseHeader', 'modifyIncomingRequestHeader', 'modifyOutgoingRequestHeader', 'cacheTag'])
const wildcard = p => new RegExp(`^${p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.')}$`, 'i')
const oneOf = (op, found) => (/NOT/.test(op) ? !found : found)

const CRITERIA = {
  path: (o, r) => oneOf(o.matchOperator, o.values.some(v => wildcard(v).test(r.path))),
  fileExtension: (o, r) => oneOf(o.matchOperator, o.values.includes(r.path.split('/').pop().split('.').slice(1).pop()?.toLowerCase() ?? 'EMPTY_STRING')),
  filename: (o, r) => oneOf(o.matchOperator, o.values.some(v => wildcard(v).test(r.path.split('/').pop()))),
  hostname: (o, r) => oneOf(o.matchOperator, o.values.some(v => wildcard(v).test(r.host))),
  requestMethod: (o, r) => oneOf(o.matchOperator, r.method === o.value),
  requestProtocol: (o, r) => r.scheme === o.value.toLowerCase(),
  requestHeader: (o, r) => { const v = r.headers[o.headerName.toLowerCase()]; return o.matchOperator === 'EXISTS' ? v != null : o.matchOperator === 'DOES_NOT_EXIST' ? v == null : oneOf(o.matchOperator, v != null && o.values.some(x => wildcard(x).test(v))) },
  requestCookie: (o, r) => { const v = new RegExp(`(?:^|; )${o.cookieName}=([^;]*)`).exec(r.headers.cookie ?? '')?.[1]; return o.matchOperator === 'EXISTS' ? v != null : o.matchOperator === 'DOES_NOT_EXIST' ? v == null : oneOf(o.matchOperator, v === o.value) },
  queryStringParameter: (o, r) => { const v = r.query.get(o.parameterName); return o.matchOperator === 'EXISTS' ? v != null : o.matchOperator === 'DOES_NOT_EXIST' ? v == null : oneOf(o.matchOperator, v != null && o.values.some(x => wildcard(x).test(v))) },
  userLocation: (o, r) => oneOf(o.matchOperator, (o.countryValues ?? []).includes(r.country)),
  clientIp: (o, r) => oneOf(o.matchOperator, o.values.includes(r.ip)),
  // response side: known only once the origin has answered
  matchResponseCode: (o, r) => r.status != null && oneOf(o.matchOperator, o.matchOperator.includes('BETWEEN') ? r.status >= o.lowerBound && r.status <= o.upperBound : o.values.map(Number).includes(r.status)),
  originTimeout: (o, r) => r.timedOut === true,
}

export function evaluate(rule, request, out = { behaviors: {}, headers: [], path: [] }) {
  const all = rule.criteriaMustSatisfy !== 'any', tests = (rule.criteria ?? []).map(c => {
    if (!CRITERIA[c.name]) throw new Error(`Criterion "${c.name}" is not supported by the mini edge`)
    return CRITERIA[c.name](c.options, request)
  })
  if (tests.length && !(all ? tests.every(Boolean) : tests.some(Boolean))) return out
  out.path.push(rule.name)
  for (const b of rule.behaviors ?? []) {
    if (ADDITIVE.has(b.name)) out.headers.push(b)
    else out.behaviors[b.name] = b.options
  }
  for (const child of rule.children ?? []) evaluate(child, request, out)
  return out
}
// 1s 5m 6h 7d -> seconds
export const seconds = t => { const m = /^(\d+)([smhd])$/.exec(t ?? ''); return m ? m[1] * { s: 1, m: 60, h: 3600, d: 86400 }[m[2]] : 0 }

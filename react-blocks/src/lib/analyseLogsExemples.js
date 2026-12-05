// Exemples de logs générés de façon déterministe (toujours les mêmes) pour l'outil 🧠 Analyse de logs.
// Aucune donnée réelle : noms d'hôtes, adresses et identifiants sont inventés.

function aléa(graine) { let s = graine >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) }
const z = (n, l = 2) => String(n).padStart(l, '0')
const iso = t => { const d = new Date(t); return `${d.getUTCFullYear()}-${z(d.getUTCMonth() + 1)}-${z(d.getUTCDate())}T${z(d.getUTCHours())}:${z(d.getUTCMinutes())}:${z(d.getUTCSeconds())}.${z(d.getUTCMilliseconds(), 3)}Z` }
const hexa = (r, n) => Array.from({ length: n }, () => '0123456789abcdef'[Math.floor(r() * 16)]).join('')

// 1. Application Java : la base de données tombe à 10:14, pic d'erreurs, reprise à 10:21.
function exempleJava() {
  const r = aléa(42), L = [], t0 = Date.UTC(2026, 11, 5, 10, 0, 0)
  const pousse = (t, niv, src, msg) => L.push(`${iso(t)} ${niv.padEnd(5)} [${['http-nio-8080-exec-' + (1 + Math.floor(r() * 9)), 'scheduler-1', 'main'][src === 'Planificateur' ? 1 : 0]}] ${src} - ${msg}`)
  L.push(`${iso(t0 - 4000)} INFO  [main] c.e.commandes.Application - Démarrage de commandes-api v2.7.1 (profil prod)`)
  L.push(`${iso(t0 - 2000)} INFO  [main] c.e.commandes.Application - Application démarrée en 8.4 secondes`)
  for (let t = t0; t < t0 + 30 * 60000; t += 1500 + Math.floor(r() * 3000)) {
    const panne = t >= t0 + 14 * 60000 && t < t0 + 21 * 60000, id = hexa(r, 16)
    if (!panne) {
      const x = r()
      if (x < 0.55) pousse(t, 'INFO', 'c.e.commandes.web.CommandeController', `GET /api/commandes/${1000 + Math.floor(r() * 9000)} terminé en ${20 + Math.floor(r() * 80)} ms requestId=${id}`)
      else if (x < 0.85) pousse(t, 'INFO', 'c.e.commandes.web.CommandeController', `POST /api/commandes créée id=${50000 + Math.floor(r() * 9999)} en ${60 + Math.floor(r() * 140)} ms requestId=${id}`)
      else if (x < 0.95) pousse(t, 'DEBUG', 'c.e.commandes.cache.CacheProduits', `Cache produits : ${Math.floor(r() * 100)} % de succès, ${3000 + Math.floor(r() * 500)} entrées`)
      else pousse(t, 'WARN', 'c.e.commandes.paiement.ClientPaiement', `Réponse lente du service paiement : ${900 + Math.floor(r() * 600)} ms (seuil 800 ms) requestId=${id}`)
    } else {
      const x = r()
      if (x < 0.55) {
        pousse(t - 40, 'INFO', 'c.e.commandes.web.CommandeController', `POST /api/commandes reçue (${1 + Math.floor(r() * 5)} articles) requestId=${id}`)
        pousse(t, 'ERROR', 'c.e.commandes.web.CommandeController', `Échec du traitement de la commande requestId=${id}`)
        L.push('org.springframework.jdbc.CannotGetJdbcConnectionException: Failed to obtain JDBC Connection; nested exception is java.sql.SQLTransientConnectionException: HikariPool-1 - Connection is not available, request timed out after 30000ms.',
          '\tat org.springframework.jdbc.datasource.DataSourceUtils.getConnection(DataSourceUtils.java:83)',
          '\tat c.e.commandes.depot.DepotCommandes.enregistrer(DepotCommandes.java:57)',
          '\tat c.e.commandes.web.CommandeController.creer(CommandeController.java:41)',
          '\t... 87 common frames omitted')
        if (r() < 0.5) pousse(t + 30, 'WARN', 'c.e.commandes.web.CommandeController', `Commande annulée, le client recevra une erreur 503 requestId=${id}`)
      } else if (x < 0.8) pousse(t, 'WARN', 'com.zaxxer.hikari.pool.PoolBase', `HikariPool-1 - Failed to validate connection org.postgresql.jdbc.PgConnection@${hexa(r, 8)} (This connection has been closed.)`)
      else pousse(t, 'INFO', 'c.e.commandes.web.CommandeController', `GET /api/sante terminé en ${2 + Math.floor(r() * 5)} ms requestId=${id}`)
    }
    if (t >= t0 + 13 * 60000 + 50000 && !L.some(l => l.includes('Connection refused'))) {
      pousse(t + 200, 'ERROR', 'com.zaxxer.hikari.pool.HikariPool', 'HikariPool-1 - Exception during pool initialization: Connection to db-commandes.interne:5432 refused.')
      L.push('org.postgresql.util.PSQLException: Connection to db-commandes.interne:5432 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.',
        '\tat org.postgresql.core.v3.ConnectionFactoryImpl.openConnectionImpl(ConnectionFactoryImpl.java:319)',
        'Caused by: java.net.ConnectException: Connection refused',
        '\tat java.base/sun.nio.ch.Net.pollConnect(Native Method)')
    }
    if (t >= t0 + 21 * 60000 && !L.some(l => l.includes('rétablie'))) pousse(t, 'INFO', 'com.zaxxer.hikari.pool.HikariPool', 'HikariPool-1 - Connexion à la base rétablie (10 connexions actives)')
  }
  pousse(t0 + 25 * 60000, 'INFO', 'c.e.commandes.web.AuthFiltre', 'Connexion de l\'utilisateur marie.dupont@exemple.fr password=Ete2026!')
  return L.join('\n')
}

// 2. Journal d'accès nginx : 502 sur /api/paiement à 14:05, un scanner, une URL lente.
function exempleNginx() {
  const r = aléa(7), L = [], t0 = Date.UTC(2026, 11, 5, 14, 0, 0)
  const mois = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const date = t => { const d = new Date(t); return `${z(d.getUTCDate())}/${mois[d.getUTCMonth()]}/${d.getUTCFullYear()}:${z(d.getUTCHours())}:${z(d.getUTCMinutes())}:${z(d.getUTCSeconds())} +0000` }
  const ips = ['203.0.113.10', '203.0.113.24', '198.51.100.7', '198.51.100.42', '192.0.2.15', '192.0.2.88']
  const navig = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36'
  const ligne = (t, ip, m, u, s, o, ag, rt) => L.push(`${ip} - - [${date(t)}] "${m} ${u} HTTP/1.1" ${s} ${o} "-" "${ag}" rt=${rt.toFixed(3)}`)
  for (let t = t0; t < t0 + 20 * 60000; t += 800 + Math.floor(r() * 2500)) {
    const ip = ips[Math.floor(r() * ips.length)], x = r(), panne = t >= t0 + 5 * 60000 && t < t0 + 9 * 60000
    if (x < 0.35) ligne(t, ip, 'GET', '/', 200, 5120 + Math.floor(r() * 300), navig, 0.004 + r() * 0.01)
    else if (x < 0.55) ligne(t, ip, 'GET', `/produits/${100 + Math.floor(r() * 50)}`, 200, 8000 + Math.floor(r() * 2000), navig, 0.03 + r() * 0.05)
    else if (x < 0.65) ligne(t, ip, 'GET', `/images/p${Math.floor(r() * 40)}.webp`, r() < 0.1 ? 404 : 200, 40000, navig, 0.002)
    else if (x < 0.85) ligne(t, ip, 'POST', '/api/paiement', panne ? (r() < 0.8 ? 502 : 504) : 200, panne ? 157 : 312, navig, panne ? 30 + r() * 0.01 : 0.2 + r() * 0.3)
    else if (x < 0.95) ligne(t, ip, 'GET', '/api/recherche?q=chaussures', 200, 2300, navig, 1.5 + r() * 2.5)
    else ligne(t, ip, 'GET', '/api/panier', 200, 410, navig, 0.05)
  }
  const tScan = t0 + 12 * 60000
  for (const [k, u] of ['/.env', '/wp-login.php', '/.git/config', '/phpmyadmin/', '/index.php?id=1%20UNION%20SELECT%20password', '/../../etc/passwd'].entries()) ligne(tScan + k * 400, '45.0.2.99', 'GET', u, 404, 162, 'sqlmap/1.8', 0.001)
  for (let k = 0; k < 4; k++) ligne(t0 + k * 240000 + 1000, '66.249.66.1', 'GET', '/produits/101', 200, 8100, 'Mozilla/5.0 (compatible; Googlebot/2.1)', 0.03)
  return L.sort((a, b) => a.slice(a.indexOf('[')).localeCompare(b.slice(b.indexOf('[')))).join('\n')
}

// 3. Kubernetes, logs JSON d'un service Node.js : mémoire qui monte, puis OOMKilled et redémarrage.
function exempleK8s() {
  const r = aléa(2026), L = [], t0 = Date.UTC(2026, 11, 5, 8, 0, 0)
  const j = (t, level, msg, extra = {}) => L.push(JSON.stringify({ time: iso(t), level, service: 'catalogue', pod: 'catalogue-7c9f4b6d8-x2kqp', msg, ...extra }))
  j(t0, 'info', 'Serveur démarré sur le port 3000', { version: '1.12.0' })
  let mém = 180
  for (let t = t0 + 2000; t < t0 + 40 * 60000; t += 3000 + Math.floor(r() * 4000)) {
    const id = `${hexa(r, 8)}-${hexa(r, 4)}-4${hexa(r, 3)}-a${hexa(r, 3)}-${hexa(r, 12)}`
    mém += r() * 1.6
    const x = r()
    if (t > t0 + 31 * 60000 && t < t0 + 32 * 60000 && !L.some(l => l.includes('OOMKilled'))) {
      j(t, 'fatal', 'FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory', { heapMo: Math.round(mém) })
      j(t + 500, 'error', 'Container catalogue terminated: OOMKilled (exit code 137), restarting', { restarts: 3 })
      j(t + 9000, 'info', 'Serveur démarré sur le port 3000', { version: '1.12.0' }); mém = 180; t += 9000; continue
    }
    if (mém > 330 && x < 0.12) j(t, 'warn', `Mémoire élevée : tas à ${Math.round(mém)} Mo sur 512 Mo`, { heapMo: Math.round(mém) })
    else if (x < 0.75) j(t, 'info', 'requête traitée', { method: 'GET', path: `/catalogue/${Math.floor(r() * 500)}`, status: 200, durationMs: 15 + Math.floor(r() * 60), request_id: id })
    else if (x < 0.88) j(t, 'debug', 'cache miss', { key: `produit:${Math.floor(r() * 500)}` })
    else if (x < 0.95) j(t, 'warn', 'Appel au service stock lent, nouvelle tentative 1/3', { request_id: id, durationMs: 2000 + Math.floor(r() * 900) })
    else j(t, 'error', 'getaddrinfo ENOTFOUND stock.boutique.svc.cluster.local', { request_id: id, err: { code: 'ENOTFOUND' } })
  }
  j(t0 + 33 * 60000, 'warn', 'Readiness probe failed: HTTP probe failed with statuscode: 503')
  return L.join('\n')
}

export const EXEMPLES_ANALYSE = [
  { id: 'java', nom: '☕ Incident application Java', texte: exempleJava() },
  { id: 'nginx', nom: '🌐 Accès nginx', texte: exempleNginx() },
  { id: 'k8s', nom: '☸️ Pod Kubernetes (JSON)', texte: exempleK8s() },
]
export const EXEMPLE_ANALYSE = EXEMPLES_ANALYSE[0].texte

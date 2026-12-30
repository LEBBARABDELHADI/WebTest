// Emballe les labs (dossier labs/) en zip téléchargeables, avec les droits Unix (scripts .sh exécutables) :
//   dist/labs/lab-jenkins-ansible.zip   (un dossier lab-jenkins-ansible/ à la racine du zip)
//   dist/labs/lab-akamai.zip
// Usage : node outils/labs/generer.mjs [--sortie dossier]
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { deflateRawSync } from 'node:zlib'

const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const i = process.argv.indexOf('--sortie')
const SORTIE = resolve(RACINE, i > 0 ? process.argv[i + 1] : 'dist/labs')
export const LABS = [{ dossier: 'labs/jenkins-ansible', nom: 'lab-jenkins-ansible' }, { dossier: 'labs/akamai', nom: 'lab-akamai' }]

const TABLE = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0 })
const crc32 = b => { let c = 0xffffffff; for (let k = 0; k < b.length; k++) c = TABLE[(c ^ b[k]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }

export function créerZip(entrées) { // [{ nom, données: Buffer, mode }]
  const morceaux = [], central = []; let pos = 0
  const DATE = ((2026 - 1980) << 9) | (12 << 5) | 13, HEURE = 12 << 11
  for (const { nom, données, mode = 0o100644 } of entrées) {
    const n = Buffer.from(nom, 'utf8'), crc = crc32(données), comp = deflateRawSync(données, { level: 9 })
    const stocké = comp.length >= données.length, corps = stocké ? données : comp, méthode = stocké ? 0 : 8
    const loc = Buffer.alloc(30); loc.writeUInt32LE(0x04034b50, 0); loc.writeUInt16LE(20, 4); loc.writeUInt16LE(0x0800, 6); loc.writeUInt16LE(méthode, 8)
    loc.writeUInt16LE(HEURE, 10); loc.writeUInt16LE(DATE, 12); loc.writeUInt32LE(crc, 14); loc.writeUInt32LE(corps.length, 18); loc.writeUInt32LE(données.length, 22); loc.writeUInt16LE(n.length, 26)
    const cen = Buffer.alloc(46); cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(0x031e, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(0x0800, 8); cen.writeUInt16LE(méthode, 10)
    cen.writeUInt16LE(HEURE, 12); cen.writeUInt16LE(DATE, 14); cen.writeUInt32LE(crc, 16); cen.writeUInt32LE(corps.length, 20); cen.writeUInt32LE(données.length, 24); cen.writeUInt16LE(n.length, 28)
    cen.writeUInt32LE((mode << 16) >>> 0, 38); cen.writeUInt32LE(pos, 42)
    morceaux.push(loc, n, corps); central.push(cen, n); pos += 30 + n.length + corps.length
  }
  const c = Buffer.concat(central), fin = Buffer.alloc(22)
  fin.writeUInt32LE(0x06054b50, 0); fin.writeUInt16LE(entrées.length, 8); fin.writeUInt16LE(entrées.length, 10); fin.writeUInt32LE(c.length, 12); fin.writeUInt32LE(pos, 16)
  return Buffer.concat([...morceaux, c, fin])
}

// Tous les fichiers du lab, fichiers cachés compris (.gitignore, .dockerignore), sans ce que le lab génère chez soi :
// secrets/, .env, le dépôt git d'infra/, ses empreintes, le fichier Vault et les certificats ajoutés dans certs/.
export const EXCLUS = /^(secrets(\/|$)|\.env$|infra\/\.git(\/|$)|infra\/known_hosts$|infra\/group_vars\/all\/vault\.yml$|certs\/.*\.(crt|pem)$|config\/(staging|production|security)\.json$|config\/activations\.log$|terraform\/(\.terraform(\/|$)|terraform\.tfstate))/
export function fichiersDuLab(dossier) {
  const racine = join(RACINE, dossier), liste = []
  const parcourir = d => {
    for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const p = join(d, e.name), r = relative(racine, p).split('\\').join('/')
      if (EXCLUS.test(r) || e.name === '.DS_Store') continue
      if (e.isDirectory()) parcourir(p); else liste.push(r)
    }
  }
  parcourir(racine)
  return liste
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync(SORTIE, { recursive: true })
  for (const { dossier, nom } of LABS) {
    const fichiers = fichiersDuLab(dossier)
    const entrées = fichiers.map(r => {
      const p = join(RACINE, dossier, r)
      return { nom: `${nom}/${r}`, données: readFileSync(p), mode: r.endsWith('.sh') || (statSync(p).mode & 0o111) ? 0o100755 : 0o100644 }
    })
    const zip = créerZip(entrées)
    writeFileSync(join(SORTIE, `${nom}.zip`), zip)
    console.log(`📦 ${nom}.zip : ${fichiers.length} fichiers, ${Math.round(zip.length / 1024)} Ko`)
  }
}

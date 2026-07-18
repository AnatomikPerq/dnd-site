import fs from 'node:fs'
import http from 'node:http'
import https from 'node:https'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DIST = path.join(__dirname, 'dist')
const CERT = path.join(__dirname, 'cert')

const DOMAIN = 'huhusova67.ru'
const HTTPS_PORT = 443
const HTTP_PORT = 80
const ALT_PORT = 5180

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.wasm': 'application/wasm',
}

const tlsOptions = {
  key: fs.readFileSync(path.join(CERT, 'certificate.key')),
  cert: fs.readFileSync(path.join(CERT, 'certificate.crt')),
  ca: fs.readFileSync(path.join(CERT, 'certificate_ca.crt')),
  minVersion: 'TLSv1.2',
}

function send(res, status, headers, body) {
  res.writeHead(status, headers)
  if (body) res.end(body)
  else res.end()
}

function serve(req, res) {
  const url = new URL(req.url, `https://${req.headers.host || DOMAIN}`)
  let pathname = decodeURIComponent(url.pathname)

  // Никаких выходов за пределы dist
  let filePath = path.normalize(path.join(DIST, pathname))
  if (!filePath.startsWith(DIST)) {
    return send(res, 403, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Forbidden')
  }

  let stat = null
  try {
    stat = fs.statSync(filePath)
  } catch {}

  // SPA-фолбэк: всё, что не файл, отдаём index.html (react-router)
  if (!stat || stat.isDirectory()) {
    filePath = path.join(DIST, 'index.html')
    try {
      stat = fs.statSync(filePath)
    } catch {
      return send(res, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Not found')
    }
  }

  const ext = path.extname(filePath).toLowerCase()
  const isHashedAsset = filePath.includes(path.join(DIST, 'assets'))
  const etag = `W/"${stat.size}-${stat.mtimeMs}"`

  if (req.headers['if-none-match'] === etag) {
    return send(res, 304, {})
  }

  const headers = {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Content-Length': stat.size,
    ETag: etag,
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cache-Control': isHashedAsset
      ? 'public, max-age=31536000, immutable'
      : 'no-cache',
  }

  res.writeHead(200, headers)
  if (req.method === 'HEAD') return res.end()
  fs.createReadStream(filePath).pipe(res)
}

function listen(srv, port, label, required) {
  srv.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`⚠  порт ${port} занят — ${label} не поднят`)
      if (required) process.exit(1)
      return
    }
    throw err
  })
  srv.listen(port, () => console.log(`✔  ${label}`))
}

// HTTPS на 443 и на 5180
listen(https.createServer(tlsOptions, serve), HTTPS_PORT, `HTTPS  https://${DOMAIN}/`, true)
listen(https.createServer(tlsOptions, serve), ALT_PORT, `HTTPS  https://${DOMAIN}:${ALT_PORT}/`, false)

// HTTP → HTTPS редирект
const redirect = http.createServer((req, res) => {
  const host = (req.headers.host || DOMAIN).split(':')[0]
  res.writeHead(301, { Location: `https://${host}${req.url}` })
  res.end()
})
listen(redirect, HTTP_PORT, `HTTP   :${HTTP_PORT} → редирект на HTTPS`, false)

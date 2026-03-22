/**
 * Статика, конфиг бэкенда на диске, Markdown → HTML, прокси к API (JWT cookie на origin админки).
 */
import http from 'http';
import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { marked } from 'marked';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3847;
const PUBLIC = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const BACKEND_FILE = path.join(DATA_DIR, 'backend.json');
const MD_ALLOWED = new Set(['DTO_REFERENCE.md', 'API_ENDPOINTS.md']);
const ENV_BACKEND = (process.env.BACKEND_URL || 'http://localhost:8080').replace(/\/$/, '');

let runtimeBackend = null;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

function getEffectiveBackend() {
  return (runtimeBackend || ENV_BACKEND).replace(/\/$/, '');
}

async function loadBackendFromDisk() {
  try {
    const raw = await fs.readFile(BACKEND_FILE, 'utf8');
    const j = JSON.parse(raw);
    if (j.backendUrl && typeof j.backendUrl === 'string') {
      runtimeBackend = j.backendUrl.replace(/\/$/, '');
    }
  } catch {
    runtimeBackend = null;
  }
}

async function saveBackendToDisk(url) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(BACKEND_FILE, JSON.stringify({ backendUrl: url }, null, 2), 'utf8');
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
}

const HOP_BY_HOP_REQ = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'proxy-connection',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'expect',
  'host',
]);

function buildForwardHeaders(req, backendBase) {
  const backendHost = new URL(backendBase).host;
  const h = {};
  for (const [key, val] of Object.entries(req.headers)) {
    if (!val) continue;
    const kl = key.toLowerCase();
    if (HOP_BY_HOP_REQ.has(kl)) continue;
    if (Array.isArray(val)) h[key] = val.join(', ');
    else h[key] = val;
  }
  h.host = backendHost;
  return h;
}

function writeProxyResponse(res, r, bodyBuf) {
  const skip = new Set(['connection', 'transfer-encoding', 'keep-alive']);
  res.statusCode = r.status;
  r.headers.forEach((v, k) => {
    const kl = k.toLowerCase();
    if (skip.has(kl) || kl === 'set-cookie') return;
    try {
      res.setHeader(k, v);
    } catch {
      /* ignore invalid header names */
    }
  });
  const cookies = typeof r.headers.getSetCookie === 'function' ? r.headers.getSetCookie() : [];
  if (cookies.length) {
    for (const c of cookies) res.appendHeader('Set-Cookie', c);
  } else {
    const sc = r.headers.get('set-cookie');
    if (sc) res.setHeader('Set-Cookie', sc);
  }
  res.end(bodyBuf);
}

async function proxyToBackend(req, res, urlPath) {
  const backend = getEffectiveBackend();
  const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  const target = `${backend}${urlPath}${qs}`;
  const headers = buildForwardHeaders(req, backend);
  const init = {
    method: req.method,
    headers,
    redirect: 'manual',
  };
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    init.body = await readBody(req);
  }
  try {
    const r = await fetch(target, init);
    const buf = r.body ? Buffer.from(await r.arrayBuffer()) : Buffer.alloc(0);
    writeProxyResponse(res, r, buf);
  } catch (e) {
    const msg = e.cause?.message || e.message || String(e);
    send(
      res,
      502,
      JSON.stringify({
        code: 'PROXY_ERROR',
        message: msg,
        target,
        hint: 'Проверьте URL бэкенда в панели (сохраняется на сервере) и что API запущен.',
      }),
      { 'Content-Type': 'application/json; charset=utf-8' },
    );
  }
}

async function serveStatic(relPath, res) {
  const safe = path.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const filePath = path.join(PUBLIC, safe);
  if (!filePath.startsWith(PUBLIC)) {
    send(res, 403, 'Forbidden');
    return;
  }
  try {
    const st = await fs.stat(filePath);
    if (st.isDirectory()) {
      const indexPath = path.join(filePath, 'index.html');
      if (fsSync.existsSync(indexPath)) {
        const data = await fs.readFile(indexPath);
        send(res, 200, data, { 'Content-Type': MIME['.html'] });
        return;
      }
      send(res, 403, 'Forbidden');
      return;
    }
    const ext = path.extname(filePath);
    const data = await fs.readFile(filePath);
    send(res, 200, data, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  } catch {
    send(res, 404, 'Not found');
  }
}

async function handleApiConfig(req, res, u) {
  if (req.method === 'GET') {
    send(res, 200, JSON.stringify({ backendUrl: getEffectiveBackend() }), {
      'Content-Type': 'application/json; charset=utf-8',
    });
    return;
  }
  if (req.method === 'POST') {
    const raw = (await readBody(req)).toString('utf8');
    let body;
    try {
      body = JSON.parse(raw || '{}');
    } catch {
      send(res, 400, JSON.stringify({ error: 'Invalid JSON' }), {
        'Content-Type': 'application/json; charset=utf-8',
      });
      return;
    }
    const urlStr = body.backendUrl;
    if (!urlStr || typeof urlStr !== 'string') {
      send(res, 400, JSON.stringify({ error: 'backendUrl required' }), {
        'Content-Type': 'application/json; charset=utf-8',
      });
      return;
    }
    let normalized;
    try {
      const uu = new URL(urlStr);
      if (uu.protocol !== 'http:' && uu.protocol !== 'https:') throw new Error('only http(s)');
      normalized = `${uu.protocol}//${uu.host}`;
    } catch {
      send(res, 400, JSON.stringify({ error: 'Некорректный URL (нужен http:// или https://)' }), {
        'Content-Type': 'application/json; charset=utf-8',
      });
      return;
    }
    runtimeBackend = normalized;
    await saveBackendToDisk(normalized);
    send(res, 200, JSON.stringify({ ok: true, backendUrl: normalized }), {
      'Content-Type': 'application/json; charset=utf-8',
    });
    return;
  }
  send(res, 405, JSON.stringify({ error: 'Method not allowed' }), {
    'Content-Type': 'application/json; charset=utf-8',
  });
}

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url || '/', `http://${req.headers.host}`);

  if (u.pathname === '/api/config') {
    await handleApiConfig(req, res, u);
    return;
  }

  if (u.pathname.startsWith('/api/backend/')) {
    const rest = u.pathname.slice('/api/backend'.length) || '/';
    await proxyToBackend(req, res, rest);
    return;
  }

  if (u.pathname === '/api/md' && req.method === 'GET') {
    const name = u.searchParams.get('file');
    if (!name || !MD_ALLOWED.has(name)) {
      send(res, 400, JSON.stringify({ error: 'Unknown or missing file' }), {
        'Content-Type': 'application/json; charset=utf-8',
      });
      return;
    }
    const mdPath = path.join(__dirname, name);
    try {
      const md = await fs.readFile(mdPath, 'utf8');
      const html = await marked.parse(md, { gfm: true });
      send(res, 200, JSON.stringify({ html }), { 'Content-Type': 'application/json; charset=utf-8' });
    } catch (e) {
      send(res, 500, JSON.stringify({ error: String(e.message) }), {
        'Content-Type': 'application/json; charset=utf-8',
      });
    }
    return;
  }

  if (u.pathname === '/' || u.pathname === '') {
    await serveStatic('index.html', res);
    return;
  }

  if (u.pathname.startsWith('/')) {
    await serveStatic(u.pathname.slice(1), res);
    return;
  }

  send(res, 404, 'Not found');
});

await loadBackendFromDisk();

server
  .listen(PORT, () => {
    console.log(`Admin: http://localhost:${PORT}`);
    console.log(`Бэкенд (прокси): ${getEffectiveBackend()}  →  /api/backend/...`);
    console.log(`Переопределение: POST /api/config { "backendUrl": "http://127.0.0.1:8080" } или файл ${BACKEND_FILE}`);
  })
  .on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Порт ${PORT} занят. Остановите старый процесс или задайте другой PORT.`);
    }
    throw err;
  });

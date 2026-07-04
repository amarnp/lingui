#!/usr/bin/env node
/* =============================================================================
   server.js — a tiny, zero-dependency static server + progress API for the
   Curso de Español course. Serves the static app AND persists learner progress
   to a JSON file on disk (data/progress.json).

   Run it:   node server.js        (or: npm start)
   Then open http://localhost:8137/ in a browser.

   The app auto-detects this server: when it's reachable, progress (lessons
   completed, exercise attempts, notes, settings) is saved to the file below and
   loaded from it on start. Opened directly from the filesystem (file://) instead,
   the app falls back to browser localStorage — no server required to just study.

   API:
     GET  /api/state  -> the saved progress JSON ({} if none yet)
     PUT  /api/state  -> replace the saved progress with the request body (JSON)

   Env: PORT (default 8137), HOST (default 127.0.0.1).
   ========================================================================== */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'progress.json');
const PORT = parseInt(process.env.PORT, 10) || 8137;
const HOST = process.env.HOST || '127.0.0.1';
const MAX_BODY = 8 * 1024 * 1024; // 8 MB safety cap

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.webm': 'audio/webm', '.mp3': 'audio/mpeg', '.wav': 'audio/wav',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.map': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
};

function sendJSON(res, code, obj) {
  const b = Buffer.from(JSON.stringify(obj));
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': b.length, 'Cache-Control': 'no-store' });
  res.end(b);
}

function readState() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); }
  catch (e) { return {}; }
}

// Atomic write: write to a temp file, then rename over the target.
function writeState(obj) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DATA_FILE + '.' + process.pid + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2));
  fs.renameSync(tmp, DATA_FILE);
}

const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch (e) { res.writeHead(400); return res.end('Bad Request'); }

  // ---- Progress API ----
  if (pathname === '/api/state') {
    if (req.method === 'GET') return sendJSON(res, 200, readState());
    if (req.method === 'PUT' || req.method === 'POST') {
      let body = ''; let aborted = false;
      req.on('data', (c) => {
        body += c;
        if (body.length > MAX_BODY) { aborted = true; sendJSON(res, 413, { ok: false, error: 'payload too large' }); req.destroy(); }
      });
      req.on('end', () => {
        if (aborted) return;
        try {
          const obj = JSON.parse(body || '{}');
          if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('expected object');
          writeState(obj);
          sendJSON(res, 200, { ok: true, savedAt: Date.now() });
        } catch (e) { sendJSON(res, 400, { ok: false, error: 'invalid JSON body' }); }
      });
      return;
    }
    res.writeHead(405, { 'Allow': 'GET, PUT' }); return res.end('Method Not Allowed');
  }

  // ---- Static files ----
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end('Method Not Allowed'); }
  if (pathname === '/') pathname = '/index.html';

  const filePath = path.normalize(path.join(ROOT, pathname));
  // Prevent path traversal and hide the on-disk progress file from static serving.
  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }
  if (filePath === DATA_FILE || filePath.startsWith(DATA_DIR + path.sep)) { res.writeHead(404); return res.end('Not found'); }

  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log('\n  Curso de Español');
  console.log('  ────────────────────────────────────────────');
  console.log('  App:       http://localhost:' + PORT + '/');
  console.log('  Progress:  ' + path.relative(ROOT, DATA_FILE) + '  (saved automatically)');
  console.log('  Stop:      Ctrl+C\n');
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') { console.error('\n  Port ' + PORT + ' is already in use. Try:  PORT=8200 node server.js\n'); process.exit(1); }
  throw e;
});

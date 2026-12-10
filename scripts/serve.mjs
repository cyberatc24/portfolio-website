#!/usr/bin/env node
// Tiny static server for previewing dist/ (no dependencies). Usage: npm start  (then open the printed address)
// Sends the same security headers as production (read from dist/_headers). Listens on 127.0.0.1 unless HOST is set
// (Replit and similar hosts need HOST=0.0.0.0).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname, resolve, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.woff2': 'font/woff2' };
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const HEAD = {};
const hp = join(DIST, '_headers');
if (existsSync(hp)) { let on = false; for (const l of readFileSync(hp, 'utf8').split('\n')) { if (l.startsWith('/')) on = l.trim() === '/*'; else if (on && l.includes(':')) { const i = l.indexOf(':'); HEAD[l.slice(0, i).trim()] = l.slice(i + 1).trim(); } } }
// Local preview runs over plain http, so drop the https-only parts.
if (HEAD['Content-Security-Policy']) HEAD['Content-Security-Policy'] = HEAD['Content-Security-Policy'].replace(/;\s*upgrade-insecure-requests/, '');
delete HEAD['Strict-Transport-Security'];
createServer(async (req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  // MOCK_VISIT=1 npm start: fake visitor reply so you can see the IP strip locally (the real one is a Netlify function).
  if (p === '/api/visit' && process.env.MOCK_VISIT) { res.writeHead(200, { ...HEAD, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify({ ip: '203.0.113.7', city: 'Pune', region: 'Maharashtra', cc: 'IN' })); return; }
  if (p.endsWith('/')) p += 'index.html';
  const file = resolve(DIST, '.' + p);
  if (file !== DIST && !file.startsWith(DIST + sep)) { res.writeHead(403).end(); return; }
  if (/(^|[\\/])_headers$/.test(file)) { res.writeHead(404).end(); return; }
  try { const body = await readFile(file); res.writeHead(200, { ...HEAD, 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' }).end(body); }
  catch { res.writeHead(404, { ...HEAD, 'Content-Type': 'text/plain' }).end('Not found'); }
}).listen(PORT, HOST, () => console.log(`Preview running at http://localhost:${PORT}`));

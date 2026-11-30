// Small static server for the built site. Behaves like the .htaccess rules:
// real files first, /page -> page.html, trailing slash redirect, dotfiles
// denied, everything else gets 404.html (the app shell) with status 404.
//
// Usage: npm run serve            (http://localhost:4173)
//        node tools/serve-dist.mjs 8080
import { createServer } from 'node:http';
import { gzipSync } from 'node:zlib';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
};

export function startServer(port = 4173, rootDir = fileURLToPath(new URL('../dist', import.meta.url))) {
  const root = resolve(rootDir);
  const send = (res, status, file, extraHeaders = {}) => {
    const ext = extname(file);
    const headers = { 'Content-Type': types[ext] ?? 'application/octet-stream', ...extraHeaders };
    headers['Cache-Control'] = file.includes(`${sep}assets${sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache';
    let body = readFileSync(file);
    // Compress text like mod_deflate does on the live server (see .htaccess).
    if (/gzip/.test(res.req.headers['accept-encoding'] ?? '') && /text|javascript|json|xml|svg|manifest/.test(headers['Content-Type'])) {
      body = gzipSync(body);
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
    }
    res.writeHead(status, headers);
    res.end(body);
  };
  const isFile = (p) => existsSync(p) && statSync(p).isFile();

  const server = createServer((req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      let path = decodeURIComponent(url.pathname);
      if (path.split('/').some((seg) => seg.startsWith('.') && seg !== '.well-known')) {
        res.writeHead(403).end('Forbidden');
        return;
      }
      const target = normalize(join(root, path));
      if (!target.startsWith(root)) {
        res.writeHead(403).end('Forbidden');
        return;
      }
      if (isFile(target)) return send(res, 200, target);
      if (existsSync(target) && statSync(target).isDirectory() && isFile(join(target, 'index.html')))
        return send(res, 200, join(target, 'index.html'));
      if (path.length > 1 && path.endsWith('/')) {
        res.writeHead(301, { Location: path.slice(0, -1) + url.search }).end();
        return;
      }
      if (isFile(`${target}.html`)) return send(res, 200, `${target}.html`);
      return send(res, 404, join(root, '404.html'));
    } catch (e) {
      res.writeHead(500).end(String(e));
    }
  });
  return new Promise((ok) => server.listen(port, () => ok(server)));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.argv[2] ?? 4173);
  startServer(port).then(() => console.log(`Serving dist on http://localhost:${port}  (Ctrl+C to stop)`));
}

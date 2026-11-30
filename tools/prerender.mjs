// Prerenders every route into its HTML file with react-dom/server, so the
// content is visible before JavaScript runs and React can hydrate it.
// Uses the SSR bundle built by "vite build --ssr src/entry-server.tsx --outDir dist-ssr".
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { routes } from '../src/data/routes.ts';

const ssrDir = fileURLToPath(new URL('../dist-ssr/', import.meta.url));
const { render } = await import(pathToFileURL(`${ssrDir}entry-server.js`).href);
const dist = new URL('../dist/', import.meta.url);

for (const r of routes) {
  const html = await render(r.path);
  if (!/<main id="main"[\s\S]*<h1/.test(html)) throw new Error(`prerender ${r.path}: no main heading in output`);
  const fileUrl = new URL(r.file, dist);
  const page = readFileSync(fileUrl, 'utf8');
  if (!page.includes('<div id="root"></div>')) throw new Error(`prerender: empty root not found in ${r.file}`);
  writeFileSync(fileUrl, page.replace('<div id="root"></div>', () => `<div id="root">${html}</div>`));
  console.log(`prerendered ${r.path} -> ${r.file} (${Math.round(html.length / 1024)} KB)`);
}
rmSync(ssrDir, { recursive: true, force: true });

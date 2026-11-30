// Runs Lighthouse (mobile form factor, default simulated throttling) against
// the built site, 3 runs per page, and reports the median run.
// Run "npm run build" first, then "npm run lighthouse" (or pass paths:
// node tools/lighthouse.mjs /about /contact). Reports go to docs/lighthouse/.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import lighthouse from 'lighthouse';
import { chromium } from 'playwright';
import { startServer } from './serve-dist.mjs';

const out = fileURLToPath(new URL('../docs/lighthouse/', import.meta.url));
mkdirSync(out, { recursive: true });
const PORT = 4185;
const RUNS = 3;
const pages = process.argv.slice(2).length ? process.argv.slice(2) : ['/', '/features', '/product', '/about', '/contact'];

const server = await startServer(PORT);
let debugPort = 9330;

async function audit(path) {
  // Fresh Playwright Chromium (headless shell) per run, on its own debugging port.
  const port = ++debugPort;
  const browser = await chromium.launch({ args: [`--remote-debugging-port=${port}`] });
  try {
    return await lighthouse(`http://localhost:${PORT}${path}`, {
      port,
      output: ['html', 'json'],
      logLevel: 'error',
      formFactor: 'mobile',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
  } finally {
    await browser.close().catch(() => {});
  }
}

const summary = [];
try {
  for (const path of pages) {
    const runs = [];
    for (let attempt = 1; runs.length < RUNS && attempt <= RUNS + 2; attempt++) {
      try {
        const r = await audit(path);
        if (!r.lhr.runtimeError && r.lhr.categories.performance.score !== null) runs.push(r);
        else console.warn(`run for ${path} returned an error: ${r.lhr.runtimeError?.message}`);
      } catch (e) {
        console.warn(`run for ${path} failed: ${e.message}`);
      }
    }
    if (!runs.length) continue;
    runs.sort((a, b) => a.lhr.categories.performance.score - b.lhr.categories.performance.score);
    const median = runs[Math.floor(runs.length / 2)];
    const { categories, audits } = median.lhr;
    const name = path === '/' ? 'home' : path.slice(1);
    writeFileSync(`${out}${name}.html`, median.report[0]);
    writeFileSync(`${out}${name}.json`, median.report[1]);
    const row = {
      page: path,
      performance: Math.round(categories.performance.score * 100),
      accessibility: Math.round(categories.accessibility.score * 100),
      bestPractices: Math.round(categories['best-practices'].score * 100),
      seo: Math.round(categories.seo.score * 100),
      performanceRuns: runs.map((r) => Math.round(r.lhr.categories.performance.score * 100)),
      lcp: audits['largest-contentful-paint'].displayValue,
      cls: audits['cumulative-layout-shift'].displayValue,
      tbt: audits['total-blocking-time'].displayValue,
    };
    summary.push(row);
    console.log(JSON.stringify(row));
  }
} finally {
  server.close();
}
writeFileSync(`${out}summary.json`, JSON.stringify(summary, null, 2));
const home = summary.find((s) => s.page === '/');
if (home && [home.performance, home.accessibility, home.bestPractices, home.seo].some((v) => v < 95)) {
  console.error('Home page is below the 95 target in at least one category.');
  process.exitCode = 1;
}

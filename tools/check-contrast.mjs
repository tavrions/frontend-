// Contrast gate. Runs before every build (npm run build) and fails it on any problem.
//
// 1. Reads the colour tokens from :root in src/styles/main.css.
// 2. Finds every CSS rule that sets both a text colour and a background colour,
//    resolves the tokens and checks the pair. Rules marked with the comment
//    "contrast:large" are checked against the large text threshold (3:1),
//    all others against normal text (4.5:1).
// 3. Checks the inherited pairs listed in tools/contrast-pairs.json (text that
//    takes its colour from one element and its background from a parent, and
//    SVG text fills drawn in components).
// 4. Fails if a hex colour outside the brand tokens appears anywhere in the CSS.
import { readFileSync } from 'node:fs';

const cssPath = new URL('../src/styles/main.css', import.meta.url);
const pairsPath = new URL('./contrast-pairs.json', import.meta.url);
const css = readFileSync(cssPath, 'utf8');
const pairs = JSON.parse(readFileSync(pairsPath, 'utf8'));

const NORMAL = 4.5;
const LARGE = 3;

// ---- tokens --------------------------------------------------------------
const rootBlock = css.match(/:root\s*\{([^}]*)\}/);
if (!rootBlock) throw new Error('No :root block found');
const tokens = {};
for (const m of rootBlock[1].matchAll(/--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\b/g)) tokens[m[1]] = m[2].toLowerCase();

function hexToRgb(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
function lum([r, g, b]) {
  const f = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
export function ratio(a, b) {
  const [l1, l2] = [lum(hexToRgb(a)), lum(hexToRgb(b))].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
function resolve(value) {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  const varM = v.match(/^var\(--([a-z0-9-]+)\)$/);
  if (varM) return tokens[varM[1]] ?? null;
  if (/^#[0-9a-f]{3,6}$/.test(v)) return v;
  return null;
}
const nameOf = (hex) => Object.entries(tokens).find(([, v]) => v === hex)?.[0] ?? hex;

const results = [];
const check = (fg, bg, large, where) => {
  const r = ratio(fg, bg);
  const need = large ? LARGE : NORMAL;
  results.push({ where, fg: nameOf(fg), bg: nameOf(bg), ratio: r, need, ok: r >= need });
};

// ---- rules in the CSS ----------------------------------------------------
let ruleCount = 0;
for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const selector = m[1].replace(/\/\*[\s\S]*?\*\//g, '').trim().replace(/\s+/g, ' ');
  const body = m[2];
  if (selector.startsWith('@font-face') || selector === ':root') continue;
  const decls = body.replace(/\/\*[\s\S]*?\*\//g, '');
  const color = decls.match(/(?:^|;|\s)color\s*:\s*([^;]+)/)?.[1];
  const bg = decls.match(/background(?:-color)?\s*:\s*([^;]+)/)?.[1];
  const fg = resolve(color);
  const bgc = resolve(bg);
  if (fg && bgc) {
    ruleCount++;
    check(fg, bgc, /contrast:large/.test(body), `css ${selector}`);
  }
}

// ---- inherited pairs -----------------------------------------------------
for (const p of pairs) {
  const fg = tokens[p.fg] ?? p.fg;
  const bg = tokens[p.bg] ?? p.bg;
  if (!fg || !bg) throw new Error(`Unknown token in contrast-pairs.json: ${JSON.stringify(p)}`);
  check(fg, bg, p.size === 'large', `pair ${p.where}`);
}

// ---- palette guard -------------------------------------------------------
const outsideRoot = css.replace(rootBlock[0], '').replace(/\/\*[\s\S]*?\*\//g, '');
const allowed = new Set(Object.values(tokens));
const stray = [...outsideRoot.matchAll(/#[0-9a-fA-F]{3,6}\b/g)].map((m) => m[0].toLowerCase()).filter((h) => !allowed.has(h));

// ---- report --------------------------------------------------------------
const failed = results.filter((r) => !r.ok);
for (const r of results) {
  const tag = r.ok ? 'ok  ' : 'FAIL';
  console.log(`${tag} ${r.ratio.toFixed(2).padStart(5)}:1 (needs ${r.need}) ${r.fg} on ${r.bg}  ${r.where}`);
}
console.log(`\nChecked ${ruleCount} CSS rules and ${pairs.length} inherited pairs (${results.length} pairs in total).`);
if (stray.length) console.log(`Colours outside the brand tokens: ${[...new Set(stray)].join(', ')}`);
if (failed.length || stray.length) {
  console.error(`\nContrast check FAILED: ${failed.length} failing pair(s), ${stray.length} stray colour(s).`);
  process.exit(1);
}
console.log('Contrast check passed.');

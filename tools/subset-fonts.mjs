// Subsets the brand fonts in public/fonts to the characters this site uses
// (Basic Latin, Latin-1 Supplement and common punctuation), keeping the
// variable weight axis. Smaller files mean the headings render sooner.
// Run with: npm run fonts && npm run fonts:subset
import { readFileSync, writeFileSync } from 'node:fs';
import subsetFont from 'subset-font';

const ranges = [
  [0x20, 0x7e],
  [0xa0, 0xff],
  [0x2018, 0x201f], // quotes
  [0x2022, 0x2022], // bullet
  [0x2026, 0x2026], // ellipsis
  [0x20ac, 0x20ac], // euro
  [0x2122, 0x2122], // trademark
  [0x2192, 0x2192], // arrow
];
const text = ranges.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i))).join('');

for (const f of ['bricolage-grotesque-var', 'ibm-plex-sans-400', 'ibm-plex-sans-600', 'ibm-plex-mono-400', 'ibm-plex-mono-600']) {
  const path = new URL(`../public/fonts/${f}.woff2`, import.meta.url);
  const before = readFileSync(path);
  const after = await subsetFont(before, text, { targetFormat: 'woff2' });
  writeFileSync(path, after);
  console.log(`${f}: ${Math.round(before.length / 1024)} KB -> ${Math.round(after.length / 1024)} KB`);
}

// Copies the self-hosted brand font files from node_modules into public/fonts.
// Run with: npm run fonts (only needed if you want to refresh the font files).
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = 'public/fonts';
mkdirSync(out, { recursive: true });
const nm = 'node_modules';
const files = [
  [`${nm}/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2`, 'bricolage-grotesque-var.woff2'],
  [`${nm}/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2`, 'ibm-plex-sans-400.woff2'],
  [`${nm}/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2`, 'ibm-plex-sans-600.woff2'],
  [`${nm}/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2`, 'ibm-plex-mono-400.woff2'],
  [`${nm}/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2`, 'ibm-plex-mono-600.woff2'],
];
for (const [from, to] of files) {
  copyFileSync(from, join(out, to));
  console.log('copied', to);
}

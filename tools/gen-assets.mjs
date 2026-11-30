// Builds every image the site uses from the original artwork in design/source/.
// Run with: npm run assets   (outputs go to public/images, public/*.png, public/favicon.ico)
//
// - Icons (small vector SVGs) are copied with web-safe names.
// - Photos packed inside SVG files (hero, use cases) are converted to WebP at the
//   sizes the site displays, because the originals are 2 to 3.4 MB each.
// - The logo is trimmed to its content and saved as WebP (2x and 3x) and PNG.
// - Favicons and app icons are made from design/source/Favicon.svg.
// - The Open Graph image (1200x630) is composed from the logo and the hero photo.
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const src = (f) => fileURLToPath(new URL(`../design/source/${f}`, import.meta.url));
const pub = (f) => fileURLToPath(new URL(`../public/${f}`, import.meta.url));
rmSync(pub('images'), { recursive: true, force: true });
mkdirSync(pub('images/icons'), { recursive: true });

// ---------------------------------------------------------------- icons
// Web-safe name -> original file. See src/data/images.ts for where each is used.
export const iconFiles = {
  'fragmented-records': 'Fragmented records.svg',
  'limited-visibility': 'Limited visibility icon.svg',
  'surprise-costs': 'Surprise costs.svg',
  'slow-incident-identification': 'Slow incident identification.svg',
  'inconsistent-reporting': 'Inconsistent Reporting (1).svg',
  'cloud-resource-registry': 'cloud resource registry.svg',
  'infrastructure-service-management': 'Infrastructure service management.svg',
  'resource-utilisation-records': 'Resource utilisation records.svg',
  'infrastructure-monitoring': 'Infrastructure monitoring (1).svg',
  'incident-and-alert-management': 'Incident and alert management.svg',
  'cloud-resource-management': 'Cloud resource management.svg',
  'finops-analytics': 'FinOps analytics.svg',
  'enterprise-licensing': 'Enterprise licensing.svg',
  'cloud-engineer': 'Cloud Engineer.svg',
  'devops-engineer': 'DevOps Engineer.svg',
  'infrastructure-manager': 'Infrastructure Manager.svg',
  'finops-analyst': 'FinOps Analyst.svg',
  'system-administrator': 'System Administrator.svg',
  'one-home-for-each-record': 'One home for each record.svg',
  'named-owners': 'Named owners.svg',
  'a-visible-history': 'A visible history.svg',
  'access-by-role': 'Access by role.svg',
};
for (const [slug, file] of Object.entries(iconFiles)) {
  // Drop the fixed 200x200 size so the icon scales to its container.
  const svg = readFileSync(src(file), 'utf8').replace(/<svg([^>]*?)\swidth="[^"]*"/, '<svg$1').replace(/<svg([^>]*?)\sheight="[^"]*"/, '<svg$1');
  writeFileSync(pub(`images/icons/${slug}.svg`), svg);
}
console.log(`icons: ${Object.keys(iconFiles).length} copied to public/images/icons`);

// ---------------------------------------------------------------- photos
/** Renders an SVG (with embedded photos) at a given pixel width. */
async function renderSvg(file, width) {
  const svg = readFileSync(src(file), 'utf8');
  const w = Number(svg.match(/<svg[^>]*\swidth="([\d.]+)"/)[1]);
  return sharp(Buffer.from(svg), { density: (72 * width) / w, limitInputPixels: false }).resize({ width });
}

// Each photo is saved as AVIF (about half the size, used by current browsers)
// and WebP (fallback) at every width listed. Keep in sync with src/data/images.ts.
const photos = [
  { file: 'hero.svg', name: 'hero', widths: [560, 800, 1100] },
  { file: 'Infrastructure Monitoring.svg', name: 'usecase-monitoring', widths: [640, 960, 1200] },
  { file: 'Resource optimisation Planning.svg', name: 'usecase-planning', widths: [640, 960, 1200] },
  { file: 'FinOps and cost visibility.svg', name: 'usecase-finops', widths: [640, 960, 1200] },
];
const sizes = {};
for (const p of photos) {
  for (const w of p.widths) {
    const img = await renderSvg(p.file, w);
    const webp = await img.clone().webp({ quality: 78, effort: 6, alphaQuality: 90 }).toFile(pub(`images/${p.name}-${w}.webp`));
    const avif = await img.clone().avif({ quality: 55, effort: 6 }).toFile(pub(`images/${p.name}-${w}.avif`));
    sizes[`${p.name}-${w}`] = [webp.width, webp.height];
    console.log(`photo: images/${p.name}-${w} ${webp.width}x${webp.height}  avif ${Math.round(avif.size / 1024)} KB, webp ${Math.round(webp.size / 1024)} KB`);
  }
}

// ---------------------------------------------------------------- logo
const logoBig = await (await renderSvg('Tavrions Logo.svg', 3000)).png().toBuffer();
const logoTrim = await sharp(logoBig).trim({ threshold: 10 }).png().toBuffer();
const logoMeta = await sharp(logoTrim).metadata();
const logoRatio = logoMeta.width / logoMeta.height;
for (const h of [72, 108]) {
  const info = await sharp(logoTrim).resize({ height: h }).webp({ quality: 90, alphaQuality: 100 }).toFile(pub(`images/logo-${h}.webp`));
  console.log(`logo: images/logo-${h}.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
}
await sharp(logoTrim).resize({ height: 240 }).png({ compressionLevel: 9 }).toFile(pub('images/logo.png'));
console.log(`logo: images/logo.png (aspect ratio ${logoRatio.toFixed(3)})`);

// ---------------------------------------------------------------- favicons
const favBig = await (await renderSvg('Favicon.svg', 1024)).png().toBuffer();
const favTrim = await sharp(favBig).trim({ threshold: 10 }).png().toBuffer();
const square = async (size, { pad = 0, bg } = {}) => {
  const inner = size - pad * 2;
  const icon = await sharp(favTrim).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg ?? { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: icon, left: pad, top: pad }])
    .png({ compressionLevel: 9 })
    .toBuffer();
};
const cream = { r: 255, g: 236, b: 203, alpha: 1 };
const fav32 = await square(32);
const fav48 = await square(48);
writeFileSync(pub('favicon-32.png'), fav32);
writeFileSync(pub('favicon-48.png'), fav48);
writeFileSync(pub('apple-touch-icon.png'), await square(180, { pad: 12, bg: cream }));
writeFileSync(pub('icon-192.png'), await square(192, { pad: 12, bg: cream }));
writeFileSync(pub('icon-512.png'), await square(512, { pad: 32, bg: cream }));
// favicon.ico holding PNG images (supported by all current browsers).
{
  const imgs = [fav32, fav48];
  const header = Buffer.alloc(6 + 16 * imgs.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(imgs.length, 4);
  let offset = header.length;
  imgs.forEach((img, i) => {
    const size = i === 0 ? 32 : 48;
    const e = 6 + i * 16;
    header.writeUInt8(size, e);
    header.writeUInt8(size, e + 1);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(img.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += img.length;
  });
  writeFileSync(pub('favicon.ico'), Buffer.concat([header, ...imgs]));
}
console.log('favicons: favicon.ico, favicon-32.png, favicon-48.png, apple-touch-icon.png, icon-192.png, icon-512.png');

// ---------------------------------------------------------------- Open Graph image
{
  const { chromium } = await import('playwright');
  const dataUrl = (buf, type) => `data:${type};base64,${buf.toString('base64')}`;
  const heroPng = await (await renderSvg('hero.svg', 900)).png().toBuffer();
  const font = (f) => pathToFileURL(pub(`fonts/${f}`)).href;
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Bricolage Grotesque';src:url('${font('bricolage-grotesque-var.woff2')}') format('woff2');font-weight:200 800}
@font-face{font-family:'IBM Plex Mono';src:url('${font('ibm-plex-mono-600.woff2')}') format('woff2');font-weight:600}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#FFECCB;color:#260707;
background-image:linear-gradient(rgba(38,7,7,.08) 2px,transparent 2px),linear-gradient(90deg,rgba(38,7,7,.08) 2px,transparent 2px);background-size:40px 40px}
.frame{position:absolute;inset:28px;border:5px solid #260707;border-radius:28px}
.left{position:absolute;left:80px;top:84px;width:640px}
.logo{height:84px;display:block}
h1{font-family:'Bricolage Grotesque';font-weight:800;font-size:64px;line-height:1.02;letter-spacing:-2.5px;margin-top:44px}
h1 span{color:#E00000}
.chips{display:flex;gap:14px;margin-top:36px}
.chip{font-family:'IBM Plex Mono';font-weight:600;font-size:23px;border:4px solid #260707;border-radius:999px;padding:6px 18px;box-shadow:5px 5px 0 #260707}
.url{position:absolute;left:80px;bottom:62px;font-family:'IBM Plex Mono';font-weight:600;font-size:26px}
.hero{position:absolute;right:56px;bottom:33px;height:560px}
</style></head><body><div class="frame"></div>
<div class="left">
  <img class="logo" src="${dataUrl(logoTrim, 'image/png')}" alt="">
  <h1>One Clear Picture of <span>Your Entire Cloud.</span></h1>
  <div class="chips">
    <span class="chip" style="background:#9FED72">Resources</span>
    <span class="chip" style="background:#FFA97B">Incidents</span>
    <span class="chip" style="background:#FFFFFF">Costs</span>
  </div>
</div>
<div class="url">tavrions.net</div>
<img class="hero" src="${dataUrl(heroPng, 'image/png')}" alt="">
</body></html>`;
  const tmp = fileURLToPath(new URL('./.og.html', import.meta.url));
  writeFileSync(tmp, html);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.goto(pathToFileURL(tmp).href);
    await page.evaluate(() => document.fonts.ready);
    const png = await page.screenshot();
    await sharp(png).png({ compressionLevel: 9, palette: false }).toFile(pub('og-image.png'));
  } finally {
    await browser.close();
    rmSync(tmp, { force: true });
  }
  console.log('og: og-image.png 1200x630');
}

writeFileSync(
  fileURLToPath(new URL('../src/data/imageSizes.json', import.meta.url)),
  JSON.stringify({ ...sizes, logoRatio: Number(logoRatio.toFixed(4)) }, null, 2) + '\n',
);
console.log('wrote src/data/imageSizes.json');

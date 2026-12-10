// Runs after "vite build". Writes one HTML file per route with its own title,
// description, canonical, Open Graph, Twitter and JSON-LD tags, then
// sitemap.xml, robots.txt and the Content-Security-Policy in .htaccess.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { routes } from '../src/data/routes.ts';
import { siteConfig } from '../src/siteConfig.ts';
// Social and listing profiles that have a link (empty ones are placeholders).
const profileUrls = [...siteConfig.socialLinks, ...siteConfig.citationLinks].map((l) => l.url).filter((u) => u.trim() !== '');

const dist = new URL('../dist/', import.meta.url);
// Pages are prerendered, so the app script is not needed for the first paint:
// fetch it after the HTML, CSS and fonts (fetchpriority=low).
const template = readFileSync(new URL('index.html', dist), 'utf8').replace('<script type="module" crossorigin src=', '<script type="module" fetchpriority="low" crossorigin src=');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const postal = (o) => ({
  '@type': 'PostalAddress',
  streetAddress: o.streetAddress,
  addressLocality: o.locality,
  ...(o.region ? { addressRegion: o.region } : {}),
  ...(o.postalCode ? { postalCode: o.postalCode } : {}),
  addressCountry: o.countryCode,
});
const primaryOffice = siteConfig.offices.find((o) => o.contactRole === 'Primary') ?? siteConfig.offices[0];

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteConfig.url}/#organization`,
  name: siteConfig.siteName,
  legalName: siteConfig.offices.map((o) => o.legalName).join(' / '),
  url: `${siteConfig.url}/`,
  logo: `${siteConfig.url}/images/logo.png`,
  image: `${siteConfig.url}/og-image.png`,
  email: siteConfig.contactEmail,
  foundingDate: siteConfig.foundingDate,
  founder: { '@type': 'Person', name: siteConfig.founder },
  // Primary contact details are the USA office; the Sri Lanka office is secondary.
  telephone: primaryOffice.phone,
  address: postal(primaryOffice),
  contactPoint: siteConfig.offices.map((o) => ({
    '@type': 'ContactPoint',
    telephone: o.phone,
    email: siteConfig.contactEmail,
    contactType: 'customer service',
    areaServed: o.countryCode,
    name: o.legalName,
  })),
  subOrganization: siteConfig.offices.map((o) => ({
    '@type': 'Organization',
    name: o.legalName,
    telephone: o.phone,
    address: postal(o),
  })),
  ...(profileUrls.length ? { sameAs: profileUrls } : {}),
};

const software = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Tavrions',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Cloud infrastructure monitoring and optimisation',
  operatingSystem: 'Web browser',
  url: `${siteConfig.url}/`,
  description:
    'Web application for managing cloud resource records, service configurations, utilisation and monitoring records, incidents and alerts, and cloud cost records, with an analytics dashboard, search, filtering and activity history.',
  publisher: { '@id': `${siteConfig.url}/#organization` },
};

const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function setTag(html, re, replacement, label) {
  const found = typeof re === 'string' ? html.includes(re) : re.test(html);
  if (!found) throw new Error(`postbuild: could not find ${label} in index.html`);
  return html.replace(re, replacement);
}

for (const r of routes) {
  const url = r.path === '/' ? `${siteConfig.url}/` : `${siteConfig.url}${r.path}`;
  let html = template;
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`, 'title');
  html = setTag(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(r.description)}" />`, 'description');
  html = setTag(html, /<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${r.inSitemap ? 'index, follow' : 'noindex'}" />`, 'robots');
  html = r.inSitemap
    ? setTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, 'canonical')
    : html.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '');
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(r.title)}" />`, 'og:title');
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(r.description)}" />`, 'og:description');
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, 'og:url');
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(r.title)}" />`, 'twitter:title');
  html = setTag(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(r.description)}" />`, 'twitter:description');
  html = setTag(html, '<!--JSONLD-->', `${jsonLd(organization)}\n    ${jsonLd(software)}`, 'JSON-LD marker');
  html = html.replace(/__CONTACT_EMAIL__/g, esc(siteConfig.contactEmail));
  // No separate hero preload: the hero <picture> (AVIF + WebP) is early in the prerendered HTML with fetchpriority=high.
  html = html.replace('<!--HERO_PRELOAD-->', '');
  writeFileSync(new URL(r.file, dist), html);
  console.log(`wrote ${r.file}`);
}

// sitemap.xml and robots.txt
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((r) => r.inSitemap)
  .map(
    (r) =>
      `  <url><loc>${r.path === '/' ? `${siteConfig.url}/` : siteConfig.url + r.path}</loc><lastmod>${today}</lastmod>${r.priority ? `<priority>${r.priority}</priority>` : ''}</url>`,
  )
  .join('\n')}
</urlset>
`;
writeFileSync(new URL('sitemap.xml', dist), sitemap);
writeFileSync(new URL('robots.txt', dist), `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.url}/sitemap.xml\n`);
console.log('wrote sitemap.xml and robots.txt');

// Content-Security-Policy with the hash of the single inline script.
const inline = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const hashes = inline.map((s) => `'sha256-${createHash('sha256').update(s).digest('base64')}'`);
// Third-party hosts allowed by the policy, derived from siteConfig.
const origin = (u) => new URL(u).origin;
const scriptHosts = [];
const connectHosts = [];
const frameHosts = [];
const imgHosts = [];
if (siteConfig.analyticsId) {
  scriptHosts.push('https://www.googletagmanager.com');
  connectHosts.push('https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://www.googletagmanager.com');
  imgHosts.push('https://*.google-analytics.com', 'https://www.googletagmanager.com');
}
// Formspree receives the contact and newsletter forms.
for (const u of [siteConfig.forms.contactEndpoint, siteConfig.forms.newsletterEndpoint]) if (u) connectHosts.push(origin(u));
// Google reCAPTCHA v2 (contact form).
if (siteConfig.forms.recaptchaSiteKey) {
  scriptHosts.push('https://www.google.com', 'https://www.gstatic.com');
  frameHosts.push('https://www.google.com', 'https://recaptcha.google.com');
  imgHosts.push('https://www.gstatic.com');
}
// Google Maps embeds on the contact page.
frameHosts.push('https://www.google.com', 'https://maps.google.com');
// Chatwoot live chat (after Accept).
if (siteConfig.chatwoot.websiteToken) {
  const cw = origin(siteConfig.chatwoot.baseUrl);
  scriptHosts.push(cw);
  connectHosts.push(cw, cw.replace(/^https:/, 'wss:'));
  frameHosts.push(cw);
  imgHosts.push(cw);
}
const uniq = (list) => [...new Set(list)].join(' ');
const csp = [
  "default-src 'self'",
  `script-src 'self' ${uniq([...hashes, ...scriptHosts])}`.trim(),
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${uniq(imgHosts)}`.trim(),
  "font-src 'self' data:",
  `connect-src 'self' ${uniq(connectHosts)}`.trim(),
  `frame-src ${frameHosts.length ? uniq(frameHosts) : "'none'"}`,
  "media-src 'self' blob:",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self' https://formspree.io",
  "object-src 'none'",
].join('; ');
const htaccessUrl = new URL('.htaccess', dist);
const htaccess = readFileSync(htaccessUrl, 'utf8');
if (!htaccess.includes('__CSP__')) throw new Error('postbuild: __CSP__ placeholder missing in .htaccess');
writeFileSync(htaccessUrl, htaccess.replace('__CSP__', csp));
console.log('wrote Content-Security-Policy into .htaccess');

// Inline the stylesheet into every page so it does not block the first paint.
// (About 7.5 KB gzipped. The @font-face rules stay first inside the <style>.)
{
  const { readdirSync, rmSync } = await import('node:fs');
  const cssFiles = readdirSync(new URL('assets/', dist)).filter((f) => f.endsWith('.css'));
  if (cssFiles.length !== 1) throw new Error(`postbuild: expected one CSS file, found ${cssFiles.length}`);
  const cssName = cssFiles[0];
  const css = readFileSync(new URL(`assets/${cssName}`, dist), 'utf8');
  const linkRe = new RegExp(`<link rel="stylesheet" crossorigin href="/assets/${cssName.replace('.', '\.')}">`);
  for (const r of routes) {
    const f = new URL(r.file, dist);
    const html = readFileSync(f, 'utf8');
    if (!linkRe.test(html)) throw new Error(`postbuild: stylesheet link not found in ${r.file}`);
    writeFileSync(f, html.replace(linkRe, () => `<style>${css}</style>`));
  }
  rmSync(new URL(`assets/${cssName}`, dist));
  console.log(`inlined ${cssName} into every page`);
}

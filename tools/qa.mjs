// Automated QA for the built site. Run "npm run build" first, then "npm run qa".
// Writes screenshots to docs/screenshots and a report to docs/qa-report.md.
// Exits with code 1 if any check fails.
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startServer } from './serve-dist.mjs';
import { routes } from '../src/data/routes.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const shots = join(root, 'docs', 'screenshots');
mkdirSync(shots, { recursive: true });

const PORT = 4180;
const BASE = `http://localhost:${PORT}`;
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const distFiles = walk(dist);
const textExt = new Set(['.html', '.js', '.css', '.xml', '.txt', '.json', '.webmanifest', '.svg']);
const textFiles = distFiles.filter((f) => textExt.has(extname(f)) || f.endsWith('.htaccess'));
const htmlFiles = distFiles.filter((f) => f.endsWith('.html'));
const htmlText = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&');

// ---------------------------------------------------------------- static checks
{
  const bad = [];
  for (const f of htmlFiles) {
    const raw = readFileSync(f, 'utf8');
    const t = htmlText(raw) + ' ' + [...raw.matchAll(/(?:content|alt|aria-label|title)="([^"]*)"/g)].map((m) => m[1]).join(' ');
    if (/[–—]/.test(t)) bad.push(relative(dist, f));
  }
  const srcBad = walk(join(root, 'src')).filter((f) => /[–—]/.test(readFileSync(f, 'utf8')));
  check('No em or en dashes in dist HTML text', bad.length === 0, bad.join(', '));
  check('No em or en dashes anywhere in src', srcBad.length === 0, srcBad.map((f) => relative(root, f)).join(', '));
}
{
  const hits = textFiles.filter((f) => /blog/i.test(readFileSync(f, 'utf8'))).map((f) => relative(dist, f));
  check('No blog link or blog text anywhere in dist', hits.length === 0, hits.join(', '));
}
{
  const images = distFiles.filter((f) => /\.(png|jpe?g|gif|webp|avif|svg|ico)$/i.test(f)).map((f) => relative(dist, f).replace(/\\/g, '/'));
  // Brand images only: generated icons/photos/logo in images/, plus favicons and the OG image at the root.
  const rootIcons = ['apple-touch-icon.png', 'favicon-32.png', 'favicon-48.png', 'favicon.ico', 'icon-192.png', 'icon-512.png', 'og-image.png'];
  const allowed = (i) =>
    rootIcons.includes(i) ||
    /^images\/icons\/[a-z0-9-]+\.svg$/.test(i) ||
    /^images\/(hero|usecase-[a-z]+)-\d+\.(webp|avif)$/.test(i) ||
    /^images\/logo(-\d+\.webp|\.png)$/.test(i);
  const unexpected = images.filter((i) => !allowed(i));
  check('Only brand image files in dist (no NVIDIA or cloud provider logos, no old artwork)', unexpected.length === 0, unexpected.join(', '));
  const vendorNames = images.filter((i) => /nvidia|aws|amazon|azure|microsoft|google|gcp/i.test(i));
  check('No vendor-named image files', vendorNames.length === 0, vendorNames.join(', '));
  const heavy = images.filter((i) => statSync(join(dist, i)).size > 300 * 1024 && i !== 'og-image.png');
  check('No image over 300 KB (photos are converted to WebP)', heavy.length === 0, heavy.join(', '));
  check('Old favicon and original source artwork are not in the upload', !images.includes('favicon.svg') && !images.some((i) => /\s|\(|[A-Z]/.test(i)));
  // Every image path referenced by the pages and scripts exists.
  const refs = new Set();
  for (const f of textFiles) {
    for (const m of readFileSync(f, 'utf8').matchAll(/\/(images\/[a-z0-9/-]+\.(?:webp|avif|svg|png)|[a-z0-9-]+\.(?:png|ico))\b/g)) refs.add(m[1]);
  }
  const missingRefs = [...refs].filter((r) => !distFiles.some((d) => relative(dist, d).replace(/\\/g, '/') === r));
  check(`All referenced images exist (${refs.size} paths)`, missingRefs.length === 0, missingRefs.join(', '));
  const logoWords = /(nvidia|aws|amazon|azure|microsoft|google|gcp)[^"]*\.(png|svg|jpe?g|webp)/i;
  const logoRefs = textFiles.filter((f) => logoWords.test(readFileSync(f, 'utf8'))).map((f) => relative(dist, f));
  check('No references to vendor logo image files', logoRefs.length === 0, logoRefs.join(', '));
}
{
  const claims = [/real[-\s]?time/i, /auto[-\s]?optimi[sz]/i, /integrates? with/i, /connects? to (aws|azure|gcp|google cloud)/i];
  const hits = [];
  // product.html holds the page supplied by the tech team, published word for word at the owner's request,
  // so it is not held to this wording rule.
  for (const f of htmlFiles.filter((x) => !x.endsWith('product.html'))) {
    const t = htmlText(readFileSync(f, 'utf8'));
    for (const re of claims) {
      const m = t.match(re);
      if (m) hits.push(`${relative(dist, f)}: "${t.slice(Math.max(0, m.index - 40), m.index + 60).replace(/\s+/g, ' ')}"`);
    }
  }
  // The FAQ answer "Does Tavrions connect to AWS..." is a question answered with "No", so it is allowed.
  const real = hits.filter((h) => !/Does Tavrions connect to AWS/i.test(h));
  check('No live integration claims (real-time, auto-optimise, integrates with)', real.length === 0, real.join(' | '));
}
{
  const missing = [];
  for (const r of routes) {
    const html = readFileSync(join(dist, r.file), 'utf8');
    const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const org = lds.find((d) => d['@type'] === 'Organization');
    const app = lds.find((d) => d['@type'] === 'SoftwareApplication');
    if (!org || !app) missing.push(`${r.file}: JSON-LD`);
    if (org && (!org.legalName.includes('Tavrions Solutions (Pvt) Ltd') || !org.legalName.includes('Tavrions Solutions LLC') || org.foundingDate !== '2024-09' || org.address?.addressCountry !== 'US' || org.telephone !== '+1 212 555 7294' || org.subOrganization?.length !== 2 || org.contactPoint?.[0]?.areaServed !== 'US'))
      missing.push(`${r.file}: Organization fields`);
    if (app && (app.aggregateRating || app.offers)) missing.push(`${r.file}: SoftwareApplication has rating or price`);
    if (!html.includes(`<title>${r.title.replace(/&/g, '&amp;')}</title>`)) missing.push(`${r.file}: title`);
    if (r.inSitemap && !html.includes(`<link rel="canonical" href="https://tavrions.net${r.path === '/' ? '/' : r.path}" />`)) missing.push(`${r.file}: canonical`);
    for (const tag of ['og:title', 'og:description', 'og:image', 'twitter:card']) if (!html.includes(tag)) missing.push(`${r.file}: ${tag}`);
    if (!html.includes('<main id="main"')) missing.push(`${r.file}: not prerendered`);
  }
  check('Per route title, canonical, OG, Twitter, JSON-LD and prerendered content', missing.length === 0, missing.join(', '));
  const sm = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
  check('sitemap.xml lists all public routes', routes.filter((r) => r.inSitemap).every((r) => sm.includes(`<loc>https://tavrions.net${r.path === '/' ? '/' : r.path}</loc>`)));
  check('robots.txt points to the sitemap', readFileSync(join(dist, 'robots.txt'), 'utf8').includes('Sitemap: https://tavrions.net/sitemap.xml'));
  const ht = readFileSync(join(dist, '.htaccess'), 'utf8');
  check('.htaccess present with CSP filled in and SPA fallback', ht.includes("script-src 'self' 'sha256-") && ht.includes('ErrorDocument 404 /404.html') && !ht.includes('__CSP__'));
  const firstCss = htmlFiles.map((f) => readFileSync(f, 'utf8').match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? '');
  check('@font-face is the first rule of the inlined CSS on every page', firstCss.every((c) => c.trimStart().startsWith('@font-face')));
  check('No Google Fonts links', !textFiles.some((f) => /fonts\.googleapis|fonts\.gstatic/.test(readFileSync(f, 'utf8'))));
  const formPages = htmlFiles.filter((f) => /<form/i.test(readFileSync(f, 'utf8'))).length;
  check(
    'Newsletter form on every page, no leftover PHP form scripts',
    formPages === htmlFiles.length && !distFiles.some((d) => d.endsWith('.php')),
  );
}

// ---------------------------------------------------------------- browser checks
const server = await startServer(PORT);
const browser = await chromium.launch();
const consoleErrors = [];

async function newPage(width, { consent = 'declined', reducedMotion = 'no-preference' } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion });
  if (consent) await ctx.addInitScript((c) => localStorage.setItem('tavrions_cookie_consent', c), consent);
  const page = await ctx.newPage();
  page.on('console', (m) => {
    // The deliberate unknown-address test returns a real 404 status, which Chrome logs. That one is expected.
    if (m.type() === 'error' && /status of 404/.test(m.text()) && /this-page-does-not-exist|no-such-page/.test(page.url())) return;
    // Google's own pages inside the map and reCAPTCHA frames log a "[Report Only]" policy notice. Nothing is blocked.
    if (m.type() === 'error' && /^\[Report Only\].*https:\/\/www\.google\.com/.test(m.text())) return;
    if (m.type() === 'error') consoleErrors.push(`${page.url()} [${width}] ${m.text()}`);
  });
  page.on('pageerror', (e) => consoleErrors.push(`${page.url()} [${width}] ${e.message}`));
  return page;
}
async function open(page, path) {
  // The Google Maps frames on /contact keep the network busy, so wait for load and then a quiet network for up to 8s.
  await page.goto(BASE + path, { waitUntil: 'load' });
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => document.querySelectorAll('.reveal').forEach((e) => e.classList.add('is-in')));
  // Full-page screenshots never scroll, so load lazy images up front.
  await page.evaluate(async () => {
    const imgs = [...document.querySelectorAll('img')];
    imgs.forEach((i) => (i.loading = 'eager'));
    await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => ((i.onload = r), (i.onerror = r))))));
  });
  await page.waitForTimeout(400);
}
const slug = (p) => (p === '/' ? 'home' : p.slice(1));

const pageRoutes = routes.filter((r) => r.path !== '/404').map((r) => r.path).concat('/this-page-does-not-exist');
const overflow = [];
const labelProblems = [];
const contrastProblems = [];
const linkSet = new Set();
const hashLinks = [];

for (const width of [1440, 1024, 768, 390]) {
  const page = await newPage(width);
  for (const path of pageRoutes) {
    await open(page, path);
    const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    if (o.sw > o.iw) overflow.push(`${path}@${width}: ${o.sw}px > ${o.iw}px`);
    if (width === 1440 || width === 390) {
      await page.screenshot({ path: join(shots, `${slug(path === '/this-page-does-not-exist' ? '/404' : path)}-${width}.png`), fullPage: true, animations: 'disabled' });
    }
    if (width === 1440) {
      // every drawn panel carries its label
      const missing = await page.evaluate(() =>
        [...document.querySelectorAll('.demo-card, .feature-art, .ticker')]
          .filter((el) => !el.querySelector('[data-illustrative-label]') || el.querySelector('[data-illustrative-label]').textContent.trim() !== 'Illustrative preview')
          .map((el) => el.className),
      );
      if (missing.length) labelProblems.push(`${path}: ${missing.join(', ')}`);
      // links
      const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')));
      for (const l of links) {
        if (l.startsWith('/')) linkSet.add(l.split('#')[0]);
        if (l.includes('#')) hashLinks.push({ from: path, href: l });
      }
      // runtime contrast audit of visible text
      const bad = await page.evaluate(() => {
        // Paint the colour on a 1px canvas and read it back, so every CSS colour format
        // (rgb, oklab, color-mix from Tailwind opacity classes) becomes plain RGBA.
        const cv = document.createElement('canvas');
        cv.width = cv.height = 1;
        const cx = cv.getContext('2d', { willReadFrequently: true });
        const parse = (c) => {
          if (!c || c === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
          cx.clearRect(0, 0, 1, 1);
          cx.fillStyle = '#000';
          cx.fillStyle = c;
          cx.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = cx.getImageData(0, 0, 1, 1).data;
          return { r, g, b, a: a / 255 };
        };
        const L = ({ r, g, b }) => {
          const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
          return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
        };
        const bgOf = (el) => {
          for (let e = el; e; e = e.parentElement) {
            const c = parse(getComputedStyle(e).backgroundColor);
            if (c && c.a > 0.5) return c;
          }
          return { r: 255, g: 255, b: 255, a: 1 };
        };
        const out = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const seen = new Set();
        while (walker.nextNode()) {
          const n = walker.currentNode;
          if (!n.textContent.trim()) continue;
          const el = n.parentElement;
          if (!el || seen.has(el)) continue;
          seen.add(el);
          if (el.closest('[aria-hidden="true"], .sr-only, svg, [hidden], noscript, script, style')) continue;
          const cs = getComputedStyle(el);
          if (cs.visibility === 'hidden' || cs.display === 'none') continue;
          const rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) continue;
          const fg = parse(cs.color);
          const bg = bgOf(el);
          const ratio = (Math.max(L(fg), L(bg)) + 0.05) / (Math.min(L(fg), L(bg)) + 0.05);
          const size = parseFloat(cs.fontSize);
          const large = size >= 24 || (size >= 18.66 && parseInt(cs.fontWeight) >= 700);
          if (ratio < (large ? 3 : 4.5)) out.push(`"${n.textContent.trim().slice(0, 40)}" ${cs.color} on rgb(${bg.r},${bg.g},${bg.b}) = ${ratio.toFixed(2)} (${size}px)`);
        }
        return out;
      });
      contrastProblems.push(...bad.map((b) => `${path}: ${b}`));
    }
  }
  await page.context().close();
}
check('No horizontal scroll at 1440, 1024, 768 and 390 on every page', overflow.length === 0, overflow.join('; '));
check('Every illustrative panel has the "Illustrative preview" label', labelProblems.length === 0, labelProblems.join('; '));
check('Runtime contrast of all visible text meets WCAG AA', contrastProblems.length === 0, contrastProblems.slice(0, 10).join('; '));

// internal links resolve
{
  const broken = [];
  for (const l of linkSet) {
    const res = await fetch(BASE + l);
    if (res.status !== 200) broken.push(`${l} -> ${res.status}`);
  }
  const page = await newPage(1440);
  for (const { from, href } of hashLinks) {
    const [p, h] = href.split('#');
    const target = p || from;
    await page.goto(BASE + target, { waitUntil: 'load' });
    if (!(await page.$(`#${h}`))) broken.push(`${from}: ${href}`);
  }
  const unknown = await fetch(BASE + '/no-such-page');
  check(`All internal links resolve (${linkSet.size} paths, ${hashLinks.length} anchors)`, broken.length === 0, broken.join(', '));
  check('Unknown address returns 404 status with the app shell', unknown.status === 404 && (await unknown.text()).includes('This page is not in our registry'));

  // fonts actually used (CDP platform fonts, not just the CSS stack)
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root: docRoot } = await cdp.send('DOM.getDocument');
  const used = {};
  for (const [label, sel] of [
    ['heading (h1)', 'h1'],
    ['paragraph', '.hero-lead'],
    ['numeral', '.section-num'],
  ]) {
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: docRoot.nodeId, selector: sel });
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
    const computed = await page.$eval(sel, (e) => getComputedStyle(e).fontFamily);
    used[label] = { rendered: fonts.map((f) => f.familyName).join(', '), computed };
  }
  const fontOk =
    /Bricolage Grotesque/.test(used['heading (h1)'].rendered) && /IBM Plex Sans/.test(used.paragraph.rendered) && /IBM Plex Mono/.test(used.numeral.rendered);
  check('Brand fonts rendered (heading, paragraph, numeral)', fontOk, Object.entries(used).map(([k, v]) => `${k}: ${v.rendered}`).join('; '));
  globalThis.__fonts = used;

  // no quotation marks in team scenario cards, testimonials hidden
  const scen = await page.$$eval('[data-scenario-card]', (els) => els.map((e) => e.textContent));
  check(
    'Team scenario cards: 5 cards, no quotation marks, no "said" wording',
    scen.length === 5 && scen.every((t) => !/["“”‘’«»]/.test(t) && !/\bsaid\b/i.test(t)),
  );
  check('Testimonials section hidden while the list is empty', (await page.$$('blockquote')).length === 0 && !(await page.$('#testimonials-title')));
  check(
    'Home page has the contact form and the footer newsletter',
    Boolean(await page.$('#talk-to-us [data-contact-form]')) && Boolean(await page.$('footer [data-newsletter-form]')),
  );
  await page.context().close();
}

// forms: contact form (Formspree + reCAPTCHA v2) and newsletter (Formspree).
// Formspree and Google are intercepted in the browser, so no test data leaves this machine.
{
  const { siteConfig } = await import('../src/siteConfig.ts');
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem('tavrions_cookie_consent', 'declined'));
  const sent = [];
  let formspreeReply = { status: 200, body: { ok: true } };
  await ctx.route('https://formspree.io/**', async (route) => {
    const req = route.request();
    sent.push({ url: req.url(), headers: req.headers(), body: JSON.parse(req.postData() || '{}') });
    await route.fulfill({ status: formspreeReply.status, contentType: 'application/json', body: JSON.stringify(formspreeReply.body) });
  });
  const recaptchaRequests = [];
  // Stand-in for Google's reCAPTCHA script: renders a checkbox that returns a test token.
  await ctx.route('https://www.google.com/recaptcha/**', async (route) => {
    recaptchaRequests.push(route.request().url());
    const onload = new URL(route.request().url()).searchParams.get('onload');
    await route.fulfill({
      contentType: 'text/javascript',
      body: `window.grecaptcha = {
        render: function (el, o) {
          window.__captchaOpts = o;
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'stub-captcha'; b.textContent = "I'm not a robot (test)";
          b.style.cssText = 'width:304px;height:78px;border:1px solid #ccc;background:#f9f9f9';
          b.onclick = function () { o.callback('test-token-123'); };
          el.appendChild(b); return 0;
        },
        reset: function () {}, getResponse: function () { return ''; }
      };
      window['${onload}'] && window['${onload}']();`,
    });
  });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => consoleErrors.push(`${p.url()} [forms] ${e.message}`));
  await open(p, '/contact');
  const form = p.locator('main [data-contact-form]');

  const unlabeled = await p.$$eval('form input:not([type=hidden]), form select, form textarea', (els) =>
    els.filter((el) => !el.closest('.hp') && !(el.id && document.querySelector(`label[for="${el.id}"]`))).map((el) => el.id || el.name),
  );
  check('Every form field has a label', unlabeled.length === 0, unlabeled.join(', '));
  await p.waitForSelector('main .stub-captcha', { timeout: 5000 }).catch(() => {});
  check('reCAPTCHA box shows without clicking when the form is on screen', (await p.locator('main .stub-captcha').count()) === 1);

  // empty submit: field errors, captcha error, nothing sent
  await form.locator('button[type=submit]').click();
  await p.waitForSelector('main .stub-captcha', { timeout: 5000 }).catch(() => {});
  const errs = await form.locator('.field-error').count();
  const focused = await p.evaluate(() => document.activeElement?.id);
  check(
    'Contact form: empty submit shows field and security check errors, focuses Name, sends nothing',
    errs === 5 && focused === 'contact-name' && sent.length === 0,
    `errors ${errs}, focus ${focused}`,
  );
  check(
    'reCAPTCHA v2 loads with the site key (explicit render)',
    recaptchaRequests.some((u) => u.includes('render=explicit')) &&
      (await p.evaluate(() => window.__captchaOpts?.sitekey)) === siteConfig.forms.recaptchaSiteKey,
  );
  await form.screenshot({ path: join(shots, 'contact-form-errors-1440.png'), animations: 'disabled' });

  // filled in but captcha not ticked: still nothing sent
  await p.fill('#contact-name', 'QA Tester');
  await p.fill('#contact-email', 'qa.tester@example.com');
  await p.fill('#contact-company', 'Example Ltd');
  await p.selectOption('#contact-topic', 'FinOps analytics');
  await p.fill('#contact-message', 'Automated QA message: please ignore this test.');
  await form.locator('button[type=submit]').click();
  check('Contact form is not sent until the reCAPTCHA box is ticked', sent.length === 0 && (await form.locator('.field-error').count()) === 1);

  await p.click('main .stub-captcha');
  await form.screenshot({ path: join(shots, 'contact-form-filled-1440.png'), animations: 'disabled' });
  await form.locator('button[type=submit]').click();
  await p.waitForSelector('main .form-done', { timeout: 8000 }).catch(() => {});
  const c = sent[0];
  check(
    'Contact form posts JSON to the Formspree contact endpoint with the reCAPTCHA token',
    Boolean(await p.$('main .form-done')) &&
      sent.length === 1 &&
      c.url === siteConfig.forms.contactEndpoint &&
      c.headers.accept === 'application/json' &&
      c.body.email === 'qa.tester@example.com' &&
      c.body.name === 'QA Tester' &&
      c.body.topic === 'FinOps analytics' &&
      c.body['g-recaptcha-response'] === 'test-token-123' &&
      c.body._gotcha === '' &&
      /Website enquiry/.test(c.body.subject),
    c ? Object.keys(c.body).join(', ') : 'nothing sent',
  );
  await p.locator('main .form-done').screenshot({ path: join(shots, 'contact-form-sent-1440.png'), animations: 'disabled' });

  // Formspree error reply is shown to the visitor
  formspreeReply = { status: 422, body: { error: 'Validation errors', errors: [{ field: 'email', code: 'TYPE_EMAIL', message: 'should be an email' }] } };
  await p.click('main .form-done button');
  await p.fill('#contact-name', 'QA Tester');
  await p.fill('#contact-email', 'qa.tester@example.com');
  await p.selectOption('#contact-topic', 'General question');
  await p.fill('#contact-message', 'Second automated QA message, please ignore.');
  await p.waitForSelector('main .stub-captcha', { timeout: 5000 }).catch(() => {});
  await p.click('main .stub-captcha');
  await form.locator('button[type=submit]').click();
  await p.waitForSelector('main .form-alert', { timeout: 5000 }).catch(() => {});
  const alertShown = Boolean(await p.$('main .form-alert'));
  const emailErr = (await p.textContent('#contact-email-error').catch(() => '')) ?? '';
  check('Formspree errors are shown (general alert and field message)', alertShown && /should be an email/.test(emailErr));
  formspreeReply = { status: 200, body: { ok: true } };

  // newsletter
  sent.length = 0;
  const nl = p.locator('footer [data-newsletter-form]');
  await nl.scrollIntoViewIfNeeded();
  await p.fill('#nl-email', 'reader@example.com');
  await nl.locator('button[type=submit]').click();
  const consentErr = (await p.$$('#nl-consent-error')).length === 1 && sent.length === 0;
  await nl.screenshot({ path: join(shots, 'newsletter-error-1440.png'), animations: 'disabled' });
  await p.check('#nl-consent');
  await nl.locator('button[type=submit]').click();
  await p.waitForFunction(() => /signed up/.test(document.querySelector('.nl-status')?.textContent ?? ''), null, { timeout: 8000 }).catch(() => {});
  const nlOk = /signed up/.test((await nl.locator('.nl-status').textContent()) ?? '');
  const n = sent[0];
  check(
    'Newsletter requires consent, then posts to the Formspree newsletter endpoint',
    consentErr && nlOk && sent.length === 1 && n.url === siteConfig.forms.newsletterEndpoint && n.body.email === 'reader@example.com' && Boolean(n.body.consent),
  );
  await nl.screenshot({ path: join(shots, 'newsletter-done-1440.png'), animations: 'disabled' });

  // mobile layout with the reCAPTCHA box showing
  await p.setViewportSize({ width: 390, height: 900 });
  await open(p, '/contact');
  await p.focus('#contact-name');
  await p.waitForSelector('main .stub-captcha', { timeout: 5000 }).catch(() => {});
  const ow = await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  check('Contact page with form and security check has no horizontal scroll at 390', ow);
  await p.locator('main [data-contact-form]').screenshot({ path: join(shots, 'contact-form-390.png'), animations: 'disabled' });
  await ctx.close();
}

// Chatwoot loads only after Accept
{
  const { siteConfig } = await import('../src/siteConfig.ts');
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const chatRequests = [];
  await ctx.route(`${siteConfig.chatwoot.baseUrl}/**`, async (route) => {
    chatRequests.push(route.request().url());
    await route.fulfill({
      contentType: 'text/javascript',
      body: 'window.chatwootSDK = { run: function (o) { window.__chatRun = o; } };',
    });
  });
  const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  const before = chatRequests.length;
  await p.click('.cookie-banner .btn-primary');
  await p.waitForFunction(() => Boolean(window.__chatRun), null, { timeout: 5000 }).catch(() => {});
  const run = await p.evaluate(() => window.__chatRun);
  check(
    'Chatwoot: not loaded before consent, loaded with the website token after Accept',
    before === 0 &&
      chatRequests.some((u) => u.endsWith('/packs/js/sdk.js')) &&
      run?.websiteToken === siteConfig.chatwoot.websiteToken &&
      run?.baseUrl === siteConfig.chatwoot.baseUrl,
  );
  await p.reload({ waitUntil: 'networkidle' });
  check('Chatwoot loads again on later visits once accepted', chatRequests.filter((u) => u.endsWith('/packs/js/sdk.js')).length >= 2);
  await ctx.close();
}

// CSP allows the services the site uses; only the public reCAPTCHA key is in the build
{
  const { siteConfig } = await import('../src/siteConfig.ts');
  const ht = readFileSync(join(dist, '.htaccess'), 'utf8');
  const csp = ht.match(/Content-Security-Policy "([^"]+)"/)?.[1] ?? '';
  const need = ['https://formspree.io', 'https://www.google.com', 'https://www.gstatic.com', 'https://app.chatwoot.com', 'wss://app.chatwoot.com'];
  check('Content-Security-Policy allows Formspree, reCAPTCHA and Chatwoot', need.every((x) => csp.includes(x)), need.filter((x) => !csp.includes(x)).join(', '));
  // reCAPTCHA keys look like 6L + 38 characters. Any key in the build other than the public site key would be a leak.
  const keys = new Set(textFiles.flatMap((f) => readFileSync(f, 'utf8').match(/\b6L[0-9A-Za-z_-]{38}\b/g) ?? []));
  const leaked = [...keys].filter((k) => k !== siteConfig.forms.recaptchaSiteKey);
  check('Only the public reCAPTCHA site key is in the built site (no secret key)', leaked.length === 0, `${leaked.length} other key(s) found`);
}

// navigation and call-to-action rules
{
  const p = await newPage(1440);
  await open(p, '/');
  const nav = await p.$$eval('.nav-desktop a', (a) => a.map((x) => x.textContent.trim()));
  const headerBtn = await p.$eval('.header-cta', (a) => ({ text: a.textContent.trim(), href: a.getAttribute('href') }));
  check('Nav has no Product link; header button is "Explore Tavrix" to /product', !nav.includes('Product') && headerBtn.text === 'Explore Tavrix' && headerBtn.href === '/product', `nav: ${nav.join(', ')}`);
  const hero = await p.$$eval('.hero-actions a', (a) => a.map((x) => ({ text: x.textContent.trim(), href: x.getAttribute('href') })));
  check(
    'Hero: Talk to us goes to the Talk to us section, second button to /product',
    hero.length === 2 && hero[0].href === '#talk-to-us' && hero[1].href === '/product',
    JSON.stringify(hero),
  );
  const talk = await p.$('#talk-to-us h2');
  const mailInTalk = await p.$$eval('#talk-to-us a[href^="mailto:"]', (a) => a.length);
  const talkBtnsMail = await p.$$eval('a', (a) => a.filter((x) => /talk to us/i.test(x.textContent) && x.href.startsWith('mailto:')).length);
  check('Talk to us section exists, and no Talk to us button opens email', Boolean(talk) && mailInTalk === 0 && talkBtnsMail === 0);
  await p.locator('#talk-to-us').screenshot({ path: join(shots, 'talk-to-us-section-1440.png'), animations: 'disabled' });
  await open(p, '/features');
  await p.click('.cta-band a.btn');
  // Waits for the home page chunk to load and the smooth scroll to finish.
  const inView = await p
    .waitForFunction(
      () => {
        const e = document.getElementById('talk-to-us');
        return e && Math.abs(e.getBoundingClientRect().top) < 200;
      },
      null,
      { timeout: 5000 },
    )
    .then(
      () => true,
      () => false,
    );
  check('Talk to us from another page lands on the home section', inView && new URL(p.url()).hash === '#talk-to-us');
  await open(p, '/product');
  // Every link on the product page that leaves the site (the demo buttons) goes to the dashboard.
  const productBtns = await p.$$eval('main a[href^="http"]', (a) => a.map((x) => x.href));
  check('Product page buttons lead only to the dashboard', productBtns.length > 0 && productBtns.every((h) => h === 'https://app.tavrions.net/'), productBtns.join(', '));
  await p.context().close();
}

// interactive screenshots and keyboard checks
{
  // cookie banner (fresh visitor)
  for (const w of [1440, 390]) {
    const p = await newPage(w, { consent: null });
    await p.goto(BASE + '/', { waitUntil: 'networkidle' });
    const banner = await p.$('.cookie-banner');
    if (w === 1440) check('Cookie banner shows for a new visitor', Boolean(banner));
    await p.screenshot({ path: join(shots, `cookie-banner-${w}.png`), animations: 'disabled' });
    if (w === 1440) {
      await p.click('.cookie-banner .btn-secondary');
      const stored = await p.evaluate(() => localStorage.getItem('tavrions_cookie_consent'));
      const scripts = await p.$$eval('script[src]', (s) => s.map((x) => x.src).filter((u) => !u.includes('/assets/')));
      check('Decline stores the choice and loads no optional scripts', stored === 'declined' && scripts.length === 0 && !(await p.$('.cookie-banner')));
    }
    await p.context().close();
  }

  const p = await newPage(390);
  await open(p, '/');
  // keyboard: first Tab reaches the skip link
  await p.keyboard.press('Tab');
  check('First Tab focuses the skip link', (await p.evaluate(() => document.activeElement?.className)) === 'skip-link');
  // mobile menu
  await p.click('.menu-toggle');
  await p.waitForTimeout(200);
  const menuOpen = await p.$eval('#mobile-menu', (e) => !e.hidden);
  const focusInMenu = await p.evaluate(() => Boolean(document.activeElement?.closest('#mobile-menu')));
  await p.screenshot({ path: join(shots, 'mobile-menu-open-390.png'), animations: 'disabled' });
  await p.keyboard.press('Escape');
  const menuClosed = await p.$eval('#mobile-menu', (e) => e.hidden);
  const focusBack = await p.evaluate(() => document.activeElement?.classList.contains('menu-toggle'));
  check('Mobile menu opens, moves focus in, closes on Escape and returns focus', menuOpen && focusInMenu && menuClosed && focusBack);
  await p.context().close();

  const d = await newPage(1440);
  await open(d, '/');
  // FAQ
  const faqBtn = d.locator('.faq-item button').first();
  await faqBtn.focus();
  await d.keyboard.press('Enter');
  const faqOpen = (await faqBtn.getAttribute('aria-expanded')) === 'true' && (await d.$eval('#faq-a-0', (e) => !e.hidden));
  check('FAQ opens with Enter', faqOpen);
  await d.locator('.faq').screenshot({ path: join(shots, 'faq-open-1440.png'), animations: 'disabled' });
  // tabs
  const firstTab = d.locator('[role="tab"]').first();
  await firstTab.focus();
  await d.keyboard.press('ArrowRight');
  const sel = await d.$$eval('[role="tab"]', (t) => t.map((x) => x.getAttribute('aria-selected')));
  const focusedTab = await d.evaluate(() => document.activeElement?.id);
  await d.keyboard.press('End');
  const endSel = await d.$$eval('[role="tab"]', (t) => t.map((x) => x.getAttribute('aria-selected')));
  check('Tabs follow arrow keys and End', sel[1] === 'true' && focusedTab === 'tab-planning' && endSel[2] === 'true');
  await d.keyboard.press('Home');
  await d.keyboard.press('ArrowRight');
  await d.locator('.tabs').screenshot({ path: join(shots, 'tabs-second-1440.png'), animations: 'disabled' });
  // cost lens
  await d.locator('.cost-lens').screenshot({ path: join(shots, 'cost-lens-state-1-1440.png'), animations: 'disabled' });
  const before = await d.$eval('.cost-summary', (e) => e.textContent);
  await d.getByRole('button', { name: 'Development' }).first().press('Enter');
  await d.getByRole('button', { name: 'Staging' }).first().click();
  const after = await d.$eval('.cost-summary', (e) => e.textContent);
  check('Cost lens toggles change the figures (keyboard and click)', before !== after, `${before.trim()} -> ${after.trim()}`);
  await d.locator('.cost-lens').screenshot({ path: join(shots, 'cost-lens-state-2-1440.png'), animations: 'disabled' });
  // incident board
  const card = d.locator('.inc-summary').first();
  await card.focus();
  await d.keyboard.press('Enter');
  const expanded = (await card.getAttribute('aria-expanded')) === 'true';
  check('Incident card expands with Enter', expanded);
  await d.locator('.incident-board').screenshot({ path: join(shots, 'incident-board-expanded-1440.png'), animations: 'disabled' });
  await d.locator('.gauges').screenshot({ path: join(shots, 'gauges-1440.png'), animations: 'disabled' });
  // ticker pauses on hover
  await d.hover('.ticker-viewport');
  const playState = await d.$eval('.ticker-track', (e) => getComputedStyle(e).animationPlayState);
  check('Ticker pauses on hover', playState === 'paused');
  // client routing keeps working and updates the title
  await d.click('.nav-desktop a[href="/features"]');
  await d.waitForSelector('#features-title');
  check('Client side navigation updates the page title', (await d.title()) === 'Features | Tavrions');
  await d.context().close();

  // reduced motion
  const r = await newPage(1440, { reducedMotion: 'reduce' });
  await r.goto(BASE + '/', { waitUntil: 'networkidle' });
  const anim = await r.evaluate(() => ({
    ticker: getComputedStyle(document.querySelector('.ticker-track')).animationName,
    // Any element on the page that is still animating or transitioning.
    moving: [...document.querySelectorAll('*')].filter((el) => {
      const cs = getComputedStyle(el);
      return cs.animationName !== 'none' || parseFloat(cs.transitionDuration) > 0;
    }).length,
    reveal: getComputedStyle(document.querySelector('.reveal')).opacity,
  }));
  check('prefers-reduced-motion: no animation at all', anim.ticker === 'none' && anim.moving === 0 && anim.reveal === '1', JSON.stringify(anim));
  await r.screenshot({ path: join(shots, 'home-reduced-motion-1440.png'), animations: 'disabled' });
  await r.context().close();
}

check('No console errors on any page', consoleErrors.length === 0, consoleErrors.slice(0, 5).join(' | '));

await browser.close();
server.close();

// ---------------------------------------------------------------- report
const passed = results.filter((r) => r.ok).length;
const md = [
  '# QA report',
  '',
  `Generated ${new Date().toISOString()} by tools/qa.mjs against the built dist folder.`,
  '',
  `**${passed} of ${results.length} checks passed.**`,
  '',
  '| Result | Check | Detail |',
  '| --- | --- | --- |',
  ...results.map((r) => `| ${r.ok ? 'PASS' : 'FAIL'} | ${r.name} | ${(r.detail || '').replace(/\|/g, '/').slice(0, 300)} |`),
  '',
  '## Fonts in use (from Chromium, not just the CSS stack)',
  '',
  ...Object.entries(globalThis.__fonts ?? {}).map(([k, v]) => `- ${k}: rendered with **${v.rendered}** (computed: ${v.computed})`),
  '',
  '## Screenshots',
  '',
  ...readdirSync(shots).sort().map((f) => `- screenshots/${f}`),
  '',
].join('\n');
writeFileSync(join(root, 'docs', 'qa-report.md'), md);
console.log(`\n${passed}/${results.length} checks passed. Report: docs/qa-report.md`);
process.exit(passed === results.length ? 0 : 1);

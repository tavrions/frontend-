# Tavrions website (tavrions.net)

React + Vite + TypeScript static site. The build output is a plain `dist` folder you upload to the PHP/cPanel host by FTP. The only server code is two small PHP scripts in `dist/api` that handle the contact form and the newsletter sign up.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # live development server at http://localhost:5173
npm run build      # production build into dist/
npm run serve      # open the built site at http://localhost:4173 (same rules as .htaccess)
```

`npm run build` does, in order: contrast check (fails the build on any problem), TypeScript check, Vite build, per-page meta tags + JSON-LD + sitemap.xml + robots.txt + CSP, CSS inlining, and prerendering of every page with React's server renderer.

### Checks

```bash
npm run qa          # Playwright checks + screenshots into docs/screenshots, report in docs/qa-report.md
npm run lighthouse  # Lighthouse mobile, 3 runs per page, reports in docs/lighthouse/
npm run contrast    # colour contrast gate on its own
```

`qa` and `lighthouse` need Playwright's Chromium once: `npx playwright install chromium`.

## Upload by FTP

1. Run `npm run build`.
2. Open your FTP client and go to the web folder of the domain (usually `public_html`).
3. Upload **the contents of** `dist` (not the `dist` folder itself), including the hidden `.htaccess` file. Turn on "show hidden files" in your FTP client so you can see it.
4. Overwrite existing files. Old files in `assets/` can be deleted; new builds use new file names.

The `.htaccess` file serves real files and folders first, maps clean addresses such as `/features` to `features.html`, and serves `404.html` (which boots the full app) with a real 404 status for unknown addresses. It also sets long caching for `assets/`, no caching for HTML, security headers (including a Content-Security-Policy generated at build time) and blocks dotfiles. To force HTTPS, remove the `#` in front of the two HTTPS lines once the SSL certificate is active.

## Contact form, newsletter and live chat

All three are hosted services, so the site stays fully static. Settings are in `src/siteConfig.ts`.

- **Contact form** (home page Talk to us section and the Contact page) posts to Formspree, form `mgakrjeo` (`forms.contactEndpoint`). Formspree emails each message to the address set in your Formspree account.
- **reCAPTCHA v2 checkbox** protects the contact form. The public site key is `forms.recaptchaSiteKey`. The checkbox loads only when a visitor starts using the form, so it does not slow down the page.
  - **The secret key never goes in this project.** In Formspree, open form `mgakrjeo` > Settings > CAPTCHA, choose **Custom reCAPTCHA**, and paste the secret key there.
  - In the Google reCAPTCHA admin console, the key's domain list must include `tavrions.net` (add `localhost` too if you want to try the form locally).
- **Newsletter** (footer of every page) posts to Formspree, form `mkjrklnr` (`forms.newsletterEndpoint`). The visitor must tick the consent box. Sign ups are listed in that Formspree form and can be exported as CSV. Keep CAPTCHA **off** for this form in Formspree (it has no reCAPTCHA box).
- **Sending newsletters:** the site only collects sign ups. Send newsletters from an email service, and include an unsubscribe link in every email (the Privacy Policy promises this).
- **Live chat (Chatwoot)** uses `chatwoot.baseUrl` and `chatwoot.websiteToken`. It loads only after the visitor selects **Accept** in the cookie banner. Set `websiteToken` to `''` to turn it off.
- **Spam protection:** client side validation, the Formspree honeypot field `_gotcha`, reCAPTCHA on the contact form, plus Formspree's own spam filtering.
- **Security policy:** the Content-Security-Policy in `.htaccess` is generated at build time and already allows Formspree, Google reCAPTCHA and Chatwoot. If you change a service URL, rebuild.
- **Testing:** `npm run qa` tests both forms and the chat with stand-ins for Formspree, Google and Chatwoot, so no test messages are sent to your real inbox.

## Where to change things

| What | File |
| --- | --- |
| Company facts, email, offices, phones, founder, founding date | `src/siteConfig.ts` |
| Team members on the About page (name, role, optional LinkedIn; an empty name is hidden) | `src/siteConfig.ts` (`team`) |
| Dashboard link (product page buttons) | `src/siteConfig.ts` (`dashboardUrl`, now https://app.tavrions.net) |
| "Talk to us" section on the home page (hero and plan buttons scroll here) | `src/components/TalkSection.tsx` |
| Header button "Explore product" and nav links | `src/components/Header.tsx` |
| Social links and listings (LinkedIn, Facebook, X, Pinterest, YouTube, F6S, Crunchbase), shown with icons in the footer, the Talk to us section, the Contact page and JSON-LD. An entry with an empty `url` is hidden | `src/siteConfig.ts` (`socialLinks`, `citationLinks`) |
| Form endpoints, reCAPTCHA site key, Chatwoot chat, analytics id | `src/siteConfig.ts` (`forms`, `chatwoot`, `analyticsId`) |
| Page titles and meta descriptions | `src/data/routes.ts` |
| Home page text | `src/pages/Home.tsx` |
| Capabilities (Home and Features) | `src/data/capabilities.ts` |
| Use case tabs | `src/data/useCases.ts` |
| FAQ | `src/data/faq.ts` |
| "Built for teams like yours" role scenario cards | `src/data/teamScenarios.ts` |
| Sample numbers in the demos (cost lens, incidents, gauges, ticker) | `src/data/demoData.ts` |
| Product page (text and layout, Tailwind classes) | `src/pages/Product.tsx`, styles in `src/styles/product.css` |
| About, Contact, Privacy, Terms | `src/pages/*.tsx` |
| Colours, fonts, spacing | `src/styles/main.css` (tokens at the top, in `:root`) |

**Colours.** Only the brand tokens (`--red`, `--peach`, `--cream`, `--lime`, `--white`, `--ink`) and tints made from them with white are allowed. The build fails if another hex colour appears in the CSS or if any text pair falls below WCAG AA (4.5:1 normal text, 3:1 large text). If you add a new text and background combination that is inherited rather than set in one CSS rule, add it to `tools/contrast-pairs.json`. Mark rules that only ever hold large text with the comment `/* contrast:large */`.

**Fonts.** Self-hosted in `public/fonts` (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono, all under the SIL Open Font License). The `@font-face` rules must stay at the very top of `main.css`; the QA script checks this and also asks Chromium which font actually rendered. To refresh the font files: `npm run fonts && npm run fonts:subset`.

**Images.** All artwork starts in `design/source/` (the original files from the designer: logo, favicon, hero, use-case photos and icons). Do not put originals in `public/`, because everything there is uploaded.

- Run `npm run assets` after adding or changing a file in `design/source/`. It writes the optimised files into `public/`:
  - `public/images/icons/*.svg`: icons with web-safe names.
  - `public/images/hero-*` and `usecase-*`: photos in AVIF and WebP at several widths. The originals are 2 to 3.4 MB each, and the converted files are 25 to 75 KB.
  - `public/images/logo-*.webp` and `logo.png`: the logo, trimmed.
  - `favicon.ico`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`, `icon-192.png` and `icon-512.png`, from `Favicon.svg`.
  - `og-image.png` (1200x630, for link previews), made from the logo and hero.
- **Which image goes where:** icon names are mapped in `tools/gen-assets.mjs` (`iconFiles`), and their use on pages is set in `src/data/images.ts`, `src/data/capabilities.ts`, `src/pages/Home.tsx`, `src/pages/About.tsx` and `src/components/TeamScenarios.tsx`.
- **To replace an image,** keep the same filename in `design/source/` and run `npm run assets`, then `npm run build`.

## Real testimonials

The site never shows invented quotes. `src/data/testimonials.ts` starts as an empty list, and the testimonials section renders nothing until a qualifying entry exists.

To add one:

1. Get the customer's **written permission** to publish their words, name, role and company. Keep that permission on file (email or signed form).
2. Add an entry to `src/data/testimonials.ts`:
   ```ts
   {
     quote: 'Their exact words, as approved.',
     name: 'Full name',
     role: 'Job title',
     company: 'Company name',
     consent: true,   // written permission received
     verified: true,  // someone at Tavrions checked wording and permission
   }
   ```
3. Only entries with **both** `consent: true` and `verified: true` are shown. Rebuild and upload.

Do not add quotes to the role scenario cards in `teamScenarios.ts`; those are role descriptions, not customer statements.

## Product page

`/product` is the page supplied by the tech team. All its text and layout live in `src/pages/Product.tsx`, written with Tailwind CSS classes. Tailwind is set up in `src/styles/product.css` and scans only that one file, so the other pages are not affected. Tailwind's global reset is left out on purpose; the few resets the page needs are scoped to `.product-page` in the same file.

- The site header and footer wrap the page, as on every other page.
- Every demo button on the page links to the dashboard (`siteConfig.dashboardUrl`). The QA script checks this.
- To replace the page again: replace `src/pages/Product.tsx` (keep `export default function Product()`), update the title and description for `/product` in `src/data/routes.ts`, then run `npm run build` and `npm run qa`.

## Adding a page

Add the route to `src/data/routes.ts` (path, output file, title, description) and to `loaders` in `src/App.tsx`, and add a nav link in `src/components/Header.tsx` if needed. The build prerenders it and adds it to the sitemap automatically.

## Content rules this site follows

- The application tracks records that users enter. No claims of live cloud provider connections, automatic provisioning or autonomous optimisation. NVIDIA technologies are shown as proposed only.
- No invented statistics, logos, awards, press or customer quotes. Every drawn dashboard, chart or sample data panel is labelled "Illustrative preview".
- No blog.
- No em dashes or en dashes in visible text.

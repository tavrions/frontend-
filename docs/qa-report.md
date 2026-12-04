# QA report

Generated 2026-12-04T06:03:52.420Z by tools/qa.mjs against the built dist folder.

**56 of 56 checks passed.**

| Result | Check | Detail |
| --- | --- | --- |
| PASS | No em or en dashes in dist HTML text |  |
| PASS | No em or en dashes anywhere in src |  |
| PASS | No blog link or blog text anywhere in dist |  |
| PASS | Only brand image files in dist (no NVIDIA or cloud provider logos, no old artwork) |  |
| PASS | No vendor-named image files |  |
| PASS | No image over 300 KB (photos are converted to WebP) |  |
| PASS | Old favicon and original source artwork are not in the upload |  |
| PASS | All referenced images exist (56 paths) |  |
| PASS | No references to vendor logo image files |  |
| PASS | No live integration claims (real-time, auto-optimise, integrates with) |  |
| PASS | Per route title, canonical, OG, Twitter, JSON-LD and prerendered content |  |
| PASS | sitemap.xml lists all public routes |  |
| PASS | robots.txt points to the sitemap |  |
| PASS | .htaccess present with CSP filled in and SPA fallback |  |
| PASS | @font-face is the first rule of the inlined CSS on every page |  |
| PASS | No Google Fonts links |  |
| PASS | Newsletter form on every page, no leftover PHP form scripts |  |
| PASS | No horizontal scroll at 1440, 1024, 768 and 390 on every page |  |
| PASS | Every illustrative panel has the "Illustrative preview" label |  |
| PASS | Runtime contrast of all visible text meets WCAG AA |  |
| PASS | All internal links resolve (7 paths, 30 anchors) |  |
| PASS | Unknown address returns 404 status with the app shell |  |
| PASS | Brand fonts rendered (heading, paragraph, numeral) | heading (h1): Bricolage Grotesque 96pt ExtraBold; paragraph: IBM Plex Sans; numeral: IBM Plex Mono SemiBold |
| PASS | Team scenario cards: 5 cards, no quotation marks, no "said" wording |  |
| PASS | Testimonials section hidden while the list is empty |  |
| PASS | Home page has the contact form and the footer newsletter |  |
| PASS | Every form field has a label |  |
| PASS | reCAPTCHA box shows without clicking when the form is on screen |  |
| PASS | Contact form: empty submit shows field and security check errors, focuses Name, sends nothing | errors 5, focus contact-name |
| PASS | reCAPTCHA v2 loads with the site key (explicit render) |  |
| PASS | Contact form is not sent until the reCAPTCHA box is ticked |  |
| PASS | Contact form posts JSON to the Formspree contact endpoint with the reCAPTCHA token | name, email, company, topic, message, subject, page, _gotcha, g-recaptcha-response |
| PASS | Formspree errors are shown (general alert and field message) |  |
| PASS | Newsletter requires consent, then posts to the Formspree newsletter endpoint |  |
| PASS | Contact page with form and security check has no horizontal scroll at 390 |  |
| PASS | Chatwoot: not loaded before consent, loaded with the website token after Accept |  |
| PASS | Chatwoot loads again on later visits once accepted |  |
| PASS | Content-Security-Policy allows Formspree, reCAPTCHA and Chatwoot |  |
| PASS | Only the public reCAPTCHA site key is in the built site (no secret key) | 0 other key(s) found |
| PASS | Nav has no Product link; header button is "Explore Tavrix" to /product | nav: Home, Features, About, Contact |
| PASS | Hero: Talk to us goes to the Talk to us section, second button to /product | [{"text":"Talk to us","href":"#talk-to-us"},{"text":"Explore Tavrix","href":"/product"}] |
| PASS | Talk to us section exists, and no Talk to us button opens email |  |
| PASS | Talk to us from another page lands on the home section |  |
| PASS | Product page buttons lead only to the dashboard | https://app.tavrions.net/, https://app.tavrions.net/, https://app.tavrions.net/ |
| PASS | Cookie banner shows for a new visitor |  |
| PASS | Decline stores the choice and loads no optional scripts |  |
| PASS | First Tab focuses the skip link |  |
| PASS | Mobile menu opens, moves focus in, closes on Escape and returns focus |  |
| PASS | FAQ opens with Enter |  |
| PASS | Tabs follow arrow keys and End |  |
| PASS | Cost lens toggles change the figures (keyboard and click) | $28.3kin November for Production and Staging. +4.0% vs October. -> $26.2kin November for Production and Development. +3.1% vs October. |
| PASS | Incident card expands with Enter |  |
| PASS | Ticker pauses on hover |  |
| PASS | Client side navigation updates the page title |  |
| PASS | prefers-reduced-motion: no animation at all | {"ticker":"none","moving":0,"reveal":"1"} |
| PASS | No console errors on any page |  |

## Fonts in use (from Chromium, not just the CSS stack)

- heading (h1): rendered with **Bricolage Grotesque 96pt ExtraBold** (computed: "Bricolage Grotesque", "Arial Black", system-ui, sans-serif)
- paragraph: rendered with **IBM Plex Sans** (computed: "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif)
- numeral: rendered with **IBM Plex Mono SemiBold** (computed: "IBM Plex Mono", ui-monospace, "Cascadia Mono", Consolas, monospace)

## Screenshots

- screenshots/404-1440.png
- screenshots/404-390.png
- screenshots/about-1440.png
- screenshots/about-390.png
- screenshots/contact-1440.png
- screenshots/contact-390.png
- screenshots/contact-form-390.png
- screenshots/contact-form-errors-1440.png
- screenshots/contact-form-filled-1440.png
- screenshots/contact-form-sent-1440.png
- screenshots/cookie-banner-1440.png
- screenshots/cookie-banner-390.png
- screenshots/cost-lens-state-1-1440.png
- screenshots/cost-lens-state-2-1440.png
- screenshots/faq-open-1440.png
- screenshots/features-1440.png
- screenshots/features-390.png
- screenshots/gauges-1440.png
- screenshots/home-1440.png
- screenshots/home-390.png
- screenshots/home-reduced-motion-1440.png
- screenshots/incident-board-expanded-1440.png
- screenshots/mobile-menu-open-390.png
- screenshots/newsletter-done-1440.png
- screenshots/newsletter-error-1440.png
- screenshots/privacy-1440.png
- screenshots/privacy-390.png
- screenshots/product-1440.png
- screenshots/product-390.png
- screenshots/tabs-second-1440.png
- screenshots/talk-to-us-section-1440.png
- screenshots/terms-1440.png
- screenshots/terms-390.png

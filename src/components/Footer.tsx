import { Link } from '../lib/router';
import { mailHref, siteConfig, telHref } from '../siteConfig';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';
import { navLinks } from './Header';

// The footer keeps a link to every page, including the product page (named after the product).
const footerLinks = [...navLinks.slice(0, 2), { to: '/product', label: siteConfig.productName }, ...navLinks.slice(2)];

export function Footer({ onCookieSettings }: { onCookieSettings: () => void }) {
  const year = new Date().getFullYear();
  const external = [...siteConfig.socialLinks, ...siteConfig.citationLinks];
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <NewsletterForm />
      </div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>A clear control room for your cloud records: resources, services, utilisation, incidents and costs.</p>
          <p>
            <a className="footer-mail" href={mailHref()}>
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="footer-title">Pages</h2>
          <ul>
            {footerLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {siteConfig.offices.map((o) => (
          <div key={o.id} className="footer-office">
            <h2 className="footer-title">{o.country}</h2>
            <p className="footer-legal">{o.legalName}</p>
            <address>
              {o.addressLines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
              <a href={telHref(o.phone)}>{o.phone}</a>
            </address>
          </div>
        ))}
        {external.length > 0 && (
          <nav aria-label="Social media" className="footer-social">
            <h2 className="footer-title">Follow us</h2>
            <ul>
              {external.map((l) => (
                <li key={l.url}>
                  <a href={l.url} rel="noopener me" target="_blank">
                    {l.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      <div className="container footer-bottom">
        <p suppressHydrationWarning>
          &copy; {year} Tavrions Solutions (Pvt) Ltd and Tavrions Solutions LLC. All rights reserved.
        </p>
        <ul className="footer-legal-links">
          <li>
            <Link to="/privacy">Privacy Policy</Link>
          </li>
          <li>
            <Link to="/terms">Terms and Conditions</Link>
          </li>
          <li>
            <button type="button" className="linklike" onClick={onCookieSettings}>
              Cookie settings
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
}

import { Link } from '../lib/router';
import { mailHref, siteConfig, telHref } from '../siteConfig';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';
import { SocialLinks, profileLinks } from './SocialLinks';
import { navLinks } from './Header';

// The footer keeps a link to every page, including the product page (named after the product).
const footerLinks = [...navLinks.slice(0, 2), { to: '/product', label: siteConfig.productName }, ...navLinks.slice(2)];

export function Footer({ onCookieSettings }: { onCookieSettings: () => void }) {
  const year = new Date().getFullYear();
  const hasProfiles = profileLinks().length > 0;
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
            <h2 className="footer-title">
              {o.country} · {o.contactRole}
            </h2>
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
        {hasProfiles && (
          <div className="footer-social">
            <h2 className="footer-title">
              Follow us
            </h2>
            <SocialLinks variant="list" label="Follow us" />
          </div>
        )}
      </div>
      <div className="container footer-bottom">
        <p suppressHydrationWarning>
          &copy; {year} Tavrions Solutions LLC and Tavrions Solutions (Pvt) Ltd. All rights reserved.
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

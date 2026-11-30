import type { ReactNode } from 'react';
import { Link } from '../lib/router';
import { mailHref, siteConfig, telHref } from '../siteConfig';
import { Icon } from '../components/Icons';

/** Date shown as "Last updated" on the Privacy Policy and Terms and Conditions. */
export const LEGAL_LAST_UPDATED = '25 November 2026';

/** Draft note on the legal pages. Off: content approved by the content writer. */
export const SHOW_DRAFT_NOTE = false;

export function LegalLayout({ title, id, intro, children }: { title: string; id: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section className="section legal" aria-labelledby={id}>
      <div className="container narrow">
        {SHOW_DRAFT_NOTE && (
          <p className="draft-note" role="note">
            <Icon name="warn" size={20} />
            Draft. Review with a legal adviser before launch.
          </p>
        )}
        <h1 id={id}>{title}</h1>
        <p className="mono legal-meta">Last updated: {LEGAL_LAST_UPDATED}</p>
        <div className="legal-intro">{intro}</div>
        {children}
      </div>
    </section>
  );
}

/** A defined term with its meaning. */
export function Term({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="legal-term">
      <dt>{name}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export const companyNames = siteConfig.offices.map((o) => o.legalName).join(' and ');

/** "Contact Us" block shared by both legal pages. */
export function LegalContact({ about }: { about: string }) {
  return (
    <>
      <h2>Contact Us</h2>
      <p>If You have any questions about {about}, You can contact Us:</p>
      <ul>
        <li>
          By email: <a href={mailHref()}>{siteConfig.contactEmail}</a>
        </li>
        <li>
          By visiting this page on our website:{' '}
          <Link to="/contact">
            {siteConfig.url}/contact
          </Link>
        </li>
        <li>
          By phone:
          <ul>
            {siteConfig.offices.map((o) => (
              <li key={o.id}>
                {o.country === 'USA' ? 'United States' : o.country}: <a href={telHref(o.phone)}>{o.phone}</a>
              </li>
            ))}
          </ul>
        </li>
        <li>
          By mail:
          <ul>
            {siteConfig.offices.map((o) => (
              <li key={o.id}>
                {o.country === 'USA' ? 'United States' : o.country}: {o.legalName}, {o.addressLines.join(', ')}
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </>
  );
}

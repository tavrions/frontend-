import { Link } from '../lib/router';
import { siteConfig, telHref } from '../siteConfig';
import { Icon } from './Icons';

/**
 * Closing call to action with both offices.
 * action "talk" (default) leads to the Talk to us section on the home page.
 * action "dashboard" (product page) opens the Tavrions dashboard.
 */
export function CtaBand({ action = 'talk' }: { action?: 'talk' | 'dashboard' }) {
  const dashboard = action === 'dashboard';
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="container cta-inner">
        <div className="cta-copy reveal">
          <h2 id="cta-title">{dashboard ? 'Ready to open your control room?' : 'Ready for a clearer view of your cloud records?'}</h2>
          <p>
            {dashboard
              ? 'Sign in to the Tavrions dashboard to work with your resources, incidents and cost records.'
              : 'Tell us about your environments and your team. We will show you how Tavrions keeps resources, incidents and costs in one place.'}
          </p>
          {dashboard ? (
            <a className="btn btn-primary btn-lg" href={siteConfig.dashboardUrl}>
              Open the dashboard <Icon name="arrow" size={20} />
            </a>
          ) : (
            <Link to="/#talk-to-us" className="btn btn-primary btn-lg">
              Talk to us <Icon name="arrow" size={20} />
            </Link>
          )}
        </div>
        <ul className="cta-offices">
          {siteConfig.offices.map((o) => (
            <li key={o.id} className="office-mini reveal">
              <p className="office-country">
                <Icon name="pin" size={18} /> {o.country} · {o.contactRole}
              </p>
              <p className="office-legal">{o.legalName}</p>
              <p>{o.addressLines.join(', ')}</p>
              <a href={telHref(o.phone)} className="mono">
                {o.phone}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

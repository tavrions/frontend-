import { Link } from '../lib/router';
import { siteConfig, telHref } from '../siteConfig';
import { Icon, type IconName } from './Icons';
import { ContactForm } from './ContactForm';
import { SocialLinks, profileLinks } from './SocialLinks';

const steps: { title: string; body: string; icon: IconName }[] = [
  {
    title: 'Share your setup',
    body: 'Tell us about your environments, your teams and the records you keep today: resources, incidents, alerts or costs.',
    icon: 'layers',
  },
  {
    title: 'Get a walkthrough',
    body: 'We show you how resources, utilisation, incidents and cost records fit together in the Tavrions application.',
    icon: 'eye',
  },
  {
    title: 'Choose how to work with us',
    body: 'Cloud resource management, infrastructure monitoring, FinOps analytics or enterprise licensing, shaped around your team.',
    icon: 'check',
  },
];

/** "Talk to us" section on the home page. Hero and plan buttons scroll here. */
export function TalkSection() {
  return (
    <section className="cta-band talk" id="talk-to-us" aria-labelledby="talk-title" tabIndex={-1}>
      <div className="container">
        <div className="talk-head reveal">
          <p className="eyebrow">Talk to us</p>
          <h2 id="talk-title">Let us talk about your cloud records</h2>
          <p className="talk-intro">
            Whether you run a few environments or many, we will walk you through Tavrions and help you pick the way of
            working that fits your team.
          </p>
        </div>

        <ol className="talk-steps">
          {steps.map((s, i) => (
            <li key={s.title} className="talk-step reveal">
              <span className="talk-num mono" aria-hidden="true">
                0{i + 1}
              </span>
              <span className="icon-tile icon-tile-dark" aria-hidden="true">
                <Icon name={s.icon} />
              </span>
              <h3>
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="talk-contact">
          <div className="reveal">
            <ContactForm idPrefix="talk" />
          </div>
          <div>
        <h3 className="talk-reach-title reveal">Or reach our team directly</h3>
        <ul className="talk-reach">
          {siteConfig.offices.map((o) => (
            <li key={o.id} className="office-mini reveal">
              <p className="office-country">
                <Icon name="pin" size={18} /> {o.country} · {o.contactRole}
              </p>
              <p className="office-legal">{o.legalName}</p>
              <p>{o.addressLines.join(', ')}</p>
              <a href={telHref(o.phone)} className="talk-phone mono">
                <Icon name="phone" size={18} /> {o.phone}
              </a>
            </li>
          ))}
          <li className="office-mini talk-email reveal">
            <p className="office-country">
              <Icon name="mail" size={18} /> Email
            </p>
            <p className="office-legal mono talk-address">{siteConfig.contactEmail}</p>
            <p>Write to us any time. We reply from the New York or Colombo office, depending on your time zone.</p>
            <Link to="/contact" className="text-link">
              All contact details <Icon name="arrow" size={18} />
            </Link>
          </li>
          {profileLinks().length > 0 && (
            <li className="office-mini talk-social reveal">
              <p className="office-country">Follow us</p>
              <p>News, product updates and videos from the Tavrions team.</p>
              <SocialLinks variant="tiles" label="Tavrions on social media" />
            </li>
          )}
        </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

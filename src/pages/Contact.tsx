import { mailHref, siteConfig, telHref } from '../siteConfig';
import { Sticker } from '../components/Bits';
import { Icon } from '../components/Icons';
import { ContactForm } from '../components/ContactForm';
import { SocialLinks, profileLinks } from '../components/SocialLinks';

export default function Contact() {
  return (
    <>
      <section className="page-hero grid-paper" aria-labelledby="contact-title">
        <div className="container">
          <Sticker tone="lime" tilt={-2}>
            <Icon name="mail" size={16} /> Contact
          </Sticker>
          <h1 id="contact-title">Talk to Tavrions</h1>
          <p className="hero-lead">
            Send us a message with the form below, email us or call either office. Tell us about your environments and your team, and we will get back to you.
          </p>
          <p className="contact-mail">
            <a className="btn btn-primary btn-lg" href={mailHref('Talk to Tavrions')}>
              <Icon name="mail" size={20} /> {siteConfig.contactEmail}
            </a>
          </p>
        </div>
      </section>

      <section className="section section-cream grid-paper" aria-label="Contact form">
        <div className="container contact-form-wrap">
          <ContactForm idPrefix="contact" level={2} />
        </div>
      </section>

      <section className="section" aria-label="Offices">
        <div className="container contact-grid">
          {siteConfig.offices.map((o, i) => (
            <article key={o.id} className="card office-card" aria-labelledby={`office-${o.id}`}>
              <span className="section-num office-num" aria-hidden="true">
                0{i + 1}
              </span>
              <p className="office-country">
                <Icon name="pin" size={18} /> {o.contactRole} contact · {o.country} office
              </p>
              <h2 id={`office-${o.id}`}>{o.legalName}</h2>
              <dl className="office-dl">
                <div>
                  <dt>
                    <Icon name="pin" size={18} /> Address
                  </dt>
                  <dd>
                    <address>
                      {o.addressLines.map((l) => (
                        <span key={l}>
                          {l}
                          <br />
                        </span>
                      ))}
                    </address>
                  </dd>
                </div>
                <div>
                  <dt>
                    <Icon name="phone" size={18} /> Phone
                  </dt>
                  <dd>
                    <a href={telHref(o.phone)} className="mono">
                      {o.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>
                    <Icon name="mail" size={18} /> Email
                  </dt>
                  <dd>
                    <a href={mailHref()} className="mono">
                      {siteConfig.contactEmail}
                    </a>
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {profileLinks().length > 0 && (
        <section className="section section-cream" aria-labelledby="follow-title">
          <div className="container">
            <div className="card follow-card">
              <div>
                <h2 id="follow-title">Follow Tavrions</h2>
                <p>News, product updates and videos from the Tavrions team.</p>
              </div>
              <SocialLinks variant="tiles" label="Tavrions on social media" />
            </div>
          </div>
        </section>
      )}
    </>
  );
}

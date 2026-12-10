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
            Send us a message with the form below, email us or call either office. Tell us about your environments and
            your team, and we will get back to you.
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
                <Icon name="pin" size={18} /> {o.country} office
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

      <section className="section section-cream grid-paper" aria-labelledby="map-title">
        <div className="container">
          <h2 id="map-title">Find our offices</h2>
          <p className="section-intro">Our two business locations on Google Maps.</p>
          <div className="map-grid">
            {siteConfig.offices.map((o) => {
              const query = encodeURIComponent(o.addressLines.join(', '));
              return (
                <figure key={o.id} className="card map-card">
                  <iframe
                    className="map-frame"
                    title={`Map of the ${o.country} office: ${o.addressLines.join(', ')}`}
                    src={`https://www.google.com/maps?q=${query}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <figcaption className="map-caption">
                    <span>
                      <strong>{o.country}</strong>
                      <span className="map-address">{o.addressLines.join(', ')}</span>
                    </span>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener">
                      Open in Google Maps
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </figcaption>
                </figure>
              );
            })}
          </div>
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

import { testimonials } from '../data/testimonials';

/**
 * Real customer testimonials. Renders nothing until src/data/testimonials.ts
 * holds at least one entry with both consent and verified set to true.
 */
export function Testimonials() {
  const items = testimonials.filter((t) => t.consent === true && t.verified === true);
  if (items.length === 0) return null;
  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title">What customers say</h2>
        <ul className="testimonial-grid">
          {items.map((t) => (
            <li key={t.name + t.company} className="card testimonial">
              <figure>
                <blockquote>
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption>
                  <strong>{t.name}</strong>, {t.role}, {t.company}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

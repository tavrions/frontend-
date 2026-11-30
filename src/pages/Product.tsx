// MOCK PAGE, replace with the page from the tech team.
// All text for this page lives in src/data/productMock.ts. To swap it, replace
// this file (keep the default export) and delete productMock.ts if unused.

import { productMock as m } from '../data/productMock';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { CostLens } from '../components/CostLens';
import { IncidentBoard } from '../components/IncidentBoard';
import { Gauges } from '../components/Gauges';
import { Sticker } from '../components/Bits';
import { Icon } from '../components/Icons';
import { CtaBand } from '../components/CtaBand';
import { siteConfig } from '../siteConfig';

export default function Product() {
  return (
    <>
      <section className="page-hero grid-paper" aria-labelledby="product-title">
        <div className="container">
          <Sticker tone="lime" tilt={-2}>
            <Icon name="layers" size={16} /> {m.eyebrow}
          </Sticker>
          <h1 id="product-title">{m.title}</h1>
          <p className="hero-lead">{m.intro}</p>
          {/* Product page buttons lead only to the dashboard (siteConfig.dashboardUrl). */}
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href={siteConfig.dashboardUrl}>
              {m.dashboardButton} <Icon name="arrow" size={20} />
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="plain-title">
        <div className="container">
          <h2 id="plain-title" className="reveal">
            What it is made of
          </h2>
          <ul className="plain-grid">
            {m.plainWords.map((p, i) => (
              <li key={p.title} className="card plain-card reveal">
                <span className="mono plain-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-cream grid-paper" aria-labelledby="preview-title">
        <div className="container">
          <div className="reveal">
            <h2 id="preview-title">{m.previewTitle}</h2>
            <p className="section-intro">{m.previewIntro}</p>
          </div>
          <div className="preview-stack">
            <Gauges />
            <div className="reveal">
              <CostLens />
            </div>
            <div className="reveal">
              <IncidentBoard />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="arch-title">
        <div className="container">
          <div className="reveal">
            <h2 id="arch-title">{m.architectureTitle}</h2>
            <p className="section-intro">{m.architectureIntro}</p>
          </div>
          <div className="reveal">
            <ArchitectureDiagram />
          </div>
        </div>
      </section>

      <section className="section section-ink" aria-labelledby="techfound-title">
        <div className="container">
          <h2 id="techfound-title" className="reveal">
            {m.techTitle}
          </h2>
          <p className="disclaimer reveal" role="note">
            <Icon name="warn" size={22} />
            <span>{m.techDisclaimer}</span>
          </p>
          <ul className="tech-grid">
            {m.techCards.map((t) => (
              <li key={t.name} className="tech-card reveal">
                <span className="tech-tag">Proposed</span>
                <h3>{t.name}</h3>
                <p className="tech-role">{t.role}</p>
                <p>{t.body}</p>
              </li>
            ))}
          </ul>
          <p className="tm-note">{m.trademarkNote}</p>
        </div>
      </section>

      <CtaBand action="dashboard" />
    </>
  );
}

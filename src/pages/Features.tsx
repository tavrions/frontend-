import { capabilityGroups } from '../data/capabilities';
import { FeatureArt } from '../components/FeatureArt';
import { Icon } from '../components/Icons';
import { ArtIcon } from '../components/ArtIcon';
import { Sticker } from '../components/Bits';
import { CtaBand } from '../components/CtaBand';

export default function Features() {
  let n = 0;
  return (
    <>
      <section className="page-hero grid-paper" aria-labelledby="features-title">
        <div className="container">
          <Sticker tone="peach" tilt={-2}>
            <Icon name="dashboard" size={16} /> Features
          </Sticker>
          <h1 id="features-title">Every record your cloud team needs, connected</h1>
          <p className="hero-lead">
            Tavrions keeps resources, services, utilisation, monitoring, incidents, alerts and costs in one web
            application. Here is what you can record and review in each area.
          </p>
          <nav aria-label="Feature groups" className="jump-links">
            <ul>
              {capabilityGroups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`}>{g.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {capabilityGroups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`section ${gi % 2 ? 'section-cream grid-paper' : ''}`} aria-labelledby={`${g.id}-title`} tabIndex={-1}>
          <div className="container">
            <div className="section-head reveal">
              <span className="section-num" aria-hidden="true">
                0{gi + 1}
              </span>
              <div>
                <h2 id={`${g.id}-title`}>{g.title}</h2>
                <p className="section-intro">{g.intro}</p>
              </div>
            </div>
            <ul className="feature-list">
              {g.items.map((c) => {
                n += 1;
                return (
                  <li key={c.id} className={`card feature-row reveal ${n % 2 === 0 ? 'flip' : ''}`}>
                    <div className="feature-text">
                      {c.image ? (
                        <ArtIcon slug={c.image} />
                      ) : (
                        <span className="icon-tile" aria-hidden="true">
                          <Icon name={c.icon} />
                        </span>
                      )}
                      <h3>{c.title}</h3>
                      <p>{c.detail}</p>
                      <h4 className="small-head">What you keep on record</h4>
                      <ul className="check-list">
                        {c.records.map((r) => (
                          <li key={r}>
                            <Icon name="check" size={18} />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <FeatureArt kind={c.icon} />
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="section section-ink" aria-labelledby="scope-title">
        <div className="container narrow reveal">
          <h2 id="scope-title">What is in scope today</h2>
          <p>
            Tavrions manages and tracks the records your team enters and maintains. It does not connect to cloud
            provider accounts, provision infrastructure or change resources on its own. Provider connections are not
            part of the initial scope.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

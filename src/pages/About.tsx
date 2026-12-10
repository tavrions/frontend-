import { siteConfig, type TeamMember } from '../siteConfig';
import { SocialIcon } from '../components/SocialLinks';
import { Sticker } from '../components/Bits';
import { Icon } from '../components/Icons';
import { ArtIcon } from '../components/ArtIcon';
import type { ArtIconSlug } from '../data/images';
import { CtaBand } from '../components/CtaBand';

const serves = [
  'Cloud service providers',
  'SaaS companies',
  'Enterprise IT departments',
  'DevOps teams',
  'Managed service providers',
];

const users = [
  'Cloud Engineers',
  'DevOps Engineers',
  'Infrastructure Managers',
  'FinOps Analysts',
  'System Administrators',
];

const principles: { title: string; body: string; icon: ArtIconSlug }[] = [
  {
    title: 'One home for each record',
    body: 'Resources, services, utilisation, monitoring entries, incidents, alerts and costs each have a clear place, and link to each other.',
    icon: 'one-home-for-each-record',
  },
  {
    title: 'Named owners',
    body: 'Resources and services carry an owner and a team, so questions reach the right person.',
    icon: 'named-owners',
  },
  {
    title: 'A visible history',
    body: 'Changes are logged with who and when, which keeps the record set accountable.',
    icon: 'a-visible-history',
  },
  {
    title: 'Access by role',
    body: 'Administrator, Cloud Engineer, DevOps Engineer and FinOps Analyst roles keep editing rights clear.',
    icon: 'access-by-role',
  },
];

const vision = {
  title: 'Every cloud estate understood and accountable',
  body: 'We want every team that builds and runs on the cloud to see its whole infrastructure clearly: what it has, who owns it, how it is performing and what it costs, so that every decision about the cloud is made with confidence.',
};

const mission = {
  title: 'One organised record for the people who run the cloud',
  body: 'We build Tavrions to give cloud, DevOps and FinOps teams one dependable place to keep resource records, service health, incidents, alerts and costs, linked to each other and to the people responsible, so they spend less time searching and more time improving their infrastructure.',
};

const team: TeamMember[] = [
  { name: siteConfig.founder, role: siteConfig.founderRole },
  ...siteConfig.team.filter((m) => m.name.trim() !== ''),
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

// City only ("Colombo 02" becomes "Colombo").
const companyList = siteConfig.offices
  .map((o) => `${o.legalName} in ${o.locality.replace(/\s+\d+$/, '')}`)
  .join(' and ');

export default function About() {
  return (
    <>
      <section className="page-hero grid-paper" aria-labelledby="about-title">
        <div className="container">
          <Sticker tone="peach" tilt={-2}>
            <Icon name="owner" size={16} /> About Tavrions
          </Sticker>
          <h1 id="about-title">A clear control room for your cloud records</h1>
          <p className="hero-lead">
            Tavrions is a cloud infrastructure monitoring and optimisation platform. It exists so the people who run and
            pay for cloud infrastructure can work from one organised, trustworthy set of records instead of a dozen
            disconnected ones.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="container about-split">
          <div className="reveal">
            <h2 id="why-title">What Tavrions is for</h2>
            <p>
              Cloud estates grow across environments, teams and budgets. Resource details end up in several places,
              utilisation and service health are hard to see, costs arrive as a surprise and incidents take too long to
              trace. Reporting is rebuilt by hand for every review.
            </p>
            <p>
              Tavrions brings those records into one operational web application with an analytics dashboard, search,
              filtering and an activity history, so teams can review, plan and explain their infrastructure with
              confidence.
            </p>
          </div>
          <div className="card fact-card reveal">
            <h3>Company facts</h3>
            <dl className="facts">
              <div>
                <dt>Founded</dt>
                <dd className="mono">{siteConfig.foundingDateLabel}</dd>
              </div>
              <div>
                <dt>Founder</dt>
                <dd>{siteConfig.founder}</dd>
              </div>
              <div>
                <dt>Companies</dt>
                <dd>
                  {siteConfig.offices.map((o) => (
                    <span key={o.id} className="fact-line">
                      {o.legalName} ({o.country})
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd className="mono">{siteConfig.domain}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section section-cream grid-paper" aria-labelledby="serve-title">
        <div className="container about-split">
          <div className="reveal">
            <h2 id="serve-title">Who we serve</h2>
            <ul className="chip-list">
              {serves.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <h2 className="h3-size">Who uses it every day</h2>
            <ul className="chip-list chip-list-lime">
              {users.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="records-title">
        <div className="container">
          <h2 id="records-title" className="reveal">
            How the platform keeps records organised and accountable
          </h2>
          <ul className="principle-grid">
            {principles.map((p) => (
              <li key={p.title} className="card reveal">
                <ArtIcon slug={p.icon} />
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-cream grid-paper" aria-labelledby="purpose-title">
        <div className="container">
          <h2 id="purpose-title" className="reveal">
            Our vision and mission
          </h2>
          <div className="purpose-grid">
            <article className="card purpose-card reveal" aria-labelledby="vision-title">
              <p className="purpose-label mono">Vision</p>
              <h3 id="vision-title">{vision.title}</h3>
              <p>{vision.body}</p>
            </article>
            <article className="card purpose-card purpose-card-lime reveal" aria-labelledby="mission-title">
              <p className="purpose-label mono">Mission</p>
              <h3 id="mission-title">{mission.title}</h3>
              <p>{mission.body}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="container">
          <h2 id="team-title" className="reveal">
            The team behind Tavrions
          </h2>
          <p className="section-intro reveal">
            Tavrions was founded in {siteConfig.foundingDateLabel} by {siteConfig.founder}. It operates through{' '}
            {companyList}.
          </p>
          <ul className="team-grid">
            {team.map((m, i) => (
              <li key={m.name} className={`team-card reveal${i === 0 ? ' team-card-founder' : ''}`}>
                <span className="team-avatar" aria-hidden="true">
                  {initials(m.name)}
                </span>
                <h3>{m.name}</h3>
                <p className="team-role mono">{m.role}</p>
                {m.linkedin && (
                  <a className="team-link" href={m.linkedin} target="_blank" rel="noopener">
                    <SocialIcon name="linkedin" size={18} /> LinkedIn
                    <span className="sr-only"> profile of {m.name} (opens in a new tab)</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand showOffices={false} />
    </>
  );
}

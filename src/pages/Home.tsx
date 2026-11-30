import { StatusTicker } from '../components/StatusTicker';
import { CostLens } from '../components/CostLens';
import { IncidentBoard } from '../components/IncidentBoard';
import { Gauges } from '../components/Gauges';
import { UseCaseTabs } from '../components/UseCaseTabs';
import { Faq } from '../components/Faq';
import { TeamScenarios } from '../components/TeamScenarios';
import { Testimonials } from '../components/Testimonials';
import { TalkSection } from '../components/TalkSection';
import { SectionHead, Sticker } from '../components/Bits';
import { Icon, type IconName } from '../components/Icons';
import { ArtIcon } from '../components/ArtIcon';
import { HeroImage } from '../components/HeroImage';
import type { ArtIconSlug } from '../data/images';
import { homeCapabilities } from '../data/capabilities';
import { Link } from '../lib/router';
import { siteConfig } from '../siteConfig';
import { Chunk } from '../components/Chunk';

const problems: { title: string; body: string; icon: ArtIconSlug; tone: 'lime' | 'peach' | 'red' | 'cream' | 'white' }[] = [
  { title: 'Fragmented records', body: 'Resource details sit in consoles, spreadsheets and wiki pages that never quite agree.', icon: 'fragmented-records', tone: 'white' },
  { title: 'Limited visibility', body: 'It is hard to see how resources are used and how services are doing across environments.', icon: 'limited-visibility', tone: 'cream' },
  { title: 'Surprise costs', body: 'Spend shows up after the fact, without a clear link to environments or services.', icon: 'surprise-costs', tone: 'peach' },
  { title: 'Slow incident identification', body: 'Alerts and incidents are scattered, so finding the affected service takes too long.', icon: 'slow-incident-identification', tone: 'white' },
  { title: 'Inconsistent reporting', body: 'Every review needs a fresh report built by hand, in a different format each time.', icon: 'inconsistent-reporting', tone: 'lime' },
];

const steps: { title: string; body: string; icon: IconName }[] = [
  { title: 'Register your resources and services', body: 'Add compute, storage, database and network resources, the services they support, owners and environments.', icon: 'register' },
  { title: 'Record utilisation, incidents and costs', body: 'Keep utilisation values, monitoring and health entries, incidents, alerts and cost records up to date.', icon: 'record' },
  { title: 'Review dashboards and reports', body: 'Use the dashboard, search, filters and reports to plan, explain spend and follow up on incidents.', icon: 'review' },
];

const governance: { title: string; body: string; icon: IconName }[] = [
  { title: 'Resource ownership records', body: 'Every resource and service has a named owner and team on record.', icon: 'owner' },
  { title: 'Infrastructure activity history', body: 'Changes are logged with who, what and when, ready for audits and handovers.', icon: 'history' },
  { title: 'Incident tracking', body: 'Severity, status, assignee and timeline notes for every incident and alert.', icon: 'incident' },
  { title: 'Cost documentation', body: 'Cost periods are closed with notes, so spend reports can be traced back.', icon: 'doc' },
];

const roles = [
  { name: 'Administrator', body: 'Manages users, roles and settings.' },
  { name: 'Cloud Engineer', body: 'Maintains resource and service records.' },
  { name: 'DevOps Engineer', body: 'Works with monitoring records, alerts and incidents.' },
  { name: 'FinOps Analyst', body: 'Maintains cost records and reviews spend reports.' },
];

const plans: { title: string; body: string; icon: ArtIconSlug }[] = [
  { title: 'Cloud resource management', body: 'Subscription for teams that want one registry of resources and services with clear ownership.', icon: 'cloud-resource-management' },
  { title: 'Infrastructure monitoring', body: 'Plans for teams that keep monitoring, utilisation, incident and alert records together.', icon: 'infrastructure-monitoring' },
  { title: 'FinOps analytics', body: 'Plans focused on cost records, period reviews and spend reporting across environments.', icon: 'finops-analytics' },
  { title: 'Enterprise licensing', body: 'Licensing for larger organisations and managed service providers with several teams.', icon: 'enterprise-licensing' },
];

export default function Home() {
  return (
    <>
      <Chunk>
      <section className="hero grid-paper" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <Sticker tone="lime" tilt={-3}>
              <Icon name="layers" size={16} /> Cloud infrastructure monitoring and optimisation platform
            </Sticker>
            <h1 id="hero-title">
              One Clear Picture of <span className="hl">Your Entire Cloud.</span>
            </h1>
            <p className="hero-lead">
              Tavrions gives cloud, DevOps and FinOps teams one place to keep resource records, service health,
              incidents, alerts and cloud spend organised, searchable and ready to report on.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-lg" href="#talk-to-us">
                Talk to us <Icon name="arrow" size={20} />
              </a>
              <Link to="/product" className="btn btn-secondary btn-lg">
                Explore {siteConfig.productName}
              </Link>
            </div>
          </div>
          <HeroImage />
        </div>
      </section>
      </Chunk>

      <Chunk>
        <StatusTicker />
      </Chunk>

      <Chunk>
      <section className="section" aria-labelledby="problem-title">
        <div className="container">
          <SectionHead num="01" eyebrow="The problem" id="problem-title" title="Cloud records are everywhere. Clarity is nowhere." intro="Organisations run resources and spend across several environments. Five things usually get in the way." />
          <ul className="problem-grid">
            {problems.map((p, i) => (
              <li key={p.title} className={`card problem-card tone-${p.tone} reveal`} style={{ ['--tilt' as string]: `${[-1.5, 1, -0.5, 1.5, -1][i]}deg` }}>
                <ArtIcon slug={p.icon} />
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      </Chunk>

      <Chunk>
      <section className="section section-cream grid-paper" id="how-it-works" aria-labelledby="how-title" tabIndex={-1}>
        <div className="container">
          <SectionHead num="02" eyebrow="How it works" id="how-title" title="Three steps to a clear view" />
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="card step reveal">
                <span className="step-num mono" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="icon-tile icon-tile-lg" aria-hidden="true">
                  <Icon name={s.icon} size={32} />
                </span>
                <h3>
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      </Chunk>

      <Chunk>
      <section className="section" aria-labelledby="cap-title">
        <div className="container">
          <SectionHead num="03" eyebrow="Capabilities" id="cap-title" title="Everything your cloud team keeps track of" intro="Six record types, connected to each other, with dashboards and reports on top." />
          <ul className="cap-bento">
            {homeCapabilities.map((c, i) => (
              <li key={c.id} className={`card cap-card cap-${i + 1} reveal`}>
                {c.image ? (
                  <ArtIcon slug={c.image} />
                ) : (
                  <span className="icon-tile" aria-hidden="true">
                    <Icon name={c.icon} />
                  </span>
                )}
                <h3>{c.title}</h3>
                <p>{c.short}</p>
                {i === 0 && (
                  <ul className="mini-tags" aria-label="Example fields">
                    {['Owner', 'Environment', 'Region', 'Tags', 'Status'].map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <p className="section-more reveal">
            <Link to="/features" className="text-link">
              Explore all features <Icon name="arrow" size={18} />
            </Link>
          </p>
        </div>
      </section>
      </Chunk>

      <Chunk>
      <section className="section section-peach grid-paper" aria-labelledby="cost-title">
        <div className="container split">
          <SectionHead num="04" eyebrow="Cost lens" id="cost-title" title="See spend by environment and category" intro="Switch environments on and off to see how cost records add up. Try it, the numbers are samples." />
          <div className="reveal">
            <CostLens />
          </div>
        </div>
      </section>
      </Chunk>

      <Chunk>
      <section className="section" aria-labelledby="ops-title">
        <div className="container">
          <SectionHead num="05" eyebrow="Incidents and utilisation" id="ops-title" title="Follow every incident from open to resolved" intro="Open a card for details, then move it along the board. Utilisation records sit right above." />
          <Gauges />
          <div className="reveal">
            <IncidentBoard />
          </div>
        </div>
      </section>
      </Chunk>

      <Chunk>
      <section className="section section-cream grid-paper" aria-labelledby="usecase-title">
        <div className="container">
          <SectionHead num="06" eyebrow="Use cases" id="usecase-title" title="One Platform. Every Team That Runs the Cloud" />
          <UseCaseTabs />
        </div>
      </section>
      </Chunk>

      <Chunk>
      <section className="section section-ink" aria-labelledby="gov-title">
        <div className="container">
          <SectionHead dark num="07" eyebrow="Governance and enterprise readiness" id="gov-title" title="Records you can stand behind" intro="Ownership, history and access control are part of every record, not an afterthought." />
          <ul className="gov-grid">
            {governance.map((g) => (
              <li key={g.title} className="gov-item reveal">
                <span className="icon-tile icon-tile-dark" aria-hidden="true">
                  <Icon name={g.icon} />
                </span>
                <div>
                  <h3>{g.title}</h3>
                  <p>{g.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="roles reveal">
            <h3 className="roles-title">
              <Icon name="roles" size={22} /> Role based access, four roles
            </h3>
            <ul className="role-list">
              {roles.map((r) => (
                <li key={r.name} className="role-card">
                  <span className="role-name">{r.name}</span>
                  <span className="role-body">{r.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      </Chunk>

      <Chunk>
      <section className="section" aria-labelledby="ways-title">
        <div className="container">
          <SectionHead num="08" eyebrow="Ways to work with Tavrions" id="ways-title" title="Pick the focus that fits your team" intro="Every option is shaped around your environments and team size. Talk to us about which one fits." />
          <ul className="plan-grid">
            {plans.map((p, i) => (
              <li key={p.title} className={`card plan-card reveal ${i === 3 ? 'plan-dark' : ''}`}>
                <ArtIcon slug={p.icon} />
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <a className="text-link" href="#talk-to-us">
                  Talk to us<span className="sr-only"> about {p.title}</span> <Icon name="arrow" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      </Chunk>

      <Chunk>
      <section className="section section-lime grid-paper" aria-labelledby="tech-title">
        <div className="container tech-teaser reveal">
          <div>
            <h2 id="tech-title">Designed for the Teams That Keep the Cloud Running</h2>
            <p>
              Tavrions organizes your infrastructure records, utilization data, incidents, and costs in one secure,
              role-based workspace. Engineers, DevOps teams, and FinOps analysts each see what they need, with a clear
              activity history behind every change.
            </p>
          </div>
          <Link to="/product" className="btn btn-secondary btn-lg">
            Explore {siteConfig.productName} <Icon name="arrow" size={20} />
          </Link>
        </div>
      </section>
      </Chunk>

      <Chunk>
      <section className="section" aria-labelledby="teams-title">
        <div className="container">
          <SectionHead num="09" eyebrow="Teams" id="teams-title" title="Built for teams like yours" intro="Five roles, five everyday challenges, and how a shared record set helps." />
          <TeamScenarios />
        </div>
      </section>
      </Chunk>

      <Testimonials />

      <Chunk>
      <section className="section section-cream grid-paper" aria-labelledby="faq-title">
        <div className="container narrow">
          <SectionHead num="10" eyebrow="FAQ" id="faq-title" title="Straight answers" />
          <Faq />
        </div>
      </section>
      </Chunk>

      <Chunk>
        <TalkSection />
      </Chunk>
    </>
  );
}

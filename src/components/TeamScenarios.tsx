import { teamScenarios } from '../data/teamScenarios';
import type { ArtIconSlug } from '../data/images';
import { ArtIcon } from './ArtIcon';
import { Icon } from './Icons';

const roleIcon: Record<string, ArtIconSlug> = {
  'Cloud Engineer': 'cloud-engineer',
  'DevOps Engineer': 'devops-engineer',
  'Infrastructure Manager': 'infrastructure-manager',
  'FinOps Analyst': 'finops-analyst',
  'System Administrator': 'system-administrator',
};

/** Role scenarios, not quotes. Edit the text in src/data/teamScenarios.ts. */
export function TeamScenarios() {
  return (
    <ul className="scenario-grid">
      {teamScenarios.map((s, i) => (
        <li key={s.role} className="scenario-card card reveal" data-scenario-card="">
          <div className="scenario-head">
            {roleIcon[s.role] ? (
              <ArtIcon slug={roleIcon[s.role]} />
            ) : (
              <span className="icon-tile" aria-hidden="true">
                <Icon name="owner" />
              </span>
            )}
            <h3>{s.role}</h3>
            <span className="mono scenario-num" aria-hidden="true">
              0{i + 1}
            </span>
          </div>
          <dl>
            <div className="scenario-row">
              <dt>The challenge</dt>
              <dd>{s.challenge}</dd>
            </div>
            <div className="scenario-row helps">
              <dt>How Tavrions helps</dt>
              <dd>{s.helps}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}

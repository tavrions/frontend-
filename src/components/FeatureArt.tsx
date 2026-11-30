import type { CapabilityIcon } from '../data/capabilities';
import { IllustrativeLabel, StatusChip } from './Bits';
import { SeverityChip } from './IncidentBoard';
import { Icon } from './Icons';

/** Small sample panels used on the features page. All values are invented. */
export function FeatureArt({ kind }: { kind: CapabilityIcon }) {
  return (
    <div className="feature-art" aria-hidden="true">
      <IllustrativeLabel />
      <div className="feature-art-body">{body(kind)}</div>
    </div>
  );
}

function body(kind: CapabilityIcon) {
  switch (kind) {
    case 'registry':
      return (
        <table className="mini-table">
          <tbody>
            {[
              ['api-gateway-02', 'prod', 'ok'],
              ['reports-db', 'prod', 'warn'],
              ['build-runner-07', 'dev', 'ok'],
            ].map(([n, e, s]) => (
              <tr key={n}>
                <td className="mono">{n}</td>
                <td className="mono">{e}</td>
                <td>
                  <StatusChip status={s as 'ok' | 'warn'} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    case 'services':
      return (
        <svg viewBox="0 0 240 110" className="mini-svg">
          <path d="M50 55 L120 25 M50 55 L120 85 M120 25 L195 55 M120 85 L195 55" stroke="#260707" strokeWidth="2.5" strokeDasharray="5 4" />
          {[
            [50, 55, '#FFFFFF', 'web'],
            [120, 25, '#FFA97B', 'api'],
            [120, 85, '#FFECCB', 'queue'],
            [195, 55, '#9FED72', 'db'],
          ].map(([x, y, f, l]) => (
            <g key={l as string}>
              <rect x={(x as number) - 26} y={(y as number) - 15} width="52" height="30" rx="8" fill={f as string} stroke="#260707" strokeWidth="2.5" />
              <text x={x as number} y={(y as number) + 5} textAnchor="middle" className="svg-label">
                {l}
              </text>
            </g>
          ))}
        </svg>
      );
    case 'utilisation':
      return (
        <div className="mini-bars">
          {[
            ['CPU', 64],
            ['Mem', 78],
            ['Disk', 46],
            ['Net', 91],
          ].map(([l, v]) => (
            <div key={l as string} className="mini-bar-row">
              <span className="mono">{l}</span>
              <span className="mini-bar">
                <span style={{ width: `${v}%` }} className={(v as number) >= 85 ? 'fill-crit' : (v as number) >= 70 ? 'fill-warn' : 'fill-ok'} />
              </span>
              <span className="mono">{v}%</span>
            </div>
          ))}
        </div>
      );
    case 'monitoring':
      return (
        <ul className="mini-list">
          <li>
            <span className="mono">checkout-api</span> <StatusChip status="crit" />
          </li>
          <li>
            <span className="mono">search-svc</span> <StatusChip status="warn" />
          </li>
          <li>
            <span className="mono">edge-gateway</span> <StatusChip status="ok" />
          </li>
        </ul>
      );
    case 'incident':
      return (
        <ul className="mini-list">
          <li>
            <span className="mono">INC-1042</span> <SeverityChip severity="critical" />
          </li>
          <li>
            <span className="mono">INC-1036</span> <SeverityChip severity="warning" />
          </li>
          <li>
            <span className="mono">INC-1031</span> <SeverityChip severity="minor" />
          </li>
        </ul>
      );
    case 'cost':
      return (
        <div className="mini-stack">
          <div className="mini-stack-bar">
            <span className="seg seg-compute" style={{ width: '52%' }} />
            <span className="seg seg-storage" style={{ width: '23%' }} />
            <span className="seg seg-network" style={{ width: '15%' }} />
            <span className="seg seg-other" style={{ width: '10%' }} />
          </div>
          <p className="mono mini-caption">Nov: compute 52%, storage 23%, network 15%, other 10%</p>
        </div>
      );
    case 'dashboard':
      return (
        <div className="mini-tiles">
          {[
            ['Resources', '148'],
            ['Open incidents', '2'],
            ['Avg CPU', '64%'],
            ['Nov cost', '$32k'],
          ].map(([l, v]) => (
            <div key={l} className="mini-tile">
              <span className="mono mini-tile-num">{v}</span>
              <span>{l}</span>
            </div>
          ))}
        </div>
      );
    case 'search':
      return (
        <div className="mini-search">
          <div className="mini-input">
            <Icon name="search" size={16} /> <span className="mono">env:prod owner:RK</span>
          </div>
          <ul className="mini-list">
            <li>
              <span className="mono">checkout-api</span> <span className="mini-pill">service</span>
            </li>
            <li>
              <span className="mono">INC-1042</span> <span className="mini-pill">incident</span>
            </li>
          </ul>
        </div>
      );
    case 'history':
      return (
        <ol className="mini-history">
          <li>
            <span className="mono">09:12</span> RK opened INC-1042
          </li>
          <li>
            <span className="mono">08:47</span> SN updated reports-db owner
          </li>
          <li>
            <span className="mono">08:15</span> AM closed October cost period
          </li>
        </ol>
      );
    case 'roles':
      return (
        <ul className="mini-roles">
          {['Administrator', 'Cloud Engineer', 'DevOps Engineer', 'FinOps Analyst'].map((r) => (
            <li key={r}>
              <Icon name="owner" size={16} /> {r}
            </li>
          ))}
        </ul>
      );
  }
}

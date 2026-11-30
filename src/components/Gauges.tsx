import { gauges } from '../data/demoData';
import { IllustrativeLabel, StatusChip, type Status } from './Bits';

const statusFor = (v: number): Status => (v >= 85 ? 'crit' : v >= 70 ? 'warn' : 'ok');
const statusLabel: Record<Status, string> = { ok: 'Healthy', warn: 'Watch', crit: 'High' };
const ringFill: Record<Status, string> = { ok: '#9FED72', warn: '#FFA97B', crit: '#E00000' };

/** Four utilisation rings with sample values. */
export function Gauges() {
  const R = 42;
  const circ = 2 * Math.PI * R;
  return (
    <div className="demo-card gauges reveal">
      <div className="demo-top">
        <IllustrativeLabel />
        <span className="demo-note mono">Sample utilisation records</span>
      </div>
      <ul className="gauge-list">
        {gauges.map((g) => {
          const st = statusFor(g.value);
          const len = (g.value / 100) * circ;
          return (
            <li key={g.id} className="gauge">
              <svg viewBox="0 0 110 110" role="img" aria-label={`${g.label} ${g.value} percent, ${statusLabel[st]}`}>
                <circle cx="55" cy="55" r={R} fill="none" stroke="#FFECCB" strokeWidth="14" />
                <circle
                  cx="55"
                  cy="55"
                  r={R}
                  fill="none"
                  stroke={ringFill[st]}
                  strokeWidth="14"
                  strokeLinecap="butt"
                  strokeDasharray={`${len} ${circ}`}
                  transform="rotate(-90 55 55)"
                  className="gauge-ring"
                  style={{ ['--len' as string]: `${len}`, ['--circ' as string]: `${circ}` }}
                />
                <circle cx="55" cy="55" r={R + 8} fill="none" stroke="#260707" strokeWidth="2.5" />
                <circle cx="55" cy="55" r={R - 8} fill="none" stroke="#260707" strokeWidth="2.5" />
                <text x="55" y="61" textAnchor="middle" className="gauge-num">
                  {g.value}%
                </text>
              </svg>
              <span className="gauge-label">{g.label}</span>
              <StatusChip status={st} label={statusLabel[st]} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

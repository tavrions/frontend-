import { useMemo, useState } from 'react';
import { categories, categoryShare, environments, monthlyCost, months, type CostCategory, type EnvId } from '../data/demoData';
import { IllustrativeLabel } from './Bits';
import { Icon } from './Icons';

const catFill: Record<CostCategory, string> = {
  compute: '#260707',
  storage: '#FFA97B',
  network: '#9FED72',
  other: '#FFFFFF',
};

const fmt = (n: number) => `$${n.toFixed(1)}k`;

/** Interactive cost demo with invented sample numbers. */
export function CostLens() {
  const [active, setActive] = useState<Record<EnvId, boolean>>({ production: true, staging: true, development: false });

  const selected = environments.filter((e) => active[e.id]);

  const { totals, cats, latest, prev } = useMemo(() => {
    const totals = months.map((_, i) => selected.reduce((sum, e) => sum + monthlyCost[e.id][i], 0));
    const latestIdx = months.length - 1;
    const cats = categories.map((c) => ({
      ...c,
      value: selected.reduce((sum, e) => sum + monthlyCost[e.id][latestIdx] * categoryShare[e.id][c.id], 0),
    }));
    return { totals, cats, latest: totals[latestIdx], prev: totals[latestIdx - 1] };
  }, [selected]);

  const max = Math.max(30, ...totals);
  const change = prev > 0 ? ((latest - prev) / prev) * 100 : 0;
  const empty = selected.length === 0;

  // donut geometry
  const R = 70;
  const circ = 2 * Math.PI * R;
  let offset = 0;

  return (
    <div className="demo-card cost-lens">
      <div className="demo-top">
        <IllustrativeLabel />
        <span className="demo-note mono">Sample figures, USD thousands</span>
      </div>
      <fieldset className="env-toggles">
        <legend>Environments in view</legend>
        {environments.map((e) => (
          <button
            key={e.id}
            type="button"
            className="env-toggle"
            aria-pressed={active[e.id]}
            onClick={() => setActive((a) => ({ ...a, [e.id]: !a[e.id] }))}
          >
            <span className="env-box" aria-hidden="true">
              {active[e.id] && <Icon name="check" size={14} />}
            </span>
            {e.label}
          </button>
        ))}
      </fieldset>

      <p className="cost-summary" aria-live="polite">
        {empty ? (
          'Select at least one environment to see sample costs.'
        ) : (
          <>
            <span className="mono big-figure">{fmt(latest)}</span>
            <span>
              in November for {selected.map((s) => s.label).join(' and ')}.{' '}
              <span className="mono">
                {change >= 0 ? '+' : ''}
                {change.toFixed(1)}%
              </span>{' '}
              vs October.
            </span>
          </>
        )}
      </p>

      <div className="cost-charts">
        <figure className="bar-chart">
          <figcaption className="chart-title">Monthly total</figcaption>
          <svg viewBox="0 0 320 200" role="img" aria-label={`Bar chart of sample monthly totals: ${months.map((m, i) => `${m} ${fmt(totals[i])}`).join(', ')}`}>
            <line x1="20" y1="170" x2="310" y2="170" stroke="#260707" strokeWidth="2" />
            {totals.map((t, i) => {
              const h = (t / max) * 140;
              const x = 28 + i * 48;
              const isLast = i === totals.length - 1;
              return (
                <g key={months[i]}>
                  <rect
                    x={x}
                    y={170 - h}
                    width={34}
                    height={Math.max(h, 0)}
                    rx={4}
                    fill={isLast ? '#E00000' : '#FFA97B'}
                    stroke="#260707"
                    strokeWidth={2}
                    className="bar"
                  />
                  <text x={x + 17} y={186} textAnchor="middle" className="svg-label">
                    {months[i]}
                  </text>
                  {t > 0 && (
                    <text x={x + 17} y={162 - h} textAnchor="middle" className="svg-value">
                      {t.toFixed(1)}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </figure>

        <figure className="donut-chart">
          <figcaption className="chart-title">November by category</figcaption>
          <div className="donut-wrap">
            <svg viewBox="0 0 180 180" role="img" aria-label={`Donut chart of sample November cost by category: ${cats.map((c) => `${c.label} ${fmt(c.value)}`).join(', ')}`}>
              <circle cx="90" cy="90" r={R} fill="none" stroke="#FFECCB" strokeWidth="26" />
              {!empty &&
                cats.map((c) => {
                  const len = (c.value / latest) * circ;
                  const seg = (
                    <circle
                      key={c.id}
                      cx="90"
                      cy="90"
                      r={R}
                      fill="none"
                      stroke={catFill[c.id]}
                      strokeWidth="26"
                      strokeDasharray={`${len} ${circ - len}`}
                      strokeDashoffset={-offset}
                      transform="rotate(-90 90 90)"
                      className="donut-seg"
                    />
                  );
                  offset += len;
                  return seg;
                })}
              <circle cx="90" cy="90" r={R + 13} fill="none" stroke="#260707" strokeWidth="2.5" />
              <circle cx="90" cy="90" r={R - 13} fill="none" stroke="#260707" strokeWidth="2.5" />
              <text x="90" y="88" textAnchor="middle" className="svg-value donut-total">
                {empty ? '0.0' : latest.toFixed(1)}
              </text>
              <text x="90" y="106" textAnchor="middle" className="svg-label">
                USD k
              </text>
            </svg>
            <ul className="legend">
              {cats.map((c) => (
                <li key={c.id}>
                  <span className={`swatch swatch-${c.id}`} aria-hidden="true" />
                  <span className="legend-label">{c.label}</span>
                  <span className="mono">{empty ? '0%' : `${Math.round((c.value / latest) * 100)}%`}</span>
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </div>
    </div>
  );
}

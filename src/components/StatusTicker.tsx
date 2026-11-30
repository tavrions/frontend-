import { useState } from 'react';
import { tickerEvents, type TickerKind } from '../data/demoData';
import { IllustrativeLabel } from './Bits';
import { Icon, type IconName } from './Icons';

const kindIcon: Record<TickerKind, IconName> = { ok: 'check', warn: 'warn', crit: 'crit' };
const kindText: Record<TickerKind, string> = { ok: 'OK', warn: 'Warning', crit: 'Incident' };

function Items({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="ticker-list" aria-hidden={hidden || undefined}>
      {tickerEvents.map((e) => (
        <li key={e.text} className={`ticker-item tick-${e.kind}`}>
          <span className="tick-badge">
            <Icon name={kindIcon[e.kind]} size={14} />
            {kindText[e.kind]}
          </span>
          <span>{e.text}</span>
        </li>
      ))}
    </ul>
  );
}

/** Slow marquee of invented example events. Pauses on hover, focus or the pause button. */
export function StatusTicker() {
  const [paused, setPaused] = useState(false);
  return (
    <section className={`ticker${paused ? ' is-paused' : ''}`} aria-label="Example activity feed">
      <div className="ticker-head">
        <IllustrativeLabel />
        <button type="button" className="ticker-toggle" onClick={() => setPaused((p) => !p)}>
          <Icon name={paused ? 'play' : 'pause'} size={14} />
          {paused ? 'Play' : 'Pause'}
          <span className="sr-only"> example activity feed</span>
        </button>
      </div>
      <div className="ticker-viewport" tabIndex={0} role="group" aria-label="Example events, scrolling. Focus pauses the movement.">
        <div className="ticker-track">
          <Items />
          <Items hidden />
        </div>
      </div>
    </section>
  );
}

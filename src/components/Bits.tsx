import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icons';

/** Required label on every drawn dashboard, chart, timeline or sample data panel. */
export function IllustrativeLabel({ className = '' }: { className?: string }) {
  return (
    <span className={`illus-label ${className}`} data-illustrative-label="">
      <Icon name="eye" size={14} />
      Illustrative preview
    </span>
  );
}

export function SectionHead({
  num,
  eyebrow,
  title,
  intro,
  id,
  dark = false,
}: {
  num?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  dark?: boolean;
}) {
  return (
    <div className={`section-head reveal${dark ? ' on-dark' : ''}`}>
      {num && (
        <span className="section-num" aria-hidden="true">
          {num}
        </span>
      )}
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id}>{title}</h2>
        {intro && <p className="section-intro">{intro}</p>}
      </div>
    </div>
  );
}

export type Status = 'ok' | 'warn' | 'crit';

const statusText: Record<Status, string> = { ok: 'Healthy', warn: 'Warning', crit: 'Incident' };
const statusIcon: Record<Status, IconName> = { ok: 'check', warn: 'warn', crit: 'crit' };

/** Status light: colour plus icon plus text, never colour alone. */
export function StatusChip({ status, label }: { status: Status; label?: string }) {
  return (
    <span className={`status-chip status-${status}`}>
      <Icon name={statusIcon[status]} size={14} />
      {label ?? statusText[status]}
    </span>
  );
}

export function Sticker({ children, tone = 'lime', tilt = -3 }: { children: ReactNode; tone?: 'lime' | 'peach' | 'red' | 'cream' | 'white'; tilt?: number }) {
  return (
    <span className={`sticker sticker-${tone}`} style={{ ['--tilt' as string]: `${tilt}deg` }}>
      {children}
    </span>
  );
}

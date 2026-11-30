import { useState } from 'react';
import { sampleIncidents, type IncidentStatus, type SampleIncident, type Severity } from '../data/demoData';
import { IllustrativeLabel } from './Bits';
import { Icon, type IconName } from './Icons';

const columns: { id: IncidentStatus; label: string; icon: IconName }[] = [
  { id: 'open', label: 'Open', icon: 'crit' },
  { id: 'investigating', label: 'Investigating', icon: 'search' },
  { id: 'resolved', label: 'Resolved', icon: 'check' },
];

const sevMeta: Record<Severity, { label: string; icon: IconName }> = {
  critical: { label: 'Critical', icon: 'crit' },
  warning: { label: 'Warning', icon: 'warn' },
  minor: { label: 'Minor', icon: 'clock' },
};

const nextStatus: Record<IncidentStatus, IncidentStatus | null> = {
  open: 'investigating',
  investigating: 'resolved',
  resolved: null,
};

export function SeverityChip({ severity }: { severity: Severity }) {
  const m = sevMeta[severity];
  return (
    <span className={`sev-chip sev-${severity}`}>
      <Icon name={m.icon} size={14} />
      {m.label}
    </span>
  );
}

function Card({ inc, expanded, onToggle, onMove }: { inc: SampleIncident; expanded: boolean; onToggle: () => void; onMove: () => void }) {
  const next = nextStatus[inc.status];
  const detailId = `inc-detail-${inc.id}`;
  return (
    <li className={`inc-card${expanded ? ' is-open' : ''}`}>
      <button type="button" className="inc-summary" aria-expanded={expanded} aria-controls={detailId} onClick={onToggle}>
        <span className="inc-row">
          <span className="mono inc-id">{inc.id}</span>
          <SeverityChip severity={inc.severity} />
        </span>
        <span className="inc-title">{inc.title}</span>
        <span className="inc-row">
          <span className="avatar">
            <span className="sr-only">Assignee initials </span>
            {inc.initials}
          </span>
          <span className="inc-expand">
            {expanded ? 'Hide details' : 'Details'}
            <Icon name="plus" size={16} className="plus-icon" />
          </span>
        </span>
      </button>
      <div id={detailId} className="inc-detail" hidden={!expanded}>
        <dl>
          <div>
            <dt>Service</dt>
            <dd className="mono">{inc.service}</dd>
          </div>
          <div>
            <dt>Opened</dt>
            <dd className="mono">{inc.opened}</dd>
          </div>
        </dl>
        <ol className="inc-timeline">
          {inc.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ol>
        {next && (
          <button type="button" className="btn btn-secondary btn-xs" onClick={onMove}>
            Move to {columns.find((c) => c.id === next)!.label}
            <Icon name="arrow" size={14} />
          </button>
        )}
      </div>
    </li>
  );
}

/** Kanban style incident demo with invented sample incidents. */
export function IncidentBoard() {
  const [items, setItems] = useState(sampleIncidents);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [announce, setAnnounce] = useState('');

  const move = (id: string) => {
    setItems((list) =>
      list.map((i) => {
        if (i.id !== id) return i;
        const n = nextStatus[i.status];
        if (n) setAnnounce(`${i.id} moved to ${columns.find((c) => c.id === n)!.label}`);
        return n ? { ...i, status: n } : i;
      }),
    );
  };

  return (
    <div className="demo-card incident-board">
      <div className="demo-top">
        <IllustrativeLabel />
        <button type="button" className="linklike demo-reset" onClick={() => { setItems(sampleIncidents); setExpanded(null); setAnnounce('Board reset'); }}>
          Reset board
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      <div className="board-cols">
        {columns.map((col) => {
          const list = items.filter((i) => i.status === col.id);
          return (
            <section key={col.id} className={`board-col col-${col.id}`} aria-labelledby={`col-${col.id}`}>
              <h3 id={`col-${col.id}`} className="col-head">
                <Icon name={col.icon} size={18} />
                {col.label}
                <span className="col-count mono">
                  {list.length}
                  <span className="sr-only"> incidents</span>
                </span>
              </h3>
              <ul className="col-list">
                {list.map((inc) => (
                  <Card
                    key={inc.id}
                    inc={inc}
                    expanded={expanded === inc.id}
                    onToggle={() => setExpanded((e) => (e === inc.id ? null : inc.id))}
                    onMove={() => move(inc.id)}
                  />
                ))}
                {list.length === 0 && <li className="col-empty">No incidents here</li>}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

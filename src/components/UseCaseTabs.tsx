import { useRef, useState, type KeyboardEvent } from 'react';
import { useCases } from '../data/useCases';
import { Icon, type IconName } from './Icons';
import { useCaseImages } from '../data/images';
import { Photo } from './Photo';

const tabIcon: Record<string, IconName> = { monitoring: 'monitoring', planning: 'utilisation', finops: 'cost' };

/** Accessible tabs (WAI-ARIA tabs pattern, automatic activation). */
export function UseCaseTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = useCases.length - 1;
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = active === last ? 0 : active + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = active === 0 ? last : active - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className="tabs reveal">
      <div role="tablist" aria-label="Use cases" className="tablist">
        {useCases.map((u, i) => (
          <button
            key={u.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`tab-${u.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${u.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
            className="tab"
          >
            <Icon name={tabIcon[u.id]} size={20} />
            {u.label}
          </button>
        ))}
      </div>
      {useCases.map((u, i) => (
        <div
          key={u.id}
          role="tabpanel"
          id={`panel-${u.id}`}
          aria-labelledby={`tab-${u.id}`}
          hidden={active !== i}
          tabIndex={0}
          className="tabpanel"
        >
          <div className="tabpanel-text">
            <h3>{u.title}</h3>
            <p>{u.body}</p>
            <ul className="check-list">
              {u.points.map((p) => (
                <li key={p}>
                  <Icon name="check" size={18} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <figure className="tabpanel-photo">
            <span className="mono tabpanel-num" aria-hidden="true">
              0{i + 1}
            </span>
            <Photo photo={useCaseImages[u.id]} sizes="(max-width: 760px) 92vw, 520px" alt={useCaseImages[u.id].alt} />
          </figure>
        </div>
      ))}
    </div>
  );
}

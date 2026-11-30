import { useState } from 'react';
import { faq } from '../data/faq';
import { Icon } from './Icons';

/** Accessible accordion: each question is a button inside a heading. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq reveal">
      {faq.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="mono faq-num" aria-hidden="true">
                  Q{i + 1}
                </span>
                <span className="faq-q">{item.q}</span>
                <Icon name="plus" size={22} className="plus-icon" />
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq-a" hidden={!isOpen}>
              {item.a.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

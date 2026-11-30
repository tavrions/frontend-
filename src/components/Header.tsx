import { useEffect, useRef, useState } from 'react';
import { Link, usePath } from '../lib/router';
import { Logo } from './Logo';
import { siteConfig } from '../siteConfig';
import { Icon } from './Icons';

/** Main navigation. Product is reached through the header button, not a nav link. */
export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const path = usePath();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link" aria-label="Tavrions home">
          <Logo />
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          <ul>
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} aria-current={path === l.to ? 'page' : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/product" className="btn btn-primary btn-sm header-cta" aria-current={path === '/product' ? 'page' : undefined}>
          Explore {siteConfig.productName}
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} />
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>
      <div id="mobile-menu" ref={panelRef} className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {navLinks.map((l, i) => (
              <li key={l.to}>
                <Link to={l.to} aria-current={path === l.to ? 'page' : undefined}>
                  <span className="mono-num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/product" className="btn btn-primary">
            Explore {siteConfig.productName} <Icon name="arrow" size={20} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

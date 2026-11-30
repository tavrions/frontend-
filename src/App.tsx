import { Suspense, lazy, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { usePath } from './lib/router';
import { findRoute, routes } from './data/routes';
import { applySeo } from './lib/seo';
import { observeReveals, isPrerender, prefersReducedMotion } from './lib/motion';
import { loadOptionalScripts, readConsent, writeConsent } from './lib/consent';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { Chunk } from './components/Chunk';

type Loader = () => Promise<{ default: ComponentType }>;

/** Route table: code split per route. */
export const loaders: Record<string, Loader> = {
  '/': () => import('./pages/Home'),
  '/features': () => import('./pages/Features'),
  '/product': () => import('./pages/Product'),
  '/about': () => import('./pages/About'),
  '/contact': () => import('./pages/Contact'),
  '/privacy': () => import('./pages/Privacy'),
  '/terms': () => import('./pages/Terms'),
  '/404': () => import('./pages/NotFound'),
};

const pages = Object.fromEntries(Object.entries(loaders).map(([k, l]) => [k, lazy(l)]));
const loaded: Record<string, ComponentType> = {};

/** Loads a route module ahead of rendering so it renders without a fallback. */
export async function preloadRoute(key: string) {
  const m = await loaders[key]();
  loaded[key] = m.default;
}

export const resolveRoute = (path: string) => (routes.some((r) => r.path === path && r.path !== '/404') ? path : '/404');

export function App() {
  const path = usePath();
  const key = resolveRoute(path);
  const Page = loaded[key] ?? pages[key];
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (isPrerender()) return;
    const c = readConsent();
    if (c === 'accepted') loadOptionalScripts();
    if (c === null) setShowBanner(true);
  }, []);

  useEffect(() => {
    applySeo(findRoute(key), path);
    if (first.current) {
      first.current = false;
      if (window.location.hash) {
        const t = document.getElementById(window.location.hash.slice(1));
        t?.scrollIntoView();
      }
    } else if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [path, key]);

  useEffect(() => {
    if (prefersReducedMotion()) document.documentElement.classList.add('reduced-motion');
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          <PageMount key={key}>
            <Page />
          </PageMount>
        </Suspense>
      </main>
      <Chunk>
        <Footer
          onCookieSettings={() => {
            writeConsent(null);
            setShowBanner(true);
          }}
        />
      </Chunk>
      {showBanner && (
        <CookieBanner
          onAccept={() => {
            writeConsent('accepted');
            setShowBanner(false);
            loadOptionalScripts();
          }}
          onDecline={() => {
            writeConsent('declined');
            setShowBanner(false);
          }}
        />
      )}
    </>
  );
}

/** Runs the reveal observer once the page content is in the DOM. */
function PageMount({ children }: { children: ReactNode }) {
  useEffect(() => {
    observeReveals();
    // Arriving from another page with a #section link (for example /#talk-to-us).
    const id = window.location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) {
      target.scrollIntoView();
      target.focus?.({ preventScroll: true });
    }
  }, []);
  return <>{children}</>;
}

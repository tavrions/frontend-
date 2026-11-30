// A very small client side router (history API). No external dependency.
import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react';

const listeners = new Set<() => void>();

export function normalizePath(path: string): string {
  const clean = path.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (clean.length > 1 && clean.endsWith('/')) return clean.slice(0, -1);
  return clean || '/';
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener('popstate', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('popstate', cb);
  };
}

const getPath = () => normalizePath(window.location.pathname);

let serverPath: string | null = null;
/** Build time prerender only: the path being rendered without a browser. */
export const setServerPath = (p: string) => {
  serverPath = p;
};
// On the server this is the prerendered path; while hydrating in the browser it is the real path.
const getServerPath = () => serverPath ?? getPath();

export function usePath() {
  return useSyncExternalStore(subscribe, getPath, getServerPath);
}

export function navigate(to: string) {
  const url = new URL(to, window.location.href);
  if (url.pathname === window.location.pathname && url.hash) {
    window.location.hash = url.hash;
    return;
  }
  window.history.pushState({}, '', url.pathname + url.search + url.hash);
  listeners.forEach((l) => l());
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

/** Internal link. Falls back to a normal page load for modified clicks. */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (to.startsWith('#')) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}

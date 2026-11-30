import { siteConfig } from '../siteConfig';
import type { RouteMeta } from '../data/routes';

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/** Updates title, description, canonical, Open Graph and Twitter tags for a route. */
export function applySeo(route: RouteMeta, path: string) {
  const url = siteConfig.url + (route.path === '/404' ? path : route.path === '/' ? '/' : route.path);
  document.title = route.title;
  setMeta('name', 'description', route.description);
  setMeta('name', 'robots', route.path === '/404' ? 'noindex' : 'index, follow');
  setMeta('property', 'og:title', route.title);
  setMeta('property', 'og:description', route.description);
  setMeta('property', 'og:url', url);
  setMeta('name', 'twitter:title', route.title);
  setMeta('name', 'twitter:description', route.description);
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}

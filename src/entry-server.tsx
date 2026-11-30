// Server entry used only at build time to prerender each route to HTML
// (see tools/prerender.mjs). The browser entry is src/main.tsx.
import { renderToString } from 'react-dom/server';
import { App, preloadRoute, resolveRoute } from './App';
import { setServerPath } from './lib/router';

export async function render(path: string) {
  setServerPath(path);
  await preloadRoute(resolveRoute(path));
  return renderToString(<App />);
}

import './styles/main.css';
import './styles/product.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App, preloadRoute, resolveRoute } from './App';
import { normalizePath } from './lib/router';

const container = document.getElementById('root')!;

// Load the current route's code first, then attach React. Built pages are
// prerendered, so React hydrates the existing HTML instead of rebuilding it.
preloadRoute(resolveRoute(normalizePath(window.location.pathname)))
  .catch(() => undefined)
  .finally(() => {
    if (container.firstElementChild) hydrateRoot(container, <App />);
    else createRoot(container).render(<App />);
  });

// Route list with per page SEO text. Used by the app and by the build scripts.
// Keep this file free of imports so Node can read it directly.

export interface RouteMeta {
  path: string;
  /** Output file name inside dist. */
  file: string;
  title: string;
  description: string;
  inSitemap: boolean;
  priority?: string;
}

export const routes: RouteMeta[] = [
  {
    path: '/',
    file: 'index.html',
    title: 'Tavrions | One Clear Picture of Your Entire Cloud',
    description:
      'Tavrions is a cloud infrastructure monitoring and optimisation platform where cloud, DevOps and FinOps teams keep resource records, service health, incidents, alerts and cloud costs organised in one place.',
    inSitemap: true,
    priority: '1.0',
  },
  {
    path: '/features',
    file: 'features.html',
    title: 'Features | Tavrions',
    description:
      'Cloud resource registry, service management, utilisation and monitoring records, incident and alert management, cloud cost tracking, dashboards, search and activity history.',
    inSitemap: true,
    priority: '0.8',
  },
  {
    path: '/product',
    file: 'product.html',
    title: 'Product | Tavrions',
    description:
      'Tavrions unifies metrics, logs, traces, Kubernetes events, cloud billing and DCGM GPU telemetry into a GPU-accelerated platform for anomaly detection, root-cause correlation and evidence-linked optimization.',
    inSitemap: true,
    priority: '0.7',
  },
  {
    path: '/about',
    file: 'about.html',
    title: 'About | Tavrions',
    description:
      'Tavrions was founded in September 2024 by Dilan Jayawardena, with Tavrions Solutions (Pvt) Ltd in Colombo and Tavrions Solutions LLC in New York.',
    inSitemap: true,
    priority: '0.7',
  },
  {
    path: '/contact',
    file: 'contact.html',
    title: 'Contact | Tavrions',
    description: 'Contact Tavrions in Colombo, Sri Lanka or New York, USA. Office addresses, phone numbers and email.',
    inSitemap: true,
    priority: '0.7',
  },
  {
    path: '/privacy',
    file: 'privacy.html',
    title: 'Privacy Policy | Tavrions',
    description:
      'How Tavrions Solutions (Pvt) Ltd and Tavrions Solutions LLC collect, use and protect personal information on tavrions.net, including the contact form and newsletter.',
    inSitemap: true,
    priority: '0.3',
  },
  {
    path: '/terms',
    file: 'terms.html',
    title: 'Terms and Conditions | Tavrions',
    description: 'Terms and Conditions for using tavrions.net, the website of Tavrions Solutions (Pvt) Ltd and Tavrions Solutions LLC.',
    inSitemap: true,
    priority: '0.3',
  },
  {
    path: '/404',
    file: '404.html',
    title: 'Page not found | Tavrions',
    description: 'This page could not be found. Head back to the Tavrions home page.',
    inSitemap: false,
  },
];

export const findRoute = (path: string) => routes.find((r) => r.path === path) ?? routes[routes.length - 1];

// Where each image from design/source is used. Files are generated into
// public/images by "npm run assets" (tools/gen-assets.mjs).
import sizes from './imageSizes.json';

export type ArtIconSlug =
  | 'fragmented-records'
  | 'limited-visibility'
  | 'surprise-costs'
  | 'slow-incident-identification'
  | 'inconsistent-reporting'
  | 'cloud-resource-registry'
  | 'infrastructure-service-management'
  | 'resource-utilisation-records'
  | 'infrastructure-monitoring'
  | 'incident-and-alert-management'
  | 'cloud-resource-management'
  | 'finops-analytics'
  | 'enterprise-licensing'
  | 'cloud-engineer'
  | 'devops-engineer'
  | 'infrastructure-manager'
  | 'finops-analyst'
  | 'system-administrator'
  | 'one-home-for-each-record'
  | 'named-owners'
  | 'a-visible-history'
  | 'access-by-role';

export const iconSrc = (slug: ArtIconSlug) => `/images/icons/${slug}.svg`;

/** Logo image (trimmed wordmark). */
export const logo = {
  src: '/images/logo-72.webp',
  srcSet: '/images/logo-72.webp 2x, /images/logo-108.webp 3x',
  ratio: sizes.logoRatio,
};

export interface PhotoSet {
  /** Fallback src (smallest WebP). */
  src: string;
  /** WebP widths, for browsers without AVIF. */
  srcSet: string;
  /** AVIF widths (about half the size), used first. */
  avifSrcSet: string;
  width: number;
  height: number;
}

/** Responsive photo in AVIF and WebP at the widths made by tools/gen-assets.mjs. */
const photo = (name: 'hero' | 'usecase-monitoring' | 'usecase-planning' | 'usecase-finops', widths: number[]): PhotoSet => {
  const largest = widths[widths.length - 1];
  const [w, h] = sizes[`${name}-${largest}` as keyof typeof sizes] as number[];
  const set = (ext: string) => widths.map((x) => `/images/${name}-${x}.${ext} ${x}w`).join(', ');
  return { src: `/images/${name}-${widths[0]}.webp`, srcSet: set('webp'), avifSrcSet: set('avif'), width: w, height: h };
};

export const heroImage = {
  ...photo('hero', [560, 800, 1100]),
  sizes: '(max-width: 960px) min(92vw, 560px), 520px',
  alt: 'A cloud engineer working on a laptop, surrounded by icons for cloud resources, monitoring, alerts and cost charts.',
};

export const useCaseImages: Record<string, PhotoSet & { alt: string }> = {
  monitoring: {
    ...photo('usecase-monitoring', [640, 960, 1200]),
    alt: 'An engineer reviewing infrastructure health charts on a large monitor.',
  },
  planning: {
    ...photo('usecase-planning', [640, 960, 1200]),
    alt: 'An infrastructure manager pointing at utilisation charts on a wall screen during planning.',
  },
  finops: {
    ...photo('usecase-finops', [640, 960, 1200]),
    alt: 'Two colleagues discussing cloud cost charts on a screen in a meeting room.',
  },
};

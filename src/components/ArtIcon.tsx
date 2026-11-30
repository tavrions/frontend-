import { iconSrc, type ArtIconSlug } from '../data/images';

/** One of the brand icons from design/source, shown in a lime tile. Decorative. */
export function ArtIcon({ slug, dark = false }: { slug: ArtIconSlug; dark?: boolean }) {
  return (
    <span className={`icon-tile icon-tile-art${dark ? ' icon-tile-dark' : ''}`} aria-hidden="true">
      <img src={iconSrc(slug)} width={44} height={44} alt="" loading="lazy" decoding="async" />
    </span>
  );
}

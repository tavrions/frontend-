import { socialIconPaths } from '../data/socialIcons';
import { siteConfig, type ExternalLink, type SocialIconName } from '../siteConfig';

/** Social profiles and listings (F6S, Crunchbase) that have a link. Entries with an empty url are hidden. */
export const profileLinks = (): ExternalLink[] =>
  [...siteConfig.socialLinks, ...siteConfig.citationLinks].filter((l) => l.url.trim() !== '');

/** Brand mark for a social or listing site, drawn in the current text colour. */
export function SocialIcon({ name, size = 20 }: { name: SocialIconName; size?: number }) {
  if (name === 'f6s') {
    // F6S is not in Simple Icons: a plain text mark.
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <text x="12" y="16.6" textAnchor="middle" style={{ fontFamily: 'var(--font-mono)' }} fontWeight="700" fontSize="12.5" fill="currentColor">
          f6s
        </text>
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={socialIconPaths[name]} fill="currentColor" />
    </svg>
  );
}

/**
 * Links to the Tavrions profiles.
 * - "list": icon and name in a column (footer).
 * - "tiles": square icon buttons in a row (contact sections); the name is in aria-label and a tooltip.
 */
export function SocialLinks({ variant, label = 'Tavrions on social media' }: { variant: 'list' | 'tiles'; label?: string }) {
  const links = profileLinks();
  if (links.length === 0) return null;
  return (
    <ul className={variant === 'list' ? 'social-list' : 'social-tiles'} aria-label={label}>
      {links.map((l) => (
        <li key={l.url}>
          <a
            href={l.url}
            target="_blank"
            rel="noopener me"
            className={variant === 'list' ? 'social-link' : 'social-tile'}
            aria-label={variant === 'tiles' ? `${l.label} (opens in a new tab)` : undefined}
            title={variant === 'tiles' ? l.label : undefined}
          >
            <SocialIcon name={l.icon} size={variant === 'list' ? 18 : 22} />
            {variant === 'list' && (
              <>
                <span>{l.label}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

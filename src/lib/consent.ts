import { siteConfig } from '../siteConfig';

export const CONSENT_KEY = 'tavrions_cookie_consent';
export type Consent = 'accepted' | 'declined';

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === 'accepted' || v === 'declined' ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: Consent | null) {
  try {
    if (value === null) window.localStorage.removeItem(CONSENT_KEY);
    else window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage blocked: the choice applies to this visit only */
  }
}

let loaded = false;

/** Loads optional scripts (chat, analytics). Call only after the visitor accepts. */
export function loadOptionalScripts() {
  if (loaded) return;
  loaded = true;
  if (siteConfig.analyticsId) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(siteConfig.analyticsId)}`;
    document.head.appendChild(s);
    const w = window as unknown as { dataLayer: unknown[]; gtag: (...args: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer.push(arguments);
    };
    w.gtag('js', new Date());
    w.gtag('config', siteConfig.analyticsId, { anonymize_ip: true });
  }
  if (siteConfig.chatwoot.websiteToken) loadChatwoot();
}

/** Chatwoot live chat widget (same settings as Chatwoot's embed snippet). */
function loadChatwoot() {
  const { baseUrl, websiteToken } = siteConfig.chatwoot;
  const w = window as unknown as {
    chatwootSettings: Record<string, unknown>;
    chatwootSDK?: { run: (o: { websiteToken: string; baseUrl: string }) => void };
  };
  w.chatwootSettings = { position: 'right', type: 'standard', launcherTitle: '' };
  const s = document.createElement('script');
  s.src = `${baseUrl}/packs/js/sdk.js`;
  s.async = true;
  s.onload = () => w.chatwootSDK?.run({ websiteToken, baseUrl });
  document.body.appendChild(s);
}

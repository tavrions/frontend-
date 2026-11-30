import { Link } from '../lib/router';

interface Props {
  onAccept: () => void;
  onDecline: () => void;
}

/** Non-blocking cookie choice. Optional scripts load only after Accept. */
export function CookieBanner({ onAccept, onDecline }: Props) {
  return (
    <div className="cookie-banner" role="region" aria-label="Cookie choice">
      <div className="cookie-inner">
        <p className="cookie-title">Cookies, your call</p>
        <p>
          We use only what the site needs to work. If you accept, we may also load optional analytics or chat tools.
          Decline and they stay off. Read the <Link to="/privacy">Privacy Policy</Link>.
        </p>
        <div className="cookie-actions">
          <button type="button" className="btn btn-primary btn-sm" onClick={onAccept}>
            Accept
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onDecline}>
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { isEmail, postForm } from '../lib/forms';
import { Link } from '../lib/router';
import { siteConfig } from '../siteConfig';
import { Icon } from './Icons';

/** Footer newsletter sign up. Sends to Formspree (siteConfig.forms.newsletterEndpoint). */
export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; consent?: string }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found: typeof errors = {};
    if (!isEmail(email)) found.email = 'Please enter a valid email address.';
    if (!consent) found.consent = 'Please tick the box to agree to receive emails.';
    setErrors(found);
    if (found.email) return document.getElementById('nl-email')?.focus();
    if (found.consent) return document.getElementById('nl-consent')?.focus();
    setStatus('sending');
    const res = await postForm(siteConfig.forms.newsletterEndpoint, {
      email: email.trim(),
      consent: 'Agreed to receive emails from Tavrions',
      consent_time_utc: new Date().toISOString(),
      subject: 'Newsletter sign up',
      _gotcha: honeypot,
    });
    if (res.ok) {
      setStatus('done');
      setMessage('Thanks, you are signed up. You can unsubscribe at any time from any of our emails.');
      setEmail('');
      setConsent(false);
    } else {
      setStatus('failed');
      setMessage(res.error ?? 'Sign up did not work. Please try again later.');
      if (res.fields?.email) setErrors({ email: res.fields.email });
    }
  };

  return (
    <form className="newsletter" onSubmit={onSubmit} noValidate aria-labelledby="nl-title" data-newsletter-form="">
      <h2 className="footer-title" id="nl-title">
        Newsletter
      </h2>
      <p className="nl-intro">Occasional product updates from Tavrions. No spam.</p>
      <div className="nl-row">
        <label htmlFor="nl-email" className="sr-only">
          Email address
        </label>
        <input
          id="nl-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
          maxLength={200}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
          }}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'nl-email-error' : undefined}
        />
        <button type="submit" className="btn btn-primary btn-sm" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Subscribe'}
        </button>
      </div>
      {errors.email && (
        <p className="field-error" id="nl-email-error">
          <Icon name="warn" size={16} /> {errors.email}
        </p>
      )}
      <div className="nl-consent">
        <input
          id="nl-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (errors.consent) setErrors((er) => ({ ...er, consent: undefined }));
          }}
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? 'nl-consent-error' : undefined}
        />
        <label htmlFor="nl-consent">
          I agree to receive emails from Tavrions. See the <Link to="/privacy">Privacy Policy</Link>.
        </label>
      </div>
      {errors.consent && (
        <p className="field-error" id="nl-consent-error">
          <Icon name="warn" size={16} /> {errors.consent}
        </p>
      )}
      <div className="hp" aria-hidden="true">
        <label htmlFor="nl-gotcha">Leave this empty</label>
        <input id="nl-gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>
      <p className={`nl-status${status === 'failed' ? ' is-error' : ''}`} role="status" aria-live="polite">
        {status === 'done' && <Icon name="check" size={16} />}
        {status === 'failed' && <Icon name="warn" size={16} />}
        {(status === 'done' || status === 'failed') && message}
      </p>
    </form>
  );
}

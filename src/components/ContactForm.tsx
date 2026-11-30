import { useEffect, useRef, useState, type FormEvent } from 'react';
import { isEmail, loadRecaptcha, postForm, type Grecaptcha } from '../lib/forms';
import { Link, usePath } from '../lib/router';
import { siteConfig } from '../siteConfig';
import { Icon } from './Icons';

const topics = ['Book a demo', 'General question', 'Cloud resource management', 'Infrastructure monitoring', 'FinOps analytics', 'Enterprise licensing'];

type Fields = { name: string; email: string; company: string; topic: string; message: string };
type ErrorKey = keyof Fields | 'captcha';
type Errors = Partial<Record<ErrorKey, string>>;

const empty: Fields = { name: '', email: '', company: '', topic: '', message: '' };
const siteKey = siteConfig.forms.recaptchaSiteKey;

function validate(f: Fields, token: string): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!isEmail(f.email)) e.email = 'Please enter a valid email address, for example name@company.com.';
  if (!topics.includes(f.topic)) e.topic = 'Please choose a topic.';
  if (f.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.';
  if (siteKey && !token) e.captcha = 'Please tick the "I\'m not a robot" box.';
  return e;
}

/**
 * Contact form. Sends to Formspree (siteConfig.forms.contactEndpoint), protected
 * by Google reCAPTCHA v2. reCAPTCHA loads on the first interaction with the form.
 */
export function ContactForm({
  idPrefix = 'cf',
  heading = 'Send us a message',
  level = 3,
}: {
  idPrefix?: string;
  heading?: string;
  /** Heading level for the form title, so it fits the page outline. */
  level?: 2 | 3;
}) {
  const H = level === 2 ? 'h2' : 'h3';
  const path = usePath();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [serverError, setServerError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [captcha, setCaptcha] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [token, setToken] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const captchaRef = useRef<HTMLDivElement>(null);
  const widget = useRef<{ api: Grecaptcha; id: number } | null>(null);

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus();
  }, [status]);

  // Render the reCAPTCHA checkbox once its script has loaded.
  const startCaptcha = () => {
    if (!siteKey || captcha !== 'idle') return;
    setCaptcha('loading');
    loadRecaptcha()
      .then((api) => {
        if (!captchaRef.current || widget.current) return;
        const wid = api.render(captchaRef.current, {
          sitekey: siteKey,
          callback: (t: string) => {
            setToken(t);
            setErrors((er) => ({ ...er, captcha: undefined }));
          },
          'expired-callback': () => setToken(''),
          'error-callback': () => setToken(''),
        });
        widget.current = { api, id: wid };
        setCaptcha('ready');
      })
      .catch(() => setCaptcha('error'));
  };

  // Show the checkbox as soon as the form comes near the screen, so visitors see it
  // without having to click into the form first. Loading it only then keeps the
  // Google script off the first page load for faster pages.
  useEffect(() => {
    const el = formRef.current;
    if (!siteKey || !el) return;
    if (!('IntersectionObserver' in window)) {
      startCaptcha();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          startCaptcha();
        }
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status === 'sent']);

  const resetCaptcha = () => {
    setToken('');
    if (widget.current) widget.current.api.reset(widget.current.id);
  };

  const id = (k: string) => `${idPrefix}-${k}`;
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    startCaptcha();
    const found = validate(fields, token);
    setErrors(found);
    const first = (Object.keys(found) as ErrorKey[])[0];
    if (first) {
      if (first === 'captcha') captchaRef.current?.scrollIntoView({ block: 'center' });
      else formRef.current?.querySelector<HTMLElement>(`#${id(first)}`)?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    const res = await postForm(siteConfig.forms.contactEndpoint, {
      name: fields.name.trim(),
      email: fields.email.trim(),
      company: fields.company.trim(),
      topic: fields.topic,
      message: fields.message.trim(),
      subject: `Website enquiry: ${fields.topic} (${fields.name.trim()})`,
      page: `${siteConfig.url}${path === '/' ? '/' : path}`,
      _gotcha: honeypot,
      ...(siteKey ? { 'g-recaptcha-response': token } : {}),
    });
    resetCaptcha();
    if (res.ok) {
      setStatus('sent');
      setFields(empty);
    } else {
      setStatus('failed');
      setServerError(res.error ?? 'Your message could not be sent.');
      if (res.fields) {
        const mapped: Errors = {};
        for (const [k, v] of Object.entries(res.fields)) {
          if (k in empty) mapped[k as keyof Fields] = v;
          else if (k.includes('recaptcha') || k.includes('captcha')) mapped.captcha = v;
        }
        setErrors(mapped);
      }
    }
  };

  if (status === 'sent') {
    return (
      <div className="form-card form-done" ref={doneRef} tabIndex={-1} role="status">
        <span className="icon-tile" aria-hidden="true">
          <Icon name="check" />
        </span>
        <H>Thank you, your message is on its way</H>
        <p>We will reply to the email address you gave us, usually within two working days.</p>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            widget.current = null;
            setCaptcha('idle');
            setStatus('idle');
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const err = (k: ErrorKey) =>
    errors[k] ? (
      <p className="field-error" id={id(`${k}-error`)}>
        <Icon name="warn" size={16} /> {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Fields, hintId?: string) => ({
    id: id(k),
    name: k,
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': [errors[k] ? id(`${k}-error`) : '', hintId ?? ''].filter(Boolean).join(' ') || undefined,
  });

  return (
    <form
      className="form-card contact-form"
      onSubmit={onSubmit}
      onFocusCapture={startCaptcha}
      onPointerDownCapture={startCaptcha}
      noValidate
      ref={formRef}
      aria-labelledby={id('title')}
      data-contact-form=""
    >
      <H id={id('title')}>{heading}</H>
      <p className="form-note">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {status === 'failed' && serverError && (
        <div className="form-alert" role="alert">
          <Icon name="warn" size={18} />
          <span>
            {serverError} You can also email <span className="mono">{siteConfig.contactEmail}</span>.
          </span>
        </div>
      )}

      <div className="form-grid">
        <div className="field">
          <label htmlFor={id('name')}>
            Name <span aria-hidden="true">*</span>
          </label>
          <input type="text" autoComplete="name" required maxLength={120} value={fields.name} onChange={set('name')} {...a11y('name')} />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor={id('email')}>
            Work email <span aria-hidden="true">*</span>
          </label>
          <input type="email" autoComplete="email" inputMode="email" required maxLength={200} value={fields.email} onChange={set('email')} {...a11y('email')} />
          {err('email')}
        </div>
        <div className="field">
          <label htmlFor={id('company')}>Company</label>
          <input type="text" autoComplete="organization" maxLength={160} value={fields.company} onChange={set('company')} {...a11y('company')} />
        </div>
        <div className="field">
          <label htmlFor={id('topic')}>
            Topic <span aria-hidden="true">*</span>
          </label>
          <select required value={fields.topic} onChange={set('topic')} {...a11y('topic')}>
            <option value="">Choose a topic</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {err('topic')}
        </div>
        <div className="field field-full">
          <label htmlFor={id('message')}>
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            rows={5}
            required
            maxLength={5000}
            value={fields.message}
            onChange={set('message')}
            {...a11y('message', id('message-hint'))}
          />
          <p className="field-hint" id={id('message-hint')}>
            Tell us about your environments, team size and what you would like to track.
          </p>
          {err('message')}
        </div>
      </div>

      {/* Formspree honeypot: bots fill it, people never see it. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={id('gotcha')}>Leave this empty</label>
        <input id={id('gotcha')} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      {siteKey && (
        <div className="captcha-field">
          <div ref={captchaRef} className="captcha-slot" data-captcha-slot="" />
          {captcha !== 'ready' && (
            <p className="field-hint captcha-hint">
              {captcha === 'error'
                ? 'The security check could not load. Please check your connection or email us instead.'
                : captcha === 'loading'
                  ? 'Loading the security check...'
                  : 'Loading the security check...'}
            </p>
          )}
          {err('captcha')}
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send message'} <Icon name="arrow" size={18} />
        </button>
        <p className="form-privacy">
          We use your details only to reply. See our <Link to="/privacy">Privacy Policy</Link>. This form is protected by
          reCAPTCHA and the Google{' '}
          <a href="https://policies.google.com/privacy" rel="noopener" target="_blank">
            Privacy Policy
          </a>{' '}
          and{' '}
          <a href="https://policies.google.com/terms" rel="noopener" target="_blank">
            Terms of Service
          </a>{' '}
          apply.
        </p>
      </div>
    </form>
  );
}

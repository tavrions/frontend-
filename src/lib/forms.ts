// Sends website forms to Formspree (formspree.io) and loads Google reCAPTCHA v2.

export interface FormResult {
  ok: boolean;
  error?: string;
  /** Field level messages from Formspree, keyed by field name. */
  fields?: Record<string, string>;
}

interface FormspreeError {
  field?: string;
  message?: string;
  code?: string;
}

/** Posts JSON to a Formspree form endpoint and normalises the reply. */
export async function postForm(endpoint: string, data: Record<string, unknown>): Promise<FormResult> {
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => null)) as { error?: string; errors?: FormspreeError[] } | null;
    const fields: Record<string, string> = {};
    for (const e of body?.errors ?? []) if (e.field && e.message) fields[e.field] = e.message;
    const general = (body?.errors ?? []).find((e) => !e.field)?.message ?? body?.error;
    return { ok: false, error: general || 'The form could not be sent right now.', fields };
  } catch {
    return { ok: false, error: 'The form could not be sent. Please check your connection.' };
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

// ---------------------------------------------------------------- reCAPTCHA v2

export interface Grecaptcha {
  render: (el: HTMLElement, opts: Record<string, unknown>) => number;
  reset: (id?: number) => void;
  getResponse: (id?: number) => string;
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __tvRecaptchaLoaded?: () => void;
  }
}

let recaptchaPromise: Promise<Grecaptcha> | null = null;

/** Loads the reCAPTCHA script once (explicit render). Called on first interaction with a form. */
export function loadRecaptcha(): Promise<Grecaptcha> {
  if (recaptchaPromise) return recaptchaPromise;
  recaptchaPromise = new Promise((resolve, reject) => {
    window.__tvRecaptchaLoaded = () => (window.grecaptcha ? resolve(window.grecaptcha) : reject(new Error('reCAPTCHA missing')));
    const s = document.createElement('script');
    s.src = 'https://www.google.com/recaptcha/api.js?onload=__tvRecaptchaLoaded&render=explicit';
    s.async = true;
    s.defer = true;
    s.onerror = () => {
      recaptchaPromise = null;
      reject(new Error('reCAPTCHA could not load'));
    };
    document.head.appendChild(s);
  });
  return recaptchaPromise;
}

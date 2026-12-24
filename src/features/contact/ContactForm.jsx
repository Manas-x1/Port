/**
 * ContactForm.jsx — the inquiry form, used inside ContactDialog.
 * Delivery: Google Apps Script web app; if that can't be reached, formsubmit. If neither
 * takes the message the form says so, keeps what was typed and offers it as an email.
 */
import React, { useState, useEffect, useRef } from 'react';
import { CONTACT } from '../../data/contact';

const GOOGLE_SCRIPT_WEBAPP_URL =
  import.meta.env.VITE_GOOGLE_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbzm0jdhEzYXWf5sLnTq1jsNpFPy0-qIqPGbJWS2p-q4l1M3H5i3thfp76sdBhMrEtA9Zw/exec';

const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/a90978561c3a896b86981efe33dff306';

const EMPTY = { name: '', email: '', message: '' };
const TIMEOUT = 20000;

const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

// One message per field, or nothing when it is fine
const CHECKS = {
  name: (v) => (v.trim() ? '' : 'Enter your name'),
  email: (v) => (isValidEmail(v) ? '' : 'Enter a valid email'),
  message: (v) => (v.trim() ? '' : 'Write a short message'),
};

// The script answers without CORS, so the reply can't be read: only a request that never
// got through (offline, blocked, timed out) counts as a failure here
async function sendToScript(payload) {
  await fetch(GOOGLE_SCRIPT_WEBAPP_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(TIMEOUT),
  });
}

async function sendToFormsubmit(payload) {
  const res = await fetch(FORMSUBMIT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...payload,
      _subject: `New Portfolio Inquiry from ${payload.name}`,
      _template: 'table',
      _captcha: 'false',
    }),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  const data = await res.json();
  // It answers 200 even when it refuses a message, so the flag has to say yes too
  if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'Submission failed');
}

// The same message as a ready-to-send email
const mailtoFor = ({ name, email, message }) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;

function Field({ id, label, error, children }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="t-label text-fog">{label}</label>
        {error && <span id={`${id}-error`} className="t-label text-ember">{error}</span>}
      </div>
      {children}
    </div>
  );
}

/**
 * @param onSent  called a moment after a successful send (the dialog closes itself)
 */
export default function ContactForm({ onSent }) {
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sendFailed, setSendFailed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const firstFieldRef = useRef(null);
  const alertRef = useRef(null);

  useEffect(() => {
    // Skip on touch screens so the keyboard doesn't jump up uninvited
    if (window.matchMedia('(pointer: fine)').matches) {
      firstFieldRef.current?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    if (!isSubmitted || !onSent) return;
    const timer = setTimeout(onSent, 2200);
    return () => clearTimeout(timer);
  }, [isSubmitted, onSent]);

  // The notice appears above the button that was just pressed: make sure it is on screen
  useEffect(() => {
    if (sendFailed) alertRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [sendFailed]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // A field stops complaining as soon as it is right
    if (errors[name] && !CHECKS[name](value)) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = Object.fromEntries(Object.entries(CHECKS).map(([k, check]) => [k, check(formData[k])]));
    setErrors(found);
    const firstBad = Object.keys(found).find((k) => found[k]);
    if (firstBad) {
      e.currentTarget.elements[firstBad]?.focus();
      return;
    }
    setSendFailed(false);
    setIsSubmitting(true);

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    try {
      await sendToScript(payload).catch(() => sendToFormsubmit(payload));
      setIsSubmitted(true);
    } catch (err) {
      console.warn('Message not sent:', err);
      setSendFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="fade-in py-10" role="status">
        <p className="t-h2 mb-2">Message sent.</p>
        <p className="t-body text-fog">Thank you. It is on its way to my inbox.</p>
      </div>
    );
  }

  const id = (n) => `contact-${n}`;
  // What every input shares: its value, and how it looks and reads when it is wrong
  const field = (n) => ({
    id: id(n),
    name: n,
    required: true,
    value: formData[n],
    onChange: handleChange,
    'aria-invalid': !!errors[n],
    'aria-describedby': errors[n] ? `${id(n)}-error` : undefined,
    style: errors[n] ? { borderColor: 'var(--color-ember)' } : undefined,
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-7" noValidate>
      <Field id={id('name')} label="Name" error={errors.name}>
        <input ref={firstFieldRef} type="text" autoComplete="name" {...field('name')} />
      </Field>
      <Field id={id('email')} label="Email" error={errors.email}>
        <input type="email" autoComplete="email" {...field('email')} />
      </Field>
      <Field id={id('message')} label="Message" error={errors.message}>
        <textarea rows={5} className="resize-none" {...field('message')} />
      </Field>

      {sendFailed && (
        <p ref={alertRef} role="alert" className="t-body border border-ember px-4 py-3">
          That didn&rsquo;t send. Your message is still here: try again, or{' '}
          <a href={mailtoFor(formData)} className="underline underline-offset-4 hover:text-ember">send it as an email</a>.
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full disabled:opacity-60">
        {isSubmitting ? 'Sending…' : 'Send message'}
      </button>

      <p className="t-label text-steel">
        Or write to <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center min-h-11 text-fog link-line">{CONTACT.email}</a>
      </p>
    </form>
  );
}

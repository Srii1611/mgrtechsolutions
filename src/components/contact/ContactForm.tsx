'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from 'react';
import {
  CONTACT_BUDGETS,
  CONTACT_SERVICES,
  contactSchema,
  isContactFieldKey,
  mapContactIssues,
  type ContactFieldKey,
} from '@/lib/contact';
import { SITE } from '@/data/site';
import { trackEvent } from '@/lib/analytics';

type TextKey = 'name' | 'business' | 'email' | 'phone' | 'website' | 'message';
type Errors = Partial<Record<ContactFieldKey | 'form', string>>;

const subscribeNever = () => () => {};

/** Giant stacked fields; the placeholder is the visible label (a real label is kept for screen readers). */
const FIELDS: {
  key: TextKey;
  label: string;
  hint: string;
  required?: boolean;
  type?: string;
  inputMode?: 'email' | 'tel' | 'url';
  autoComplete?: string;
}[] = [
  { key: 'name', label: 'Your name', hint: 'So we know who we’re writing to.', required: true, autoComplete: 'name' },
  { key: 'business', label: 'Business name (optional)', hint: 'Helps us look you up before we reply.', autoComplete: 'organization' },
  { key: 'email', label: 'Email', hint: 'Used only to reply. No newsletter, no sequence.', required: true, type: 'email', inputMode: 'email', autoComplete: 'email' },
  { key: 'phone', label: 'Phone (optional)', hint: 'If you’d rather talk than read an email.', type: 'tel', inputMode: 'tel', autoComplete: 'tel' },
  { key: 'website', label: 'Website (optional)', hint: 'Have one? We’ll look at it before we reply.', inputMode: 'url', autoComplete: 'url' },
  { key: 'message', label: 'Message (optional)', hint: 'A sentence is plenty. What’s going on, and what would help?' },
];

/** Small fixed tilts so the chips land at slightly different angles. */
const TILT = [-7, 5, -4, 8, -6, 4, -8, 6, -5];

/**
 * The single Contact form. Service chips (pick any), giant fields that light
 * up when active, budget chips (pick one, tap again to clear). Posts to
 * /api/contact.
 */
export default function ContactForm({ initialMessage = '' }: { initialMessage?: string }) {
  // initialMessage: the package picked in the package builder (/contact?site=system&care=care).
  const [values, setValues] = useState<Record<TextKey, string>>({
    name: '', business: '', email: '', phone: '', website: '', message: initialMessage,
  });
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [hp, setHp] = useState('');
  const [active, setActive] = useState<TextKey | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus();
  }, [status]);

  // A pre-filled package message is longer than one line: size the box to fit it.
  useEffect(() => {
    const el = messageRef.current;
    if (el && el.value) {
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight}px`;
    }
  }, []);


  const setField = (key: TextKey, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
    if (key === 'message' && messageRef.current) {
      messageRef.current.style.height = 'auto';
      messageRef.current.style.height = `${messageRef.current.scrollHeight}px`;
    }
  };

  const focusFirst = (fieldErrors: Errors) => {
    const first = FIELDS.find((f) => fieldErrors[f.key]);
    if (first) document.getElementById(`contact-${first.key}`)?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    const payload = { ...values, services, budget, hp_ref: hp };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const { fieldErrors, formError } = mapContactIssues(parsed.error.issues);
      setErrors({ ...fieldErrors, form: formError });
      focusFirst(fieldErrors);
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { errors?: Record<string, string>; message?: string } | null;
        const fieldErrors: Errors = {};
        for (const [k, v] of Object.entries(body?.errors ?? {})) if (isContactFieldKey(k)) fieldErrors[k] = v;
        const formError = Object.keys(fieldErrors).length
          ? undefined
          : body?.message ?? `We couldn’t send that. Please call ${SITE.phone} and we’ll pick it up directly.`;
        setErrors({ ...fieldErrors, form: formError });
        focusFirst(fieldErrors);
        setStatus('idle');
        return;
      }
      setStatus('sent');
      trackEvent('generate_lead', { form: 'contact' });
    } catch {
      setErrors({ form: `We couldn’t send that. Please call ${SITE.phone} and we’ll pick it up directly.` });
      setStatus('idle');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-3xl border border-forest-700 bg-forest-900 p-7 md:p-10">
        <h2 ref={doneRef} tabIndex={-1} className="text-[2rem] font-semibold leading-tight tracking-[-0.03em] text-cream-50 outline-none md:text-[3rem]">
          Got it, <span className="text-accent">{values.name.trim()}</span>.
        </h2>
        <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-relaxed text-mist">
          {services.length > 0 && <>About: {services.join(', ')}. </>}
          {SITE.replyTime} It comes from a person, not an autoresponder. Need it sooner? Call {SITE.phone}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <noscript>
        <p className="mb-8 text-[1rem] text-mist">
          This form needs JavaScript. Call <a href={SITE.phoneHref} className="text-accent underline">{SITE.phone}</a> or email{' '}
          <a href={`mailto:${SITE.email}`} className="text-accent underline">{SITE.email}</a> instead.
        </p>
      </noscript>

      <ChipGroup legend={'I’m interested in…'} note="pick any">
        {CONTACT_SERVICES.map((s, i) => (
          <Chip
            key={s}
            id={`contact-service-${i}`}
            type="checkbox"
            name="services"
            label={s}
            checked={services.includes(s)}
            onChange={() => setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]))}
            pop={i}
          />
        ))}
      </ChipGroup>

      <div className="mt-12 grid md:mt-14">
        {FIELDS.map((f) => {
          const err = errors[f.key];
          const dim = active !== null && active !== f.key && values[f.key] !== '';
          const shared = {
            id: `contact-${f.key}`,
            name: f.key,
            placeholder: f.label,
            value: values[f.key],
            onFocus: () => setActive(f.key),
            onBlur: () => setActive((a) => (a === f.key ? null : a)),
            'aria-invalid': Boolean(err),
            'aria-describedby': `contact-${f.key}-hint${err ? ` contact-${f.key}-error` : ''}`,
            'aria-required': f.required || undefined,
            className: `block w-full resize-none bg-transparent py-1 text-[2rem] font-semibold leading-[1.12] tracking-[-0.03em] contact-field caret-accent outline-none transition-colors duration-300 placeholder:text-field-dim focus:placeholder:text-mist md:text-[clamp(2.25rem,4.4vw,3.5rem)] ${dim ? 'text-mist' : 'text-cream-50'}`,
          };
          return (
            <div
              key={f.key}
              className={`group relative border-b pb-2.5 pt-1.5 ${err ? 'border-error-on-dark' : 'border-forest-700'}`}
            >
              <label htmlFor={`contact-${f.key}`} className="sr-only">
                {f.label}
                {f.required ? ' (required)' : ''}
              </label>
              {f.key === 'message' ? (
                <textarea ref={messageRef} rows={1} {...shared} onChange={(e) => setField(f.key, e.target.value)} />
              ) : (
                <input
                  type={f.type ?? 'text'}
                  inputMode={f.inputMode}
                  autoComplete={f.autoComplete}
                  {...shared}
                  onChange={(e) => setField(f.key, e.target.value)}
                />
              )}
              {f.required && (
                <span aria-hidden="true" className="absolute right-0 top-4 font-mono text-[0.875rem] text-accent">
                  *
                </span>
              )}
              <span
                id={`contact-${f.key}-hint`}
                className="block max-h-0 overflow-hidden text-[0.9375rem] text-mist opacity-0 transition-all duration-300 group-focus-within:max-h-8 group-focus-within:opacity-100"
              >
                {f.hint}
              </span>
              {err && (
                <span id={`contact-${f.key}-error`} className="block text-[0.9375rem] text-error-on-dark">
                  {err}
                </span>
              )}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 group-focus-within:scale-x-100 motion-reduce:transition-none"
              />
            </div>
          );
        })}
      </div>

      <div className="mt-12">
        <ChipGroup legend="Budget" note="optional" small>
          {CONTACT_BUDGETS.map((b, i) => (
            <Chip
              key={b}
              id={`contact-budget-${i}`}
              type="radio"
              name="budget"
              label={b}
              small
              checked={budget === b}
              onChange={() => setBudget(b)}
              // Tapping the picked budget again clears it.
              onClick={() => {
                if (budget === b) setBudget('');
              }}
            />
          ))}
        </ChipGroup>
      </div>

      {/* Honeypot: see ReviewForm for why it is named hp_ref. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-hp-ref">Leave this field empty</label>
        <input id="contact-hp-ref" name="hp_ref" type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
      </div>

      {errors.form && (
        <p role="alert" className="mt-8 text-[1rem] text-error-on-dark">
          {errors.form}
        </p>
      )}

      <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          disabled={status === 'sending' || !mounted}
          className="group/btn inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-8 py-[1.125rem] text-[1.125rem] font-semibold text-forest-950 transition-transform hover:-translate-y-0.5 active:scale-[0.97] disabled:opacity-60 motion-reduce:transition-none sm:w-auto"
        >
          {status === 'sending' ? 'Sending…' : 'Send it'}
          <span aria-hidden="true" className="transition-transform group-hover/btn:translate-x-1 motion-reduce:transition-none">
            →
          </span>
        </button>
        <p className="max-w-[40ch] text-[0.9375rem] text-mist">
          {SITE.replyTime} If it&rsquo;s urgent, call: if we miss you during business hours, we call back the same day.
        </p>
      </div>
    </form>
  );
}

function ChipGroup({ legend, note, small = false, children }: { legend: string; note: string; small?: boolean; children: ReactNode }) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className={`mb-4 font-medium text-cream-50 ${small ? 'text-[1.125rem]' : 'text-[1.375rem]'}`}>
        {legend} <span className="ml-1.5 text-[0.9rem] font-normal text-mist">{note}</span>
      </legend>
      <ul className="flex flex-wrap gap-2.5 md:gap-3">{children}</ul>
    </fieldset>
  );
}

function Chip({
  id,
  type,
  name,
  label,
  checked,
  onChange,
  onClick,
  pop,
  small = false,
}: {
  id: string;
  type: 'checkbox' | 'radio';
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
  onClick?: () => void;
  pop?: number;
  small?: boolean;
}) {
  return (
    <li
      className={pop !== undefined ? 'contact-chip' : undefined}
      style={pop !== undefined ? ({ '--i': pop, '--tilt': `${TILT[pop % TILT.length]}deg` } as React.CSSProperties) : undefined}
    >
      <input id={id} type={type} name={name} value={label} checked={checked} onChange={onChange} onClick={onClick} className="peer sr-only" />
      <label
        htmlFor={id}
        className={`inline-flex cursor-pointer select-none items-center gap-2 rounded-full border-[1.5px] border-field-dim text-cream-50 transition duration-300 hover:border-accent peer-checked:scale-[1.04] peer-checked:border-accent peer-checked:bg-accent peer-checked:text-forest-950 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-accent motion-reduce:transition-none motion-reduce:peer-checked:scale-100 ${
          small ? 'px-[1.125rem] py-2.5 text-[1rem] md:text-[1.0625rem]' : 'px-4 py-2.5 text-[1rem] md:px-[1.375rem] md:py-3 md:text-[1.1875rem]'
        }`}
      >
        {label}
      </label>
    </li>
  );
}

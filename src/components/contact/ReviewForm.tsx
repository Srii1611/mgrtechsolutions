'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { leadSchema, LEAD_FIELDS, mapLeadIssues, type RenderableKey } from '@/lib/lead';
import { parseLeadResponse } from '@/lib/lead-response';
import { CTA, SITE } from '@/data/site';
import { trackEvent } from '@/lib/analytics';

type Errors = Partial<Record<RenderableKey | 'form', string>>;
type Status = 'idle' | 'sending' | 'sent';

const subscribeNever = () => () => {};

const inputBase =
  'w-full rounded-xl border bg-cream-50 px-4 py-3 text-[1rem] text-forest-950 transition placeholder:text-ink-soft';

/**
 * `compact` keeps only the required fields (website, email, name) for tight
 * spots like the blog hero; phone and notes stay optional in the schema.
 */
export default function ReviewForm({
  showHeader = true,
  compact = false,
}: {
  showHeader?: boolean;
  compact?: boolean;
}) {
  const [values, setValues] = useState({ url: '', email: '', name: '', phone: '', notes: '', hp_ref: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  // false while rendering on the server and during hydration, true once on the client
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === 'sent') {
      successHeadingRef.current?.focus();
    }
  }, [status]);

  const set = (k: keyof typeof values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const focusField = (key: RenderableKey) => {
    const el = document.getElementById(`lead-${key}`);
    if (el instanceof HTMLElement) el.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const parsed = leadSchema.safeParse(values);
    if (!parsed.success) {
      const { fieldErrors, formError } = mapLeadIssues(parsed.error.issues);
      setErrors({ ...fieldErrors, form: formError });
      const firstInvalid = (Object.keys(fieldErrors) as RenderableKey[])[0];
      if (firstInvalid) focusField(firstInvalid);
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        const { fieldErrors, formError } = parseLeadResponse(res.status, body);
        setErrors({ ...fieldErrors, form: formError });
        const firstInvalid = (Object.keys(fieldErrors) as RenderableKey[])[0];
        if (firstInvalid) focusField(firstInvalid);
        setStatus('idle');
        return;
      }

      setStatus('sent');
      trackEvent('generate_lead', { form: 'review' });
    } catch {
      setErrors({
        form: `We couldn't send that. Please call ${SITE.phone} and we'll pick it up directly.`,
      });
      setStatus('idle');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status">
        {showHeader && <p className="eyebrow text-accent-ink">DOOR 02 · SENT</p>}
        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="h3-card mt-3 font-medium text-forest-950 outline-none"
        >
          Got it. Watch your inbox.
        </h2>
        <p className="mt-3 max-w-md text-[1.0625rem] leading-[1.7] text-ink-soft">
          {SITE.replyTime} It comes from a person, not an autoresponder. Need it sooner? Call{' '}
          {SITE.phone}.
        </p>
      </div>
    );
  }

  return (
    <div>
      {showHeader && (
        <>
          <p className="eyebrow text-accent-ink">DOOR 02 · THE FREE SITE REVIEW</p>
          <p className="eyebrow mt-6 text-ink-soft">THE LOW-COMMITMENT WAY</p>
          <h2 className="h3-card mt-3 font-medium text-forest-950">
            Send your URL. Get the 3 things costing you calls.
          </h2>
          <p className="mt-5 max-w-md text-[1.0625rem] leading-[1.7] text-ink-soft">
            We&rsquo;ll look at your website ourselves and send back a short, honest review: the
            three things most likely costing you phone calls, in plain English. Free. One email.
            No follow-up sequence.
          </p>
        </>
      )}

      <noscript>
        <p className="mt-6 max-w-md text-[0.9375rem] text-ink-soft">
          This form needs JavaScript. Call{' '}
          <a href={SITE.phoneHref} className="font-medium text-accent-ink underline">
            {SITE.phone}
          </a>{' '}
          instead, we answer.
        </p>
      </noscript>

      <form onSubmit={onSubmit} noValidate className={compact ? 'mt-6 space-y-4' : 'mt-10 space-y-6'}>
        {LEAD_FIELDS.filter((f) => !compact || f.key !== 'phone').map((f) => (
          <div key={f.key}>
            <label htmlFor={`lead-${f.key}`} className="eyebrow text-ink-soft">
              {f.label}
            </label>
            <input
              id={`lead-${f.key}`}
              name={f.key}
              type={f.type}
              inputMode={f.inputMode}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              value={values[f.key]}
              onChange={set(f.key)}
              aria-invalid={Boolean(errors[f.key])}
              aria-describedby={errors[f.key] ? `lead-${f.key}-error` : undefined}
              className={`${inputBase} mt-2 ${
                errors[f.key] ? 'border-destructive' : 'border-form-border'
              }`}
            />
            {errors[f.key] && (
              <p id={`lead-${f.key}-error`} className="mt-2 text-[0.8125rem] text-destructive">
                {errors[f.key]}
              </p>
            )}
          </div>
        ))}

        {!compact && (
        <div>
          <label htmlFor="lead-notes" className="eyebrow text-ink-soft">
            ANYTHING WE SHOULD KNOW?
          </label>
          <textarea
            id="lead-notes"
            name="notes"
            rows={3}
            placeholder="Optional — a sentence is plenty"
            value={values.notes}
            onChange={set('notes')}
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={errors.notes ? 'lead-notes-error' : undefined}
            className={`${inputBase} mt-2 h-auto ${
              errors.notes ? 'border-destructive' : 'border-form-border'
            }`}
          />
          {errors.notes && (
            <p id="lead-notes-error" className="mt-2 text-[0.8125rem] text-destructive">
              {errors.notes}
            </p>
          )}
        </div>
        )}

        {/* Honeypot. Hidden from people, not from bots. Named hp_ref (not a
            real-looking field name like "company") so browser/password-manager
            autofill never populates it on a real visitor — that produced a
            false-success silent lead drop. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor="lead-hp-ref">Leave this field empty</label>
          <input
            id="lead-hp-ref"
            name="hp_ref"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.hp_ref}
            onChange={set('hp_ref')}
          />
        </div>

        {errors.form && (
          <p role="alert" className="text-[0.9375rem] text-destructive">
            {errors.form}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'sending' || !mounted}
          className={`${compact ? 'w-full ' : ''}rounded-full bg-forest-950 px-8 py-4 text-[0.9375rem] font-semibold text-cream-50 transition hover:bg-forest-800 disabled:opacity-60`}
        >
          {status === 'sending' ? 'Sending…' : CTA.review}
        </button>

        <p className="text-[0.8125rem] leading-relaxed text-ink-soft">
          Your email is used only to send your review — never sold, never added to a mailing list.
        </p>
      </form>
    </div>
  );
}

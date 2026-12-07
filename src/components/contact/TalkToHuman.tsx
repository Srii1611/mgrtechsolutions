'use client';

import { useEffect, useState } from 'react';
import { getCalApi } from '@calcom/embed-react';
import { SITE } from '@/data/site';
import { ashlandStatus } from '@/lib/ashland-hours';

const CAL_NAMESPACE = '15min';

/**
 * "Talk to a human": one face (a monogram until there is a real photo),
 * live Ashland time with open/closed from SITE.hours, the number, the email,
 * and the 15-minute call. The Cal.com popup opens on click; without the
 * script the button is a plain link to the booking page.
 */
export default function TalkToHuman() {
  const [status, setStatus] = useState<ReturnType<typeof ashlandStatus> | null>(null);
  const [copied, setCopied] = useState<'phone' | 'email' | null>(null);

  useEffect(() => {
    const tick = () => setStatus(ashlandStatus(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      if (cancelled) return;
      const brand = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim();
      cal('ui', {
        theme: 'light',
        hideEventTypeDetails: true,
        layout: 'month_view',
        cssVarsPerTheme: { light: { 'cal-brand': brand }, dark: { 'cal-brand': brand } },
      });
    })().catch(() => {
      // The popup could not load: the button stays a plain link to the booking page.
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const copy = async (what: 'phone' | 'email', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      // Clipboard refused: the text is still selectable.
    }
  };

  const open = status?.open ?? false;

  return (
    <aside aria-labelledby="talk-human" className="overflow-hidden rounded-[1.25rem] border border-forest-700 bg-forest-900">
      <div className="grid gap-5 p-6">
        <div className="flex items-center gap-3.5">
          <div aria-hidden="true" className="relative grid size-14 shrink-0 place-items-center rounded-full border-2 border-field-dim bg-forest-700 text-[1.5rem] font-semibold text-accent">
            S
            <span className={`absolute bottom-0.5 right-0 size-[15px] rounded-full border-[3px] border-forest-900 ${open ? 'bg-accent' : 'bg-field-dim'}`}>
              {open && <span className="absolute -inset-1.5 animate-ping rounded-full border-2 border-accent motion-reduce:hidden" />}
            </span>
          </div>
          <div>
            <h2 id="talk-human" className="text-[1.125rem] font-semibold text-cream-50">
              Talk to a human
            </h2>
            <p className="text-[0.9375rem] text-mist">Srii, the person who&rsquo;d build it</p>
          </div>
        </div>

        <p className="flex min-h-7 flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.78rem] uppercase tracking-[0.06em] text-mist">
          <span>Ashland, MA</span>
          {status && (
            <>
              <time className="tabular-nums text-cream-50">{status.time}</time>
              <span className={`rounded-full px-2.5 py-0.5 font-medium ${open ? 'bg-accent/15 text-accent' : 'bg-forest-800 text-mist'}`}>
                {status.label}
              </span>
            </>
          )}
        </p>

        <div className="grid gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <a href={SITE.phoneHref} className="text-[2rem] font-semibold leading-none tracking-[-0.03em] text-cream-50 tabular-nums transition-colors hover:text-accent">
              {SITE.phone}
            </a>
            <CopyButton done={copied === 'phone'} onClick={() => copy('phone', SITE.phone)} label="Copy phone number" />
          </div>
          <p className="text-[0.875rem] text-mist">{SITE.hours}. If we miss your call during those hours, we call back the same day; otherwise, the next business day.</p>
        </div>
      </div>

      <div className="flex min-w-0 items-center justify-between gap-2.5 border-t border-forest-700 px-6 py-3.5">
        <a href={`mailto:${SITE.email}`} className="min-w-0 break-all text-[0.9375rem] text-cream-50 hover:text-accent">
          {SITE.email}
        </a>
        <CopyButton done={copied === 'email'} onClick={() => copy('email', SITE.email)} label="Copy email address" />
      </div>

      <div className="grid gap-2.5 border-t border-forest-700 px-6 pb-6 pt-5">
        <a
          href={SITE.calUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cal-namespace={CAL_NAMESPACE}
          data-cal-link={SITE.calLink}
          data-cal-config='{"layout":"month_view"}'
          className="inline-flex justify-center rounded-full bg-cream-50 px-5 py-3.5 font-semibold text-forest-950 transition-colors hover:bg-accent"
        >
          Book a free 15-minute call
        </a>
        <p className="text-center text-[0.8125rem] text-mist">Pick a slot. No forms, no pressure.</p>
      </div>

      <p className="border-t border-forest-700 px-6 py-3.5 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-mist">
        {SITE.location}
      </p>
    </aside>
  );
}

function CopyButton({ done, onClick, label }: { done: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="shrink-0 rounded-full border border-field-dim px-3 py-1 font-mono text-[0.75rem] tracking-[0.08em] text-mist transition-colors hover:border-accent hover:text-cream-50"
    >
      <span aria-live="polite">{done ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

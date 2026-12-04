import { Resend } from 'resend';
import { contactSchema, contactEmail } from '@/lib/contact';
import { rateLimit } from '@/lib/rate-limit';
import { SITE } from '@/data/site';

/**
 * The single Contact form. Same delivery path as `/api/lead`: Resend, the
 * LEAD_TO_EMAIL recipient (falls back to SITE.email), per-IP rate limit and
 * a silent honeypot.
 */

function getLeadRecipient(): string {
  const envTo = process.env.LEAD_TO_EMAIL;
  if (envTo && envTo.trim() !== '') return envTo.trim();
  return SITE.email;
}

function json(body: unknown, status: number, headers?: HeadersInit) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', ...headers },
  });
}

/** See the matching function in `app/api/lead/route.ts` for why a null
 *  result deliberately skips rate limiting rather than sharing one bucket. */
function clientIp(request: Request): string | null {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip');
}

const CANT_SEND = `We could not send that just now. Please call ${SITE.phone} instead.`;

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, message: 'Malformed request.' }, 400);
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!errors[key]) errors[key] = issue.message;
    }
    return json({ ok: false, errors }, 400);
  }

  const contact = parsed.data;

  if (contact.hp_ref && contact.hp_ref.trim() !== '') {
    return json({ ok: true }, 200);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error('[contact] RESEND_API_KEY or LEAD_FROM_EMAIL is not configured');
    return json({ ok: false, message: CANT_SEND }, 503);
  }

  const ip = clientIp(request);
  if (ip !== null) {
    const limit = rateLimit(ip);
    if (!limit.ok) {
      return json(
        { ok: false, message: `Too many submissions. Please call ${SITE.phone} instead.` },
        429,
        { 'retry-after': String(limit.retryAfterSeconds) },
      );
    }
  }

  const { subject, text } = contactEmail(contact);
  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [getLeadRecipient()],
      replyTo: contact.email,
      subject,
      text,
    });
    if (error || !data?.id) {
      console.error('[contact] resend did not confirm delivery', error);
      return json({ ok: false, message: CANT_SEND }, 503);
    }
  } catch (cause) {
    console.error('[contact] resend threw', cause);
    return json({ ok: false, message: CANT_SEND }, 503);
  }

  return json({ ok: true }, 200);
}

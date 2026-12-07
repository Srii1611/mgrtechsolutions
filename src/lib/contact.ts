import { z } from 'zod';
import { BUDGET_OPTIONS } from '@/data/prices';

/**
 * The one Contact form (2026-12-03): replaced the separate quote form.
 * The free site review form (`lib/lead.ts`, `/api/lead`) stays for the blog
 * and homepage; on /contact it is the "Free site review" chip.
 */

/** "I'm interested in…" chips. */
export const CONTACT_SERVICES = [
  'Free site review',
  'New website',
  'Website rebuild',
  'Local SEO',
  'Google Ads',
  'Social media',
  'AI automation',
  'Online store',
  'Not sure yet',
] as const;

/** Budget chips: built from src/data/prices.ts, so they follow the prices. */
export const CONTACT_BUDGETS = BUDGET_OPTIONS;

/** Same rule as the review form: "example.com", "www.example.com" or a full URL. */
const WEBSITE_RE = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i;

const optionalText = (max: number) => z.string().trim().max(max).optional();

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Your name, so we know who we’re writing to.').max(120),
  email: z
    .string()
    .trim()
    .min(1, 'Your email, so we can reply.')
    .max(320)
    .pipe(z.email('That doesn’t look like an email address.')),
  business: optionalText(160),
  phone: z
    .string()
    .trim()
    .max(40, 'That phone number is too long.')
    .regex(/^[\d ().+-]*$/, 'Use digits, spaces, dashes or a leading +.')
    .optional(),
  website: z
    .string()
    .trim()
    .max(2048)
    .refine((v) => v === '' || WEBSITE_RE.test(v), 'That doesn’t look like a website address.')
    .optional(),
  services: z.array(z.enum(CONTACT_SERVICES)).max(CONTACT_SERVICES.length).optional(),
  budget: z.union([z.enum(CONTACT_BUDGETS), z.literal('')]).optional(),
  message: optionalText(5000),
  /** Honeypot: see `lib/lead.ts` for why it is named hp_ref. */
  hp_ref: z.string().max(200).optional(),
});

export type Contact = z.infer<typeof contactSchema>;

export const CONTACT_FIELD_KEYS = ['name', 'email', 'business', 'phone', 'website', 'services', 'budget', 'message'] as const;
export type ContactFieldKey = (typeof CONTACT_FIELD_KEYS)[number];

export function isContactFieldKey(key: string): key is ContactFieldKey {
  return (CONTACT_FIELD_KEYS as readonly string[]).includes(key);
}

/** Maps zod issues onto the fields the form can show an error under. */
export function mapContactIssues(issues: readonly { path: PropertyKey[]; message: string }[]): {
  fieldErrors: Partial<Record<ContactFieldKey, string>>;
  formError?: string;
} {
  const fieldErrors: Partial<Record<ContactFieldKey, string>> = {};
  let formError: string | undefined;
  for (const issue of issues) {
    const key = String(issue.path[0]);
    if (isContactFieldKey(key)) {
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    } else if (!formError) {
      formError = issue.message;
    }
  }
  return { fieldErrors, formError };
}

const or = (v: string | undefined, fallback = '(not given)') => (v && v.trim() ? v.trim() : fallback);

/** The email Srii receives. Pure, so it is tested without sending anything. */
export function contactEmail(c: Contact): { subject: string; text: string } {
  const services = c.services?.length ? c.services.join(', ') : '(none picked)';
  const about = c.services?.length ? c.services.join(', ') : 'general enquiry';
  const text = [
    'New enquiry from the Contact page',
    '',
    `Name:       ${c.name}`,
    `Business:   ${or(c.business)}`,
    `Email:      ${c.email}`,
    `Phone:      ${or(c.phone)}`,
    `Website:    ${or(c.website)}`,
    `Interested: ${services}`,
    `Budget:     ${or(c.budget)}`,
    '',
    'Message:',
    or(c.message, '(none)'),
  ].join('\n');
  const who = c.business?.trim() ? `${c.name}, ${c.business.trim()}` : c.name;
  return { subject: `Enquiry: ${who} (${about})`, text };
}

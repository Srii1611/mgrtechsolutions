import Link from 'next/link';
import { SITE, FOOTER_CATEGORIES } from '@/data/site';
import { TOWNS } from '@/data/towns';
import FooterCall from '@/components/layout/FooterCall';
import SocialLinks from '@/components/layout/SocialLinks';
import { INDUSTRIES } from '@/data/industries';

/** Each service page, linked directly. /services redirects to Website Design, so it is not linked. */
const SERVICE_LINKS = [
  { href: '/services/website-design', label: 'Website Design & Development' },
  { href: '/services/seo', label: 'SEO' },
  { href: '/services/google-ads', label: 'Google Ads & PPC' },
  { href: '/services/social-media', label: 'Social Media Management' },
  { href: '/services/ecommerce', label: 'E-commerce' },
  { href: '/services/ai-automation', label: 'AI Automation' },
] as const;

/** One link per trade page, in the same order as the /industries hub. */
const INDUSTRY_LINKS = INDUSTRIES.map((x) => ({ href: `/industries/${x.slug}`, label: x.short }));

const COMPANY_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/faq', label: 'FAQ' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
] as const;

function Column({ heading, links }: { heading: string; links: readonly { href: string; label: string }[] }) {
  return (
    <nav aria-label={heading}>
      <h2 className="text-[0.9375rem] font-medium text-cream-50">{heading}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[0.9375rem] transition-colors hover:text-accent">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="on-dark bg-forest-950 pb-10 pt-16 text-mist md:pt-24">
      <div className="container-page">
        {/* The one thing we want people to do: call. (Socials only on /contact; see FooterCall.) */}
        <FooterCall socials={<SocialLinks />} />

        <div className="mt-16 grid gap-10 border-t border-forest-700 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <Column heading="Services" links={SERVICE_LINKS} />
          <Column heading="Industries" links={INDUSTRY_LINKS} />
          <Column heading="Company" links={COMPANY_LINKS} />
          <Column heading="Guides" links={FOOTER_CATEGORIES} />
        </div>

        {/* Referral offer (Srii, 2026-12-04): 10% of the referred business's first project, paid once they have paid. */}
        <aside
          aria-labelledby="footer-referral"
          className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-[1.5rem] border border-forest-700 bg-forest-900 p-7 md:p-10"
        >
          <div className="max-w-[44rem]">
            <p className="eyebrow text-accent">Refer a business</p>
            <h2 id="footer-referral" className="mt-3 text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-cream-50 md:text-[2.25rem]">
              Know a business that needs this? <span className="whitespace-nowrap text-accent">Earn 10%.</span>
            </h2>
            <p className="mt-3 text-[1rem] leading-relaxed text-mist md:text-[1.0625rem]">
              Introduce me to a business that needs a website, SEO or ads. If they hire us, you get 10% of their first
              project, paid once they have paid.
            </p>
          </div>
          <div className="flex w-full flex-col items-start gap-3 sm:w-auto">
            <Link
              href="/contact?ref=1"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-forest-950 transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
            >
              Refer a business <span aria-hidden="true">&rarr;</span>
            </Link>
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent('Referral')}`}
              className="text-[0.9375rem] text-cream-50 underline underline-offset-4 transition-colors hover:text-accent"
            >
              or email us a referral
            </a>
          </div>
        </aside>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-forest-700 pt-8 text-[0.8125rem]">
          {/* legalName already ends in "Inc.", so no extra full stop here. */}
          <p>
            © {new Date().getFullYear()} {SITE.legalName} All rights reserved.
          </p>
          <p>
            <Link href="/privacy" className="underline underline-offset-4 transition-colors hover:text-accent">
              Privacy Policy
            </Link>
          </p>
          <p>{SITE.location}</p>
          {/* The plain email on every page, so the referral link above is never the only way to write in. */}
          <p>
            <a href={`mailto:${SITE.email}`} className="underline underline-offset-4 transition-colors hover:text-accent">
              {SITE.email}
            </a>
          </p>
          <p>
            Web design in{' '}
            {TOWNS.map((t, i) => (
              <span key={t.slug}>
                {i > 0 && ' · '}
                <Link href={`/areas/${t.slug}`} className="underline underline-offset-4 transition-colors hover:text-accent">
                  {t.name}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}

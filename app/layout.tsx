import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { MotionConfig } from 'framer-motion';
import Header from '@/components/ui/navbar-mgrtech';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/motion/SmoothScroll';
import JsonLd from '@/components/JsonLd';
import Analytics from '@/components/Analytics';
import { buildLocalBusiness, buildWebSite } from '@/lib/schema';
import { SITE } from '@/data/site';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}: Websites that bring in phone calls.`,
    template: `%s | ${SITE.name}`,
  },
  description:
    'Websites and lead systems for MetroWest service businesses, built to get you found, booked and paid. Hand-coded in Ashland, MA.',
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    url: SITE.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <JsonLd data={buildLocalBusiness()} />
        <JsonLd data={buildWebSite()} />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionConfig>
        <Analytics />
      </body>
    </html>
  );
}

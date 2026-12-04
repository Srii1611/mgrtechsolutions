import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import Band from '@/components/home/Band';
import Stages from '@/components/home/Stages';
import WorkSection from '@/components/home/WorkSection';
import ProcessStrip from '@/components/home/ProcessStrip';
import PricingPreview from '@/components/home/PricingPreview';
import DualClose from '@/components/home/DualClose';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Band><Stages /></Band>
      <Band dark><WorkSection /></Band>
      <Band dark><ProcessStrip /></Band>
      <Band dark><PricingPreview /></Band>
      <Band dark><DualClose /></Band>
    </>
  );
}

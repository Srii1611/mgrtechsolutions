import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import Band from '@/components/home/Band';
import WhoFor from '@/components/home/WhoFor';
import Stages from '@/components/home/Stages';
import WorkSection from '@/components/home/WorkSection';
import ProcessSection from '@/components/home/ProcessSection';
import DualClose from '@/components/home/DualClose';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <Hero />
      <WhoFor />
      <Band><Stages /></Band>
      <Band dark><WorkSection /></Band>
      <Band dark><ProcessSection /></Band>
      <Band dark><DualClose /></Band>
    </>
  );
}

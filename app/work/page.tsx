import type { Metadata } from 'next';
import { Nav } from '@/components/nav';
import { EditorialWorkSection } from '@/components/editorial-work';
import { ConnectFooter } from '@/components/connect-footer';
import { BackToTop } from '@/components/sections';
import { RevealInit } from '@/hooks/use-reveal';

export const metadata: Metadata = {
  title: 'Work — Tanvi Bhadane',
  description:
    'Selected projects across UI/UX design, product thinking, data analytics, and web development by Tanvi Bhadane.',
};

export default function WorkPage() {
  return (
    <>
      <RevealInit />
      <Nav />
      <main className="pt-16">
        <EditorialWorkSection
          eyebrow="work archive"
          heading="Things I've worked on ✳"
          subheading="A closer look at the three projects I've explored across UI/UX design, research, data, and web development."
        />
      </main>
      <ConnectFooter />
      <BackToTop />
    </>
  );
}

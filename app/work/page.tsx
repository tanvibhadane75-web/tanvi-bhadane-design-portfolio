import type { Metadata } from 'next';
import { Nav } from '@/components/nav';
import { EditorialWorkSection } from '@/components/editorial-work';
import { BeyondInterfacesSection } from '@/components/beyond-interfaces';
import { ConnectFooter } from '@/components/connect-footer';
import { BackToTop } from '@/components/sections';
import { RevealInit } from '@/hooks/use-reveal';

export const metadata: Metadata = {
  title: 'Work | Tanvi Bhadane',
  description:
    'Three projects I worked on across UI/UX design, product research, data, and web development.',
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
          subheading="A closer look at the three projects I've explored across UI/UX design, product thinking, research, and frontend development."
          headingTag="h1"
        />
        <BeyondInterfacesSection />
      </main>
      <ConnectFooter />
      <BackToTop />
    </>
  );
}

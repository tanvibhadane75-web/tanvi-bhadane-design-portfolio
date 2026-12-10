import type { Metadata } from 'next';
import { Nav } from '@/components/nav';
import {
  About,
  BackToTop,
  CertificationsAndLearning,
  DreamWishJar,
  ExperienceAndEducation,
  Skills,
} from '@/components/sections';
import { BeyondSection } from '@/components/beyond-section';
import { ConnectFooter } from '@/components/connect-footer';
import { RevealInit } from '@/hooks/use-reveal';

export const metadata: Metadata = {
  title: 'About | Tanvi Bhadane',
  description:
    'My background, education, internships, tools, personal interests, and wish jar.',
};

export default function AboutPage() {
  return (
    <>
      <RevealInit />
      <Nav />
      <main className="pt-12">
        <About headingTag="h1" />
        <ExperienceAndEducation />
        <Skills />
        <CertificationsAndLearning />
        <BeyondSection />
        <DreamWishJar />
      </main>
      <ConnectFooter />
      <BackToTop />
    </>
  );
}

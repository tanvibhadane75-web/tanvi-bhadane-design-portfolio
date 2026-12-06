import { Nav } from '@/components/nav';
import {
  About,
  BackToTop,
  CertificationsAndLearning,
  Contact,
  DreamWishJar,
  ExperienceAndEducation,
  Hero,
  Projects,
  Skills,
} from '@/components/sections';
import { BeyondSection } from '@/components/beyond-section';
import { RevealInit } from '@/hooks/use-reveal';

export default function Home() {
  return (
    <>
      <RevealInit />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <ExperienceAndEducation />
        <CertificationsAndLearning />
        <BeyondSection />
        <DreamWishJar />
        <Contact />
      </main>
      <BackToTop />
    </>
  );
}

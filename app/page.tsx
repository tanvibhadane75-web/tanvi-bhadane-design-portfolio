import { Nav } from '@/components/nav';
import {
  About,
  BackToTop,
  Contact,
  DreamWishJar,
  ExperienceEducationLearning,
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
        <ExperienceEducationLearning />
        <BeyondSection />
        <DreamWishJar />
        <Contact />
      </main>
      <BackToTop />
    </>
  );
}

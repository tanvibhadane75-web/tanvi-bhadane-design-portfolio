import { Nav } from '@/components/nav';
import {
  About,
  AchievementsAndActivities,
  BackToTop,
  Certifications,
  Contact,
  Currently,
  DreamWishJar,
  Hero,
  Projects,
  Resume,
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
        <About />
        <Projects />
        <Skills />
        <Certifications />
        <Currently />
        <Resume />
        <AchievementsAndActivities />
        <DreamWishJar />
        <BeyondSection />
        <Contact />
      </main>
      <BackToTop />
    </>
  );
}

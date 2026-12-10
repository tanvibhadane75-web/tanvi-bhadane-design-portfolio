import { Nav } from '@/components/nav';
import { HomeHero, HomeAboutPreview } from '@/components/home-sections';
import { EditorialWorkSection } from '@/components/editorial-work';
import { BeyondInterfacesSection } from '@/components/beyond-interfaces';
import { BackToTop, DreamWishJar } from '@/components/sections';
import { ConnectFooter } from '@/components/connect-footer';
import { RevealInit } from '@/hooks/use-reveal';

export default function Home() {
  return (
    <>
      <RevealInit />
      <Nav />
      <main>
        <HomeHero />
        <EditorialWorkSection />
        <BeyondInterfacesSection />
        <HomeAboutPreview />
        <DreamWishJar />
      </main>
      <ConnectFooter />
      <BackToTop />
    </>
  );
}

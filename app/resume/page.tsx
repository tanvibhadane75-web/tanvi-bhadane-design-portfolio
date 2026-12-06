import type { Metadata } from 'next';
import { Nav } from '@/components/nav';
import { BackToTop, ExperienceAndEducation } from '@/components/sections';
import { ConnectFooter } from '@/components/connect-footer';
import { RevealInit } from '@/hooks/use-reveal';
import { profile } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Resume — Tanvi Bhadane',
  description:
    'Education, internships, achievements, extracurricular activities, and downloadable CV for Tanvi Bhadane.',
};

export default function ResumePage() {
  const phoneDigits = profile.phone.replace(/\D/g, '');

  return (
    <>
      <RevealInit />
      <Nav />
      <main className="pt-16">
        <section className="px-5 pt-16 pb-4 md:px-8">
          <div className="mx-auto max-w-5xl">
            <p className="section-label font-hand text-xl">
              <span className="section-label-star" aria-hidden="true" />
              on paper
            </p>
            <h1 className="mt-2 font-serif-display text-4xl md:text-5xl">Resume &amp; Background</h1>
            <div className="theme-panel theme-divider mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border p-4 text-sm">
              <a href={`mailto:${profile.email}`} className="theme-link font-medium underline underline-offset-4">
                {profile.email}
              </a>
              <a href={`tel:+${phoneDigits}`} className="theme-link underline underline-offset-4">
                {profile.phone}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="theme-link underline underline-offset-4">
                LinkedIn ↗
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="theme-link underline underline-offset-4">
                GitHub ↗
              </a>
              <a href="/api/resume" download="Tanvi-Bhadane-Resume.txt" className="theme-link underline underline-offset-4">
                Plain-text CV (.txt)
              </a>
            </div>
          </div>
        </section>

        <ExperienceAndEducation />
      </main>
      <ConnectFooter />
      <BackToTop />
    </>
  );
}

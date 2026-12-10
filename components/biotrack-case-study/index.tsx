'use client';

import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
import { StickyChapterNav } from '@/components/case-study/sticky-chapter-nav';
import { CaseStudyLightboxProvider } from '@/components/ai-recruiting-case-study/image-lightbox';
import { projects } from '@/lib/content';
import { sectionNavLinks } from './data';
import {
  HeroAndOverviewSection,
  OriginalContextSection,
  OverallSystemFlowSection,
  OverviewSection,
  ProblemSection,
  ProposedApproachSection,
  UserFlowsSection,
} from './overview-sections';
import { HighFidelityUiSection, LowFidelityWireframesSection } from './screens-sections';
import { DesignSystemSection } from './design-system-section';
import { ExceptionsAndAccessibilitySection } from './scenarios-and-a11y-section';
import { ContributionSection, DesignDecisionsSection, ReflectionSection } from './closing-sections';

export function BiotrackCaseStudy() {
  const currentIndex = projects.findIndex((item) => item.slug === 'biomedical-waste-management');
  const previousProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <CaseStudyLightboxProvider>
      <main className="case-file grid-paper min-h-svh overflow-x-clip px-5 py-10 md:px-8 md:py-16">
        <article className="mx-auto w-full min-w-0 max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/#work" className="font-hand text-xl text-[#e6c7a8] transition-colors hover:text-[#E9D18E]">
              ← Back to Work
            </Link>
            <ThemeToggle />
          </div>

          <HeroAndOverviewSection />
          <StickyChapterNav sections={sectionNavLinks} label="BioTrack case study chapters" />
          <OverviewSection />
          <OriginalContextSection />
          <ProblemSection />
          <ProposedApproachSection />
          <OverallSystemFlowSection />
          <UserFlowsSection />
          <LowFidelityWireframesSection />
          <HighFidelityUiSection />
          <DesignSystemSection />
          <DesignDecisionsSection />
          <ExceptionsAndAccessibilitySection />
          <ContributionSection />
          <ReflectionSection />

          <nav className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-8" aria-label="Navigate project case studies">
            <div className="flex flex-col justify-between gap-4 border border-white/15 bg-[#221d19] p-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <p className="font-hand text-lg text-[#D9B7A5]">next project · {nextProject.number}</p>
                <p className="mt-1 font-serif-display text-2xl text-[#f5efe5]">{nextProject.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#d5cec5]">{nextProject.description}</p>
              </div>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#f5efe5]"
              >
                Explore Case Study →
              </Link>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link href={`/projects/${previousProject.slug}`} className="font-hand text-lg text-[#e6c7a8] hover:text-[#E9D18E]">
                ← Previous: {previousProject.title}
              </Link>
              <Link href="/work" className="font-hand text-lg text-[#e6c7a8] hover:text-[#E9D18E]">
                All Work ({projects.length} projects)
              </Link>
            </div>
          </nav>
        </article>
      </main>
    </CaseStudyLightboxProvider>
  );
}

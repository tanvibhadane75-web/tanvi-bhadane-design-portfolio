'use client';

import Image from 'next/image';
import { ZoomIn } from 'lucide-react';
import { CaseSection, Lead, Paragraph } from './primitives';
import { useCaseStudyLightbox } from './image-lightbox';

const projectDetails = [
  { label: 'Project Type', value: 'Academic Team Project (4 Members)' },
  { label: 'Academic Term', value: 'Fourth Year — Semester 1' },
  { label: 'Original Contribution', value: 'Frontend Development, User Flows & Screen Planning' },
  { label: 'Portfolio Redesign', value: 'Retrospective UI/UX Redesign (Figma)' },
  { label: 'Research Approach', value: 'Secondary Research & Product Exploration' },
  { label: 'Target Format', value: 'Desktop Web Application (7 Screens)' },
];

const heroPreview = {
  src: '/images/ai-recruiting/high-fidelity/01-recruiter-dashboard.png',
  alt: 'Desktop Recruiter Dashboard screen of the AI Recruiter Voice Agent retrospective Figma redesign',
  title: '01 — Recruiter Dashboard (Retrospective Figma Redesign)',
  caption:
    'Retrospective desktop UI redesign of the Recruiter Dashboard — click to inspect the full-resolution layout.',
};

export function CaseStudyHeader() {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <header className="mt-10 flex flex-col gap-12">
      <div className="flex flex-col gap-6">
        <p className="font-hand text-xl !text-[#D9B7A5]">case file 01 · desktop product &amp; retrospective ui/ux redesign</p>
        <h1 className="font-serif-display text-5xl leading-tight text-[#f5efe5] md:text-7xl">
          AI Recruiter Voice Agent
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-[#d5cec5]">
          Exploring a calmer, more structured way to run initial candidate screening through voice-based AI interviews —
          connecting a recruiter workspace with a focused candidate interview flow.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://github.com/tanvibhadane75-web/ai_recuriting_agent"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 border-b border-[#e6c7a8] pb-1 text-sm text-[#e6c7a8] transition-colors hover:text-[#E9D18E]"
          >
            View original project repository <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <figure className="flex flex-col gap-4">
        <button
          type="button"
          onClick={(event) => openGallery([heroPreview], 0, event.currentTarget)}
          aria-label="Enlarge Recruiter Dashboard desktop preview"
          className="group relative aspect-[7/5] w-full overflow-hidden border border-[#e2d9ce] bg-[#fffaf1] text-left shadow-[0_18px_30px_-24px_rgba(0,0,0,.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9D18E]"
        >
          <Image
            src={heroPreview.src}
            alt={heroPreview.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.01]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 border border-[#b9a898]/80 bg-[#fffaf1]/95 px-3 py-1.5 font-hand text-base text-[#5b4639] shadow-sm"
          >
            <ZoomIn className="size-4" />
            Click to zoom
          </span>
        </button>
        <figcaption className="font-hand text-xl text-[#e6c7a8]">
          Recruiter Dashboard — retrospective desktop Figma redesign highlighting interview overview, weekly activity, and review actions.
        </figcaption>
      </figure>

      <CaseSection id="overview" number="01" title="Overview">
        <Lead>
          AI Recruiter Voice Agent began as a four-member academic team project during Fourth Year, Semester 1, and was later revisited as a retrospective UI/UX redesign for my portfolio.
        </Lead>
        <dl className="grid gap-x-8 gap-y-5 border-y border-white/15 py-7 sm:grid-cols-2 lg:grid-cols-3">
          {projectDetails.map((item) => (
            <div key={item.label}>
              <dt className="font-hand text-lg text-[#D9B7A5]">{item.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#f5efe5]">{item.value}</dd>
            </div>
          ))}
        </dl>
        <div className="case-note max-w-3xl bg-[#fffaf1] p-5 text-sm leading-relaxed text-[#4a4239] md:p-6">
          <p className="font-hand text-xl !text-[#8a5e4b]">a clear note on scope &amp; timeline</p>
          <p className="mt-2">
            In the original academic build, my role focused on <strong>frontend development, user flows, and screen planning</strong> while teammates handled backend and AI/voice integration. The seven high-fidelity desktop screens shown later in this case study are a <strong>retrospective UI/UX redesign in Figma</strong> — created specifically for this portfolio to refine hierarchy, clarity, and visual consistency across both user journeys.
          </p>
        </div>
        <Paragraph>
          All problem framing and interface decisions are grounded in <strong>secondary research</strong> and product exploration rather than formal user interviews or usability testing.
        </Paragraph>
      </CaseSection>
    </header>
  );
}

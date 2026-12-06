'use client';

import Image from 'next/image';
import { ZoomIn } from 'lucide-react';
import { CaseSection, Lead, Paragraph } from './primitives';
import { useCaseStudyLightbox } from './image-lightbox';

const projectDetails = [
  { label: 'Project Type', value: 'Academic Team Project' },
  { label: 'Team', value: '4 Members' },
  { label: 'Timeline', value: 'Fourth Year — Semester 1' },
  { label: 'My Role', value: 'UI/UX Design, Secondary Research & Frontend Dev' },
  { label: 'Tools', value: 'Figma, Next.js, React, TypeScript, Supabase, PostgreSQL, VAPI AI' },
  { label: 'UI Format', value: '1440px Desktop Designs (Retrospective Figma Redesign)' },
];

const sectionLinks = [
  { href: '#overview', num: '01', label: 'Overview' },
  { href: '#the-problem', num: '02', label: 'The Problem' },
  { href: '#understanding-the-users', num: '03', label: 'Users' },
  { href: '#mapping-the-experience', num: '04', label: 'Flows' },
  { href: '#wireframing', num: '05', label: 'Wireframing' },
  { href: '#design-system', num: '06', label: 'Design System' },
  { href: '#final-ui', num: '07', label: 'Final UI' },
  { href: '#my-contribution', num: '08', label: 'Contribution' },
  { href: '#reflection', num: '09', label: 'Reflection' },
];

const heroPreview = {
  src: '/images/ai-recruiting/high-fidelity/01-recruiter-dashboard.png',
  alt: '1440px desktop Recruiter Dashboard screen from the AI Recruiter Voice Agent retrospective Figma redesign',
  title: '01 — Recruiter Dashboard (1440px Desktop Redesign)',
  caption:
    'Retrospective 1440px desktop UI redesign of the Recruiter Dashboard — click to inspect full screen.',
};

export function CaseStudyHeader() {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <header className="mt-10 flex min-w-0 flex-col gap-12">
      <div className="flex flex-col gap-5">
        <p className="font-hand text-xl !text-[#D9B7A5]">case file 01 · ui/ux design &amp; frontend</p>
        <h1 className="font-serif-display text-5xl leading-tight text-[#f5efe5] md:text-7xl">
          AI Recruiter Voice Agent
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-[#d5cec5]">
          Exploring a calmer, more structured way to run initial candidate screening through voice-based AI interviews — connecting a recruiter workspace with a focused candidate interview flow.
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
          aria-label="Enlarge Recruiter Dashboard 1440px desktop preview"
          className="group relative aspect-[16/10] w-full overflow-hidden border border-[#e2d9ce] bg-[#fffaf1] text-left shadow-[0_18px_30px_-24px_rgba(0,0,0,.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9D18E]"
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
          Recruiter Dashboard (1440px desktop) — from the retrospective Figma redesign, not a screenshot of the original college build.
        </figcaption>
      </figure>

      <nav aria-label="Case study sections" className="border-y border-white/15 py-4">
        <ul className="flex flex-wrap gap-2">
          {sectionLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex items-center gap-1.5 border border-white/15 bg-[#221d19] px-3 py-1.5 text-xs tracking-wide text-[#e6c7a8] transition-colors hover:border-[#E9D18E] hover:text-[#E9D18E]"
              >
                <span className="font-hand text-sm text-[#E9D18E]">{item.num}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <CaseSection id="overview" number="01" title="Project Overview">
        <Lead>
          AI Recruiter Voice Agent began as a four-member academic team project in Fourth Year, Semester 1, and was later revisited as a retrospective 1440px UI/UX redesign in Figma.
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
          <p className="font-hand text-xl !text-[#8a5e4b]">original academic project vs. portfolio redesign</p>
          <p className="mt-2">
            During college, our four-member team built the working application using Next.js, Supabase, PostgreSQL, and VAPI AI, where I worked on product research, flows, sketches, wireframes, UI design, and frontend development. The seven high-fidelity 1440px screens in Section 07 are a <strong>retrospective UI/UX redesign in Figma</strong> for this portfolio — not screenshots of the original college implementation.
          </p>
        </div>
        <Paragraph>
          Discovery relied on <strong>secondary research</strong> and product exploration rather than formal user interviews, usability testing, or measured outcomes.
        </Paragraph>
      </CaseSection>
    </header>
  );
}

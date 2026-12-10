'use client';

import Image from 'next/image';
import { ZoomIn } from 'lucide-react';
import { CaseSection, Lead, Paragraph } from './primitives';
import { useCaseStudyLightbox } from './image-lightbox';

const projectDetails = [
  { label: 'Project Type', value: 'Academic Team Project' },
  { label: 'Team & Timeline', value: '4 Members · Fourth Year, Semester 1' },
  { label: 'My Role', value: 'UI/UX Designer & Researcher | Product Development' },
  { label: 'Deliverables', value: 'User Flows, Wireframes, Design System, 1440px UI Redesign & Frontend' },
  {
    label: 'My Design & Dev Stack',
    value: 'Figma, Next.js, React, TypeScript (UI/UX design, design system & frontend UI)',
  },
  {
    label: 'Overall Project Technology',
    value: 'Supabase, PostgreSQL, VAPI AI (team backend, database & voice AI infrastructure)',
  },
];

export const aiRecruitingChapterLinks = [
  { href: '#overview', num: '01', label: 'Overview' },
  { href: '#the-problem', num: '02', label: 'Problem & Context' },
  { href: '#understanding-the-users', num: '03', label: 'Desk Research & Assumptions' },
  { href: '#mapping-the-experience', num: '04', label: 'Mapping the Experience' },
  { href: '#wireframing', num: '05', label: 'Wireframing' },
  { href: '#design-system', num: '06', label: 'Visual Design System' },
  { href: '#final-ui', num: '07', label: 'Final UI' },
  { href: '#guided-journeys', num: '08', label: 'Guided Product Journeys' },
  { href: '#design-decisions', num: '09', label: 'Key Design Decisions' },
  { href: '#responsible-ai', num: '10', label: 'Responsible AI Design Considerations' },
  { href: '#my-contribution', num: '11', label: 'My Contribution' },
  { href: '#reflection', num: '12', label: 'Reflection' },
];

const recruiterSummary = [
  {
    label: 'Problem',
    value:
      'Early candidate screening requires repetitive manual calls, while automated voice tools feel unclear when applicants cannot track mic status or speaking turns.',
  },
  {
    label: 'My role',
    value:
      'UI/UX Designer & Researcher | Product Development on a four-member college team, plus solo retrospective 1440px UI/UX redesign in Figma.',
  },
  {
    label: 'What I designed & implemented',
    value:
      'Desk research, system and user flows, paper sketches, wireframes, design system, 7 retrospective Figma screens, and Next.js / React / TypeScript frontend UI.',
  },
  {
    label: 'Key design challenge',
    value:
      'Balancing a dense table-and-feedback workspace for recruiters with a distraction-free single-question voice room for candidates.',
  },
  {
    label: 'Important learning',
    value:
      'Removing recruiter navigation from candidate views and pairing audio prompts with written turn indicators removes guesswork during voice screening.',
  },
];

const heroPreview = {
  src: '/images/ai-recruiting/high-fidelity/01-recruiter-dashboard.png',
  alt: '1440px desktop Recruiter Dashboard screen from the AI Recruiter Voice Agent retrospective Figma redesign',
  title: '01. Recruiter Dashboard (1440px Desktop Redesign)',
  caption:
    'Retrospective 1440px desktop UI redesign of the Recruiter Dashboard. Click to inspect the full screen.',
};

export function CaseStudyHeader() {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <header className="mt-10 flex min-w-0 flex-col gap-12">
      <div className="flex flex-col gap-5">
        <p className="font-hand text-xl text-[#D9B7A5]">case file 01 · ui/ux designer &amp; researcher · product development</p>
        <h1 className="font-serif-display text-5xl leading-tight text-[#f5efe5] md:text-7xl">
          AI Recruiter Voice Agent
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-[#d5cec5]">
          Exploring a clearer way to handle initial candidate screening through voice-based AI interviews, connecting a recruiter workspace with a focused candidate interview flow.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://www.figma.com/design/f3pi50eQqTZOh8tTbgMli8/AI-Recruiter-Voice-Agent-%E2%80%93-UI-UX-design?node-id=0-1&t=NsMUFLEnm7clTyXk-1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5]"
          >
            View Figma Design <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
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
          Recruiter Dashboard (1440px desktop), from my retrospective Figma UI/UX redesign.
        </figcaption>
      </figure>
    </header>
  );
}

export function OverviewSection() {
  return (
    <CaseSection id="overview" number="01" title="Overview">
      <Lead>
        AI Recruiter Voice Agent started as a four-member college project in my fourth year, pairing a web workspace for recruiters with a voice interview room for candidates.
      </Lead>

      <div className="border border-white/15 bg-[#2a2420] p-5 md:p-6">
        <p className="font-hand text-xl text-[#E9D18E]">Quick summary for hiring teams</p>
        <dl className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recruiterSummary.map((item) => (
            <div key={item.label} className="border border-white/10 bg-[#221d19] p-4">
              <dt className="font-hand text-lg text-[#D9B7A5]">{item.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#d5cec5]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <dl className="grid gap-x-8 gap-y-5 border-y border-white/15 py-7 sm:grid-cols-2 lg:grid-cols-3">
        {projectDetails.map((item) => (
          <div key={item.label}>
            <dt className="font-hand text-lg text-[#D9B7A5]">{item.label}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[#f5efe5]">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="case-note max-w-3xl bg-[#fffaf1] p-5 text-sm leading-relaxed text-[#4a4239] md:p-6">
        <p className="font-hand text-xl !text-[#8a5e4b]">academic build vs. retrospective portfolio redesign</p>
        <p className="mt-2">
          During college, our four-member team built the working app with Next.js, Supabase, PostgreSQL, and VAPI AI. I handled desk research, user flows, wireframes, UI design, and frontend implementation. For this portfolio, I later revisited the screens in a <strong>retrospective 1440px UI/UX redesign in Figma</strong> (Sections 06 and 07) to refine layout hierarchy, visual consistency, and voice-state cues. Discovery relied on desk research and product exploration rather than formal user interviews, usability testing, or measured metrics.
        </p>
      </div>

      <Paragraph>
        To understand why the product needed two very different workspaces, we started by examining where initial candidate screening breaks down for both recruiters and applicants.
      </Paragraph>
    </CaseSection>
  );
}

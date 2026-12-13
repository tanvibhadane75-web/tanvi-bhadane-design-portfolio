'use client';

import Image from 'next/image';
import { ZoomIn } from 'lucide-react';
import { CaseSection, Lead, Paragraph } from './primitives';
import { useCaseStudyLightbox } from './image-lightbox';

const FIGMA_URL =
  'https://www.figma.com/design/f3pi50eQqTZOh8tTbgMli8/AI-Recruiter-Voice-Agent-%E2%80%93-UI-UX-design?node-id=0-1&t=NsMUFLEnm7clTyXk-1';

const projectDetails = [
  { label: 'Project type', value: 'Academic Team Project' },
  { label: 'Team size', value: '4 members' },
  { label: 'My role', value: 'UI/UX Designer & Researcher | Product Development' },
  { label: 'Project duration', value: 'Fourth Year, Semester 1' },
  { label: 'Design tools', value: 'Figma (flows, wireframes, design system & redesign)' },
  { label: 'Tech context', value: 'Next.js & React frontend UI · Supabase, PostgreSQL & VAPI AI (team)' },
];

export const aiRecruitingChapterLinks = [
  { href: '#overview', num: '01', label: 'Overview' },
  { href: '#the-problem', num: '02', label: 'The Problem' },
  { href: '#understanding-the-users', num: '03', label: 'Users' },
  { href: '#planning-the-screens', num: '04', label: 'Planning the Screens' },
  { href: '#visual-design', num: '05', label: 'Visual Design' },
  { href: '#final-designs', num: '06', label: 'Final Designs' },
  { href: '#contribution-and-reflection', num: '07', label: 'Contribution & Reflection' },
];

const heroPreview = {
  src: '/images/ai-recruiting/high-fidelity/01-recruiter-dashboard.png',
  alt: '1440px desktop Recruiter Dashboard screen from the AI Recruiter Voice Agent retrospective Figma redesign',
  title: '01. Recruiter Dashboard (1440px Desktop Redesign)',
  caption:
    'Retrospective 1440px Figma redesign of the Recruiter Dashboard. Sample names and counts are placeholders.',
};

export function CaseStudyHeader() {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <header className="mt-10 flex min-w-0 flex-col gap-10">
      <div className="flex flex-col gap-5">
        <p className="font-hand text-xl text-[#D9B7A5]">
          case file 01 · ui/ux designer &amp; researcher · product development
        </p>
        <h1 className="font-serif-display text-5xl leading-tight text-[#f5efe5] md:text-7xl">
          AI Recruiter Voice Agent
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-[#d5cec5]">
          A web app built with my college team where recruiters create first-round interviews and
          candidates answer questions by voice. After college, I redesigned the screens in Figma to
          make both sides easier to follow.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={FIGMA_URL}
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
            View original repository <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <figure className="flex flex-col gap-3">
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
          Recruiter Dashboard (1440px desktop), from my retrospective Figma redesign.
        </figcaption>
      </figure>
    </header>
  );
}

export function OverviewSection() {
  return (
    <CaseSection id="overview" number="01" title="Overview">
      <Lead>
        AI Recruiter Voice Agent helps recruiters set up first-round voice interviews quickly while
        giving candidates a quiet screen to answer questions.
      </Lead>

      <Paragraph>
        I worked on this project during my fourth year with a team of four. My teammates built the
        backend database and AI voice setup, while I worked on secondary research, flows, wireframes,
        UI design, and the frontend pages, later redesigning the seven screens in Figma.
      </Paragraph>

      <dl className="grid gap-x-8 gap-y-5 border-y border-white/15 py-6 sm:grid-cols-2 lg:grid-cols-3">
        {projectDetails.map((item) => (
          <div key={item.label}>
            <dt className="font-hand text-lg text-[#D9B7A5]">{item.label}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[#f5efe5]">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="case-note max-w-3xl bg-[#fffaf1] p-5 text-sm leading-relaxed text-[#4a4239] md:p-6">
        <p className="font-hand text-xl !text-[#8a5e4b]">academic project vs. figma redesign</p>
        <p className="mt-2">
          The working college build was done with Next.js, Supabase, PostgreSQL, and VAPI AI. The
          seven high-fidelity screens shown in this case study are my <strong>retrospective Figma redesign</strong>{' '}
          made afterwards to improve the visual hierarchy and layout, not screenshots of the original
          live build.
        </p>
      </div>
    </CaseSection>
  );
}

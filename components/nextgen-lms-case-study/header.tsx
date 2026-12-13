'use client';

import Image from 'next/image';
import { ZoomIn } from 'lucide-react';
import { CaseSection, Lead, Paragraph } from '@/components/ai-recruiting-case-study/primitives';
import { useCaseStudyLightbox } from '@/components/ai-recruiting-case-study/image-lightbox';

const projectDetails = [
  { label: 'Project type', value: 'Academic Team Project (Collaborative Build)' },
  { label: 'Project category', value: 'Learning Management System' },
  { label: 'Target users', value: 'Students (Classes 4–9), Teachers, Institutions & Admins' },
  { label: 'My role', value: 'UI Designer & Frontend Developer | User Flow Design' },
  {
    label: 'UI & frontend tools',
    value: 'Next.js 15, React, TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion, Recharts',
  },
  {
    label: 'Team backend context',
    value: 'NextAuth v5, Neon PostgreSQL, @react-pdf/renderer, Nodemailer',
  },
];

export const lmsChapterLinks = [
  { href: '#overview', num: '01', label: 'Overview' },
  { href: '#the-problem', num: '02', label: 'The Problem' },
  { href: '#understanding-the-users', num: '03', label: 'Users' },
  { href: '#planning-the-screens', num: '04', label: 'Planning the Screens' },
  { href: '#visual-design', num: '05', label: 'Visual Design' },
  { href: '#final-designs', num: '06', label: 'Final Designs' },
  { href: '#contribution-and-reflection', num: '07', label: 'Contribution & Reflection' },
];

const heroPreview = {
  src: '/projects/nextgen-school-lms/01-landing-hero.png',
  alt: 'Live public landing screen of NextGen School showing navigation, Grades 4-9 badge, and call-to-action buttons',
  title: '01. NextGen School Public Landing Page',
  caption:
    'Live screenshot from lms-school-rust.vercel.app showing the student-friendly entry into login and signup.',
};

export function LmsCaseStudyHeader() {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <header className="mt-10 flex min-w-0 flex-col gap-10">
      <div className="flex flex-col gap-5">
        <p className="font-hand text-xl text-[#D9B7A5]">
          case file 02 · ui designer &amp; frontend developer · user flow design
        </p>
        <h1 className="font-serif-display text-5xl leading-tight text-[#f5efe5] md:text-7xl">
          NextGen School LMS
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-[#d5cec5]">
          A learning management platform for students from Classes 4 to 9. It brings together
          video lessons, quizzes, and certificates for students, alongside separate portals for
          teachers, institutions, and administrators.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://lms-school-rust.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5]"
          >
            Open live website <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href="https://github.com/Creator-Research-VIIT/LMS_School"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 border-b border-[#e6c7a8] pb-1 text-sm text-[#e6c7a8] transition-colors hover:text-[#E9D18E]"
          >
            View GitHub repository <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <figure className="flex flex-col gap-3">
        <button
          type="button"
          onClick={(event) => openGallery([heroPreview], 0, event.currentTarget)}
          aria-label="Enlarge NextGen School live landing page screenshot"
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
          Live public landing screen (lms-school-rust.vercel.app) for Grades 4 to 9.
        </figcaption>
      </figure>
    </header>
  );
}

export function LmsOverviewSection() {
  return (
    <CaseSection id="overview" number="01" title="Overview">
      <Lead>
        NextGen School LMS is a learning management platform for students from Classes 4 to 9,
        combining lessons, quizzes, and certificates with separate workspaces for teachers,
        institutions, and admins.
      </Lead>

      <Paragraph>
        I worked on this as part of a collaborative team project. My focus was on mapping the user
        flows across roles, designing the UI, and building the frontend screens, while backend data,
        database queries, and authentication infrastructure were shared team engineering work.
      </Paragraph>

      <dl className="grid gap-x-8 gap-y-5 border-y border-white/15 py-6 sm:grid-cols-2 lg:grid-cols-3">
        {projectDetails.map((item) => (
          <div key={item.label}>
            <dt className="font-hand text-lg text-[#D9B7A5]">{item.label}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[#f5efe5]">{item.value}</dd>
          </div>
        ))}
      </dl>
    </CaseSection>
  );
}

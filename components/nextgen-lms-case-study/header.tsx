'use client';

import Image from 'next/image';
import { ZoomIn } from 'lucide-react';
import { CaseSection, Lead, Paragraph } from '@/components/ai-recruiting-case-study/primitives';
import { useCaseStudyLightbox } from '@/components/ai-recruiting-case-study/image-lightbox';

const projectDetails = [
  { label: 'Project Type', value: 'Collaborative Multi-Role Web Platform' },
  { label: 'Target Learners', value: 'School Students (Classes 4–9)' },
  { label: 'Platform Roles', value: 'Student, Teacher, Institution, Admin' },
  { label: 'My Role', value: 'UI Designer & Frontend Developer | User Flow Design' },
  { label: 'Frontend & UI Stack', value: 'Next.js 15, React, TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion, Recharts' },
  { label: 'Backend Context', value: 'NextAuth v5, Neon PostgreSQL, @react-pdf/renderer, Nodemailer' },
];

const sectionLinks = [
  { href: '#overview', num: '01', label: 'Overview' },
  { href: '#problem', num: '02', label: 'Problem & Context' },
  { href: '#requirements', num: '03', label: 'Requirements' },
  { href: '#roles-and-flows', num: '04', label: 'Roles & Flows' },
  { href: '#wireframes', num: '05', label: 'Wireframes' },
  { href: '#ui-design', num: '06', label: 'UI Design' },
  { href: '#frontend', num: '07', label: 'Frontend' },
  { href: '#walkthrough', num: '08', label: 'Walkthrough' },
  { href: '#contribution', num: '09', label: 'Contribution' },
  { href: '#reflection', num: '10', label: 'Reflection' },
];

const heroPreview = {
  src: '/projects/nextgen-school-lms/01-landing-hero.png',
  alt: 'Live public landing hero screenshot of NextGen School showing navigation, Grades 4-9 badge, and primary call-to-action buttons',
  title: '01 — NextGen School Public Landing Page',
  caption:
    'Live screenshot captured from lms-school-rust.vercel.app at 1440px desktop width — public discovery entry leading into role-based login and registration.',
};

export function LmsCaseStudyHeader() {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <header className="mt-10 flex min-w-0 flex-col gap-12">
      <div className="flex flex-col gap-5">
        <p className="font-hand text-xl text-[#D9B7A5]">case file 02 · ui design, user flows &amp; frontend</p>
        <h1 className="font-serif-display text-5xl leading-tight text-[#f5efe5] md:text-7xl">
          NextGen School – LMS
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-[#d5cec5]">
          A multi-role learning management platform for Classes 4–9 — connecting playful video-based study, interactive quizzes, and verifiable certificates for students with structured management portals for teachers, institutions, and administrators.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://lms-school-rust.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 border-b border-[#e6c7a8] pb-1 text-sm text-[#e6c7a8] transition-colors hover:text-[#E9D18E]"
          >
            Open live website <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href="https://github.com/Creator-Research-VIIT/LMS_School"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 border-b border-white/25 pb-1 text-sm text-[#d5cec5] transition-colors hover:text-[#E9D18E]"
          >
            View GitHub repository <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <figure className="flex flex-col gap-4">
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
          Live landing screen (lms-school-rust.vercel.app) — introducing NextGen School for Grades 4–9 and routing users into role-specific authentication.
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
          Designing and building an educational platform where young learners feel encouraged while educators, institutions, and admins keep full operational clarity.
        </Lead>
        <Paragraph>
          NextGen School is an implemented full-stack Next.js Learning Management System tailored for school students from Class 4 to Class 9. Rather than treating every user identically, the platform organizes public discovery, OTP-verified registration, and four authenticated dashboards around each role&apos;s exact responsibilities.
        </Paragraph>

        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projectDetails.map((item) => (
            <div key={item.label} className="border border-white/15 bg-[#221d19] p-5">
              <dt className="font-hand text-lg text-[#D9B7A5]">{item.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#f5efe5]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </CaseSection>
    </header>
  );
}

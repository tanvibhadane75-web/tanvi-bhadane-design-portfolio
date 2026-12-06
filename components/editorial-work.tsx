'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { projects, type Project } from '@/lib/content';

type QuickFact = {
  label: string;
  value: string;
};

type EditorialCopy = {
  metaRight: string;
  intro: string;
  problemNote: string;
  highlight: string;
  quickFacts: QuickFact[];
  visualBackingClass: string;
};

const editorialMeta: Record<string, EditorialCopy> = {
  'ai-recruiting-agent': {
    metaRight: 'Academic Team Project · Fourth Year',
    intro:
      'A voice-based AI interview platform exploring how recruiters can organise first-round screening while candidates move through a calm, predictable interview room.',
    problemNote:
      'Initial screening requires preparing role-specific questions, tracking responses, and coordinating calls—while candidates often face unclear voice turn-taking.',
    highlight:
      'Designed two connected desktop journeys: a structured recruiter workspace and a guided live voice interview experience (refined as a retrospective Figma redesign).',
    quickFacts: [
      { label: 'Role', value: 'UI/UX Design, Secondary Research & Frontend' },
      { label: 'Team & Timeline', value: '4 Members · Fourth Year, Sem 1' },
      { label: 'Tools', value: 'Figma, Next.js, Supabase, VAPI AI' },
      { label: 'Deliverables', value: 'Flows, Sketches, Wireframes, 7 Desktop UI Screens' },
    ],
    visualBackingClass: 'bg-[#f3ece2]',
  },
  'campburger-food-ordering': {
    metaRight: 'Design Exploration',
    intro:
      'A mobile food-ordering concept focused on making menu browsing, cart review, and checkout feel straightforward and inviting.',
    problemNote:
      'Ordering food on mobile can feel cluttered when item choices, quantity edits, and checkout actions compete on the same screen.',
    highlight:
      'Structured a clean three-step mobile progression (Menu → Cart → Checkout) with clear visual hierarchy in Figma.',
    quickFacts: [
      { label: 'Role', value: 'UI/UX Designer' },
      { label: 'Project Type', value: 'Mobile Concept Design' },
      { label: 'Tools', value: 'Figma' },
      { label: 'Deliverables', value: 'Mobile Ordering Flow & UI Screens' },
    ],
    visualBackingClass: 'bg-[#e8e3ef]',
  },
  'biomedical-waste-management': {
    metaRight: 'Academic Web Portal',
    intro:
      'A web portal using QR codes and PostgreSQL to keep biomedical waste handoffs traceable across hospitals, staff, and collection drivers.',
    problemNote:
      'Manual waste logs make it hard for hospitals and transport teams to verify every container handoff reliably.',
    highlight:
      'Built separate role-based dashboards tailored to administrators, hospital staff, and drivers around QR checkpoint records.',
    quickFacts: [
      { label: 'Role', value: 'Dashboard & Web Application Dev' },
      { label: 'Users', value: 'Admins, Hospital Staff & Drivers' },
      { label: 'Tools', value: 'Python, REST APIs, PostgreSQL, QR Codes' },
      { label: 'Deliverables', value: 'Role-Based Portal & Database Tracking' },
    ],
    visualBackingClass: 'bg-[#e4ece2]',
  },
  'document-generator': {
    metaRight: 'College Application',
    intro:
      'A college web application that generates Bonafide Certificates, Leaving Certificates, and Form 15A directly from a student roll number.',
    problemNote:
      'Administrative staff had to repeatedly type the same student information manually for every certificate request.',
    highlight:
      'Replaced repetitive manual entry with a single roll-number lookup backed by a MySQL student database.',
    quickFacts: [
      { label: 'Role', value: 'Web & Database Developer' },
      { label: 'Project Type', value: 'College Administrative Tool' },
      { label: 'Tools', value: 'HTML, CSS, Bootstrap, PHP, MySQL' },
      { label: 'Deliverables', value: 'Web App & 3 Certificate Generators' },
    ],
    visualBackingClass: 'bg-[#e4ebf3]',
  },
};

function ProjectVisual({ project, index, backingClass }: { project: Project; index: number; backingClass: string }) {
  const isAiRecruiter = project.slug === 'ai-recruiting-agent';

  if (isAiRecruiter) {
    return (
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Read the ${project.title} case study`}
        className="group relative block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c604e]"
      >
        <div className="relative overflow-hidden border border-[#d7cabc] bg-[#fffaf1] p-2.5 shadow-[0_20px_40px_-24px_rgba(39,37,34,0.38)] transition-transform duration-300 group-hover:-translate-y-1 sm:p-3">
          <div className="mb-2 flex items-center justify-between border-b border-[#ece3d6] pb-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-[#9c604e]" />
              <span className="size-2 rounded-full bg-[#E9D18E]" />
              <span className="size-2 rounded-full bg-[#8a9a7b]" />
            </div>
            <span className="font-hand text-sm text-[#7a7066]">Recruiter &amp; Candidate Desktop Flow</span>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f7f8fc]">
            <Image
              src="/images/ai-recruiting/high-fidelity/01-recruiter-dashboard.png"
              alt="AI Recruiter Voice Agent desktop dashboard preview"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-contain"
            />
          </div>
          <div className="mt-2 flex items-center justify-between pt-1">
            <p className="font-hand text-base text-[#5e564d]">{project.coverNote}</p>
            <span className="font-hand text-sm text-[#8a5e4b]">1440px UI · 7 screens</span>
          </div>
        </div>

        {/* Subtle overlapping secondary voice-room peek on md+ */}
        <div
          aria-hidden="true"
          className="absolute -bottom-5 right-4 hidden w-[44%] border border-[#d7cabc] bg-[#fffaf1] p-1.5 shadow-[0_14px_28px_-14px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:translate-y-0.5 md:block"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f7f8fc]">
            <Image
              src="/images/ai-recruiting/high-fidelity/06-candidate-voice-interview.png"
              alt=""
              fill
              sizes="260px"
              className="object-contain"
            />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`Read the ${project.title} case study`}
      className="group relative block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c604e]"
    >
      <span
        aria-hidden="true"
        className={`tape ${index % 2 === 0 ? 'tape-pink -top-3 left-8 -rotate-2' : '-top-3 right-8 rotate-2'}`}
      />
      <div
        className={`overflow-hidden border border-[#d7cabc] ${backingClass} p-3 shadow-[0_18px_34px_-22px_rgba(39,37,34,0.35)] transition-transform duration-300 group-hover:-translate-y-1 sm:p-4`}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#fffaf1]">
          <Image
            src={project.coverImage}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, 52vw"
            className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <p className="mt-2.5 text-center font-hand text-lg text-[#5e564d]">{project.coverNote}</p>
      </div>
    </Link>
  );
}

function EditorialProjectRow({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const meta = editorialMeta[project.slug] ?? {
    metaRight: project.timeline ?? 'Project',
    intro: project.description,
    problemNote: project.caseStudy.problem ?? '',
    highlight: project.contribution,
    quickFacts: [
      { label: 'Role', value: project.caseStudy.role ?? project.contribution },
      { label: 'Tools', value: project.tags.join(', ') },
    ],
    visualBackingClass: 'bg-[#f3ece2]',
  };

  const mediaOnLeft = index % 2 === 0;

  return (
    <article
      className="reveal theme-divider border-b pb-16 last:border-b-0 last:pb-0 md:pb-20"
      style={{ '--reveal-delay': `${index * 60}ms` } as React.CSSProperties}
    >
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
        <div className={`${mediaOnLeft ? 'md:order-1' : 'md:order-2'} md:col-span-6 lg:col-span-7`}>
          <ProjectVisual project={project} index={index} backingClass={meta.visualBackingClass} />
        </div>

        <div className={`${mediaOnLeft ? 'md:order-2' : 'md:order-1'} md:col-span-6 lg:col-span-5`}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs tracking-wide">
            <span className="theme-accent font-hand text-lg">
              {project.number} · {project.category}
            </span>
            <span className="theme-ink-muted">{meta.metaRight}</span>
          </div>

          <h3 className="mt-2 font-serif-display text-3xl leading-snug md:text-4xl">
            <Link
              href={`/projects/${project.slug}`}
              className="!text-[var(--ink-primary)] transition-colors hover:underline decoration-[#b77c64]/60 underline-offset-4"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-4 text-sm leading-relaxed md:text-base">{meta.intro}</p>

          {meta.problemNote ? (
            <p className="mt-3 text-sm leading-relaxed">
              <span className="theme-accent font-hand text-base">the gap — </span>
              {meta.problemNote}
            </p>
          ) : null}

          <p className="theme-divider mt-3 border-l-2 pl-3.5 text-sm leading-relaxed">
            <span className="theme-accent font-hand text-base">my part — </span>
            {meta.highlight}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5]"
            >
              Read Case Study <span aria-hidden="true">→</span>
            </Link>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="theme-panel theme-divider inline-flex min-h-11 items-center border px-4 py-2.5 text-sm font-medium transition-colors hover:border-[#8a5e4b]"
            >
              {expanded ? '– Hide details' : '+ Quick details'}
            </button>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-link inline-flex min-h-11 items-center gap-1 border-b border-current/40 pb-0.5 text-sm"
              >
                {project.linkLabel ?? 'View link'} <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>

          {expanded ? (
            <div className="theme-panel theme-divider mt-5 border p-4 sm:p-5">
              <p className="theme-accent font-hand text-base uppercase tracking-wide">at a glance</p>
              <dl className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {meta.quickFacts.map((fact) => (
                  <div key={fact.label} className="theme-divider border-t pt-2.5">
                    <dt className="theme-ink-muted text-xs uppercase tracking-wider">{fact.label}</dt>
                    <dd className="theme-ink-primary mt-1 text-sm leading-snug">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function EditorialWorkSection({
  heading = "Things I've worked on ✳",
  subheading = "A few projects, ideas and problems I've enjoyed exploring.",
  eyebrow = 'selected work',
}: {
  heading?: string;
  subheading?: string;
  eyebrow?: string;
}) {
  return (
    <section id="work" className="theme-divider scroll-mt-24 border-t px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal is-visible max-w-2xl">
          <p className="section-label font-hand text-xl">
            <span className="section-label-star" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 className="mt-3 font-serif-display text-4xl md:text-5xl">{heading}</h2>
          <p className="mt-3 leading-relaxed">{subheading}</p>
        </div>

        <div className="mt-14 space-y-16 md:space-y-20">
          {projects.map((project, index) => (
            <EditorialProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

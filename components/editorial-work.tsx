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
  problemLabel: string;
  problemNote: string;
  highlightLabel: string;
  highlight: string;
  quickFacts: QuickFact[];
  visualBackingClass: string;
};

const figmaDesignLinks: Record<string, string> = {
  'ai-recruiting-agent':
    'https://www.figma.com/design/f3pi50eQqTZOh8tTbgMli8/AI-Recruiter-Voice-Agent-%E2%80%93-UI-UX-design?node-id=0-1&t=NsMUFLEnm7clTyXk-1',
  'biomedical-waste-management':
    'https://www.figma.com/design/pQcHPQ8Dj1rwQ7u72P71ih/Workspace?node-id=1-1833&t=hJfdfHu3UiIChulR-1',
};

const editorialMeta: Record<string, EditorialCopy> = {
  'ai-recruiting-agent': {
    metaRight: 'Academic Team Project · Fourth Year',
    intro:
      'A voice-based AI interview platform where recruiters set up first-round interviews and candidates speak with an AI interviewer in a calm room.',
    problemLabel: 'screening challenge:',
    problemNote:
      'Writing role-specific questions and tracking candidate calls takes repetitive back-and-forth, while voice interviews feel awkward if speaking turns are hidden.',
    highlightLabel: 'my focus:',
    highlight:
      'I worked on desk research, separate recruiter and candidate user flows, paper sketches, wireframes, a retrospective 1440px Figma design system, and frontend UI.',
    quickFacts: [
      { label: 'Role', value: 'UI/UX Designer & Researcher | Product Development' },
      { label: 'Team & Timeline', value: '4 Members · Fourth Year, Sem 1' },
      { label: 'My Stack', value: 'Figma, Next.js, React, TypeScript' },
      { label: 'Team Infra', value: 'Supabase, PostgreSQL, VAPI AI' },
    ],
    visualBackingClass: 'bg-[#f3ece2]',
  },
  'nextgen-school-lms': {
    metaRight: 'Multi-Role LMS · Grades 4 to 9',
    intro:
      'A learning management platform for Classes 4 to 9, pairing a bright student study workspace with separate portals for teachers, institutions, and administrators.',
    problemLabel: 'why four roles:',
    problemNote:
      'School platforms serve young learners alongside teachers, schools, and admins, so each workspace needed different navigation density and colour cues.',
    highlightLabel: 'what I built & designed:',
    highlight:
      'I focused on UI hierarchy, role-based user flows, public onboarding layouts, and interactive Next.js frontend screens as part of a collaborative build.',
    quickFacts: [
      { label: 'Role', value: 'UI Designer & Frontend Developer | User Flow Design' },
      { label: 'Platform Roles', value: 'Student, Teacher, Institution & Admin' },
      { label: 'Frontend Stack', value: 'Next.js 15, React, TypeScript, Tailwind, shadcn/ui' },
      { label: 'Live & Source', value: 'Deployed on Vercel · GitHub (LMS_School)' },
    ],
    visualBackingClass: 'bg-[#ebe7f5]',
  },
  'biomedical-waste-management': {
    metaRight: 'Academic Project & Retrospective Stitch Exploration',
    intro:
      'A UX/UI case study exploring how QR container identification, collection records and role-based interfaces can make biomedical waste tracking easier to follow.',
    problemLabel: 'workflow issue:',
    problemNote:
      'Manual logs make container status harder to trace across hospital wards, pickup drivers and administrators when a scheduled collection is delayed.',
    highlightLabel: 'retrospective scope:',
    highlight:
      'Revisited this earlier academic team concept later in Google Stitch by creating system and user flows, 8 wireframes, 8 high-fidelity UI screens, and a design system.',
    quickFacts: [
      { label: 'Category', value: 'UX/UI Design Case Study' },
      { label: 'Scope', value: 'Retrospective UX/UI Exploration (Google Stitch)' },
      { label: 'Users', value: 'Hospital Staff, Drivers (Proposed Mobile) & Admins' },
      { label: 'Tools', value: 'Google Stitch (UI, Flows & Design System)' },
    ],
    visualBackingClass: 'bg-[#e4ece2]',
  },
};

function ProjectVisual({ project, index, backingClass }: { project: Project; index: number; backingClass: string }) {
  const isAiRecruiter = project.slug === 'ai-recruiting-agent';
  const isNextGenLms = project.slug === 'nextgen-school-lms';
  const isBioTrack = project.slug === 'biomedical-waste-management';

  if (isAiRecruiter || isNextGenLms || isBioTrack) {
    const primarySrc = isAiRecruiter
      ? '/images/ai-recruiting/high-fidelity/01-recruiter-dashboard.png'
      : isNextGenLms
        ? '/projects/nextgen-school-lms/01-landing-hero.png'
        : '/images/projects/biotrack/hospital-staff-dashboard-high.png';
    const secondarySrc = isAiRecruiter
      ? '/images/ai-recruiting/high-fidelity/06-candidate-voice-interview.png'
      : isNextGenLms
        ? '/projects/nextgen-school-lms/04-login-screen.png'
        : '/images/projects/biotrack/container-registration-high.png';
    const headerLabel = isAiRecruiter
      ? 'Recruiter & Candidate Desktop Flow'
      : isNextGenLms
        ? 'Landing & Multi-Role Auth Flow'
        : 'Staff, Admin & Proposed Mobile Flow';
    const badgeLabel = isAiRecruiter
      ? '1440px UI · 7 screens'
      : isNextGenLms
        ? 'Live Next.js App · 4 Roles'
        : 'Stitch UX/UI · 8 Screens';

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
            <span className="font-hand text-sm text-[#5e564d]">{headerLabel}</span>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f7f8fc]">
            <Image
              src={primarySrc}
              alt={`${project.title} desktop preview`}
              fill
              priority={isAiRecruiter}
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-contain"
            />
          </div>
          <div className="mt-2 flex items-center justify-between pt-1">
            <p className="font-hand text-base text-[#5e564d]">{project.coverNote}</p>
            <span className="font-hand text-sm text-[#8a5e4b]">{badgeLabel}</span>
          </div>
        </div>

        {/* Subtle overlapping secondary screen peek on md+ */}
        <div
          aria-hidden="true"
          className="absolute -bottom-5 right-4 hidden w-[44%] border border-[#d7cabc] bg-[#fffaf1] p-1.5 shadow-[0_14px_28px_-14px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:translate-y-0.5 md:block"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f7f8fc]">
            <Image
              src={secondarySrc}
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
  const figmaUrl = figmaDesignLinks[project.slug];
  const meta = editorialMeta[project.slug] ?? {
    metaRight: project.timeline ?? 'Project',
    intro: project.description,
    problemLabel: 'context:',
    problemNote: project.caseStudy.problem ?? '',
    highlightLabel: 'contribution:',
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
              <span className="theme-accent font-hand text-base">{meta.problemLabel} </span>
              {meta.problemNote}
            </p>
          ) : null}

          <p className="theme-divider mt-3 border-l-2 pl-3.5 text-sm leading-relaxed">
            <span className="theme-accent font-hand text-base">{meta.highlightLabel} </span>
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
              {expanded ? '- Hide details' : '+ Quick details'}
            </button>

            {figmaUrl ? (
              <a
                href={figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-panel theme-divider inline-flex min-h-11 items-center gap-1.5 border px-4 py-2.5 text-sm font-medium transition-colors hover:border-[#8a5e4b]"
              >
                View Figma Design <span aria-hidden="true">↗</span>
                <span className="sr-only"> for {project.title} (opens in a new tab)</span>
              </a>
            ) : null}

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

const DE_ROMA_FIGMA_URL =
  'https://www.figma.com/design/pQcHPQ8Dj1rwQ7u72P71ih/De-Roma-Brand-Exploration?node-id=0-1&t=hJfdfHu3UiIChulR-1';

function DeRomaExternalRow() {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className="reveal theme-divider border-b pb-16 last:border-b-0 last:pb-0 md:pb-20"
      style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
    >
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:order-2 md:col-span-6 lg:col-span-7">
          <a
            href={DE_ROMA_FIGMA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open De Roma — Visual Identity Exploration Figma presentation in a new tab"
            className="group relative block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c604e]"
          >
            <div className="relative overflow-hidden border border-[#d7cabc] bg-[#fffaf1] p-2.5 shadow-[0_20px_40px_-24px_rgba(39,37,34,0.38)] transition-transform duration-300 group-hover:-translate-y-1 sm:p-3">
              <div className="mb-2 flex items-center justify-between border-b border-[#ece3d6] pb-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full bg-[#9c604e]" />
                  <span className="size-2 rounded-full bg-[#E9D18E]" />
                  <span className="size-2 rounded-full bg-[#8a9a7b]" />
                </div>
                <span className="font-hand text-sm text-[#5e564d]">Visual Identity Study</span>
              </div>
              <div className="relative aspect-[1024/555] w-full overflow-hidden bg-[#f7f8fc]">
                <Image
                  src="/projects/de-roma/de-roma-cover.jpg"
                  alt="De Roma — Visual Identity Exploration slide comparing storefront impression and visual research"
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-2 flex items-center justify-between pt-1">
                <p className="font-hand text-base text-[#5e564d]">from pharmacy-green to joyful flavour</p>
                <span className="font-hand text-sm text-[#8a5e4b]">Figma · Stitch</span>
              </div>
            </div>
          </a>
        </div>

        <div className="md:order-1 md:col-span-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs tracking-wide">
            <span className="theme-accent font-hand text-lg">
              04 · Visual Research &amp; Visual Design
            </span>
            <span className="theme-ink-muted">Self-initiated concept study</span>
          </div>

          <h3 className="mt-2 font-serif-display text-3xl leading-snug md:text-4xl">
            <a
              href={DE_ROMA_FIGMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="!text-[var(--ink-primary)] transition-colors hover:underline decoration-[#b77c64]/60 underline-offset-4"
            >
              De Roma — Visual Identity Exploration
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </h3>

          <p className="mt-4 text-sm leading-relaxed md:text-base">
            An independent visual identity exploration for De Roma Ice Cream, exploring how a natural brand identity can feel more colourful, flavourful and inviting.
          </p>

          <dl className="theme-divider mt-4 space-y-1.5 border-l-2 pl-3.5 text-sm leading-relaxed">
            <div>
              <dt className="theme-accent inline font-hand text-base">role: </dt>
              <dd className="inline">Visual Research &amp; Visual Design</dd>
            </div>
            <div>
              <dt className="theme-accent inline font-hand text-base">project type: </dt>
              <dd className="inline">Self-initiated concept study</dd>
            </div>
            <div>
              <dt className="theme-accent inline font-hand text-base">tools: </dt>
              <dd className="inline">Figma and Stitch</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={DE_ROMA_FIGMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5]"
            >
              Explore Case Study <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens Figma presentation in a new tab)</span>
            </a>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="theme-panel theme-divider inline-flex min-h-11 items-center border px-4 py-2.5 text-sm font-medium transition-colors hover:border-[#8a5e4b]"
            >
              {expanded ? '- Hide details' : '+ Quick details'}
            </button>
          </div>

          {expanded ? (
            <div className="theme-panel theme-divider mt-5 border p-4 sm:p-5">
              <p className="theme-accent font-hand text-base uppercase tracking-wide">at a glance</p>
              <dl className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="theme-divider border-t pt-2.5">
                  <dt className="theme-ink-muted text-xs uppercase tracking-wider">Role</dt>
                  <dd className="theme-ink-primary mt-1 text-sm leading-snug">Visual Research &amp; Visual Design</dd>
                </div>
                <div className="theme-divider border-t pt-2.5">
                  <dt className="theme-ink-muted text-xs uppercase tracking-wider">Project type</dt>
                  <dd className="theme-ink-primary mt-1 text-sm leading-snug">Self-initiated concept study</dd>
                </div>
                <div className="theme-divider border-t pt-2.5">
                  <dt className="theme-ink-muted text-xs uppercase tracking-wider">Tools</dt>
                  <dd className="theme-ink-primary mt-1 text-sm leading-snug">Figma and Stitch</dd>
                </div>
                <div className="theme-divider border-t pt-2.5">
                  <dt className="theme-ink-muted text-xs uppercase tracking-wider">Destination</dt>
                  <dd className="theme-ink-primary mt-1 text-sm leading-snug">Figma Presentation (New Tab)</dd>
                </div>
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
  subheading = "Three projects, ideas and problems I've enjoyed exploring.",
  eyebrow = 'selected work',
  headingTag = 'h2',
}: {
  heading?: string;
  subheading?: string;
  eyebrow?: string;
  headingTag?: 'h1' | 'h2';
}) {
  const HeadingTag = headingTag;

  return (
    <section id="work" className="theme-divider scroll-mt-24 border-t px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal is-visible max-w-2xl">
          <p className="section-label font-hand text-xl">
            <span className="section-label-star" aria-hidden="true" />
            {eyebrow}
          </p>
          <HeadingTag className="mt-3 font-serif-display text-4xl md:text-5xl">{heading}</HeadingTag>
          <p className="mt-3 leading-relaxed">{subheading}</p>
        </div>

        <div className="mt-14 space-y-16 md:space-y-20">
          {projects.map((project, index) => (
            <EditorialProjectRow key={project.slug} project={project} index={index} />
          ))}
          <DeRomaExternalRow />
        </div>
      </div>
    </section>
  );
}

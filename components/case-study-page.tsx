import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { projects, type Project } from '@/lib/content';
import { ThemeToggle } from '@/components/theme-toggle';

type CaseStudyPageProps = { project: Project };

type NamedFlow = { title: string; steps: string[] };

type DynamicSection = {
  id: string;
  navLabel: string;
  title: string;
  content: ReactNode;
};

function CaseSection({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-20 border-t border-dashed border-white/20 pt-10 md:mt-24 md:pt-12">
      <div className="flex flex-col gap-2">
        <p className="font-hand text-2xl !text-[#E9D18E]">{number}</p>
        <h2 id={id} className="font-serif-display text-3xl leading-tight text-[#f5efe5] md:text-4xl">
          {title}
        </h2>
      </div>
      <div className="mt-8 flex flex-col gap-6">{children}</div>
    </section>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <div className="case-note max-w-3xl bg-[#fffaf1] p-5 text-sm leading-relaxed text-[#4a4239] md:p-6 md:text-base">{children}</div>;
}

function BulletList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="case-note flex max-w-3xl flex-col gap-3 bg-[#fffaf1] p-5 md:p-6" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#4a4239]">
          <span aria-hidden="true" className="mt-0.5 font-hand text-lg text-[#9c604e]">✳</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FlowSteps({ title, steps }: NamedFlow) {
  return (
    <div className="case-note border border-[#e2d9ce] bg-[#fffaf1] p-5 md:p-7">
      <h3 className="font-serif-display text-xl text-[#34312f]">{title}</h3>
      <ol className="mt-5 flex flex-wrap items-center gap-2" aria-label={title}>
        {steps.map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            <span className="inline-flex min-h-10 items-center border border-[#d7cabc] bg-[#f3ece2] px-3 py-2 text-sm text-[#34312f]">{step}</span>
            {index < steps.length - 1 ? <span aria-hidden="true" className="font-hand text-xl text-[#9c604e]">→</span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CaseStudyPage({ project }: CaseStudyPageProps) {
  const details = project.caseStudy;
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const overview = [
    { label: 'Category', value: project.category },
    { label: 'Project Type', value: details.projectType },
    { label: 'Timeline', value: details.duration ?? project.timeline },
    { label: 'Team', value: details.team },
    { label: 'My Role', value: details.role },
    { label: 'Tools', value: (details.technologies ?? project.tags).join(', ') },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  const journeyFlows = [
    { title: 'Recruiter flow', steps: details.recruiterFlow },
    { title: 'Candidate flow', steps: details.candidateFlow },
    { title: 'Product flow', steps: details.workflow },
  ].filter((flow): flow is NamedFlow => Boolean(flow.steps?.length));

  const contributions = details.contributions ?? [project.contribution];
  const visuals = details.visuals ?? [];

  const dynamicSections: DynamicSection[] = [];

  if (details.problem) {
    dynamicSections.push({
      id: 'the-problem',
      navLabel: 'The Problem',
      title: 'The Problem',
      content: <Note>{details.problem}</Note>,
    });
  }

  if (details.users || details.existingProcess) {
    dynamicSections.push({
      id: 'understanding-the-users',
      navLabel: 'Users & Context',
      title: 'Understanding the Users',
      content: (
        <>
          {details.users ? <Note>{details.users}</Note> : null}
          {details.existingProcess ? <Note>{details.existingProcess}</Note> : null}
        </>
      ),
    });
  }

  if (details.solution || journeyFlows.length || details.informationArchitecture?.length) {
    dynamicSections.push({
      id: 'mapping-the-experience',
      navLabel: 'Solution & Flow',
      title: 'Solution & Product Flow',
      content: (
        <>
          {details.solution ? <Note>{details.solution}</Note> : null}
          {journeyFlows.map((flow) => (
            <FlowSteps key={flow.title} title={flow.title} steps={flow.steps} />
          ))}
          {details.informationArchitecture?.length ? (
            <div className="case-note bg-[#fffaf1] p-5 md:p-6">
              <p className="font-hand text-lg !text-[#8a5e4b]">screens &amp; destinations</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Screens and destinations">
                {details.informationArchitecture.map((item) => (
                  <li key={item} className="border border-[#d7cabc] bg-[#f3ece2] px-3 py-2 text-sm text-[#34312f]">{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </>
      ),
    });
  }

  if (details.features?.length) {
    dynamicSections.push({
      id: 'key-features',
      navLabel: 'Key Features',
      title: 'Key Features',
      content: <BulletList items={details.features} label="Key features" />,
    });
  }

  if (details.designDecisions?.length || visuals.length) {
    dynamicSections.push({
      id: 'design-decisions',
      navLabel: 'Design Decisions',
      title: 'Design Decisions & Visuals',
      content: (
        <>
          {details.designDecisions?.length ? <BulletList items={details.designDecisions} label="Design decisions" /> : null}
          {visuals.length ? (
            <ul className="grid gap-5 md:grid-cols-2">
              {visuals.map((visual) => (
                <li key={visual.src}>
                  <figure className="paper-edge bg-[#fffaf1] p-3">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#f0e7db]">
                      <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-2" />
                    </div>
                    <figcaption className="mt-3 font-hand text-lg text-[#625c55]">{visual.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ) : null}
        </>
      ),
    });
  }

  dynamicSections.push({
    id: 'my-contribution',
    navLabel: 'Contribution',
    title: 'My Contribution',
    content: (
      <>
        <BulletList items={contributions} label="My contributions" />
        <div className="case-note max-w-3xl bg-[#fffaf1] p-5 md:p-6">
          <p className="font-hand text-lg !text-[#8a5e4b]">tools &amp; technologies</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {(details.technologies ?? project.tags).map((tool) => (
              <li className="case-tag" key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </>
    ),
  });

  if (details.learnings || details.reflection || project.futureScope) {
    dynamicSections.push({
      id: 'reflection',
      navLabel: 'Reflection',
      title: 'Reflection & Next Steps',
      content: (
        <>
          {details.learnings ? <Note>{details.learnings}</Note> : null}
          {details.reflection ? <Note>{details.reflection}</Note> : null}
          {project.futureScope ? (
            <div className="case-note max-w-3xl border-l-2 border-[#b77c64] bg-[#f3ece2] px-5 py-5">
              <p className="font-hand text-xl !text-[#8a5e4b]">looking ahead</p>
              <p className="mt-2 text-sm leading-relaxed text-[#4a4239] md:text-base">{project.futureScope}</p>
            </div>
          ) : null}
        </>
      ),
    });
  }

  const formatNum = (num: number) => String(num).padStart(2, '0');

  return (
    <main className="case-file grid-paper min-h-svh px-5 py-10 md:px-8 md:py-16">
      <article className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/#work" className="font-hand text-xl text-[#e6c7a8] transition-colors hover:text-[#E9D18E]">
            ← Back to Work
          </Link>
          <ThemeToggle />
        </div>

        <header className="mt-10 flex flex-col gap-10">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(280px,.95fr)] md:items-center">
            <div>
              <p className="font-hand text-lg !text-[#D9B7A5]">case file {project.number} · {project.category}</p>
              <h1 className="mt-3 font-serif-display text-4xl leading-tight text-[#f5efe5] md:text-6xl">{project.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#d5cec5]">{project.description}</p>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-[#e6c7a8] pb-1 text-sm text-[#e6c7a8] hover:text-[#E9D18E]"
                >
                  {project.linkLabel ?? 'Open project'} <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
            <figure className="relative aspect-[16/10] overflow-hidden border border-[#e2d9ce] bg-[#f0e7db] p-3 shadow-[0_12px_24px_-20px_rgba(39,37,34,.5)]">
              <Image src={project.coverImage} alt={`${project.title} project cover`} fill priority sizes="(max-width: 768px) 100vw, 45vw" className="object-contain p-3" />
            </figure>
          </div>

          <nav aria-label="Case study sections" className="border-y border-white/15 py-4">
            <ul className="flex flex-wrap gap-2">
              <li>
                <a
                  href="#overview"
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-[#221d19] px-3 py-1.5 text-xs tracking-wide text-[#e6c7a8] transition-colors hover:border-[#E9D18E] hover:text-[#E9D18E]"
                >
                  <span className="font-hand text-sm text-[#E9D18E]">01</span>
                  <span>Overview</span>
                </a>
              </li>
              {dynamicSections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex items-center gap-1.5 border border-white/15 bg-[#221d19] px-3 py-1.5 text-xs tracking-wide text-[#e6c7a8] transition-colors hover:border-[#E9D18E] hover:text-[#E9D18E]"
                  >
                    <span className="font-hand text-sm text-[#E9D18E]">{formatNum(idx + 2)}</span>
                    <span>{section.navLabel}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {overview.length ? (
            <section id="overview" aria-labelledby="overview-heading" className="pt-2">
              <p className="font-hand text-2xl !text-[#E9D18E]">01</p>
              <h2 id="overview-heading" className="mt-2 font-serif-display text-3xl leading-tight text-[#f5efe5] md:text-4xl">
                Project Overview
              </h2>
              <dl className="mt-8 grid gap-x-8 gap-y-5 border-y border-white/15 py-7 sm:grid-cols-2 lg:grid-cols-3">
                {overview.map((item) => (
                  <div key={item.label}>
                    <dt className="font-hand text-lg text-[#D9B7A5]">{item.label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#f5efe5]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}
        </header>

        {dynamicSections.map((section, idx) => (
          <CaseSection key={section.id} id={section.id} number={formatNum(idx + 2)} title={section.title}>
            {section.content}
          </CaseSection>
        ))}

        <nav className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-8" aria-label="Navigate project case studies">
          <div className="flex flex-col justify-between gap-4 border border-white/15 bg-[#221d19] p-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="font-hand text-lg !text-[#D9B7A5]">next project · {next.number}</p>
              <p className="mt-1 font-serif-display text-2xl !text-[#f5efe5]">{next.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#d5cec5]">{next.description}</p>
            </div>
            <Link
              href={`/projects/${next.slug}`}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#f5efe5]"
            >
              Explore Case Study →
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href={`/projects/${previous.slug}`} className="font-hand text-lg text-[#e6c7a8] hover:text-[#E9D18E]">
              ← Previous: {previous.title}
            </Link>
            <Link href="/work" className="font-hand text-lg text-[#e6c7a8] hover:text-[#E9D18E]">
              Back to Work
            </Link>
          </div>
        </nav>
      </article>
    </main>
  );
}

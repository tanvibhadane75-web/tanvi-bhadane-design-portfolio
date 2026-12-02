import Image from 'next/image';
import Link from 'next/link';
import { projects, type Project } from '@/lib/content';

type CaseStudyPageProps = { project: Project };

type NamedFlow = { title: string; steps: string[] };

function CaseHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <>
      <p className="font-hand text-lg text-[#D9B7A5]">{eyebrow}</p>
      <h2 className="mt-2 font-serif-display text-2xl text-[#f5efe5]">{title}</h2>
    </>
  );
}

function CaseSection({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <CaseHeading eyebrow={eyebrow} title={title} />
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <div className="case-note bg-[#fffaf1] p-5 leading-relaxed text-[#625c55] md:p-6">{children}</div>;
}

function BulletList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="case-note flex flex-col gap-3 bg-[#fffaf1] p-5 md:p-6" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#625c55]">
          <span aria-hidden="true" className="mt-1 font-hand text-lg text-[#9c604e]">✳</span>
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
    { label: 'Project type', value: details.projectType },
    { label: 'Duration', value: details.duration },
    { label: 'My role', value: details.role },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  const journeyFlows = [
    { title: 'Recruiter flow', steps: details.recruiterFlow },
    { title: 'Candidate flow', steps: details.candidateFlow },
    { title: 'Product flow', steps: details.workflow },
  ].filter((flow): flow is NamedFlow => Boolean(flow.steps?.length));

  const contributions = details.contributions ?? [project.contribution];
  const visuals = details.visuals ?? [];

  return (
    <main className="case-file grid-paper min-h-svh px-5 py-10 md:px-8 md:py-16">
      <article className="mx-auto max-w-5xl">
        <Link href="/#projects" className="font-hand text-xl text-[#e6c7a8] transition-colors hover:text-[#E9D18E]">← Back to Projects</Link>

        <header className="mt-9 grid gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(280px,.95fr)] md:items-center">
          <div>
            <p className="font-hand text-lg text-[#D9B7A5]">case file {project.number}</p>
            <h1 className="mt-3 font-serif-display text-4xl leading-tight text-[#f5efe5] md:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#d5cec5]">{project.description}</p>
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-[#e6c7a8] pb-1 text-sm text-[#e6c7a8] hover:text-[#E9D18E]">
                {project.linkLabel ?? 'Open project'} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden border border-[#e2d9ce] bg-[#f0e7db] p-3 shadow-[0_12px_24px_-20px_rgba(39,37,34,.5)]">
            <Image src={project.coverImage} alt={`${project.title} project cover`} fill priority sizes="(max-width: 768px) 100vw, 40vw" className="object-contain p-3" />
          </figure>
        </header>

        {overview.length ? (
          <section className="mt-10 border-y border-white/15 py-7" aria-label="Project overview">
            <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {overview.map((item) => (
                <div key={item.label} className="case-note bg-[#fffaf1] p-4">
                  <dt className="font-hand text-base text-[#8a5e4b]">{item.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#34312f]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {details.problem ? (
          <CaseSection eyebrow="the problem" title="What needed attention?">
            <Note>{details.problem}</Note>
          </CaseSection>
        ) : null}

        {details.users ? (
          <CaseSection eyebrow="who it is for" title="The people behind the flow">
            <Note>{details.users}</Note>
          </CaseSection>
        ) : null}

        {details.existingProcess ? (
          <CaseSection eyebrow="what happens today" title="The current process">
            <Note>{details.existingProcess}</Note>
          </CaseSection>
        ) : null}

        {details.solution ? (
          <CaseSection eyebrow="the idea" title="What I explored">
            <Note>{details.solution}</Note>
          </CaseSection>
        ) : null}

        {journeyFlows.length ? (
          <CaseSection eyebrow="the journey" title="How the product flows">
            <div className="grid gap-4">
              {journeyFlows.map((flow) => <FlowSteps key={flow.title} title={flow.title} steps={flow.steps} />)}
            </div>
          </CaseSection>
        ) : null}

        <section className="mt-10 grid gap-8 md:grid-cols-2">
          {details.features?.length ? (
            <div>
              <CaseHeading eyebrow="key features" title="What it can do" />
              <div className="mt-4"><BulletList items={details.features} label="Key features" /></div>
            </div>
          ) : null}
          <div>
            <CaseHeading eyebrow="my contribution" title="The part I worked on" />
            <div className="mt-4"><BulletList items={contributions} label="My contributions" /></div>
          </div>
        </section>

        {details.informationArchitecture?.length ? (
          <CaseSection eyebrow="how the pieces connect" title="Screens and destinations">
            <ul className="case-note flex flex-wrap gap-2 bg-[#fffaf1] p-5 md:p-7" aria-label="Screens and destinations">
              {details.informationArchitecture.map((item) => (
                <li key={item} className="border border-[#d7cabc] bg-[#f3ece2] px-3 py-2 text-sm text-[#34312f]">{item}</li>
              ))}
            </ul>
          </CaseSection>
        ) : null}

        {visuals.length ? (
          <CaseSection eyebrow="sketches and screens" title="Wireframes and final screens">
            <ul className="grid gap-5 md:grid-cols-2">
              {visuals.map((visual) => (
                <li key={visual.src}>
                  <figure className="paper-edge bg-[#fffaf1] p-3">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#f0e7db]">
                      <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-2" />
                    </div>
                    <figcaption className="mt-3 font-hand text-lg text-[#625c55]">{visual.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </CaseSection>
        ) : null}

        {details.designDecisions?.length ? (
          <CaseSection eyebrow="design decisions" title="Choices along the way">
            <BulletList items={details.designDecisions} label="Design decisions" />
          </CaseSection>
        ) : null}

        <CaseSection eyebrow="tools" title="Tools used across the project">
          <div className="case-note bg-[#fffaf1] p-5 md:p-6">
            <p className="text-sm leading-relaxed text-[#625c55]">These tools were used across the wider project, not only in my own part of the work.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {(details.technologies ?? project.tags).map((tool) => <li className="case-tag" key={tool}>{tool}</li>)}
            </ul>
          </div>
        </CaseSection>

        {details.learnings ? (
          <CaseSection eyebrow="what I learned" title="Lessons from the work">
            <Note>{details.learnings}</Note>
          </CaseSection>
        ) : null}

        {details.reflection ? (
          <CaseSection eyebrow="looking back" title="A final thought">
            <Note>{details.reflection}</Note>
          </CaseSection>
        ) : null}

        {project.futureScope ? (
          <section className="case-note mt-10 border-l-2 border-[#b77c64] bg-[#f3ece2] px-5 py-5" aria-labelledby="future-scope-title">
            <p className="font-hand text-xl text-[#8a5e4b]">looking ahead</p>
            <h2 id="future-scope-title" className="mt-1 font-serif-display text-xl text-[#34312f]">Possible next steps</h2>
            <p className="mt-2 leading-relaxed text-[#625c55]">{project.futureScope}</p>
          </section>
        ) : null}

        <nav className="mt-12 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-3" aria-label="Navigate project case studies">
          <Link href={`/projects/${previous.slug}`} className="font-hand text-lg text-[#e6c7a8] hover:text-[#E9D18E]">← Previous: {previous.title}</Link>
          <Link href="/#projects" className="font-hand text-lg text-[#e6c7a8] hover:text-[#E9D18E] sm:text-center">Back to Projects</Link>
          <Link href={`/projects/${next.slug}`} className="font-hand text-lg text-[#e6c7a8] hover:text-[#E9D18E] sm:text-right">Next: {next.title} →</Link>
        </nav>
      </article>
    </main>
  );
}

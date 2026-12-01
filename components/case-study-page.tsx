import Image from 'next/image';
import Link from 'next/link';
import { projects, type Project } from '@/lib/content';

type CaseStudyPageProps = { project: Project };

const visualPrompts = [
  { title: 'Wireframes & early ideas', note: 'Add a photo of your sketches or low-fidelity wireframes.' },
  { title: 'Final interface screens', note: 'Replace this panel with actual screens from your project.' },
  { title: 'Design details', note: 'Add an annotated screen, colour palette or typography notes.' },
];

function EditableNote({ title, prompt }: { title: string; prompt: string }) {
  return (
    <div className="case-editable-note border border-dashed border-[#b9a995] bg-[#f8f3ea] p-5">
      <p className="font-hand text-lg text-[#8a5e4b]">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-[#766c62]">{prompt}</p>
    </div>
  );
}

function FlowDiagram({ title, steps }: { title: string; steps?: string[] }) {
  return (
    <div className="case-note border border-[#e2d9ce] bg-[#fffaf1] p-5 md:p-7">
      <h3 className="font-serif-display text-xl text-[#34312f]">{title}</h3>
      {steps?.length ? (
        <ol className="mt-5 flex flex-wrap items-center gap-2" aria-label={title}>
          {steps.map((step, index) => (
            <li key={`${step}-${index}`} className="flex items-center gap-2">
              <span className="inline-flex min-h-10 items-center border border-[#d7cabc] bg-[#f3ece2] px-3 py-2 text-sm text-[#34312f]">{step}</span>
              {index < steps.length - 1 ? <span aria-hidden="true" className="font-hand text-xl text-[#9c604e]">→</span> : null}
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-3 text-sm leading-relaxed text-[#766c62]">Add the steps from your own flow here. The diagram will grow with your project notes.</p>
      )}
    </div>
  );
}

function DetailList({ title, items, prompt }: { title: string; items?: string[]; prompt: string }) {
  return (
    <section className="case-note border border-[#e2d9ce] bg-[#fffaf1] p-5 md:p-7" aria-label={title}>
      <h3 className="font-serif-display text-xl text-[#34312f]">{title}</h3>
      {items?.length ? (
        <ul className="mt-4 flex flex-col gap-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#625c55]">
              <span aria-hidden="true" className="mt-1 font-hand text-lg text-[#9c604e]">✳</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm leading-relaxed text-[#766c62]">{prompt}</p>
      )}
    </section>
  );
}

export function CaseStudyPage({ project }: CaseStudyPageProps) {
  const details = project.caseStudy;
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const hasSeparateFlows = Boolean(details.recruiterFlow?.length || details.candidateFlow?.length);

  return (
    <main className="case-file grid-paper min-h-svh px-5 py-10 md:px-8 md:py-16">
      <article className="mx-auto max-w-5xl">
        <Link href="/#projects" className="font-hand text-xl text-[#e6c7a8] transition-colors hover:text-[#E9D18E]">← Back to Projects</Link>

        <header className="mt-9 grid gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(280px,.95fr)] md:items-center">
          <div>
            <p className="font-hand text-lg text-[#D9B7A5]">case file {project.number} · selected project</p>
            <h1 className="mt-3 font-serif-display text-4xl leading-tight text-[#34312f] md:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#625c55]">{project.description}</p>
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-[#e6c7a8] pb-1 text-sm text-[#e6c7a8] hover:text-[#E9D18E]">
                {project.linkLabel ?? 'Open project'} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden border border-[#e2d9ce] bg-[#f0e7db] p-3 shadow-[0_12px_24px_-20px_rgba(39,37,34,.5)]">
            <Image src={project.coverImage} alt={`${project.title} project cover`} fill priority sizes="(max-width: 768px) 100vw, 40vw" className="object-contain p-3" />
            <figcaption className="sr-only">Project cover artwork from the portfolio.</figcaption>
          </figure>
        </header>

        <section className="mt-10 border-y border-white/15 py-7" aria-labelledby="case-overview-title">
          <p className="font-hand text-lg text-[#D9B7A5]">01 — project overview</p>
          <h2 id="case-overview-title" className="mt-2 font-serif-display text-2xl text-[#f5efe5]">A quick look at the project</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Meta label="Project type" value={details.projectType} prompt="Add the project type." />
            <Meta label="Duration" value={details.duration} prompt="Add the project duration." />
            <Meta label="My role" value={details.role} prompt="Add your role and responsibilities." />
            <Meta label="Project focus" value={project.tags.slice(0, 2).join(' · ')} />
          </div>
          <p className="mt-5 max-w-3xl leading-relaxed text-[#d5cec5]">{project.description}</p>
        </section>

        <section className="mt-9 grid gap-5 md:grid-cols-2" aria-label="Problem and people">
          <div>
            <p className="font-hand text-lg text-[#D9B7A5]">02 — the problem</p>
            <h2 className="mt-2 font-serif-display text-2xl text-[#f5efe5]">What needed attention?</h2>
            {details.problem ? <p className="case-note mt-4 bg-[#fffaf1] p-5 leading-relaxed text-[#625c55]">{details.problem}</p> : <EditableNote title="Problem to describe" prompt="Add the real problem this project set out to address. Keep this in your own words." />}
          </div>
          <div>
            <p className="font-hand text-lg text-[#D9B7A5]">03 — understanding the users</p>
            <h2 className="mt-2 font-serif-display text-2xl text-[#f5efe5]">Who is it for?</h2>
            {details.users ? <p className="case-note mt-4 bg-[#fffaf1] p-5 leading-relaxed text-[#625c55]">{details.users}</p> : <EditableNote title="People & needs" prompt="Add who uses this product and what they need. Include research only if you actually did it." />}
          </div>
        </section>

        <section className="mt-9" aria-labelledby="existing-process-title">
          <p className="font-hand text-lg text-[#D9B7A5]">04 — the existing process</p>
          <h2 id="existing-process-title" className="mt-2 font-serif-display text-2xl text-[#f5efe5]">What happens today?</h2>
          {details.existingProcess ? <p className="case-note mt-4 bg-[#fffaf1] p-5 leading-relaxed text-[#625c55]">{details.existingProcess}</p> : <EditableNote title="Process notes" prompt="Add the current steps and any difficulties you observed. Leave out assumptions or unverified findings." />}
        </section>

        <section className="mt-9" aria-labelledby="solution-title">
          <p className="font-hand text-lg text-[#D9B7A5]">05 — proposed solution</p>
          <h2 id="solution-title" className="mt-2 font-serif-display text-2xl text-[#f5efe5]">The idea behind the product</h2>
          {details.solution ? <p className="case-note mt-4 bg-[#fffaf1] p-5 leading-relaxed text-[#625c55]">{details.solution}</p> : <EditableNote title="Solution summary" prompt="Describe the solution you proposed and the way it responds to the problem." />}
        </section>

        <section className="mt-9" aria-labelledby="workflow-title">
          <p className="font-hand text-lg text-[#D9B7A5]">06 — product workflow</p>
          <h2 id="workflow-title" className="mt-2 font-serif-display text-2xl text-[#f5efe5]">A journey through the product</h2>
          <div className="mt-4 grid gap-4">
            {hasSeparateFlows ? (
              <>
                <FlowDiagram title="Recruiter flow" steps={details.recruiterFlow} />
                <FlowDiagram title="Candidate flow" steps={details.candidateFlow} />
              </>
            ) : <FlowDiagram title="Product flow" steps={details.workflow} />}
          </div>
        </section>

        <section className="mt-9 grid gap-4 md:grid-cols-2" aria-label="Features and personal contribution">
          <div>
            <p className="font-hand text-lg text-[#D9B7A5]">07 — key features</p>
            <h2 className="mt-2 font-serif-display text-2xl text-[#f5efe5]">What it can do</h2>
            <div className="mt-4"><DetailList title="Feature notes" items={details.features} prompt="Add the features that are part of this project." /></div>
          </div>
          <div>
            <p className="font-hand text-lg text-[#D9B7A5]">08 — my role & contributions</p>
            <h2 className="mt-2 font-serif-display text-2xl text-[#f5efe5]">The part I worked on</h2>
            <div className="mt-4"><DetailList title="My contribution" items={details.contributions ?? [project.contribution]} prompt="Add only the tasks you personally completed. Separate team work from your own." /></div>
          </div>
        </section>

        <section className="mt-9" aria-labelledby="structure-title">
          <p className="font-hand text-lg text-[#D9B7A5]">09 — information architecture & user flow</p>
          <h2 id="structure-title" className="mt-2 font-serif-display text-2xl text-[#f5efe5]">How the pieces connect</h2>
          {details.informationArchitecture?.length ? (
            <div className="case-note mt-4 bg-[#fffaf1] p-5 md:p-7">
              <p className="font-hand text-lg text-[#8a5e4b]">Screens &amp; destinations</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Information architecture screens">
                {details.informationArchitecture.map((item) => <li key={item} className="border border-[#d7cabc] bg-[#f3ece2] px-3 py-2 text-sm text-[#34312f]">{item}</li>)}
              </ul>
            </div>
          ) : <div className="mt-4"><EditableNote title="Map the screens and journeys" prompt="Add an information architecture or user-flow diagram here when you are ready." /></div>}
        </section>

        <section className="mt-9" aria-labelledby="visuals-title">
          <p className="font-hand text-lg text-[#D9B7A5]">10–12 — sketches, screens & design details</p>
          <h2 id="visuals-title" className="mt-2 font-serif-display text-2xl text-[#f5efe5]">A visual place for the work</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#d5cec5]">These paper frames are replaceable placeholders, not product screenshots. Add your own Figma exports or project images in the gallery below.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {visualPrompts.map((item, index) => (
              <div key={item.title} className={`case-visual-placeholder paper-edge flex min-h-56 flex-col justify-between bg-[#fffaf1] p-5 ${index % 2 ? 'rotate-1' : '-rotate-1'}`}>
                <span className="font-hand text-xl text-[#8a5e4b]">{item.title}</span>
                <div className="my-5 flex min-h-24 items-center justify-center border border-dashed border-[#b9a995] px-4 text-center text-sm text-[#766c62]">Add actual project artwork here</div>
                <p className="text-xs leading-relaxed text-[#766c62]">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-9 grid gap-4 md:grid-cols-2" aria-label="Design and technology notes">
          <div>
            <p className="font-hand text-lg text-[#D9B7A5]">13 — design decisions</p>
            <h2 className="mt-2 font-serif-display text-2xl text-[#f5efe5]">Choices along the way</h2>
            <div className="mt-4"><DetailList title="Design notes" items={details.designDecisions} prompt="Add your real choices about layout, colour, type and navigation, with a short reason for each." /></div>
          </div>
          <div>
            <p className="font-hand text-lg text-[#D9B7A5]">14 — technical implementation</p>
            <h2 className="mt-2 font-serif-display text-2xl text-[#f5efe5]">Tools used across the project</h2>
            <div className="case-note mt-4 bg-[#fffaf1] p-5">
              <p className="text-sm leading-relaxed text-[#625c55]">These are technologies used by the overall project. They are not a claim that I personally built every part.</p>
              <ul className="mt-4 flex flex-wrap gap-2">{(details.technologies ?? project.tags).map((tool) => <li className="case-tag" key={tool}>{tool}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="mt-9 grid gap-4 md:grid-cols-2" aria-label="Learning and reflection">
          <div>
            <p className="font-hand text-lg text-[#D9B7A5]">15 — challenges & learnings</p>
            <h2 className="mt-2 font-serif-display text-2xl text-[#f5efe5]">What I learned</h2>
            {details.learnings ? <p className="case-note mt-4 bg-[#fffaf1] p-5 leading-relaxed text-[#625c55]">{details.learnings}</p> : <EditableNote title="Learning notes" prompt="Add a challenge you faced and what you learned from it. No results or testing claims are assumed here." />}
          </div>
          <div>
            <p className="font-hand text-lg text-[#D9B7A5]">a final note</p>
            <h2 className="mt-2 font-serif-display text-2xl text-[#f5efe5]">Looking back</h2>
            {details.reflection ? <p className="case-note mt-4 bg-[#fffaf1] p-5 leading-relaxed text-[#625c55]">{details.reflection}</p> : <EditableNote title="Personal reflection" prompt="Add a short, honest reflection about the project and what you might explore next." />}
          </div>
        </section>

        {project.futureScope ? (
          <section className="case-note mt-9 border-l-2 border-[#b77c64] bg-[#f3ece2] px-5 py-5" aria-labelledby="future-scope-title">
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

function Meta({ label, value, prompt }: { label: string; value?: string; prompt?: string }) {
  return (
    <div className="case-note min-h-24 bg-[#fffaf1] p-4">
      <p className="font-hand text-base text-[#8a5e4b]">{label}</p>
      <p className="mt-1 text-sm leading-relaxed text-[#34312f]">{value || <span className="text-[#8a8580]">{prompt}</span>}</p>
    </div>
  );
}

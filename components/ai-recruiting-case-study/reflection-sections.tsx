import { BulletList, CaseSection } from './primitives';

const FIGMA_URL =
  'https://www.figma.com/design/f3pi50eQqTZOh8tTbgMli8/AI-Recruiter-Voice-Agent-%E2%80%93-UI-UX-design?node-id=0-1&t=NsMUFLEnm7clTyXk-1';

const myContributions = [
  'Secondary research on how first-round hiring and voice screening work',
  'Recruiter and candidate user flows and early paper sketches',
  'Low-fidelity digital wireframes',
  'Visual design system (colour palette, Inter typography, buttons, and reusable cards)',
  'Retrospective high-fidelity UI redesign of all 7 desktop screens in Figma',
  'Frontend UI development in Next.js, React, and TypeScript (teammates built Supabase, PostgreSQL, and VAPI AI voice integration)',
];

const myReflections = [
  {
    label: 'What I learned',
    text: 'Recruiters and candidates need completely different layouts. Recruiters need tables, filters, and structured feedback to review candidates quickly, while candidates need a quiet screen showing one question at a time without extra menus.',
  },
  {
    label: 'What I would improve next',
    text: 'If I continued this project, I would add clearer mic-test steps, a recording permission notice before starting, and an easy way for candidates to see AI feedback limitations before trusting scores.',
  },
  {
    label: 'How user feedback would help',
    text: 'I have not tested these screens with real recruiters or job applicants yet. Running simple usability tests would show whether people understand when to speak, how comfortable the question speed feels, and whether the feedback screen is easy to scan.',
  },
];

export function ContributionAndReflectionSection() {
  return (
    <CaseSection id="contribution-and-reflection" number="07" title="My Contribution &amp; Reflection">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <h3 className="font-serif-display text-2xl text-[#f5efe5]">My Contribution</h3>
          <BulletList items={myContributions} />
          <div className="border border-white/15 bg-[#221d19] p-5 text-sm leading-relaxed text-[#d5cec5]">
            <p className="font-hand text-lg text-[#E9D18E]">Note on the Figma redesign</p>
            <p className="mt-1">
              The seven high-fidelity Figma screens in Section 06 are my retrospective redesign made
              after college to improve visual clarity. They are not screenshots of the original
              implemented app built by our team.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-6">
          <h3 className="font-serif-display text-2xl text-[#f5efe5]">My Reflection</h3>
          <div className="flex flex-col gap-4">
            {myReflections.map((item) => (
              <div key={item.label} className="border border-white/15 bg-[#221d19] p-5">
                <p className="font-hand text-lg text-[#D9B7A5]">{item.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#d5cec5]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-2">
        <a
          href={FIGMA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5]"
        >
          View Figma Design <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </CaseSection>
  );
}

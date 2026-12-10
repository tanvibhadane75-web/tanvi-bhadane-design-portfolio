import { BulletList, CaseSection, CaseSubsection, Lead, Paragraph } from './primitives';

const individualContributions = [
  'Desk research and product exploration across first-round recruiter screening and candidate voice workflows.',
  'System entry flow, separate recruiter and candidate user flows, paper sketches, and low-fidelity digital wireframes.',
  'Visual design system (typography scale, status tokens, reusable UI components) and all 7 retrospective 1440px Figma screens.',
  'Frontend UI implementation in Next.js, React, and TypeScript, working alongside teammates to connect screens during development.',
];

const teamDistinction = [
  'My design & development contribution (UI/UX Designer & Researcher | Product Development): Figma (wireframes, design system, 1440px UI redesign), system and user flows, desk research, and frontend UI implementation in Next.js, React, and TypeScript.',
  'Overall project technology (handled by teammates): Backend APIs, Supabase and PostgreSQL database setup, and integrating the VAPI AI voice-agent pipeline.',
  'Shared team collaboration: Aligning user flows, interview states, prompt/feedback structure, and frontend integration across the four-member team.',
];

const learnings = [
  'Separating dual-sided products at the flow stage avoids rework later. Removing the recruiter sidebar from candidate views kept live voice sessions focused and clean.',
  'Low-fidelity sketches and wireframes helped me spot crowded setup fields (Create Interview) and generic feedback boxes (Interview Details) early before moving into high-fidelity UI.',
  'Voice-driven screens need clear visual cues. Pairing written question cards with AI Speaking and Candidate Answering labels removes guesswork during audio turns.',
  'Defining status colors, contrast tokens, and reusable components upfront helps data-heavy tables and simple candidate screens feel like one product.',
];

export function RoleSection() {
  return (
    <CaseSection id="my-contribution" number="11" title="My Contribution">
      <Lead>
        My role on this four-member college project was UI/UX Designer &amp; Researcher | Product Development. I worked on user experience, desk research, the design system, and frontend UI, while my teammates built the backend and AI voice infrastructure.
      </Lead>

      <CaseSubsection title="What I personally handled">
        <BulletList items={individualContributions} />
      </CaseSubsection>

      <CaseSubsection title="Individual vs. collaborative team scope">
        <BulletList items={teamDistinction} />
      </CaseSubsection>

      <Paragraph>
        Looking back at both the college build and the retrospective Figma redesign gave me four practical takeaways I would carry into user testing next.
      </Paragraph>
    </CaseSection>
  );
}

export function LearningSection() {
  return (
    <CaseSection id="reflection" number="12" title="Reflection">
      <CaseSubsection title="What I learned">
        <BulletList items={learnings} />
      </CaseSubsection>
      <CaseSubsection title="What I would validate and improve next">
        <Paragraph>
          Because discovery relied on desk research and product exploration rather than moderated testing, the natural next step would be running usability sessions with real recruiters and candidates. Watching people go through the pre-call mic check, live turn-taking bar, and feedback summary would show where any confusion remains so the screens can be refined from real feedback.
        </Paragraph>
      </CaseSubsection>
      <p className="font-serif-display text-2xl text-[#f5efe5]">Designing this taught me how much clarity depends on small layout choices.</p>
      <div className="pt-2">
        <a
          href="https://www.figma.com/design/f3pi50eQqTZOh8tTbgMli8/AI-Recruiter-Voice-Agent-%E2%80%93-UI-UX-design?node-id=0-1&t=NsMUFLEnm7clTyXk-1"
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

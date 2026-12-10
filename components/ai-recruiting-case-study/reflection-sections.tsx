import { BulletList, CaseSection, CaseSubsection, Lead, Paragraph } from './primitives';

const individualContributions = [
  'Secondary research and product exploration across first-round recruiter screening and candidate voice workflows.',
  'System entry flow, separate recruiter and candidate user flows, paper sketches, and low-fidelity digital wireframes.',
  'Visual design system (typography scale, semantic status tokens, reusable UI components) and all 7 retrospective 1440px Figma screens.',
  'Frontend UI implementation in Next.js, React, and TypeScript, collaborating with teammates to connect screens cleanly during development.',
];

const teamDistinction = [
  'My design & development contribution (UI/UX Designer & Researcher | Product Development): Figma (wireframes, design system, 1440px UI redesign), system and user flows, secondary research, and frontend interface implementation in Next.js, React, and TypeScript.',
  'Overall project technology (handled by teammates): Backend APIs, Supabase and PostgreSQL database setup, and integrating the VAPI AI voice-agent pipeline.',
  'Shared team collaboration: Aligning user flows, interview state transitions, prompt/feedback structure, and frontend integration across the four-member team.',
];

const learnings = [
  'Separating dual-sided products at the flow stage prevents structural rework later — removing the recruiter sidebar from candidate views kept live voice sessions focused and uncluttered.',
  'Low-fidelity sketches and wireframes surfaced crowded setup options (Create Interview) and generic feedback layouts (Interview Details) early before locking anything into high-fidelity UI.',
  'Voice-driven screens require explicit visual state cues: pairing written prompt cards with AI Speaking / Candidate Answering toggles reduces ambiguity during audio turns.',
  'Defining semantic status colors, contrast tokens, and consistent component patterns upfront keeps data-dense tables and calm candidate screens part of one cohesive product.',
];

export function RoleSection() {
  return (
    <CaseSection id="my-contribution" number="08" title="My Contribution">
      <Lead>
        My role on this four-member academic project was UI/UX Designer &amp; Researcher | Product Development — owning the user experience, research, design system, and frontend UI while teammates built the backend and AI voice infrastructure.
      </Lead>

      <CaseSubsection title="What I personally handled">
        <BulletList items={individualContributions} />
      </CaseSubsection>

      <CaseSubsection title="Individual vs. collaborative team scope">
        <BulletList items={teamDistinction} />
      </CaseSubsection>

      <Paragraph>
        Stepping back from both the college build and the retrospective Figma redesign surfaced four practical lessons I would carry directly into future user testing.
      </Paragraph>
    </CaseSection>
  );
}

export function LearningSection() {
  return (
    <CaseSection id="reflection" number="09" title="Reflection">
      <CaseSubsection title="What I learned">
        <BulletList items={learnings} />
      </CaseSubsection>
      <CaseSubsection title="What I would validate &amp; improve next">
        <Paragraph>
          Because project discovery relied on secondary research and workflow exploration rather than moderated testing, the highest-value next step would be running usability sessions with real recruiters and candidates — testing whether the pre-call microphone check, live turn-taking dock, and structured feedback summaries support real interviews without confusion or hesitation, and iterating directly on their feedback.
        </Paragraph>
      </CaseSubsection>
      <p className="font-serif-display text-2xl text-[#f5efe5]">Designing with purpose, one screen at a time.</p>
    </CaseSection>
  );
}

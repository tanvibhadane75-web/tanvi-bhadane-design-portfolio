import { BulletList, CaseSection, CaseSubsection, Paragraph } from './primitives';

const originalContributions = [
  'Conducted secondary research to frame early-stage candidate screening challenges.',
  'Mapped the overall system flow alongside separate recruiter and candidate user flows.',
  'Planned screen structure, content hierarchy, and navigation across both journeys.',
  'Created hand-drawn sketches and low-fidelity wireframes to explore desktop layouts.',
  'Contributed to frontend development while teammates built the backend and AI voice pipeline.',
];

const retrospectiveContributions = [
  'Revisited the academic project as a retrospective UI/UX redesign in Figma for this portfolio.',
  'Defined the visual direction, reusable component library, and typography/color tokens.',
  'Designed all seven high-fidelity desktop screens covering recruiter management and candidate voice interviews.',
  'Articulated screen-by-screen UX rationale focused on clarity, scannability, and voice turn-taking.',
];

const learnings = [
  'Start with secondary research and problem framing before planning any screens.',
  'Design around distinct user mindsets — recruiters need scannable oversight, while candidates need calm, linear guidance.',
  'Map end-to-end user journeys before committing to individual interface layouts.',
  'Iterate through rough paper sketches and low-fidelity wireframes to catch structural issues early.',
  'Use reusable Figma components and clear visual states (such as AI Speaking vs. Candidate Answering) to reduce ambiguity.',
  'Connect frontend implementation awareness with UX structure so designs remain realistic to build.',
];

export function RoleSection() {
  return (
    <CaseSection id="my-contribution" number="08" title="My Contribution">
      <Paragraph>
        AI Recruiter Voice Agent was built by a four-member academic team during Fourth Year, Semester 1. To be transparent about what was shipped during college versus what was refined afterward, my work spans two phases:
      </Paragraph>

      <CaseSubsection title="Original academic team project">
        <Paragraph>
          During the team project, my primary contributions centered on frontend development, user flows, and screen planning:
        </Paragraph>
        <BulletList items={originalContributions} />
      </CaseSubsection>

      <CaseSubsection title="Retrospective portfolio UI/UX redesign">
        <Paragraph>
          After completing the academic build, I redesigned the desktop interface in Figma to present a stronger, cohesive UX case study:
        </Paragraph>
        <BulletList items={retrospectiveContributions} />
      </CaseSubsection>
    </CaseSection>
  );
}

export function LearningSection() {
  return (
    <CaseSection id="reflection" number="09" title="Reflection">
      <CaseSubsection title="Key learnings">
        <Paragraph>
          Working on both the original team build and the retrospective redesign reinforced that good product design happens well before high-fidelity pixels.
        </Paragraph>
        <BulletList items={learnings} />
      </CaseSubsection>
      <CaseSubsection title="Next steps &amp; validation">
        <Paragraph>
          Because this project relied on secondary research and design exploration rather than live user studies, the natural next step would be running moderated usability sessions with both recruiters and job candidates — especially testing how clearly the voice turn-taking states and AI feedback summaries work in practice — and iterating on real feedback.
        </Paragraph>
        <p className="max-w-3xl text-sm italic leading-relaxed !text-[#e6c7a8]">
          Note: All design decisions here reflect secondary research, flow mapping, and retrospective UI exploration rather than user interviews, formal usability testing, or measured product outcomes.
        </p>
      </CaseSubsection>
      <p className="font-serif-display text-2xl text-[#f5efe5]">Designing with purpose, one screen at a time.</p>
    </CaseSection>
  );
}

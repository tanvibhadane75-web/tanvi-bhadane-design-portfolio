import { BulletList, CaseSection, CaseSubsection, Paragraph } from './primitives';

const individualContributions = [
  'Product understanding and secondary research into first-round screening workflows.',
  'Overall system flow connecting recruiter setup, AI voice screening, and feedback review.',
  'Separate recruiter and candidate user flows designed around each role’s context.',
  'Hand-drawn sketches and digital low-fidelity wireframes to plan desktop structure.',
  'UI/UX design, reusable design system, and retrospective 1440px high-fidelity screens in Figma.',
  'Frontend product development and active collaboration across the four-member team.',
];

const teamDistinction = [
  'My focus: product understanding, user flows, UI/UX design (original + retrospective Figma redesign), and frontend implementation.',
  'Wider team: backend architecture, database integration, and AI/voice-agent pipeline setup.',
];

const learnings = [
  'Start with secondary research and journey mapping before sketching screens.',
  'Keep dual-sided products cleanly separated — recruiters need scannable pipeline tools while candidates need calm, linear guidance.',
  'Use low-fidelity wireframes to catch crowded layouts before investing in visual polish.',
  'Design explicit state feedback (such as mic readiness and AI Speaking vs. Candidate Answering) for voice-driven interfaces.',
];

export function RoleSection() {
  return (
    <CaseSection id="my-contribution" number="08" title="My Contribution">
      <Paragraph>
        AI Recruiter Voice Agent was completed by a four-member academic team during Fourth Year, Semester 1. While backend and AI voice systems were built by teammates, my work covered the user experience, design process, and frontend interface:
      </Paragraph>
      <BulletList items={individualContributions} />

      <CaseSubsection title="Separating team &amp; portfolio scope">
        <BulletList items={teamDistinction} />
      </CaseSubsection>
    </CaseSection>
  );
}

export function LearningSection() {
  return (
    <CaseSection id="reflection" number="09" title="Reflection">
      <CaseSubsection title="What I learned">
        <BulletList items={learnings} />
      </CaseSubsection>
      <CaseSubsection title="What I would improve &amp; explore next">
        <Paragraph>
          Because discovery relied on secondary research and design exploration, the next step would be conducting moderated interviews and usability sessions with real recruiters and candidates — testing how the voice turn-taking cues and AI feedback summaries perform in real screening scenarios, then iterating on their feedback.
        </Paragraph>
        <p className="max-w-3xl text-sm italic leading-relaxed !text-[#e6c7a8]">
          Note: No formal user interviews, usability testing, or measured metrics are claimed in this case study.
        </p>
      </CaseSubsection>
      <p className="font-serif-display text-2xl text-[#f5efe5]">Designing with purpose, one screen at a time.</p>
    </CaseSection>
  );
}

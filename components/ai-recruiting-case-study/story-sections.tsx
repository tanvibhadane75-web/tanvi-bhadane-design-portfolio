import { BulletList, CaseSection, Lead, Paragraph } from './primitives';

const screeningSteps = [
  'Drafting and adapting role-specific screening questions for every opening.',
  'Coordinating initial screening calls across multiple applicants and schedules.',
  'Tracking who has completed, scheduled, or missed their first-round screen.',
  'Reviewing scattered notes and responses before deciding who advances.',
];

const recruiterResponsibilities = [
  'Navigate cleanly across Dashboard, Create Interview, All Interviews, Profile, and Logout.',
  'Create interviews with job details, duration, and focus type, then preview generated questions.',
  'Track scheduled, pending, and completed interviews from a unified management table.',
  'Inspect individual candidate details, structured scores, strengths, areas for improvement, and Q&A highlights.',
];

const candidateResponsibilities = [
  'Review clear preparation instructions and confirm microphone permission before starting.',
  'Follow a calm, distraction-free voice interface with explicit AI speaking and listening turn states.',
  'Track question progress across the session without feeling lost or rushed.',
  'Receive immediate confirmation and clear next-step expectations once the interview finishes.',
];

type ExperienceTone = 'paper' | 'night';

const experienceToneClasses: Record<ExperienceTone, { panel: string; title: string; item: string; marker: string }> = {
  paper: {
    panel: 'case-note bg-[#fffaf1]',
    title: 'text-[#34312f]',
    item: 'text-[#4a4239]',
    marker: 'bg-[#9c604e]',
  },
  night: {
    panel: 'bg-[#221d19] ring-1 ring-[#E9D18E]/25',
    title: 'text-[#f5efe5]',
    item: 'text-[#d5cec5]',
    marker: 'bg-[#E9D18E]',
  },
};

function ExperiencePanel({ tone, title, items }: { tone: ExperienceTone; title: string; items: string[] }) {
  const classes = experienceToneClasses[tone];

  return (
    <div className={`flex flex-col gap-5 p-6 md:p-8 ${classes.panel}`}>
      <h3 className={`font-serif-display text-2xl ${classes.title}`}>{title}</h3>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className={`flex gap-3 text-sm leading-relaxed ${classes.item}`}>
            <span aria-hidden="true" className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${classes.marker}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProblemSection() {
  return (
    <CaseSection id="the-problem" number="02" title="The Problem">
      <Lead>
        Early-stage hiring often bottlenecks at initial candidate screening. When many applicants apply for a single role, repetitive first-round coordination pulls recruiters away from deeper evaluation.
      </Lead>
      <Paragraph>
        Through secondary research into early-stage recruitment workflows and common screening tools, four recurring points of friction stood out:
      </Paragraph>
      <BulletList items={screeningSteps} />
      <Paragraph>
        At the same time, automated screening tools can easily feel cold or disorienting for candidates if voice prompts, turn-taking, and audio readiness are not communicated clearly.
      </Paragraph>
      <p className="max-w-3xl border-t border-white/15 pt-8 font-serif-display text-2xl leading-snug text-[#f5efe5]">
        <strong className="font-semibold text-[#E9D18E]">The design challenge: </strong>
        How might we structure a desktop AI Recruiter Voice Agent experience that reduces first-round coordination overhead for recruiters while keeping the voice interview calm, predictable, and transparent for candidates?
      </p>
    </CaseSection>
  );
}

export function ConceptSection() {
  return (
    <CaseSection id="the-concept" number="03" title="The Concept">
      <Lead>
        AI Recruiter Voice Agent pairs two connected desktop journeys around a single interview link: a structured recruiter workspace and a focused candidate voice room.
      </Lead>
      <Paragraph>
        Rather than treating the candidate experience as an afterthought, I mapped both sides together so that every piece of setup on the recruiter side translates into a clear, low-friction session for the applicant.
      </Paragraph>
      <div className="grid gap-6 md:grid-cols-2">
        <ExperiencePanel tone="paper" title="For recruiters" items={recruiterResponsibilities} />
        <ExperiencePanel tone="night" title="For candidates" items={candidateResponsibilities} />
      </div>
      <Paragraph>
        Separating the recruiter management hub from the candidate&apos;s linear voice room kept each interface focused on what that person needs in the moment, without unnecessary chrome.
      </Paragraph>
      <p className="max-w-3xl text-sm italic leading-relaxed !text-[#e6c7a8]">
        Note: This concept and framing reflect secondary research and design exploration, not formal user interviews, usability testing, or measured hiring outcomes.
      </p>
    </CaseSection>
  );
}

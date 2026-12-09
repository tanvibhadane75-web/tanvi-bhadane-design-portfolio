import { BulletList, CaseSection, CaseSubsection, Lead, Paragraph } from './primitives';

const screeningSteps = [
  'Drafting and adapting role-specific screening questions for every opening.',
  'Coordinating initial screening calls across multiple applicants and schedules.',
  'Tracking who has completed, scheduled, or missed their first-round screen.',
  'Reviewing scattered notes and responses before deciding who advances.',
];

const researchLayers = [
  {
    label: 'Secondary Research Observations',
    text: 'Exploring typical first-round hiring and automated voice workflows showed two clear bottlenecks: recruiters lose time jumping between question prep, status tracking, and unstructured interview notes, while candidates hesitate when audio checks, active questions, or turn-taking cues feel invisible.',
  },
  {
    label: 'Core Project Requirements',
    text: 'Recruiters needed a desktop workspace to create role-specific interviews, preview AI-generated questions, monitor candidate status, and inspect structured feedback. Candidates needed direct access via an interview link to verify mic readiness, complete a VAPI-powered voice screen, and see clear submission closure.',
  },
  {
    label: 'Working Design Assumptions',
    text: 'Separating recruiter tools completely from the candidate voice stage reduces visual noise and keeps candidates focused on one question at a time, while pairing audio prompts with written text and explicit state badges makes voice turn-taking easier to follow.',
  },
];

const recruiterResponsibilities = [
  'Navigate cleanly across Dashboard, Create Interview, All Interviews, and Profile.',
  'Set up job details, interview duration, and evaluation type, then preview AI-generated interview questions.',
  'Track completed, scheduled, and pending interviews from one searchable directory.',
  'Review structured AI feedback scores, strengths, areas for improvement, and timestamped Q&A highlights.',
];

const candidateResponsibilities = [
  'Read clear instructions and verify microphone readiness before the session begins.',
  'Follow a distraction-free voice stage with explicit AI Speaking and Candidate Answering cues.',
  'Track question progress across the interview without feeling rushed or disoriented.',
  'Receive immediate confirmation and clear next-step expectations once finished.',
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
    <CaseSection id="the-problem" number="02" title="Problem & Context">
      <Lead>
        Early-stage hiring often bottlenecks at initial candidate screening — pulling recruiters into repetitive coordination while automated voice calls can feel opaque or unsettling for candidates.
      </Lead>
      <Paragraph>
        Through secondary research into first-round screening workflows, four recurring recruiter pain points stood out:
      </Paragraph>
      <BulletList items={screeningSteps} />
      <Paragraph>
        On the candidate side, dropping applicants into an automated voice interface without hardware checks, clear turn indicators, or visible progress creates unnecessary hesitation before they even answer a question.
      </Paragraph>
      <p className="max-w-3xl border-t border-white/15 pt-8 font-serif-display text-2xl leading-snug text-[#f5efe5]">
        <strong className="font-semibold text-[#E9D18E]">The design challenge: </strong>
        How might we structure an AI Recruiter Voice Agent experience that streamlines interview creation and candidate review for recruiters while keeping the live voice interview calm and predictable for candidates?
      </p>
    </CaseSection>
  );
}

export function ConceptSection() {
  return (
    <CaseSection id="understanding-the-users" number="03" title="Research & Understanding">
      <Lead>
        Because formal user interviews and usability studies were outside project scope, I grounded design decisions by separating secondary research observations, product requirements, and design assumptions.
      </Lead>

      <div className="grid gap-4 md:grid-cols-3">
        {researchLayers.map((layer) => (
          <div key={layer.label} className="flex flex-col gap-2 border border-white/15 bg-[#221d19] p-5">
            <p className="font-hand text-lg text-[#E9D18E]">{layer.label}</p>
            <p className="text-sm leading-relaxed text-[#d5cec5]">{layer.text}</p>
          </div>
        ))}
      </div>

      <CaseSubsection title="Translating findings into two distinct user goals">
        <Paragraph>
          Connecting those observations directly to the product scope revealed that recruiters and candidates hold opposing needs around the same interview link — so each side deserved its own dedicated interface structure:
        </Paragraph>
        <div className="grid gap-6 md:grid-cols-2">
          <ExperiencePanel tone="paper" title="Recruiters — needing oversight & speed" items={recruiterResponsibilities} />
          <ExperiencePanel tone="night" title="Candidates — needing calm & clarity" items={candidateResponsibilities} />
        </div>
      </CaseSubsection>

      <Paragraph>
        With both user roles and their constraints clearly separated, the next step was mapping how a single system entry point splits cleanly into two end-to-end user flows.
      </Paragraph>
    </CaseSection>
  );
}

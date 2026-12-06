import { BulletList, CaseSection, Lead, Paragraph } from './primitives';

const screeningSteps = [
  'Drafting and adapting role-specific screening questions for every opening.',
  'Coordinating initial screening calls across multiple applicants and schedules.',
  'Tracking who has completed, scheduled, or missed their first-round screen.',
  'Reviewing scattered notes and responses before deciding who advances.',
];

const recruiterResponsibilities = [
  'Navigate cleanly across Dashboard, Create Interview, All Interviews, Profile, and Logout.',
  'Set up job details, duration, and focus type, then preview generated interview questions.',
  'Track scheduled, pending, and completed interviews from one searchable directory.',
  'Review candidate details, structured scores, strengths, areas for improvement, and Q&A highlights.',
];

const candidateResponsibilities = [
  'Read clear instructions and confirm microphone readiness before the session starts.',
  'Follow a distraction-free voice room with explicit AI speaking and listening states.',
  'See clear question progress across the interview without feeling rushed or confused.',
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
    <CaseSection id="the-problem" number="02" title="The Problem">
      <Lead>
        Early-stage hiring often bottlenecks at initial candidate screening. When many applicants apply for a role, repetitive coordination pulls recruiters away from deeper evaluation.
      </Lead>
      <Paragraph>
        Looking into typical first-round hiring workflows through secondary research highlighted four recurring points of friction:
      </Paragraph>
      <BulletList items={screeningSteps} />
      <Paragraph>
        On the flip side, automated voice interviews can feel disorienting for applicants when audio checks, turn-taking, and progress are unclear.
      </Paragraph>
      <p className="max-w-3xl border-t border-white/15 pt-8 font-serif-display text-2xl leading-snug text-[#f5efe5]">
        <strong className="font-semibold text-[#E9D18E]">The design challenge: </strong>
        How might we structure a desktop AI Recruiter Voice Agent experience that reduces screening overhead for recruiters while keeping the voice interview calm and transparent for candidates?
      </p>
    </CaseSection>
  );
}

export function ConceptSection() {
  return (
    <CaseSection id="understanding-the-users" number="03" title="Understanding the Users">
      <Lead>
        AI Recruiter Voice Agent connects two very different mindsets around a single interview link: recruiters managing volume and candidates navigating a live voice screen.
      </Lead>
      <Paragraph>
        Based on secondary research and product exploration, I mapped both user groups separately so neither side was forced into the other&apos;s interface.
      </Paragraph>
      <div className="grid gap-6 md:grid-cols-2">
        <ExperiencePanel tone="paper" title="Recruiters — needing oversight & speed" items={recruiterResponsibilities} />
        <ExperiencePanel tone="night" title="Candidates — needing calm & clarity" items={candidateResponsibilities} />
      </div>
      <Paragraph>
        Keeping the recruiter workspace separate from the candidate&apos;s linear voice room allowed dense pipeline tools on one side and minimal, guided focus on the other.
      </Paragraph>
      <p className="max-w-3xl text-sm italic leading-relaxed !text-[#e6c7a8]">
        Research scope: Secondary research and product exploration only — no formal user interviews, usability testing, or validated metrics were conducted.
      </p>
    </CaseSection>
  );
}

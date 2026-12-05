import { BulletList, CaseSection, Lead, Paragraph } from './primitives';

const screeningSteps = [
  'Managing information about different candidates.',
  'Coordinating and conducting initial screening interviews.',
  'Keeping track of interview progress.',
  'Reviewing candidate responses before deciding on the next step.',
];

const recruiterResponsibilities = [
  'Create and manage interviews.',
  'View all scheduled or available interviews.',
  'Access individual interview details.',
  'Review candidate information and AI-generated feedback.',
];

const candidateResponsibilities = [
  'View interview instructions.',
  'Understand the interview process.',
  'Participate in an AI-powered voice interview.',
  'Receive confirmation after completing the interview.',
];

type ExperienceTone = 'paper' | 'night';

const experienceToneClasses: Record<ExperienceTone, { panel: string; title: string; item: string; marker: string }> = {
  paper: {
    panel: 'case-note bg-[#fffaf1]',
    title: '',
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
        Recruitment involves several stages, and one of the first challenges recruiters face is initial candidate screening. When
        multiple candidates apply for a position, reviewing and screening each applicant can require considerable time and effort.
      </Lead>
      <Paragraph>
        Before moving forward with suitable candidates, recruiters need to complete an initial screening process. When there are
        multiple applicants, this stage can involve:
      </Paragraph>
      <BulletList items={screeningSteps} />
      <Paragraph>Handling these activities manually can add to a recruiter&apos;s workload.</Paragraph>
      <p className="max-w-3xl border-t border-white/15 pt-8 font-serif-display text-2xl leading-snug text-[#f5efe5]">
        <strong className="font-semibold text-[#E9D18E]">The design challenge: </strong>
        How might we explore an AI-powered voice interview experience that supports recruiters during the initial screening stage while
        keeping the candidate experience simple?
      </p>
    </CaseSection>
  );
}

export function ConceptSection() {
  return (
    <CaseSection id="the-concept" number="03" title="The Concept">
      <Lead>
        The AI Recruiter Voice Agent explores how AI-powered voice interviews could support this initial screening stage.
      </Lead>
      <Paragraph>
        The concept provides two connected experiences: a recruiter interface to manage interviews and review candidate information,
        and a candidate interface to participate in voice-based interviews.
      </Paragraph>
      <Paragraph>Instead of making the recruiter interface the only focus, I considered the experience from two perspectives.</Paragraph>
      <div className="grid gap-6 md:grid-cols-2">
        <ExperiencePanel tone="paper" title="For recruiters" items={recruiterResponsibilities} />
        <ExperiencePanel tone="night" title="For candidates" items={candidateResponsibilities} />
      </div>
      <Paragraph>The two experiences work together to form one connected product concept.</Paragraph>
      <p className="max-w-3xl text-sm italic leading-relaxed text-[#e6c7a8]">
        Note: This stage represents product understanding and design exploration, not formal user interviews or validated user research.
      </p>
    </CaseSection>
  );
}

import { Clock, ListChecks, Mic, UserCheck, Users } from 'lucide-react';
import { CaseSection, Lead, Paragraph } from './primitives';

const problemPoints = [
  {
    num: '01',
    icon: Clock,
    title: 'Screening takes a lot of time',
    text: 'Recruiters spend hours preparing questions and speaking with candidates one by one during initial screening.',
  },
  {
    num: '02',
    icon: ListChecks,
    title: 'Tracking early steps feels messy',
    text: 'Managing interview links, checking who finished, and keeping candidate notes organized takes extra effort.',
  },
  {
    num: '03',
    icon: Mic,
    title: 'Voice interviews can be confusing',
    text: 'Candidates need clear instructions, mic checks, and simple visual cues so they know when it is their turn to speak.',
  },
];

export function ProblemSection() {
  return (
    <CaseSection id="the-problem" number="02" title="The Problem">
      <Lead>
        First-round hiring involves many small repetitive steps for recruiters, and voice interviews
        can feel confusing if candidates do not get clear instructions.
      </Lead>

      <div className="grid gap-5 md:grid-cols-3">
        {problemPoints.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.num}
              className="flex flex-col gap-3 border border-white/15 bg-[#221d19] p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-hand text-xl text-[#E9D18E]">{item.num}</span>
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center border border-white/15 bg-[#2a2420] text-[#E9D18E]"
                >
                  <Icon className="size-5" />
                </span>
              </div>
              <h3 className="font-serif-display text-2xl text-[#f5efe5]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[#d5cec5]">{item.text}</p>
            </div>
          );
        })}
      </div>
    </CaseSection>
  );
}

const recruiterNeeds = [
  'Set up new interviews, choose questions, and share an invite link.',
  'Manage scheduled and completed interviews in one place.',
  'Review candidate details, scores, and AI feedback notes quickly.',
];

const candidateNeeds = [
  'Understand simple interview instructions and check their mic before starting.',
  'Complete the voice interview on a clean screen without distractions.',
  'See clear confirmation once their answers are submitted.',
];

export function UsersSection() {
  return (
    <CaseSection id="understanding-the-users" number="03" title="Understanding the Users">
      <Paragraph>
        I studied typical screening steps through secondary research to see what each person needed.
        I did not carry out formal user interviews or usability tests for this academic project.
      </Paragraph>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="case-note flex flex-col gap-5 bg-[#fffaf1] p-6 md:p-7">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center border border-[#d7cabc] bg-[#f3ece2] text-[#8a5e4b]"
            >
              <Users className="size-5" />
            </span>
            <div>
              <p className="font-hand text-lg !text-[#8a5e4b]">user 01</p>
              <h3 className="font-serif-display text-2xl text-[#34312f]">Recruiter</h3>
            </div>
          </div>
          <ul className="flex flex-col gap-3">
            {recruiterNeeds.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#4a4239]">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#9c604e]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5 border border-[#E9D18E]/25 bg-[#221d19] p-6 md:p-7">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center border border-white/15 bg-[#2a2420] text-[#E9D18E]"
            >
              <UserCheck className="size-5" />
            </span>
            <div>
              <p className="font-hand text-lg text-[#D9B7A5]">user 02</p>
              <h3 className="font-serif-display text-2xl text-[#f5efe5]">Candidate</h3>
            </div>
          </div>
          <ul className="flex flex-col gap-3">
            {candidateNeeds.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#d5cec5]">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#E9D18E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </CaseSection>
  );
}

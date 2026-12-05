import { BulletList, CaseSection, CaseSubsection, Paragraph } from './primitives';

const recruiterNeeds = [
  'Navigate between interview-related sections.',
  'Create and manage interviews.',
  'Find candidate information.',
  'Review interview details and AI-generated feedback.',
];

const candidateNeeds = [
  'Clear instructions before starting.',
  'A straightforward interview interface.',
  'Understandable AI speaking and listening states.',
  'A clear completion confirmation.',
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

const screeningSteps = [
  'Managing information about different candidates.',
  'Coordinating and conducting initial screening interviews.',
  'Keeping track of interview progress.',
  'Reviewing candidate responses before deciding on the next step.',
];

export function OverviewSection() {
  return (
    <CaseSection id="project-overview" title="01. Project Overview">
      <Paragraph>
        Recruitment involves several stages, and one of the first challenges recruiters face is initial candidate screening. When
        multiple candidates apply for a position, reviewing and screening each applicant can require considerable time and effort.
      </Paragraph>
      <Paragraph>The AI Recruiter Voice Agent explores how AI-powered voice interviews could support this initial screening stage.</Paragraph>
      <Paragraph>
        The concept provides two connected experiences: a recruiter interface to manage interviews and review candidate information,
        and a candidate interface to participate in voice-based interviews.
      </Paragraph>
      <Paragraph>The goal was to explore a more organised and straightforward screening experience for both recruiters and candidates.</Paragraph>
    </CaseSection>
  );
}

export function ProblemSection() {
  return (
    <CaseSection id="the-problem" title="02. The Problem — The Effort Behind Initial Screening">
      <Paragraph>Before moving forward with suitable candidates, recruiters need to complete an initial screening process.</Paragraph>
      <Paragraph>When there are multiple applicants, this stage can involve:</Paragraph>
      <BulletList items={screeningSteps} />
      <Paragraph>Handling these activities manually can add to a recruiter&apos;s workload.</Paragraph>
      <Paragraph>
        <strong className="font-semibold text-[#f5efe5]">The design challenge:</strong> How might we explore an AI-powered voice
        interview experience that supports recruiters during the initial screening stage while keeping the candidate experience simple?
      </Paragraph>
    </CaseSection>
  );
}

export function IdeaSection() {
  return (
    <CaseSection id="the-idea" title="03. The Idea — A Voice-Based Screening Experience">
      <Paragraph>
        The idea was to explore an AI-powered voice interview system that could support the first stage of candidate screening.
      </Paragraph>
      <Paragraph>Instead of making the recruiter interface the only focus, I considered the experience from two perspectives.</Paragraph>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="font-serif-display text-xl text-[#f5efe5]">For recruiters</p>
          <BulletList items={recruiterResponsibilities} />
        </div>
        <div className="flex flex-col gap-4">
          <p className="font-serif-display text-xl text-[#f5efe5]">For candidates</p>
          <BulletList items={candidateResponsibilities} />
        </div>
      </div>
      <Paragraph>The two experiences work together to form one connected product concept.</Paragraph>
    </CaseSection>
  );
}

export function UsersSection() {
  return (
    <CaseSection id="understanding-the-users" title="04. Understanding the Users">
      <Paragraph>
        Before planning the interface, I explored the product from the perspective of its two main user groups.
      </Paragraph>
      <CaseSubsection title="Recruiters — Primary Users">
        <Paragraph>
          Recruiters are the primary users because the central purpose of the concept is to support their initial screening workload.
        </Paragraph>
        <Paragraph>Their interface needed to make it easier to:</Paragraph>
        <BulletList items={recruiterNeeds} />
      </CaseSubsection>
      <CaseSubsection title="Candidates — Secondary Users">
        <Paragraph>Candidates interact with the system to complete their voice interviews.</Paragraph>
        <Paragraph>Their experience needed to provide:</Paragraph>
        <BulletList items={candidateNeeds} />
      </CaseSubsection>
      <Paragraph>This helped me consider both sides of the experience while planning the screens.</Paragraph>
      <p className="max-w-3xl text-sm italic leading-relaxed text-[#e6c7a8]">
        Note: This stage represents product understanding and design exploration, not formal user interviews or validated user research.
      </p>
    </CaseSection>
  );
}

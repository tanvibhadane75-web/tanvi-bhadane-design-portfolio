'use client';

import { ZoomIn } from 'lucide-react';
import { CaseSection, Paragraph, StickyNote } from './primitives';
import { useCaseStudyLightbox, type LightboxImage } from './image-lightbox';

const screenAssetBase = '/images/ai-recruiting/high-fidelity';

type Screen = {
  title: string;
  label: string;
  src: string;
  summary: string;
  rationale: string;
  elements: string[];
};

const recruiterScreens: Screen[] = [
  {
    title: '01 — Recruiter Dashboard',
    label: 'Recruiter Dashboard 1440px desktop UI',
    src: `${screenAssetBase}/01-recruiter-dashboard.png`,
    summary:
      'Gives recruiters a single daily starting point for interview volume, weekly activity, and pending candidate reviews.',
    rationale:
      'Why this layout: Pairing summary KPIs with a 7-day activity chart and row-level actions (View Feedback, View Details, Send Reminder) lets recruiters act directly from the table. Sidebar navigation stays focused on Dashboard, Create Interview, All Interviews, Profile, and Logout.',
    elements: [
      '4 KPI cards (Total Interviews, Completed, Pending, Total Candidates)',
      'Weekly Interview Activity grouped bar chart',
      'Recent Interviews table with status pills and direct action buttons',
    ],
  },
  {
    title: '02 — Create Interview',
    label: 'Create Interview 1440px desktop UI',
    src: `${screenAssetBase}/02-create-interview.png`,
    summary:
      'Guides recruiters through defining role details and previewing AI-generated questions on the same screen.',
    rationale:
      'Why this layout: Placing Job Position, Job Description, Duration, and Interview Type selectors directly above the AI-Generated Interview Questions preview helps recruiters verify prompt relevance before continuing.',
    elements: [
      'Structured role form with Technical, Behavioral, and Experience focus pills',
      'Live Sample Preview block showing category-tagged example prompts',
      'Clear Generate Questions and Continue actions at the bottom',
    ],
  },
  {
    title: '03 — All Interviews',
    label: 'All Interviews 1440px desktop UI',
    src: `${screenAssetBase}/03-all-interviews.png`,
    summary:
      'Separates full pipeline search, filtering, and pagination from the main dashboard overview.',
    rationale:
      'Why this layout: Keeping multi-criteria filters (search, Status, Type, Date) above a dedicated paginated directory keeps the dashboard uncluttered while making older records easy to find.',
    elements: [
      'Candidate/role search paired with Status, Type, and Date dropdowns',
      'Scannable table with Interview Type, Date, Status pill, and next action',
      'Pagination footer for larger candidate cohorts',
    ],
  },
  {
    title: '04 — Interview Details & AI Feedback',
    label: 'Interview Details & AI Feedback 1440px desktop UI',
    src: `${screenAssetBase}/04-interview-details-ai-feedback.png`,
    summary:
      'Structures post-interview evaluation from high-level score signals down to strengths and timestamped responses.',
    rationale:
      'Why this layout: Reading top-down — summary scores first, Strengths & Areas for Improvement second, Q&A highlights last — helps recruiters screen efficiently without hunting through raw transcripts.',
    elements: [
      'Breadcrumb back to All Interviews with candidate and status header',
      '4 score cards (Overall, Communication, Role Skills, Problem-solving) marked as illustrative sample data',
      'Side-by-side Strengths / Improvement cards and timestamped Q&A highlights',
    ],
  },
];

const candidateScreens: Screen[] = [
  {
    title: '05 — Candidate Interview — Instructions',
    label: 'Candidate Interview Instructions 1440px desktop UI',
    src: `${screenAssetBase}/05-candidate-interview-instructions.png`,
    summary:
      'Prepares candidates calmly and confirms microphone permission before the AI voice interview begins.',
    rationale:
      'Why this layout: Splitting short preparation rules and a green Microphone permission granted indicator on the left from a standby AI Interviewer waveform on the right removes technical uncertainty before clicking Start Interview.',
    elements: [
      'Top progress bar (Interview Progress: 0 of 5) and candidate/role context strip',
      '4 concise pre-flight instructions and green mic-ready status pill',
      'Standby AI Interviewer audio preview with Start Interview CTA',
    ],
  },
  {
    title: '06 — Candidate Voice Interview — Live',
    label: 'Candidate Voice Interview Live 1440px desktop UI',
    src: `${screenAssetBase}/06-candidate-voice-interview.png`,
    summary:
      'Provides a focused live stage centered on the current question and unmistakable speaking/listening cues.',
    rationale:
      'Why this layout: Removing sidebar chrome leaves only Question 2 of 5 progress, the centered AI is speaking prompt card, and explicit AI Speaking / Candidate Answering turn indicators so candidates always know when to speak.',
    elements: [
      'Centered AI Interviewer stage with active AI is speaking badge and large prompt card',
      'Bottom turn-taking dock (AI Speaking / Candidate Answering + Microphone Standby)',
      'Dedicated Mute Microphone and End Interview controls',
    ],
  },
  {
    title: '07 — Interview Completed',
    label: 'Interview Completed 1440px desktop UI',
    src: `${screenAssetBase}/07-interview-completed.png`,
    summary:
      'Confirms submission clearly and tells the candidate what happens next after the final question.',
    rationale:
      'Why this layout: Ending a voice session abruptly creates doubt. Showing 5 of 5 Completed, a role summary card, and a plain-language review notice gives clear closure.',
    elements: [
      'Completed 5 of 5 header progress bar',
      'Confirmation summary with Candidate, Position, and Completed pill',
      'Next-steps banner explaining recruitment team review',
    ],
  },
];

const allScreens = [...recruiterScreens, ...candidateScreens];

const galleryItems: LightboxImage[] = allScreens.map((screen) => ({
  src: screen.src,
  alt: screen.label,
  title: screen.title,
  caption: screen.summary,
}));

function DesktopFrame({
  src,
  label,
  screenTitle,
  galleryIndex,
}: {
  src: string;
  label: string;
  screenTitle: string;
  galleryIndex: number;
}) {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <figure className="w-full min-w-0 max-w-full overflow-hidden border border-white/15 bg-[#2a2420] shadow-[0_18px_30px_-24px_rgba(0,0,0,.7)]">
      <div aria-hidden="true" className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#9c604e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E9D18E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#8a9a7b]" />
        </div>
        <span className="font-hand text-sm text-[#d5cec5]/80">1440px Desktop · Click to zoom</span>
      </div>
      <button
        type="button"
        onClick={(event) => openGallery(galleryItems, galleryIndex, event.currentTarget)}
        aria-label={`Inspect ${screenTitle} 1440px desktop screenshot in full view`}
        className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#E9D18E]"
      >
        <img src={src} alt={label} loading="lazy" className="block h-auto w-full max-w-full transition-opacity duration-200 group-hover:opacity-95" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#b9a898]/80 bg-[#fffaf1]/95 px-2.5 py-1 font-hand text-sm text-[#34312f] shadow-md transition-transform duration-200 group-hover:scale-105"
        >
          <ZoomIn className="size-3.5" />
          Zoom screen
        </span>
      </button>
    </figure>
  );
}

function ScreenEntry({ screen, galleryIndex }: { screen: Screen; galleryIndex: number }) {
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div className="flex flex-col gap-3">
        <h3 className="font-serif-display text-2xl text-[#f5efe5]">{screen.title}</h3>
        <Paragraph>{screen.summary}</Paragraph>
        <div className="case-note max-w-3xl bg-[#fffaf1] p-4 text-sm leading-relaxed text-[#4a4239] md:p-5">
          <p className="font-hand text-lg !text-[#8a5e4b]">design decision &amp; key elements</p>
          <p className="mt-1">{screen.rationale}</p>
          <ul className="mt-3 flex flex-col gap-1.5 border-t border-[#e2d9ce] pt-3 text-xs text-[#625c55]">
            {screen.elements.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="font-hand text-sm text-[#9c604e]">✳</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <DesktopFrame label={screen.label} src={screen.src} screenTitle={screen.title} galleryIndex={galleryIndex} />
    </div>
  );
}

export function HighFidelitySection() {
  return (
    <CaseSection id="final-ui" number="07" title="Final UI">
      <Paragraph>
        These seven 1440px desktop screens come from my <strong>retrospective Figma UI/UX redesign</strong> for this portfolio (not screenshots of the original college build), refining hierarchy, visual calm, and interaction clarity across both flows.
      </Paragraph>
      <Paragraph>
        The screens are grouped into two separate experiences: the Recruiter Experience (01–04) and the Candidate Experience (05–07). Click any screen to inspect it at full size.
      </Paragraph>

      <div className="flex min-w-0 flex-col gap-14">
        <div className="flex min-w-0 flex-col gap-12">
          <StickyNote>Recruiter Experience (1440px Desktop)</StickyNote>
          {recruiterScreens.map((screen, index) => (
            <ScreenEntry key={screen.title} screen={screen} galleryIndex={index} />
          ))}
        </div>

        <div className="flex min-w-0 flex-col gap-12 bg-[#221d19] p-4 ring-1 ring-[#E9D18E]/25 sm:p-6 md:p-10">
          <StickyNote>Candidate Experience (1440px Desktop)</StickyNote>
          {candidateScreens.map((screen, index) => (
            <ScreenEntry key={screen.title} screen={screen} galleryIndex={recruiterScreens.length + index} />
          ))}
        </div>
      </div>
    </CaseSection>
  );
}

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
  highlights: string[];
};

const recruiterScreens: Screen[] = [
  {
    title: '01 — Recruiter Dashboard',
    label: 'Recruiter Dashboard desktop UI',
    src: `${screenAssetBase}/01-recruiter-dashboard.png`,
    summary:
      'The primary desktop landing view giving recruiters an immediate snapshot of screening volume, weekly momentum, and candidates needing attention.',
    rationale:
      'Pairing top-level KPI cards with a 7-day activity chart and an action-ready Recent Interviews table keeps status tracking and follow-up actions one click apart. The recruiter workspace navigation focuses on Dashboard, Create Interview, All Interviews, Profile, and Logout.',
    highlights: [
      'Four scannable summary cards (Total Interviews, Completed, Pending, Total Candidates)',
      'Weekly Interview Activity chart comparing completed vs. scheduled sessions',
      'Row-level contextual actions (View Feedback, View Details, Send Reminder)',
    ],
  },
  {
    title: '02 — Create Interview',
    label: 'Create Interview desktop UI',
    src: `${screenAssetBase}/02-create-interview.png`,
    summary:
      'A structured desktop setup flow where recruiters define role requirements and preview AI-generated interview questions before publishing.',
    rationale:
      'Placing Job Position, Job Description, Duration, and Interview Type selectors (Technical, Behavioral, Experience) directly above the AI-Generated Interview Questions card lets recruiters validate prompt relevance in context without switching pages.',
    highlights: [
      'Single-column progressive form grouping role details and interview focus',
      'Live Sample Preview block with category chips (Technical, Behavioral)',
      'Clear Generate Questions and Continue footer actions',
    ],
  },
  {
    title: '03 — All Interviews',
    label: 'All Interviews desktop UI',
    src: `${screenAssetBase}/03-all-interviews.png`,
    summary:
      'A dedicated desktop directory for searching, filtering, and managing larger volumes of scheduled, pending, and completed interviews.',
    rationale:
      'Separating full pipeline filtering from the main dashboard prevents the overview from becoming cluttered, while Status, Type, and Date dropdowns alongside a candidate/role search input help recruiters locate records quickly.',
    highlights: [
      'Combined keyword search and Status / Type / Date filter controls',
      'Color-coded status pills paired with status-appropriate row actions',
      'Paginated table layout built for scanning larger candidate cohorts',
    ],
  },
  {
    title: '04 — Interview Details & AI Feedback',
    label: 'Interview Details and AI Feedback desktop UI',
    src: `${screenAssetBase}/04-interview-details-ai-feedback.png`,
    summary:
      'A top-down evaluation view summarizing a candidate’s completed voice interview through scores, structured takeaways, and Q&A highlights.',
    rationale:
      'Ordering the screen from high-level score cards (Overall, Communication, Technical or Role-related Skills, Problem-solving) down to Strengths, Areas for Improvement, and timestamped Question & Response summaries supports fast initial screening review.',
    highlights: [
      'Breadcrumb return path back to All Interviews with candidate metadata header',
      'Four weighted progress-bar score cards labeled clearly as illustrative preview data',
      'Side-by-side Strengths & Areas for Improvement above timestamped Q&A highlights',
    ],
  },
];

const candidateScreens: Screen[] = [
  {
    title: '05 — Candidate Interview Instructions',
    label: 'Candidate Interview Instructions desktop UI',
    src: `${screenAssetBase}/05-candidate-interview-instructions.png`,
    summary:
      'A calm desktop onboarding view that prepares candidates for the voice format and verifies microphone readiness before the session begins.',
    rationale:
      'Splitting preparation tips and the green Microphone permission granted check on the left from a standby AI Interviewer waveform preview on the right builds confidence before starting, while the top 0 of 5 progress bar sets clear expectations.',
    highlights: [
      'Persistent candidate and position header confirming the exact role being interviewed for',
      'Explicit microphone readiness indicator before clicking Start Interview',
      'Standby audio waveform preview introducing the AI Interviewer turn indicators',
    ],
  },
  {
    title: '06 — Candidate Voice Interview',
    label: 'Candidate Voice Interview desktop UI',
    src: `${screenAssetBase}/06-candidate-voice-interview.png`,
    summary:
      'A distraction-free live voice interview stage designed around clear turn-taking between the AI interviewer and the candidate.',
    rationale:
      'Removing navigation chrome leaves only the Question 2 of 5 progress bar, the centered AI is speaking prompt card, and an unmistakable control dock showing whether the AI is speaking or the microphone is active—reducing uncertainty in a voice-first flow.',
    highlights: [
      'High-contrast active state badge (AI is speaking) paired with readable question text',
      'Dedicated turn-taking indicator (AI Speaking / Candidate Answering) and Microphone Standby status',
      'Accessible Mute Microphone and End Interview controls anchored cleanly at the bottom',
    ],
  },
  {
    title: '07 — Interview Completed',
    label: 'Interview Completed desktop UI',
    src: `${screenAssetBase}/07-interview-completed.png`,
    summary:
      'A reassuring desktop closing screen confirming that all responses were recorded and explaining what happens next.',
    rationale:
      'Ending a voice interview abruptly can leave candidates unsure if their audio was submitted. Showing 5 of 5 Completed, a personalized summary card, and a clear next-step notice provides closure.',
    highlights: [
      'Completed 5 of 5 progress bar matching the header across the entire candidate flow',
      'Confirmation summary displaying Candidate, Position, and Completed status',
      'Plain-language banner setting expectations for recruitment team review',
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
    <figure className="overflow-hidden border border-white/15 bg-[#2a2420] shadow-[0_18px_30px_-24px_rgba(0,0,0,.7)]">
      <div aria-hidden="true" className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#9c604e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E9D18E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#8a9a7b]" />
        </div>
        <span className="font-hand text-sm text-[#d5cec5]/80">Desktop UI · Click to zoom</span>
      </div>
      <button
        type="button"
        onClick={(event) => openGallery(galleryItems, galleryIndex, event.currentTarget)}
        aria-label={`Inspect ${screenTitle} desktop screenshot in full view`}
        className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#E9D18E]"
      >
        <img src={src} alt={label} loading="lazy" className="block h-auto w-full transition-opacity duration-200 group-hover:opacity-95" />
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
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <h3 className="font-serif-display text-2xl text-[#f5efe5]">{screen.title}</h3>
        <Paragraph>{screen.summary}</Paragraph>
        <div className="case-note max-w-3xl bg-[#fffaf1] p-4 text-sm leading-relaxed text-[#4a4239] md:p-5">
          <p className="font-hand text-lg !text-[#8a5e4b]">design rationale</p>
          <p className="mt-1">{screen.rationale}</p>
          <ul className="mt-3 flex flex-col gap-1.5 border-t border-[#e2d9ce] pt-3 text-xs text-[#625c55]">
            {screen.highlights.map((item) => (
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
    <CaseSection id="final-ui" number="07" title="Final UI — Retrospective Desktop Redesign">
      <Paragraph>
        To elevate the visual polish and interaction clarity for my portfolio, I created a retrospective high-fidelity desktop redesign of all seven core screens in Figma, building on the original user flows and screen structure.
      </Paragraph>
      <Paragraph>
        The screens are organized into two desktop experiences: first the recruiter workspace (anchored by Dashboard, Create Interview, All Interviews, Profile, and Logout), followed by the focused candidate voice interview flow. Click any screenshot to inspect it in full detail.
      </Paragraph>

      <div className="flex flex-col gap-14">
        <div className="flex flex-col gap-12">
          <StickyNote>Recruiter Experience (Desktop)</StickyNote>
          {recruiterScreens.map((screen, index) => (
            <ScreenEntry key={screen.title} screen={screen} galleryIndex={index} />
          ))}
        </div>

        <div className="flex flex-col gap-12 bg-[#221d19] p-6 ring-1 ring-[#E9D18E]/25 md:p-10">
          <StickyNote>Candidate Experience (Desktop)</StickyNote>
          {candidateScreens.map((screen, index) => (
            <ScreenEntry key={screen.title} screen={screen} galleryIndex={recruiterScreens.length + index} />
          ))}
        </div>
      </div>
    </CaseSection>
  );
}

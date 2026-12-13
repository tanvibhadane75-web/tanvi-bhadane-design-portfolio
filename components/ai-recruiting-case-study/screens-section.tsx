'use client';

import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { CaseSection, Paragraph, StickyNote } from './primitives';
import { useCaseStudyLightbox, type LightboxImage } from './image-lightbox';

const screenAssetBase = '/images/ai-recruiting/high-fidelity';

type CalloutPin = {
  id: number;
  label: string;
  xPercent: number;
  yPercent: number;
  note: string;
};

type Screen = {
  id: string;
  title: string;
  alt: string;
  src: string;
  width: number;
  height: number;
  journey: 'Recruiter' | 'Candidate';
  hasSampleData?: boolean;
  whatYouCanDo: string;
  designDecision: string;
  pins: CalloutPin[];
};

const recruiterScreens: Screen[] = [
  {
    id: 'ai-screen-1',
    title: '01. Recruiter Dashboard',
    alt: '1440px Recruiter Dashboard UI showing summary cards, weekly bar chart, and recent interviews list',
    src: `${screenAssetBase}/01-recruiter-dashboard.png`,
    width: 1440,
    height: 1062,
    journey: 'Recruiter',
    hasSampleData: true,
    whatYouCanDo:
      'See total interview numbers, check weekly activity, create a new interview, or open candidate feedback.',
    designDecision:
      'I placed summary numbers and a 7-day chart at the top so recruiters can understand daily activity before scrolling down to the table.',
    pins: [
      { id: 1, label: 'Left Sidebar Menu', xPercent: 8, yPercent: 19, note: 'Keeps recruiter navigation fixed on the left across all workspace pages.' },
      { id: 2, label: 'Top Summary & Weekly Chart', xPercent: 45, yPercent: 41, note: 'Shows sample interview totals and weekly counts in one view.' },
      { id: 3, label: 'Quick Row Actions', xPercent: 86, yPercent: 72, note: 'Lets recruiters open feedback or send a reminder right from the table row.' },
    ],
  },
  {
    id: 'ai-screen-2',
    title: '02. Create Interview',
    alt: '1440px Create Interview UI with job title, description, duration, interview type pills, and sample questions preview',
    src: `${screenAssetBase}/02-create-interview.png`,
    width: 1440,
    height: 1046,
    journey: 'Recruiter',
    whatYouCanDo:
      'Fill in the job details, pick interview duration and question style, preview sample questions, and create an invite link.',
    designDecision:
      'I simplified the earlier sketch by adding a live preview card under the form so recruiters can see sample questions before generating the interview.',
    pins: [
      { id: 1, label: 'Duration & Type Pills', xPercent: 56, yPercent: 49, note: 'Visible pill buttons make choices faster to compare than dropdown lists.' },
      { id: 2, label: 'Sample Questions Preview', xPercent: 52, yPercent: 73, note: 'Shows example questions matching the role right before creating the link.' },
    ],
  },
  {
    id: 'ai-screen-3',
    title: '03. All Interviews',
    alt: '1440px All Interviews directory table with search bar, status filter dropdowns, and page controls',
    src: `${screenAssetBase}/03-all-interviews.png`,
    width: 1440,
    height: 1024,
    journey: 'Recruiter',
    hasSampleData: true,
    whatYouCanDo:
      'Browse all candidate interviews, search by name, and filter the list by status, type, or date.',
    designDecision:
      'I moved older interviews to their own page with search and filters so the main dashboard stays short and easy to scan.',
    pins: [
      { id: 1, label: 'Search & Filter Row', xPercent: 74, yPercent: 30, note: 'Pairs text search with Status, Type, and Date filters above the table.' },
      { id: 2, label: 'Page Controls', xPercent: 89, yPercent: 81, note: 'Keeps long candidate lists divided into neat, manageable pages.' },
    ],
  },
  {
    id: 'ai-screen-4',
    title: '04. Interview Details & Feedback',
    alt: '1440px Interview Details UI displaying sample candidate scores, strengths, areas to improve, and Q&A highlights',
    src: `${screenAssetBase}/04-interview-details-ai-feedback.png`,
    width: 1440,
    height: 1146,
    journey: 'Recruiter',
    hasSampleData: true,
    whatYouCanDo:
      'Review candidate evaluation scores, read key strengths and improvement areas, and check timestamped Q&A highlights.',
    designDecision:
      'I replaced blank feedback lines from early wireframes with clear score bars, Strengths/Improvements cards, and timestamped highlights so recruiters can review answers faster.',
    pins: [
      { id: 1, label: 'Sample Category Scores', xPercent: 44, yPercent: 33, note: 'Sample score bars give a quick summary before reading detailed notes.' },
      { id: 2, label: 'Strengths & Improvements', xPercent: 58, yPercent: 59, note: 'Side-by-side cards separate what went well from areas to explore further.' },
    ],
  },
];

const candidateScreens: Screen[] = [
  {
    id: 'ai-screen-5',
    title: '05. Candidate Instructions',
    alt: '1440px Candidate Instructions screen showing 4 short rules, mic permission badge, and Start Interview card',
    src: `${screenAssetBase}/05-candidate-interview-instructions.png`,
    width: 1440,
    height: 1024,
    journey: 'Candidate',
    hasSampleData: true,
    whatYouCanDo:
      'Read simple preparation instructions, check that microphone permission is ready, and click Start Interview.',
    designDecision:
      'I kept the candidate screen simple without the recruiter sidebar so candidates can prepare calmly without extra menu items getting in the way.',
    pins: [
      { id: 1, label: 'No Recruiter Navigation', xPercent: 78, yPercent: 4, note: 'Top bar shows only interview progress (0 of 5) instead of recruiter links.' },
      { id: 2, label: 'Mic Ready Check', xPercent: 26, yPercent: 58, note: 'Green badge confirms microphone permission before the call begins.' },
    ],
  },
  {
    id: 'ai-screen-6',
    title: '06. Live Voice Interview',
    alt: '1440px Live Voice Interview UI displaying written sample question, AI Speaking cue, and microphone controls',
    src: `${screenAssetBase}/06-candidate-voice-interview.png`,
    width: 1440,
    height: 1024,
    journey: 'Candidate',
    hasSampleData: true,
    whatYouCanDo:
      'Listen to the AI interviewer, read the active question on screen, mute or unmute the microphone, and end the interview.',
    designDecision:
      'I showed the active question in text along with AI Speaking and Candidate Answering labels so candidates always know what was asked and when it is their turn to speak.',
    pins: [
      { id: 1, label: 'Step Progress Bar', xPercent: 76, yPercent: 4, note: 'Uses Question 2 of 5 progress rather than a stressful countdown clock.' },
      { id: 2, label: 'Written Question Card', xPercent: 50, yPercent: 48, note: 'Lets candidates read the question in case they missed anything by audio.' },
      { id: 3, label: 'Speaking Turn Indicators', xPercent: 64, yPercent: 76, note: 'Clearly highlights whether AI Speaking or Candidate Answering is active.' },
    ],
  },
  {
    id: 'ai-screen-7',
    title: '07. Interview Completed',
    alt: '1440px Interview Completed screen showing green checkmark, candidate and role summary, and review notice',
    src: `${screenAssetBase}/07-interview-completed.png`,
    width: 1440,
    height: 1024,
    journey: 'Candidate',
    hasSampleData: true,
    whatYouCanDo:
      'Confirm that the voice interview is finished and see what happens next after submitting.',
    designDecision:
      'I used one centered confirmation card showing 5 of 5 completed and a simple message explaining that the recruitment team will review the answers next.',
    pins: [
      { id: 1, label: 'Completion Confirmation', xPercent: 50, yPercent: 52, note: 'Green checkmark and role summary make it obvious the session saved cleanly.' },
      { id: 2, label: 'Next Steps Note', xPercent: 50, yPercent: 71, note: 'Reassures the candidate that the team will follow up after review.' },
    ],
  },
];

const allScreens = [...recruiterScreens, ...candidateScreens];

const galleryItems: LightboxImage[] = allScreens.map((screen) => ({
  src: screen.src,
  alt: screen.alt,
  title: screen.title,
  caption: `${screen.whatYouCanDo} ${screen.designDecision}`,
}));

function ScreenCard({ screen, galleryIndex }: { screen: Screen; galleryIndex: number }) {
  const { openGallery } = useCaseStudyLightbox();
  const [activePinId, setActivePinId] = useState<number>(screen.pins[0]?.id ?? 1);
  const activePin = screen.pins.find((p) => p.id === activePinId) ?? screen.pins[0];

  return (
    <article
      id={screen.id}
      className="scroll-mt-24 flex min-w-0 flex-col gap-5 border border-white/15 bg-[#2a2420] p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif-display text-2xl text-[#f5efe5] md:text-3xl">{screen.title}</h3>
        <div className="flex flex-wrap items-center gap-2">
          {screen.hasSampleData ? (
            <span className="border border-white/15 bg-[#221d19] px-2.5 py-0.5 text-[11px] text-[#d5cec5]">
              Sample data
            </span>
          ) : null}
          <span className="border border-[#E9D18E]/40 bg-[#221d19] px-2.5 py-0.5 font-hand text-sm text-[#E9D18E]">
            {screen.journey} · 1440px Figma UI
          </span>
        </div>
      </div>

      {/* Large 1440px Mockup with Clickable Pins & Lightbox Zoom */}
      <figure className="overflow-hidden border border-white/15 bg-[#221d19]">
        <div className="relative w-full bg-[#F7F8FC]" style={{ aspectRatio: `${screen.width} / ${screen.height}` }}>
          <img
            src={screen.src}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            loading="lazy"
            className="block h-full w-full object-contain"
          />
          {screen.pins.map((pin) => {
            const selected = pin.id === activePin?.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setActivePinId(pin.id)}
                aria-label={`Inspect note ${pin.id}: ${pin.label}`}
                aria-pressed={selected}
                style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-6 items-center justify-center rounded-full border text-xs font-bold shadow-md transition-transform focus-visible:outline-2 focus-visible:outline-[#25243B] sm:size-7 ${
                  selected
                    ? 'scale-110 border-[#25243B] bg-[#5C47C2] !text-white ring-2 ring-[#E9D18E]'
                    : 'border-[#5C47C2] bg-[#fffaf1]/95 !text-[#25243B] hover:scale-105 hover:bg-[#E9D18E]'
                }`}
              >
                {pin.id}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5">
          <p className="text-xs text-[#d5cec5]">
            <span className="font-hand text-sm text-[#E9D18E]">{activePin?.id}. {activePin?.label}:</span>{' '}
            {activePin?.note}
          </p>
          <button
            type="button"
            onClick={(event) => openGallery(galleryItems, galleryIndex, event.currentTarget)}
            className="inline-flex shrink-0 items-center gap-1.5 border border-[#b9a898]/85 bg-[#fffaf1] px-2.5 py-1 font-hand text-sm !text-[#34312f] hover:bg-[#E9D18E]"
          >
            <ZoomIn className="size-3.5" aria-hidden="true" />
            Zoom full screen
          </button>
        </div>
      </figure>

      {/* Only: What users can do + Key Design Decision & Why */}
      <dl className="case-note grid gap-4 bg-[#fffaf1] p-4 text-sm leading-relaxed text-[#4a4239] md:grid-cols-2 md:gap-6 md:p-5">
        <div>
          <dt className="font-hand text-lg !text-[#8a5e4b]">What users can do here</dt>
          <dd className="mt-1">{screen.whatYouCanDo}</dd>
        </div>
        <div>
          <dt className="font-hand text-lg !text-[#8a5e4b]">One key design decision &amp; why</dt>
          <dd className="mt-1">{screen.designDecision}</dd>
        </div>
      </dl>
    </article>
  );
}

type FilterTab = 'all' | 'recruiter' | 'candidate';

export function HighFidelitySection() {
  const [filter, setFilter] = useState<FilterTab>('all');
  const showRecruiter = filter === 'all' || filter === 'recruiter';
  const showCandidate = filter === 'all' || filter === 'candidate';
  const visible =
    filter === 'recruiter' ? recruiterScreens : filter === 'candidate' ? candidateScreens : allScreens;

  return (
    <CaseSection id="final-designs" number="06" title="Final Designs">
      <Paragraph>
        These seven 1440px desktop screens are my retrospective redesign in Figma to make the
        layout cleaner and easier to read. All candidate names, interview counts, and score bars are
        illustrative sample data.
      </Paragraph>

      <div className="flex flex-col gap-3 border-y border-white/15 py-4">
        <div role="group" aria-label="Filter final screens" className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, label: 'All 7 Screens' },
            { id: 'recruiter' as const, label: 'Recruiter (01–04)' },
            { id: 'candidate' as const, label: 'Candidate (05–07)' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[38px] border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                  active
                    ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                    : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-hand text-sm text-[#D9B7A5]">Jump to:</span>
          {visible.map((screen) => (
            <a
              key={screen.id}
              href={`#${screen.id}`}
              className="border border-white/10 bg-[#221d19] px-2.5 py-1 text-xs text-[#d5cec5] transition-colors hover:border-[#E9D18E] hover:text-[#E9D18E]"
            >
              {screen.title}
            </a>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-12">
        {showRecruiter ? (
          <div className="flex flex-col gap-8">
            <StickyNote>Recruiter Screens · 01 to 04</StickyNote>
            {recruiterScreens.map((screen, index) => (
              <ScreenCard key={screen.id} screen={screen} galleryIndex={index} />
            ))}
          </div>
        ) : null}

        {showCandidate ? (
          <div className="flex flex-col gap-8 bg-[#221d19] p-4 ring-1 ring-[#E9D18E]/25 sm:p-6 md:p-8">
            <StickyNote>Candidate Screens · 05 to 07</StickyNote>
            {candidateScreens.map((screen, index) => (
              <ScreenCard
                key={screen.id}
                screen={screen}
                galleryIndex={recruiterScreens.length + index}
              />
            ))}
          </div>
        ) : null}
      </div>
    </CaseSection>
  );
}

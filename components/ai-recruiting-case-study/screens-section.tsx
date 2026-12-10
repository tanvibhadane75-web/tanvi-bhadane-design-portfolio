'use client';

import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { CaseSection, Paragraph, StickyNote } from './primitives';
import { useCaseStudyLightbox, type LightboxImage } from './image-lightbox';

const screenAssetBase = '/images/ai-recruiting/high-fidelity';

type CalloutAnnotation = {
  id: number;
  label: string;
  xPercent: number;
  yPercent: number;
  category: string;
  explanation: string;
};

type Screen = {
  title: string;
  label: string;
  src: string;
  width: number;
  height: number;
  formatTag: string;
  wireframeLink: string;
  problemAddressed: string;
  designDecision: string;
  whatItEnables: string;
  annotations: CalloutAnnotation[];
};

const recruiterScreens: Screen[] = [
  {
    title: '01. Recruiter Dashboard',
    label: 'Recruiter Dashboard 1440px desktop UI',
    src: `${screenAssetBase}/01-recruiter-dashboard.png`,
    width: 1440,
    height: 1062,
    formatTag: '1440px Desktop Screen',
    wireframeLink: 'From 01 sketch & wireframe → kept 240px nav, 4 KPIs, and table; added 7-day chart in redesign.',
    problemAddressed:
      'Recruiters waste time switching pages just to check screening volume or spot pending candidates.',
    designDecision:
      'Grouped 4 KPI cards above a 7-day Weekly Interview Activity chart (illustrative sample data) and placed View Feedback, View Details, and Send Reminder buttons directly inside Recent Interviews rows.',
    whatItEnables:
      'Check daily screening activity and act on candidate statuses from one starting screen.',
    annotations: [
      {
        id: 1,
        label: '240px Recruiter Sidebar Navigation',
        xPercent: 8,
        yPercent: 25,
        category: 'Navigation & Hierarchy',
        explanation:
          'Left sidebar anchors core recruiter views (Dashboard, Create Interview, All Interviews, Profile) separately from candidate screens.',
      },
      {
        id: 2,
        label: 'KPI Cards & 7-Day Activity Chart',
        xPercent: 45,
        yPercent: 41,
        category: 'Hierarchy',
        explanation:
          'Top summary numbers show overall totals while the grouped bar chart compares completed and scheduled interviews across the week.',
      },
      {
        id: 3,
        label: 'Row Status Pills & Next Actions',
        xPercent: 86,
        yPercent: 72,
        category: 'Interaction & Feedback',
        explanation:
          'Color-coded badges (Completed, Scheduled, Pending) sit beside tailored row actions so recruiters jump straight to feedback or reminders.',
      },
    ],
  },
  {
    title: '02. Create Interview',
    label: 'Create Interview 1440px desktop UI',
    src: `${screenAssetBase}/02-create-interview.png`,
    width: 1440,
    height: 1046,
    formatTag: '1440px Desktop Screen',
    wireframeLink: 'From 02 paper sketch → simplified question count, difficulty, and persona chips into Duration, Type, and Sample Preview.',
    problemAddressed:
      'Long configuration forms slow setup down, yet recruiters want to know generated prompts fit the role.',
    designDecision:
      'Trimmed inputs to Job Position, Job Description, Duration, and Interview Type pills above an inline AI-Generated Interview Questions preview card.',
    whatItEnables:
      'Set up an interview quickly while checking prompt tone and relevance before generating.',
    annotations: [
      {
        id: 1,
        label: 'Focused Inputs & Type Selector',
        xPercent: 56,
        yPercent: 49,
        category: 'Hierarchy',
        explanation:
          'Technical, Behavioral, and Experience pills keep choices visible together without nested dropdown menus.',
      },
      {
        id: 2,
        label: 'Inline Question Sample Preview',
        xPercent: 52,
        yPercent: 73,
        category: 'Feedback',
        explanation:
          'Category-tagged sample questions under the form confirm how role details translate into voice prompts.',
      },
      {
        id: 3,
        label: 'High-Contrast Primary Trigger',
        xPercent: 76,
        yPercent: 93,
        category: 'Interaction',
        explanation:
          'Pairs Cancel with #5C47C2 Generate Questions / Continue so the final action stands out cleanly.',
      },
    ],
  },
  {
    title: '03. All Interviews',
    label: 'All Interviews 1440px desktop UI',
    src: `${screenAssetBase}/03-all-interviews.png`,
    width: 1440,
    height: 1024,
    formatTag: '1440px Desktop Screen',
    wireframeLink: 'From 03 sketch & wireframe → kept full table and pagination; added Type and Date filter dropdowns.',
    problemAddressed:
      'Showing every historical candidate record on Dashboard makes the home screen noisy as applicant volume grows.',
    designDecision:
      'Moved the full paginated cohort table onto a separate directory page pairing search with Status, Type, and Date dropdowns.',
    whatItEnables:
      'Keep Dashboard clean while filtering larger candidate groups in seconds.',
    annotations: [
      {
        id: 1,
        label: 'Orientation Metric Strip',
        xPercent: 46,
        yPercent: 17,
        category: 'Navigation & Context',
        explanation:
          'Consistent Total, Completed, Scheduled, and Pending counters keep totals visible when switching from Dashboard.',
      },
      {
        id: 2,
        label: 'Multi-Criteria Search & Filters',
        xPercent: 74,
        yPercent: 30,
        category: 'Interaction',
        explanation:
          'Search bar pairs with Status, Type, and Date filters right above column headers for quick narrowing.',
      },
      {
        id: 3,
        label: 'Paginated Cohort Table',
        xPercent: 89,
        yPercent: 81,
        category: 'Hierarchy',
        explanation:
          'Uniform rows, status pills, and Previous / Next pagination keep longer lists organized.',
      },
    ],
  },
  {
    title: '04. Interview Details & AI Feedback',
    label: 'Interview Details & AI Feedback 1440px desktop UI',
    src: `${screenAssetBase}/04-interview-details-ai-feedback.png`,
    width: 1440,
    height: 1146,
    formatTag: '1440px Desktop Screen',
    wireframeLink: 'From 04 sketch & wireframe → replaced blank feedback lines and audio scrubber with Strengths/Improvement cards and Q&A highlights.',
    problemAddressed:
      'Listening end-to-end through raw audio or reading long text blocks slows first-round candidate comparisons.',
    designDecision:
      'Ordered feedback top-down: candidate summary bar, 4 illustrative category score cards, side-by-side Strengths and Improvement cards, and timestamped Q&A highlights.',
    whatItEnables:
      'Compare signals faster and scan key answers without listening to the entire recording first.',
    annotations: [
      {
        id: 1,
        label: 'Illustrative Category Scores',
        xPercent: 44,
        yPercent: 33,
        category: 'Hierarchy & Feedback',
        explanation:
          'Overall, Communication, Role Skills, and Problem-solving bars (marked as sample data) give an immediate baseline.',
      },
      {
        id: 2,
        label: 'Strengths & Improvement Synthesis',
        xPercent: 58,
        yPercent: 59,
        category: 'Hierarchy',
        explanation:
          'Green and amber bullet cards separate candidate strengths from improvement areas cleanly.',
      },
      {
        id: 3,
        label: 'Timestamped Q&A Highlights',
        xPercent: 55,
        yPercent: 83,
        category: 'Navigation & Review',
        explanation:
          'Key prompts and response summaries carry timestamps (02:14, 11:40) for selective review.',
      },
    ],
  },
];

const candidateScreens: Screen[] = [
  {
    title: '05. Candidate Interview: Instructions',
    label: 'Candidate Interview Instructions 1440px desktop UI',
    src: `${screenAssetBase}/05-candidate-interview-instructions.png`,
    width: 1440,
    height: 1024,
    formatTag: '1440px Desktop Screen',
    wireframeLink: 'From 05 wireframe → excluded recruiter navigation and paired rules + mic-ready badge beside the standby AI card.',
    problemAddressed:
      'Automated voice screens feel stressful when applicants cannot confirm mic setup or what happens right after clicking Start.',
    designDecision:
      'Left recruiter navigation out completely and placed 4 short rules plus a green mic-ready pill beside a standby AI Interviewer launch card.',
    whatItEnables:
      'Confirm audio readiness upfront and begin the interview only when ready.',
    annotations: [
      {
        id: 1,
        label: 'Candidate-Only Progress Header',
        xPercent: 78,
        yPercent: 4,
        category: 'Navigation',
        explanation:
          'Uses one clean header showing Interview Progress: 0 of 5 with zero recruiter controls visible.',
      },
      {
        id: 2,
        label: '4 Brief Rules & Mic Ready Pill',
        xPercent: 26,
        yPercent: 58,
        category: 'Feedback',
        explanation:
          'Replaces separate wireframe test buttons with clear preparation rules anchored by a green Microphone permission granted pill.',
      },
      {
        id: 3,
        label: 'Standby AI Stage & Start CTA',
        xPercent: 72,
        yPercent: 66,
        category: 'Interaction',
        explanation:
          'Shows AI Speaking: Standby, Your Turn: Waiting, and Mic On before clicking Start Interview.',
      },
    ],
  },
  {
    title: '06. Candidate Voice Interview: Live',
    label: 'Candidate Voice Interview Live 1440px desktop UI',
    src: `${screenAssetBase}/06-candidate-voice-interview.png`,
    width: 1440,
    height: 1024,
    formatTag: '1440px Desktop Screen',
    wireframeLink: 'From 06 sketches & wireframe → dropped recruiter sidebar in sketch 06; added visible prompt text and turn dock in redesign.',
    problemAddressed:
      'Audio-only prompts leave candidates unsure which question is active or whether the AI is still speaking or waiting.',
    designDecision:
      'Centered one written question card under the AI is speaking stage and added an explicit AI Speaking / Candidate Answering toggle dock below.',
    whatItEnables:
      'Focus on one question at a time with clear visual turn-taking and microphone control.',
    annotations: [
      {
        id: 1,
        label: 'Step Progress vs. Open Timer',
        xPercent: 76,
        yPercent: 4,
        category: 'Feedback & Pacing',
        explanation:
          'Shows Question 2 of 5 progress segments instead of a ticking timer so pacing feels calmer.',
      },
      {
        id: 2,
        label: 'Written Prompt Paired With Audio',
        xPercent: 50,
        yPercent: 48,
        category: 'Hierarchy',
        explanation:
          'Displays Sample Question 2 clearly inside the center card so candidates can read along while listening.',
      },
      {
        id: 3,
        label: 'Explicit Turn & Mic Control Dock',
        xPercent: 64,
        yPercent: 76,
        category: 'Interaction & Feedback',
        explanation:
          'Separates AI Speaking from Candidate Answering beside Microphone Standby, Mute Microphone, and End Interview.',
      },
    ],
  },
  {
    title: '07. Interview Completed',
    label: 'Interview Completed 1440px desktop UI',
    src: `${screenAssetBase}/07-interview-completed.png`,
    width: 1440,
    height: 1024,
    formatTag: '1440px Desktop Screen',
    wireframeLink: 'From 07 wireframe → kept centered summary layout; replaced Back to Home button with a team review notice.',
    problemAddressed:
      'Abruptly ending a voice call leaves candidates wondering whether answers saved or what happens next.',
    designDecision:
      'Centered a clean confirmation card pairing 5 of 5 Completed progress, role summary, and a plain-language next-steps notice.',
    whatItEnables:
      'Confirm session submission right away with clear follow-up expectations.',
    annotations: [
      {
        id: 1,
        label: '5 of 5 Completed Progress Bar',
        xPercent: 76,
        yPercent: 4,
        category: 'Navigation & Closure',
        explanation:
          'Closes the same 5-step header bar shared across Instructions (0 of 5) and Live Voice (2 of 5).',
      },
      {
        id: 2,
        label: 'Centered Submission Summary',
        xPercent: 50,
        yPercent: 52,
        category: 'Feedback',
        explanation:
          'Green checkmark, Candidate, Position, and Completed pill confirm submission cleanly with no extra clutter.',
      },
      {
        id: 3,
        label: 'Next-Steps Expectation Banner',
        xPercent: 50,
        yPercent: 71,
        category: 'Clarity',
        explanation:
          'States clearly that the recruitment team will review responses and reach out with next steps.',
      },
    ],
  },
];

const allScreens = [...recruiterScreens, ...candidateScreens];

const galleryItems: LightboxImage[] = allScreens.map((screen) => ({
  src: screen.src,
  alt: screen.label,
  title: screen.title,
  caption: `${screen.problemAddressed} ${screen.designDecision}`,
}));

type JourneyFilter = 'all' | 'recruiter' | 'candidate';

function ScreenEntry({
  screen,
  galleryIndex,
  isFocused,
}: {
  screen: Screen;
  galleryIndex: number;
  isFocused?: boolean;
}) {
  const { openGallery } = useCaseStudyLightbox();
  const [activePinId, setActivePinId] = useState<number>(screen.annotations[0]?.id ?? 1);

  const activeCallout =
    screen.annotations.find((item) => item.id === activePinId) ?? screen.annotations[0];
  const screenId = `ai-screen-${galleryIndex + 1}`;

  return (
    <article
      id={screenId}
      className={`scroll-mt-24 flex min-w-0 flex-col gap-5 border bg-[#2a2420] p-4 sm:p-6 ${
        isFocused ? 'border-[#E9D18E] ring-1 ring-[#E9D18E]/40' : 'border-white/15'
      }`}
    >
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif-display text-2xl text-[#f5efe5]">{screen.title}</h3>
          <span className="border border-[#E9D18E]/40 bg-[#221d19] px-2.5 py-0.5 font-hand text-sm text-[#E9D18E]">
            {screen.formatTag}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-[#e6c7a8]">{screen.wireframeLink}</p>
      </div>

      {/* Problem -> Design Decision -> What It Enables */}
      <dl className="case-note grid gap-3 bg-[#fffaf1] p-4 text-xs leading-relaxed text-[#4a4239] md:grid-cols-3 md:gap-5">
        <div>
          <dt className="font-hand text-base !text-[#8a5e4b]">Problem addressed</dt>
          <dd className="mt-1">{screen.problemAddressed}</dd>
        </div>
        <div>
          <dt className="font-hand text-base !text-[#8a5e4b]">Design decision</dt>
          <dd className="mt-1">{screen.designDecision}</dd>
        </div>
        <div>
          <dt className="font-hand text-base !text-[#8a5e4b]">What it enables</dt>
          <dd className="mt-1">{screen.whatItEnables}</dd>
        </div>
      </dl>

      {/* Interactive Annotated 1440px Desktop Frame */}
      <figure className="w-full min-w-0 max-w-full overflow-hidden border border-white/15 bg-[#2a2420] shadow-[0_18px_30px_-24px_rgba(0,0,0,.7)]">
        <div aria-hidden="true" className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9c604e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E9D18E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#8a9a7b]" />
          </div>
          <span className="font-hand text-sm text-[#d5cec5]">
            {screen.formatTag} · Select pins 1 to {screen.annotations.length} to inspect callouts
          </span>
        </div>

        <div className="relative w-full bg-[#F7F8FC]" style={{ aspectRatio: `${screen.width} / ${screen.height}` }}>
          <img
            src={screen.src}
            alt={screen.label}
            width={screen.width}
            height={screen.height}
            loading="lazy"
            className="block h-full w-full object-contain"
          />

          {/* Interactive Numbered Hotspot Pins */}
          {screen.annotations.map((pin) => {
            const isSelected = pin.id === activeCallout?.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setActivePinId(pin.id)}
                aria-label={`Inspect callout ${pin.id}: ${pin.label}`}
                aria-pressed={isSelected}
                style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-6 items-center justify-center rounded-full border text-xs font-bold shadow-md transition duration-[120ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25243B] sm:size-7 motion-reduce:transition-none ${
                  isSelected
                    ? 'scale-110 border-[#25243B] bg-[#5C47C2] !text-white ring-2 ring-[#E9D18E]'
                    : 'border-[#5C47C2] bg-[#fffaf1]/95 !text-[#25243B] hover:scale-105 hover:bg-[#E9D18E]'
                }`}
              >
                {pin.id}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2">
          <span className="font-hand text-sm text-[#d5cec5]">
            Active callout {activeCallout?.id ?? 1} of {screen.annotations.length}
          </span>
          <button
            type="button"
            onClick={(event) => openGallery(galleryItems, galleryIndex, event.currentTarget)}
            aria-label={`Inspect ${screen.title} 1440px desktop screenshot in full view`}
            className="inline-flex items-center gap-1.5 border border-[#b9a898]/85 bg-[#fffaf1] px-2.5 py-1 font-hand text-sm !text-[#34312f] shadow-xs transition duration-[120ms] ease-out hover:bg-[#E9D18E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E] motion-reduce:transition-none"
          >
            <ZoomIn className="size-3.5" aria-hidden="true" />
            Zoom 1440px screen
          </button>
        </div>
      </figure>

      {/* Callout Selector Pills & Active Annotation Card */}
      <div className="flex flex-col gap-3">
        <div
          role="tablist"
          aria-label={`${screen.title} interface annotations`}
          onKeyDown={(event) => {
            const currentIdx = screen.annotations.findIndex((item) => item.id === activeCallout?.id);
            if (currentIdx === -1) return;
            if (event.key === 'ArrowRight') {
              event.preventDefault();
              const next = screen.annotations[(currentIdx + 1) % screen.annotations.length];
              if (next) setActivePinId(next.id);
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault();
              const prev =
                screen.annotations[
                  (currentIdx - 1 + screen.annotations.length) % screen.annotations.length
                ];
              if (prev) setActivePinId(prev.id);
            }
          }}
          className="flex flex-wrap gap-2"
        >
          {screen.annotations.map((item) => {
            const isSelected = item.id === activeCallout?.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActivePinId(item.id)}
                className={`inline-flex min-h-[38px] items-center gap-2 border px-3 py-1.5 text-xs font-medium transition duration-[120ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E] motion-reduce:transition-none ${
                  isSelected
                    ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                    : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E] hover:text-[#E9D18E]'
                }`}
              >
                <span className="font-mono font-bold">{item.id}.</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {activeCallout ? (
          <div className="case-note bg-[#fffaf1] p-4 text-sm leading-relaxed text-[#4a4239] sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-hand text-lg !text-[#8a5e4b]">
                callout {activeCallout.id} · {activeCallout.label}
              </p>
              <span className="border border-[#e2d9ce] bg-[#f6f1e8] px-2 py-0.5 text-[11px] font-medium text-[#625c55]">
                {activeCallout.category}
              </span>
            </div>
            <p className="mt-1.5">{activeCallout.explanation}</p>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function HighFidelitySection() {
  const [journeyFilter, setJourneyFilter] = useState<JourneyFilter>('all');
  const [focusedScreenTitle, setFocusedScreenTitle] = useState<string>(allScreens[0].title);

  const showRecruiter = journeyFilter === 'all' || journeyFilter === 'recruiter';
  const showCandidate = journeyFilter === 'all' || journeyFilter === 'candidate';
  const visibleScreens =
    journeyFilter === 'recruiter'
      ? recruiterScreens
      : journeyFilter === 'candidate'
        ? candidateScreens
        : allScreens;

  return (
    <CaseSection id="final-ui" number="07" title="Final UI">
      <Paragraph>
        These seven 1440px desktop screens bring together the user flows, wireframe updates, and visual system in my retrospective Figma redesign. They are split into Recruiter Workspace screens (01-04) and Candidate Voice screens (05-07). Filter by journey, jump directly to a screen below, or select pins 1 to 3 on any screen to inspect layout and feedback choices.
      </Paragraph>

      <div className="flex flex-col gap-4 border-y border-white/15 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-hand text-lg text-[#e6c7a8]">Explore 1440px Desktop Walkthrough</span>
          <div role="group" aria-label="Filter final screens by user journey" className="flex flex-wrap gap-2">
            {[
              { id: 'all' as const, label: 'All 7 Screens' },
              { id: 'recruiter' as const, label: 'Recruiter (01-04)' },
              { id: 'candidate' as const, label: 'Candidate (05-07)' },
            ].map((tab) => {
              const isActive = journeyFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setJourneyFilter(tab.id);
                    const nextFirst =
                      tab.id === 'candidate' ? candidateScreens[0].title : recruiterScreens[0].title;
                    setFocusedScreenTitle(nextFirst);
                  }}
                  aria-pressed={isActive}
                  className={`min-h-[38px] border px-3 py-1.5 text-xs font-medium transition duration-[120ms] ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] motion-reduce:transition-none ${
                    isActive
                      ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                      : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E] hover:text-[#E9D18E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div aria-label="Jump to screen in gallery" className="flex flex-wrap items-center gap-2">
          <span className="font-hand text-sm text-[#D9B7A5]">Jump to screen:</span>
          {visibleScreens.map((screen) => {
            const globalIndex = allScreens.findIndex((item) => item.title === screen.title);
            const isSelected = focusedScreenTitle === screen.title;
            return (
              <a
                key={screen.title}
                href={`#ai-screen-${globalIndex + 1}`}
                onClick={() => setFocusedScreenTitle(screen.title)}
                aria-current={isSelected ? 'true' : undefined}
                className={`inline-flex min-h-[36px] items-center border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                  isSelected
                    ? 'border-[#E9D18E] bg-[#E9D18E]/15 text-[#E9D18E]'
                    : 'border-white/10 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E]/50 hover:text-[#f5efe5]'
                }`}
              >
                {screen.title}
              </a>
            );
          })}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-14">
        {showRecruiter ? (
          <div className="flex min-w-0 flex-col gap-10">
            <StickyNote>Recruiter Experience · 1440px Desktop (01-04)</StickyNote>
            {recruiterScreens.map((screen, index) => (
              <ScreenEntry
                key={screen.title}
                screen={screen}
                galleryIndex={index}
                isFocused={focusedScreenTitle === screen.title}
              />
            ))}
          </div>
        ) : null}

        {showCandidate ? (
          <div className="flex min-w-0 flex-col gap-10 bg-[#221d19] p-4 ring-1 ring-[#E9D18E]/25 sm:p-6 md:p-8">
            <StickyNote>Candidate Experience · 1440px Desktop (05-07)</StickyNote>
            {candidateScreens.map((screen, index) => (
              <ScreenEntry
                key={screen.title}
                screen={screen}
                galleryIndex={recruiterScreens.length + index}
                isFocused={focusedScreenTitle === screen.title}
              />
            ))}
          </div>
        ) : null}
      </div>

      <Paragraph>
        Building both experiences took close collaboration between design and engineering, with clear boundaries between what I owned and what our four-member team built together.
      </Paragraph>
    </CaseSection>
  );
}

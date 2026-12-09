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
  summary: string;
  evolutionNote: string;
  problemNeed: string;
  approachWhy: string;
  userOutcome: string;
  annotations: CalloutAnnotation[];
};

const recruiterScreens: Screen[] = [
  {
    title: '01 — Recruiter Dashboard',
    label: 'Recruiter Dashboard 1440px desktop UI',
    src: `${screenAssetBase}/01-recruiter-dashboard.png`,
    width: 1440,
    height: 1062,
    formatTag: '1440px Desktop Screen',
    summary:
      'Gives recruiters a single daily starting point connecting pipeline KPIs, weekly activity, and immediate row-level interview actions.',
    evolutionNote:
      'Connected from Stage 2 (01 — Recruiter Dashboard sketch & wireframe): carried over the 240px sidebar, 4 summary KPIs, and Recent Interviews table, while introducing the 7-day activity chart in the retrospective Figma redesign.',
    problemNeed:
      'Initial screening slows down when recruiters must open separate pages just to see interview volume or spot candidates awaiting follow-up.',
    approachWhy:
      'Grouped the 4 KPI counters above a 7-day Weekly Interview Activity bar chart (using illustrative sample data) and placed contextual actions directly inside each recent table row.',
    userOutcome:
      'Enables recruiters to gauge screening activity at a glance and open feedback or send reminders without extra navigation hops.',
    annotations: [
      {
        id: 1,
        label: 'Focused 240px Workspace Sidebar',
        xPercent: 8,
        yPercent: 25,
        category: 'Navigation & Hierarchy',
        explanation:
          'Fixed left rail anchors core recruiter workflows (Dashboard, Create Interview, All Interviews, Profile) separately from the distraction-free candidate experience.',
      },
      {
        id: 2,
        label: '4 KPI Cards & 7-Day Activity Chart',
        xPercent: 45,
        yPercent: 41,
        category: 'At-a-Glance Orientation',
        explanation:
          'Pairs the wireframe KPI summary strip with a Weekly Interview Activity bar chart added in the retrospective redesign (illustrative sample data) to highlight weekly volume.',
      },
      {
        id: 3,
        label: 'Semantic Statuses & Direct Actions',
        xPercent: 86,
        yPercent: 72,
        category: 'Feedback & Action Pattern',
        explanation:
          'Color-coded pills (Completed, Scheduled, Pending) sit beside tailored next actions (View Feedback, View Details, Send Reminder) so recruiters act in one click.',
      },
    ],
  },
  {
    title: '02 — Create Interview',
    label: 'Create Interview 1440px desktop UI',
    src: `${screenAssetBase}/02-create-interview.png`,
    width: 1440,
    height: 1046,
    formatTag: '1440px Desktop Screen',
    summary:
      'Guides recruiters through defining role criteria while previewing sample AI-generated interview questions on the same screen.',
    evolutionNote:
      'Connected from Stage 2 (02 — Create Interview paper sketch): intentionally simplified question count, difficulty, language, and AI persona chips into Duration, Interview Type pills, and a live Sample Preview card.',
    problemNeed:
      'Overly dense configuration forms add setup friction, yet recruiters still want reassurance that prompts fit the role before launching.',
    approachWhy:
      'Separated essential setup fields (Job Position, Job Description, Duration, Technical/Behavioral/Experience pills) cleanly above an AI-Generated Interview Questions preview card.',
    userOutcome:
      'Cuts setup steps while allowing recruiters to verify prompt direction before generating the interview.',
    annotations: [
      {
        id: 1,
        label: 'Simplified Role & Focus Setup',
        xPercent: 56,
        yPercent: 49,
        category: 'Progressive Simplification',
        explanation:
          'Condensed earlier sketch parameters into focused inputs and segmented Interview Type pills (Technical, Behavioral, Experience) matching the design system.',
      },
      {
        id: 2,
        label: 'Inline Question Sample Preview',
        xPercent: 52,
        yPercent: 73,
        category: 'Trust & Feedback',
        explanation:
          'Displays category-tagged sample prompts directly beneath the form so recruiters can preview how the AI frames questions before creating the session.',
      },
      {
        id: 3,
        label: 'High-Contrast Primary CTA',
        xPercent: 76,
        yPercent: 93,
        category: 'Interaction Clarity',
        explanation:
          'Pairs neutral Cancel with #5C47C2 Generate Questions / Continue (6.1:1 contrast) so the final creation trigger stands out clearly.',
      },
    ],
  },
  {
    title: '03 — All Interviews',
    label: 'All Interviews 1440px desktop UI',
    src: `${screenAssetBase}/03-all-interviews.png`,
    width: 1440,
    height: 1024,
    formatTag: '1440px Desktop Screen',
    summary:
      'Separates full pipeline search, multi-criteria filtering, and cohort pagination from the daily dashboard overview.',
    evolutionNote:
      'Connected from Stage 2 (03 — All Interviews sketch & wireframe): carried over dedicated table pagination while adding top summary counters and Type / Date filter controls.',
    problemNeed:
      'Listing every candidate record inside the home overview makes the workspace noisy as soon as multiple openings run concurrently.',
    approachWhy:
      'Kept 4 summary counters across the top for orientation, then dedicated the main canvas to search + Status/Type/Date filters and Previous/Next pagination.',
    userOutcome:
      'Keeps the daily dashboard focused while letting recruiters narrow larger cohorts by candidate, interview type, or follow-up status.',
    annotations: [
      {
        id: 1,
        label: 'Pipeline Counter Strip',
        xPercent: 46,
        yPercent: 17,
        category: 'Information Architecture',
        explanation:
          'Maintains consistent top metrics (Total, Completed, Scheduled, Pending) so switching from Dashboard keeps pipeline context visible.',
      },
      {
        id: 2,
        label: 'Search & Multi-Criteria Filters',
        xPercent: 74,
        yPercent: 30,
        category: 'Scanning & Discovery',
        explanation:
          'Expands the wireframe Search / All Status controls with Interview Type and Date filters above column headers.',
      },
      {
        id: 3,
        label: 'Cohort Table & Pagination',
        xPercent: 89,
        yPercent: 81,
        category: 'Scalable List Pattern',
        explanation:
          'Clean tabular rows with standardized badges and Previous / Next controls keep longer lists organized without crowding Dashboard.',
      },
    ],
  },
  {
    title: '04 — Interview Details & AI Feedback',
    label: 'Interview Details & AI Feedback 1440px desktop UI',
    src: `${screenAssetBase}/04-interview-details-ai-feedback.png`,
    width: 1440,
    height: 1146,
    formatTag: '1440px Desktop Screen',
    summary:
      'Organizes post-interview evaluation from top-level score signals down to strengths, improvement notes, and timestamped Q&A highlights.',
    evolutionNote:
      'Connected from Stage 2 (04 — Interview Details sketch & wireframe): evolved placeholder lines and an audio scrubber bar into structured Strengths/Improvement cards and timestamped Q&A highlights.',
    problemNeed:
      'Listening end-to-end through raw interview audio and dense text blocks slows down first-round screening decisions.',
    approachWhy:
      'Structured evaluation top-down: candidate context strip, 4 category scores (explicitly marked as illustrative sample data), side-by-side Strengths and Improvement notes, and timestamped Q&A highlights.',
    userOutcome:
      'Allows recruiters to compare candidate signals quickly and jump straight to relevant response moments.',
    annotations: [
      {
        id: 1,
        label: 'Illustrative Score Breakdown',
        xPercent: 44,
        yPercent: 33,
        category: 'Hierarchy & Transparency',
        explanation:
          'Preserves the wireframe 4-metric breakdown (Overall, Communication, Role Skills, Problem-solving) clearly labeled as illustrative sample data.',
      },
      {
        id: 2,
        label: 'Strengths & Areas for Improvement',
        xPercent: 58,
        yPercent: 59,
        category: 'Scannable Synthesis',
        explanation:
          'Replaces blank wireframe lines with structured green/amber bullet cards so positive signals and follow-up gaps stand apart visually.',
      },
      {
        id: 3,
        label: 'Timestamped Q&A Highlights',
        xPercent: 55,
        yPercent: 83,
        category: 'Review Efficiency',
        explanation:
          'Summarizes key prompts and candidate responses with timestamps (02:14, 11:40) instead of forcing linear audio playback first.',
      },
    ],
  },
];

const candidateScreens: Screen[] = [
  {
    title: '05 — Candidate Interview — Instructions',
    label: 'Candidate Interview Instructions 1440px desktop UI',
    src: `${screenAssetBase}/05-candidate-interview-instructions.png`,
    width: 1440,
    height: 1024,
    formatTag: '1440px Desktop Screen',
    summary:
      'Prepares candidates calmly and confirms microphone permission before the live AI voice interview begins.',
    evolutionNote:
      'Connected from Stage 2 (05 — Candidate Instructions wireframe): kept recruiter navigation out completely and unified separate Test Mic / Test Audio buttons into an active readiness badge beside the standby AI card.',
    problemNeed:
      'Candidates entering an automated voice screen often worry about microphone setup or what happens immediately after clicking start.',
    approachWhy:
      'Paired 4 brief rules and a green Microphone permission granted indicator on the left with a standby AI Interviewer panel (AI Speaking: Standby, Your Turn: Waiting, Start Interview) on the right.',
    userOutcome:
      'Removes hardware guesswork upfront and leaves the candidate fully in control of starting the interview.',
    annotations: [
      {
        id: 1,
        label: 'Linear Progress Header (No Recruiter Nav)',
        xPercent: 78,
        yPercent: 4,
        category: 'Separation of Journeys',
        explanation:
          'Drops the recruiter sidebar completely in favor of a calm header showing Interview Progress: 0 of 5.',
      },
      {
        id: 2,
        label: 'Before You Start + Mic Ready Pill',
        xPercent: 26,
        yPercent: 58,
        category: 'Pre-Flight Reassurance',
        explanation:
          'Turns the wireframe checklist and dual hardware test buttons into 4 readable rules anchored by an explicit green Ready status indicator.',
      },
      {
        id: 3,
        label: 'Standby AI Stage & Explicit Launch',
        xPercent: 72,
        yPercent: 66,
        category: 'Predictable Audio Entry',
        explanation:
          'Shows AI Speaking: Standby and Mic On before activation so the Start Interview CTA feels calm and predictable.',
      },
    ],
  },
  {
    title: '06 — Candidate Voice Interview — Live',
    label: 'Candidate Voice Interview Live 1440px desktop UI',
    src: `${screenAssetBase}/06-candidate-voice-interview.png`,
    width: 1440,
    height: 1024,
    formatTag: '1440px Desktop Screen',
    summary:
      'Provides a focused live stage anchored on the active question and unmistakable AI-speaking vs. candidate-answering states.',
    evolutionNote:
      'Connected from Stage 2 (06 — earlier sidebar draft → revised candidate-only sketch → wireframe): added discrete Question 2 of 5 progress, written prompt visibility, and an explicit turn-taking dock.',
    problemNeed:
      'Audio-only interviews can disorient applicants if they forget the question mid-answer or cannot tell whether the AI is speaking or listening.',
    approachWhy:
      'Kept the stage centered around the four-bar audio-wave AI Interviewer badge, visible prompt card (Sample Question 2), and an explicit bottom turn indicator (AI Speaking | Candidate Answering).',
    userOutcome:
      'Keeps attention anchored on one prompt at a time with unambiguous visual turn-taking and microphone controls.',
    annotations: [
      {
        id: 1,
        label: 'Step Progress vs. Countdown Pressure',
        xPercent: 76,
        yPercent: 4,
        category: 'Pacing & Calmness',
        explanation:
          'Replaced the open wireframe timer badge with Question 2 of 5 progress bars so candidates see progression without clock stress.',
      },
      {
        id: 2,
        label: 'Paired Audio & Written Question Card',
        xPercent: 50,
        yPercent: 48,
        category: 'Accessibility & Clarity',
        explanation:
          'Displays Sample Question 2 in readable text alongside the AI is speaking badge rather than relying on audio alone.',
      },
      {
        id: 3,
        label: 'Explicit Turn-Taking & Safety Dock',
        xPercent: 64,
        yPercent: 76,
        category: 'Voice Interaction State',
        explanation:
          'Separates AI Speaking from Candidate Answering beside Microphone Standby, Mute Microphone, and End Interview actions.',
      },
    ],
  },
  {
    title: '07 — Interview Completed',
    label: 'Interview Completed 1440px desktop UI',
    src: `${screenAssetBase}/07-interview-completed.png`,
    width: 1440,
    height: 1024,
    formatTag: '1440px Desktop Screen',
    summary:
      'Confirms voice interview submission clearly and sets straightforward next-step expectations.',
    evolutionNote:
      'Connected from Stage 2 (07 — Interview Completed wireframe): preserved the centered confirmation hierarchy while replacing the Back to Home button with a clear team review expectation banner.',
    problemNeed:
      'Ending a live voice session without explicit closure leaves candidates wondering whether answers saved or what happens next.',
    approachWhy:
      'Paired 5 of 5 Completed header steps with a centered green confirmation badge, Candidate/Position/Status box, and a soft lavender review notice.',
    userOutcome:
      'Provides immediate certainty that responses were submitted cleanly and explains how follow-up works.',
    annotations: [
      {
        id: 1,
        label: 'Completed 5 of 5 Header Closure',
        xPercent: 76,
        yPercent: 4,
        category: 'Journey Continuity',
        explanation:
          'Closes the same 5-step progress indicator introduced in Instructions (0 of 5) and Live Voice (2 of 5).',
      },
      {
        id: 2,
        label: 'Single Centered Confirmation Card',
        xPercent: 50,
        yPercent: 52,
        category: 'Calm Feedback',
        explanation:
          'Retains the wireframe summary card showing Candidate, Position, and semantic Completed pill with zero distracting clutter.',
      },
      {
        id: 3,
        label: 'Plain-Language Next-Step Notice',
        xPercent: 50,
        yPercent: 71,
        category: 'Candidate Expectations',
        explanation:
          'Replaces a generic navigation button with clear confirmation that the recruitment team will review responses and follow up.',
      },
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

type JourneyFilter = 'all' | 'recruiter' | 'candidate';

function ScreenEntry({ screen, galleryIndex }: { screen: Screen; galleryIndex: number }) {
  const { openGallery } = useCaseStudyLightbox();
  const [activePinId, setActivePinId] = useState<number>(screen.annotations[0]?.id ?? 1);
  const [showRationale, setShowRationale] = useState<boolean>(false);

  const activeCallout =
    screen.annotations.find((item) => item.id === activePinId) ?? screen.annotations[0];

  return (
    <article className="flex min-w-0 flex-col gap-5 border border-white/15 bg-[#2a2420] p-4 sm:p-6">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif-display text-2xl text-[#f5efe5]">{screen.title}</h3>
          <span className="border border-[#E9D18E]/40 bg-[#221d19] px-2.5 py-0.5 font-hand text-sm text-[#E9D18E]">
            {screen.formatTag}
          </span>
        </div>
        <Paragraph>{screen.summary}</Paragraph>
        <p className="text-xs leading-relaxed text-[#e6c7a8]">{screen.evolutionNote}</p>
      </div>

      {/* Interactive Annotated 1440px Desktop Frame */}
      <figure className="w-full min-w-0 max-w-full overflow-hidden border border-white/15 bg-[#2a2420] shadow-[0_18px_30px_-24px_rgba(0,0,0,.7)]">
        <div aria-hidden="true" className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9c604e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E9D18E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#8a9a7b]" />
          </div>
          <span className="font-hand text-sm text-[#d5cec5]">
            {screen.formatTag} · Select pins 1–{screen.annotations.length} to inspect callouts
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
        <div role="tablist" aria-label={`${screen.title} interface annotations`} className="flex flex-wrap gap-2">
          {screen.annotations.map((item) => {
            const isSelected = item.id === activeCallout?.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActivePinId(item.id)}
                className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-medium transition duration-[120ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E] motion-reduce:transition-none ${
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

            <div className="mt-3 border-t border-[#e2d9ce] pt-3">
              <button
                type="button"
                onClick={() => setShowRationale((prev) => !prev)}
                aria-expanded={showRationale}
                className="font-hand text-base !text-[#8a5e4b] underline underline-offset-4 hover:!text-[#6c4333]"
              >
                {showRationale ? 'Hide screen decision summary ↑' : 'Read screen problem → approach → outcome ↓'}
              </button>
              {showRationale ? (
                <dl className="mt-2.5 flex flex-col gap-1.5 text-xs text-[#4a4239]">
                  <div>
                    <dt className="inline font-semibold text-[#34312f]">Problem addressed: </dt>
                    <dd className="inline">{screen.problemNeed}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#34312f]">Chosen approach: </dt>
                    <dd className="inline">{screen.approachWhy}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#34312f]">What it enables: </dt>
                    <dd className="inline">{screen.userOutcome}</dd>
                  </div>
                </dl>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function HighFidelitySection() {
  const [journeyFilter, setJourneyFilter] = useState<JourneyFilter>('all');

  const showRecruiter = journeyFilter === 'all' || journeyFilter === 'recruiter';
  const showCandidate = journeyFilter === 'all' || journeyFilter === 'candidate';

  return (
    <CaseSection id="final-ui" number="07" title="Final UI">
      <Paragraph>
        These seven 1440px desktop screens bring together the mapped user flows, wireframe pivots, and visual system in my retrospective Figma redesign — organized cleanly into Recruiter Workspace screens (01–04) and Candidate Voice screens (05–07). Click any numbered pin on a screenshot or filter by journey to inspect decisions in detail.
      </Paragraph>

      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-3.5">
        <span className="font-hand text-lg text-[#e6c7a8]">Explore 1440px Desktop Walkthrough</span>
        <div role="group" aria-label="Filter final screens by user journey" className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, label: 'All 7 Screens' },
            { id: 'recruiter' as const, label: 'Recruiter (01–04)' },
            { id: 'candidate' as const, label: 'Candidate (05–07)' },
          ].map((tab) => {
            const isActive = journeyFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setJourneyFilter(tab.id)}
                aria-pressed={isActive}
                className={`border px-3 py-1.5 text-xs font-medium transition duration-[120ms] ease-out motion-reduce:transition-none ${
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

      <div className="flex min-w-0 flex-col gap-14">
        {showRecruiter ? (
          <div className="flex min-w-0 flex-col gap-10">
            <StickyNote>Recruiter Experience · 1440px Desktop (01–04)</StickyNote>
            {recruiterScreens.map((screen, index) => (
              <ScreenEntry key={screen.title} screen={screen} galleryIndex={index} />
            ))}
          </div>
        ) : null}

        {showCandidate ? (
          <div className="flex min-w-0 flex-col gap-10 bg-[#221d19] p-4 ring-1 ring-[#E9D18E]/25 sm:p-6 md:p-8">
            <StickyNote>Candidate Experience · 1440px Desktop (05–07)</StickyNote>
            {candidateScreens.map((screen, index) => (
              <ScreenEntry key={screen.title} screen={screen} galleryIndex={recruiterScreens.length + index} />
            ))}
          </div>
        ) : null}
      </div>

      <Paragraph>
        Bringing both experiences together required close collaboration across design and engineering — separating what I owned directly from what our four-member team built together.
      </Paragraph>
    </CaseSection>
  );
}

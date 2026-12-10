'use client';

import { useState, type KeyboardEvent } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ShieldAlert, ZoomIn } from 'lucide-react';
import { CaseSection, Lead, Paragraph, StickyNote } from './primitives';
import { useCaseStudyLightbox, type LightboxImage } from './image-lightbox';

const screenAssetBase = '/images/ai-recruiting/high-fidelity';

type JourneyStep = {
  id: string;
  stepNumber: string;
  title: string;
  screenTitle: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  description: string;
  keyAction: string;
  designReasoning: string;
  stateLabel: string;
};

const recruiterJourneySteps: JourneyStep[] = [
  {
    id: 'create-interview',
    stepNumber: 'Step 01',
    title: 'Create interview',
    screenTitle: '02. Create Interview',
    src: `${screenAssetBase}/02-create-interview.png`,
    width: 1440,
    height: 1046,
    alt: '1440px Create Interview screen showing Job Position, Job Description, Duration, and Interview Type controls',
    description:
      'A recruiter starts by entering the job position, pasting the role summary, choosing interview duration, and selecting Technical, Behavioral, or Experience question types.',
    keyAction: 'Fill job role details and select Duration and Interview Type pills.',
    designReasoning:
      'Early wireframes scattered question count, difficulty, and persona chips across the form. Grouping duration and interview type into visible pills reduces configuration overhead before prompt generation.',
    stateLabel: 'Recruiter Setup · Screen 02',
  },
  {
    id: 'preview-questions',
    stepNumber: 'Step 02',
    title: 'Preview interview questions',
    screenTitle: '02. Create Interview (Question Preview Card)',
    src: `${screenAssetBase}/02-create-interview.png`,
    width: 1440,
    height: 1046,
    alt: '1440px Create Interview screen highlighting the inline AI-Generated Interview Questions preview panel',
    description:
      'Before publishing an interview link, the recruiter reviews a sample set of generated prompts directly inside the setup screen to verify tone and role alignment.',
    keyAction: 'Check the inline AI-Generated Interview Questions card and confirm Generate Interview Questions.',
    designReasoning:
      'Placing the preview card inline right below the setup inputs gives recruiters confidence in what the candidate will hear without forcing extra navigation back and forth.',
    stateLabel: 'Prompt Check · Screen 02',
  },
  {
    id: 'track-candidates',
    stepNumber: 'Step 03',
    title: 'Track candidates',
    screenTitle: '03. All Interviews & Dashboard Overview',
    src: `${screenAssetBase}/03-all-interviews.png`,
    width: 1440,
    height: 1024,
    alt: '1440px All Interviews directory table with search bar, status, type, and date filters',
    description:
      'As invitations go out, recruiters filter the cohort table by status, interview type, or date alongside top-line summary counters (illustrative sample records) to spot pending or completed sessions.',
    keyAction: 'Search candidates or combine Status, Type, and Date filters to inspect progress.',
    designReasoning:
      'Keeping the full paginated table on All Interviews lets Dashboard stay compact for daily triage while still giving recruiters a structured place to monitor larger applicant groups.',
    stateLabel: 'Cohort Tracking · Screen 03',
  },
  {
    id: 'review-feedback',
    stepNumber: 'Step 04',
    title: 'Review interview feedback',
    screenTitle: '04. Interview Details & AI Feedback',
    src: `${screenAssetBase}/04-interview-details-ai-feedback.png`,
    width: 1440,
    height: 1146,
    alt: '1440px Interview Details screen displaying illustrative category scores, Strengths and Improvement cards, and timestamped Q&A highlights',
    description:
      'Once a candidate finishes a session, the recruiter opens a structured report showing illustrative category scores, side-by-side Strengths and Improvement cards, and timestamped Q&A highlights.',
    keyAction: 'Scan strengths, improvement notes, and timestamped Q&A highlights to decide next review steps.',
    designReasoning:
      'Earlier sketches relied on blank feedback lines and raw audio scrubbing. Ordering feedback from summary scores down to Q&A timestamps lets reviewers evaluate signal quickly before listening to clips.',
    stateLabel: 'Evaluation Review · Screen 04',
  },
];

const candidateJourneySteps: JourneyStep[] = [
  {
    id: 'interview-instructions',
    stepNumber: 'Step 01',
    title: 'Interview instructions',
    screenTitle: '05. Candidate Interview: Instructions',
    src: `${screenAssetBase}/05-candidate-interview-instructions.png`,
    width: 1440,
    height: 1024,
    alt: '1440px Candidate Interview Instructions screen with four concise rules and standby launch card',
    description:
      'When opening an invitation link, the candidate enters a calm waiting room with zero recruiter navigation and four short bullet rules explaining how the 5-question session works.',
    keyAction: 'Read the four short session guidelines before launching the voice room.',
    designReasoning:
      'Removing recruiter sidebar links prevents visual distraction and reinforces that the space is built solely for completing the interview.',
    stateLabel: 'Simulated Pre-Call Room · Screen 05',
  },
  {
    id: 'microphone-readiness',
    stepNumber: 'Step 02',
    title: 'Microphone readiness',
    screenTitle: '05. Candidate Interview: Standby & Mic Check',
    src: `${screenAssetBase}/05-candidate-interview-instructions.png`,
    width: 1440,
    height: 1024,
    alt: '1440px Candidate standby card displaying green Microphone permission granted pill and Start Interview CTA',
    description:
      'A visible green Microphone permission granted status badge pairs with the standby launch card showing AI Speaking: Standby, Your Turn: Waiting, and Mic On before the call begins.',
    keyAction: 'Verify microphone readiness visually and select Start Interview only when ready.',
    designReasoning:
      'Voice tools create anxiety when hardware readiness is hidden until after the call connects. Making mic status explicit upfront removes guesswork before question one begins.',
    stateLabel: 'Simulated Readiness Check · Screen 05',
  },
  {
    id: 'ai-speaking',
    stepNumber: 'Step 03',
    title: 'AI speaking',
    screenTitle: '06. Candidate Voice Interview: AI Turn',
    src: `${screenAssetBase}/06-candidate-voice-interview.png`,
    width: 1440,
    height: 1024,
    alt: '1440px Candidate Voice Interview screen with Question 2 of 5 progress bar, AI is speaking indicator, and written prompt card',
    description:
      'During the AI turn, the centered voice stage highlights AI is speaking while displaying the exact question text in the center card and step progress in the top bar.',
    keyAction: 'Listen to the voice prompt while reading the displayed question card.',
    designReasoning:
      'Audio-only prompts are easy to miss. Pairing spoken output with visible question text and a step counter keeps pacing clear without forcing candidates to memorize long prompts.',
    stateLabel: 'Simulated AI Turn · Screen 06',
  },
  {
    id: 'candidate-answering',
    stepNumber: 'Step 04',
    title: 'Candidate answering',
    screenTitle: '06. Candidate Voice Interview: Response Dock',
    src: `${screenAssetBase}/06-candidate-voice-interview.png`,
    width: 1440,
    height: 1024,
    alt: '1440px Candidate Voice Interview turn dock separating AI Speaking and Candidate Answering beside Mute Microphone and End Interview controls',
    description:
      'When the prompt finishes, the bottom control dock clarifies turn state between AI Speaking and Candidate Answering alongside Microphone Standby, Mute Microphone, and End Interview actions.',
    keyAction: 'Speak naturally during the response turn or mute/end when needed.',
    designReasoning:
      'Early wireframes blended mute and turn status together. Separating turn labels from microphone controls helps candidates tell immediately whether the system is listening.',
    stateLabel: 'Simulated Response Turn · Screen 06',
  },
  {
    id: 'interview-completed',
    stepNumber: 'Step 05',
    title: 'Interview completed',
    screenTitle: '07. Interview Completed',
    src: `${screenAssetBase}/07-interview-completed.png`,
    width: 1440,
    height: 1024,
    alt: '1440px Interview Completed screen showing green confirmation mark, questions answered badge, and recruitment team review note',
    description:
      'After the fifth prompt ends, a single centered confirmation screen verifies that all responses were recorded, shows illustrative completion status, and explains what happens next.',
    keyAction: 'Confirm session completion and close the interview tab cleanly.',
    designReasoning:
      'Ending a voice call abruptly leaves applicants unsure whether audio saved. Replacing an ambiguous home button with a clear team-review notice provides proper closure.',
    stateLabel: 'Simulated Completion · Screen 07',
  },
];

type DecisionCard = {
  id: string;
  title: string;
  tag: string;
  problemOrConsideration: string;
  designChoice: string;
  whyChosen: string;
  expectedBenefit: string;
  limitationOrAssumption: string;
};

const designDecisionCards: DecisionCard[] = [
  {
    id: 'remove-recruiter-nav',
    title: 'Removing recruiter navigation from the candidate interface',
    tag: 'Information Architecture',
    problemOrConsideration:
      'Sharing one global dashboard layout across recruiters and applicants exposes internal navigation labels and creates visual clutter during a timed voice call.',
    designChoice:
      'Removed the 240px left sidebar completely on Screens 05, 06, and 07, replacing it with a narrow top header containing only session title and question progress.',
    whyChosen:
      'Candidates enter through a dedicated invite link for a single linear task, so surrounding workspace links add zero value and heighten cognitive load.',
    expectedBenefit:
      'Keeps candidate attention anchored on microphone setup, the active prompt card, and clear voice controls.',
    limitationOrAssumption:
      'Assumes candidates do not need to manage multiple interviews from inside the same unauthenticated invite flow.',
  },
  {
    id: 'written-prompts-with-audio',
    title: 'Showing written prompts alongside audio',
    tag: 'Voice + Visual Pairing',
    problemOrConsideration:
      'Pure voice interfaces force candidates to hold multi-part interview questions in short-term memory, increasing stress if audio glitches or attention slips.',
    designChoice:
      'Placed a high-contrast white question card at the center of Screen 06 directly beneath the AI is speaking stage.',
    whyChosen:
      'Pairing spoken AI prompts with persistent text supports comprehension across accents, brief distractions, and varying audio environments.',
    expectedBenefit:
      'Reduces repeat-question interruptions and helps candidates structure calmer, more relevant spoken answers.',
    limitationOrAssumption:
      'In a production voice pipeline, displaying exact text depends on reliable synchronization between the spoken prompt and transcript feed.',
  },
  {
    id: 'question-progress-over-timer',
    title: 'Using question progress instead of relying only on a ticking timer',
    tag: 'Pacing & Emotional Safety',
    problemOrConsideration:
      'A prominent countdown clock running continuously in seconds can pressure applicants to rush through thoughts before structuring an answer.',
    designChoice:
      'Highlighted discrete Interview Progress segments (Question 2 of 5) in the top bar rather than framing the interface around a large countdown timer.',
    whyChosen:
      'Step counters answer "how far along am I?" calmly while preserving focus on the current question rather than watching seconds drop.',
    expectedBenefit:
      'Creates a steadier conversational rhythm across a five-question screening call.',
    limitationOrAssumption:
      'If teams enforce strict per-question cutoff limits later, a subtle non-intrusive warning indicator may still be needed near timeout.',
  },
  {
    id: 'separate-workspaces',
    title: 'Separating the dense recruiter workspace from the focused candidate interview room',
    tag: 'Dual-Sided Layout Strategy',
    problemOrConsideration:
      'Recruiters compare cohorts across tables, charts, and evaluation cards, whereas candidates respond to one voice turn at a time.',
    designChoice:
      'Designed Screens 01-04 around a fixed 240px sidebar, multi-column KPI rows, and paginated tables, while Screens 05-07 switch to centered single-focus stages.',
    whyChosen:
      'Both roles operate with opposite information density needs. Forcing one template onto both sides either crowds the candidate or cramps the recruiter.',
    expectedBenefit:
      'Each role sees the density suited to its job while still sharing brand typography, surface tokens, and status pills.',
    limitationOrAssumption:
      'Requires maintaining two layout shells cleanly in frontend code (sidebar workspace vs. centered interview shell).',
  },
  {
    id: 'scannable-feedback-sections',
    title: 'Organising interview feedback into scannable sections',
    tag: 'Evaluation Hierarchy',
    problemOrConsideration:
      'Early wireframes stacked long unformatted notes next to an audio scrubber, making quick comparison between multiple applicants difficult.',
    designChoice:
      'Structured Screen 04 top-down: candidate summary bar, four illustrative category cards, side-by-side Strengths and Improvement cards, and timestamped Q&A highlights.',
    whyChosen:
      'Hiring teams scan for overall fit, key strengths, risks, and supporting evidence in sequence before deciding where to inspect deeper.',
    expectedBenefit:
      'Speeds up initial review while linking highlights back to exact moments (02:14, 11:40) in the session.',
    limitationOrAssumption:
      'Assumes AI-generated summaries are reviewed critically alongside transcripts rather than treated as standalone hiring verdicts.',
  },
];

const responsibleAiConsiderations = [
  {
    title: 'Candidate consent before voice recording',
    detail:
      'Include an explicit checkbox or acknowledgement step alongside Microphone permission granted before Start Interview enables audio capture.',
  },
  {
    title: 'Clear recording and processing disclosures',
    detail:
      'State plainly before the call begins who can access the audio or transcript, how long records are retained, and how automated scoring works.',
  },
  {
    title: 'Transparent AI-generated evaluation',
    detail:
      'Label scorecards and summary bullets clearly on Screen 04 as AI-assisted draft notes derived from spoken responses rather than objective truth.',
  },
  {
    title: 'Human review of AI feedback',
    detail:
      'Pair feedback cards with timestamped Q&A evidence and require explicit recruiter confirmation before advancing or rejecting any applicant.',
  },
  {
    title: 'Error and interruption recovery',
    detail:
      'Provide visible retry/reconnect states, a repeat-question prompt option, and a calm fallback notice if the microphone disconnects mid-answer.',
  },
];

function toLightboxItem(step: JourneyStep): LightboxImage {
  return {
    src: step.src,
    alt: step.alt,
    title: `${step.title} — ${step.screenTitle}`,
    caption: `${step.description} Action: ${step.keyAction}`,
  };
}

export function GuidedJourneysSection() {
  const { openGallery } = useCaseStudyLightbox();
  const [activeJourney, setActiveJourney] = useState<'recruiter' | 'candidate'>('recruiter');
  const [stepIndexByJourney, setStepIndexByJourney] = useState<{
    recruiter: number;
    candidate: number;
  }>({
    recruiter: 0,
    candidate: 0,
  });

  const steps = activeJourney === 'recruiter' ? recruiterJourneySteps : candidateJourneySteps;
  const activeStepIndex = stepIndexByJourney[activeJourney];
  const currentStep = steps[activeStepIndex] ?? steps[0];
  const galleryItems = steps.map(toLightboxItem);

  const setCurrentStep = (index: number) => {
    const bounded = Math.max(0, Math.min(steps.length - 1, index));
    setStepIndexByJourney((prev) => ({
      ...prev,
      [activeJourney]: bounded,
    }));
  };

  const handleJourneyKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveJourney(activeJourney === 'recruiter' ? 'candidate' : 'recruiter');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveJourney(activeJourney === 'recruiter' ? 'candidate' : 'recruiter');
    }
  };

  const handleStepKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setCurrentStep((activeStepIndex + 1) % steps.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setCurrentStep((activeStepIndex - 1 + steps.length) % steps.length);
    }
  };

  return (
    <CaseSection id="guided-journeys" number="08" title="Guided Product Journeys">
      <Lead>
        Explore how the retrospective 1440px screens connect step by step across both sides of the product.
      </Lead>

      <Paragraph>
        Select either the Recruiter Journey or Candidate Journey below and step through each stage. Note that the candidate voice steps simulate turn states on top of the static Figma designs rather than playing live audio from the original VAPI integration.
      </Paragraph>

      <div className="flex flex-col gap-5 border border-white/15 bg-[#2a2420] p-4 sm:p-6">
        {/* Role Switcher & Clarification Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div
            role="tablist"
            aria-label="Select guided product journey"
            onKeyDown={handleJourneyKeyDown}
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeJourney === 'recruiter'}
              onClick={() => setActiveJourney('recruiter')}
              className={`min-h-[40px] border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                activeJourney === 'recruiter'
                  ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                  : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E]/60 hover:text-[#f5efe5]'
              }`}
            >
              Recruiter Journey (4 Steps)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeJourney === 'candidate'}
              onClick={() => setActiveJourney('candidate')}
              className={`min-h-[40px] border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                activeJourney === 'candidate'
                  ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                  : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E]/60 hover:text-[#f5efe5]'
              }`}
            >
              Candidate Journey · Simulated States (5 Steps)
            </button>
          </div>

          <span className="border border-white/15 bg-[#221d19] px-3 py-1 font-hand text-sm text-[#E9D18E]">
            {activeJourney === 'candidate'
              ? 'Simulated voice UI walkthrough · retrospective Figma screens'
              : 'Retrospective 1440px Figma workspace walkthrough'}
          </span>
        </div>

        {/* Stepper Selector */}
        <div
          role="tablist"
          aria-label={`${activeJourney === 'recruiter' ? 'Recruiter' : 'Candidate'} journey steps`}
          onKeyDown={handleStepKeyDown}
          className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5"
        >
          {steps.map((step, index) => {
            const isSelected = index === activeStepIndex;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setCurrentStep(index)}
                className={`flex min-h-[56px] flex-col items-start justify-center border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                  isSelected
                    ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                    : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E]/50 hover:text-[#f5efe5]'
                }`}
              >
                <span
                  className={`font-hand text-sm leading-tight ${
                    isSelected ? '!text-[#6b4836]' : 'text-[#D9B7A5]'
                  }`}
                >
                  {step.stepNumber}
                </span>
                <span className="mt-0.5 text-xs font-semibold leading-snug">{step.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Content + Visual Frame */}
        <div className="grid min-w-0 gap-6 lg:grid-cols-[1.35fr_0.95fr] lg:items-start">
          <figure className="min-w-0 overflow-hidden border border-white/15 bg-[#221d19]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2">
              <span className="font-hand text-sm text-[#e6c7a8]">{currentStep.stateLabel}</span>
              <button
                type="button"
                onClick={(event) => openGallery(galleryItems, activeStepIndex, event.currentTarget)}
                className="inline-flex items-center gap-1.5 border border-[#b9a898]/80 bg-[#fffaf1] px-2.5 py-1 font-hand text-xs !text-[#34312f] hover:bg-[#E9D18E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E]"
              >
                <ZoomIn className="size-3.5" aria-hidden="true" />
                Inspect full screen
              </button>
            </div>
            <button
              type="button"
              onClick={(event) => openGallery(galleryItems, activeStepIndex, event.currentTarget)}
              aria-label={`Zoom ${currentStep.screenTitle}`}
              className="group relative block w-full bg-[#F7F8FC] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E]"
              style={{ aspectRatio: `${currentStep.width} / ${currentStep.height}` }}
            >
              <img
                src={currentStep.src}
                alt={currentStep.alt}
                width={currentStep.width}
                height={currentStep.height}
                loading="lazy"
                className="block h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </button>
          </figure>

          <div className="case-note flex min-w-0 flex-col gap-4 bg-[#fffaf1] p-5 text-[#4a4239] shadow-[0_12px_24px_-18px_rgba(0,0,0,0.45)]">
            <div className="border-b border-[#e2d9ce] pb-3">
              <p className="font-hand text-lg !text-[#8a5e4b]">
                {currentStep.stepNumber} · {currentStep.screenTitle}
              </p>
              <h3 className="mt-1 font-serif-display text-2xl !text-[#2b2620]">
                {currentStep.title}
              </h3>
            </div>

            <div className="flex flex-col gap-3 text-sm leading-relaxed">
              <div>
                <p className="font-hand text-base !text-[#8a5e4b]">What happens here</p>
                <p className="mt-0.5 !text-[#4a4239]">{currentStep.description}</p>
              </div>
              <div>
                <p className="font-hand text-base !text-[#8a5e4b]">Key user action</p>
                <p className="mt-0.5 font-medium !text-[#2b2620]">{currentStep.keyAction}</p>
              </div>
              <div>
                <p className="font-hand text-base !text-[#8a5e4b]">Design reasoning</p>
                <p className="mt-0.5 !text-[#4a4239]">{currentStep.designReasoning}</p>
              </div>
            </div>

            <div className="mt-1 flex items-center justify-between gap-2 border-t border-[#e2d9ce] pt-3">
              <button
                type="button"
                onClick={() => setCurrentStep(activeStepIndex - 1)}
                disabled={activeStepIndex === 0}
                className="inline-flex min-h-[38px] items-center gap-1 border border-[#b9a898] bg-[#f6f1e8] px-3 py-1.5 text-xs font-medium !text-[#34312f] transition-colors hover:bg-[#E9D18E] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="size-3.5" aria-hidden="true" />
                Previous
              </button>
              <span className="font-hand text-sm !text-[#625c55]">
                {activeStepIndex + 1} of {steps.length}
              </span>
              <button
                type="button"
                onClick={() => setCurrentStep(activeStepIndex + 1)}
                disabled={activeStepIndex === steps.length - 1}
                className="inline-flex min-h-[38px] items-center gap-1 border border-[#b9a898] bg-[#f6f1e8] px-3 py-1.5 text-xs font-medium !text-[#34312f] transition-colors hover:bg-[#E9D18E] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Next
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </CaseSection>
  );
}

export function DesignDecisionsSection() {
  const [expandedId, setExpandedId] = useState<string>(designDecisionCards[0].id);

  return (
    <CaseSection id="design-decisions" number="09" title="Key Design Decisions">
      <Lead>
        Five structural decisions that shaped how the recruiter workspace and candidate interview room feel distinct while staying cohesive.
      </Lead>

      <StickyNote>
        Design rationale note: these five decisions came from secondary research and iterative layout critique. They were not tested in formal usability sessions with recruiters or candidates.
      </StickyNote>

      <div className="flex flex-col gap-3">
        {designDecisionCards.map((card, index) => {
          const isOpen = expandedId === card.id;
          const panelId = `decision-panel-${card.id}`;

          return (
            <div
              key={card.id}
              className="border border-white/15 bg-[#2a2420] transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setExpandedId(isOpen ? '' : card.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E]"
              >
                <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                  <span className="font-hand text-lg text-[#D9B7A5]">0{index + 1}.</span>
                  <span className="font-serif-display text-xl text-[#f5efe5]">{card.title}</span>
                  <span className="w-fit border border-white/15 bg-[#221d19] px-2.5 py-0.5 text-[11px] font-medium text-[#e6c7a8]">
                    {card.tag}
                  </span>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={`size-5 shrink-0 text-[#E9D18E] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen ? (
                <div
                  id={panelId}
                  className="case-note grid gap-4 border-t border-white/15 bg-[#fffaf1] p-5 text-sm leading-relaxed text-[#4a4239] md:grid-cols-2"
                >
                  <div>
                    <p className="font-hand text-base !text-[#8a5e4b]">Original consideration</p>
                    <p className="mt-1 !text-[#4a4239]">{card.problemOrConsideration}</p>
                  </div>
                  <div>
                    <p className="font-hand text-base !text-[#8a5e4b]">Design choice</p>
                    <p className="mt-1 !text-[#2b2620]">{card.designChoice}</p>
                  </div>
                  <div>
                    <p className="font-hand text-base !text-[#8a5e4b]">Why it was chosen</p>
                    <p className="mt-1 !text-[#4a4239]">{card.whyChosen}</p>
                  </div>
                  <div>
                    <p className="font-hand text-base !text-[#8a5e4b]">Expected benefit</p>
                    <p className="mt-1 !text-[#4a4239]">{card.expectedBenefit}</p>
                  </div>
                  <div className="border-t border-[#e2d9ce] pt-3 md:col-span-2">
                    <p className="font-hand text-base !text-[#8a5e4b]">Limitation or assumption</p>
                    <p className="mt-1 !text-[#625c55]">{card.limitationOrAssumption}</p>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </CaseSection>
  );
}

export function ResponsibleAiSection() {
  return (
    <CaseSection id="responsible-ai" number="10" title="Responsible AI Design Considerations">
      <Lead>
        Voice screening affects real applicants. If I extended this academic project further, these five guardrails would become first-class UI requirements.
      </Lead>

      <div className="case-note flex items-start gap-3 border border-[#D9B7A5]/50 bg-[#fffaf1] p-4 text-sm leading-relaxed text-[#4a4239] sm:p-5">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 !text-[#8a5e4b]" aria-hidden="true" />
        <div>
          <p className="font-hand text-lg !text-[#8a5e4b]">
            Proposed design considerations (not verified features of the academic build)
          </p>
          <p className="mt-1 !text-[#4a4239]">
            The original four-member academic build focused on connecting voice prompts and feedback storage. The items below represent retrospective product thinking around fairness, consent, and transparency rather than completed engineering features.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {responsibleAiConsiderations.map((item, index) => (
          <article
            key={item.title}
            className="flex flex-col gap-2 border border-white/15 bg-[#2a2420] p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-hand text-lg text-[#D9B7A5]">0{index + 1}.</span>
              <span className="border border-[#E9D18E]/35 bg-[#221d19] px-2 py-0.5 font-hand text-xs text-[#E9D18E]">
                Proposed consideration
              </span>
            </div>
            <h3 className="font-serif-display text-xl text-[#f5efe5]">{item.title}</h3>
            <p className="text-sm leading-relaxed text-[#d5cec5]">{item.detail}</p>
          </article>
        ))}
      </div>
    </CaseSection>
  );
}

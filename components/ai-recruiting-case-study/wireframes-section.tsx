'use client';

import { ArrowRight, ZoomIn } from 'lucide-react';
import { CaseSection, Paragraph, StickyNote } from './primitives';
import { useCaseStudyLightbox, type LightboxImage } from './image-lightbox';

const assetBase = '/projects/ai-recruiting-agent';

type WireframeArtifact = {
  id: string;
  stageBadge: string;
  title: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

type WireframeScreen = {
  number: string;
  title: string;
  journey: 'Recruiter' | 'Candidate';
  summary: string;
  sketch?: WireframeArtifact;
  wireframe?: WireframeArtifact;
  earlierIteration?: WireframeArtifact;
  missingNote?: string;
};

const recruiterExplorations: WireframeScreen[] = [
  {
    number: '01',
    title: 'Recruiter Dashboard',
    journey: 'Recruiter',
    summary:
      'Tested combining a left navigation sidebar with 4 summary cards and a Recent Interviews table so recruiters can scan progress and open pending links right away. In the digital wireframe, All Interviews joined the sidebar and + Create Interview moved above the table.',
    sketch: {
      id: 'recruiter-dashboard-sketch',
      stageBadge: '01. Early Paper Sketch',
      title: 'Recruiter Dashboard: Hand-drawn sketch',
      src: `${assetBase}/sketches/recruiter-dashboard.png`,
      width: 1280,
      height: 935,
      alt: 'Hand-drawn low-fidelity sketch of Recruiter Dashboard with sidebar navigation, 4 stat cards, and Recent Interviews table',
      caption: 'Paper layout mapping sidebar navigation, 4 stat cards, search and filter controls, and margin notes on key stats.',
    },
    wireframe: {
      id: 'recruiter-dashboard-wireframe',
      stageBadge: '02. Digital Wireframe',
      title: 'Recruiter Dashboard: Digital wireframe',
      src: `${assetBase}/wireframes/recruiter-dashboard.png`,
      width: 1440,
      height: 900,
      alt: 'Digital low-fidelity wireframe of Recruiter Dashboard with 1440px desktop spacing, All Interviews sidebar link, and + Create Interview button',
      caption: 'Refined 1440px wireframe adding All Interviews to the sidebar, a + Create Interview button, and View Details / Open Link actions.',
    },
  },
  {
    number: '02',
    title: 'Create Interview',
    journey: 'Recruiter',
    summary:
      'Explored splitting interview setup into three stacked groups: Job Details, Interview Settings (questions, duration, difficulty, language), and optional AI persona tone chips above Reset and Create Interview.',
    sketch: {
      id: 'create-interview-sketch',
      stageBadge: '01. Early Paper Sketch (Single Preserved Artifact)',
      title: 'Create Interview: Hand-drawn sketch',
      src: `${assetBase}/sketches/create-interview.png`,
      width: 1280,
      height: 907,
      alt: 'Hand-drawn low-fidelity sketch of Create Interview screen showing Job details, Interview settings, and AI persona tone chips',
      caption: 'Paper exploration grouping job inputs, interview settings, and optional AI tone pills above primary actions.',
    },
    missingNote:
      'Digital low-fidelity wireframe unavailable in the project archive. Only the original paper sketch was saved before creating Section 07 (Final UI).',
  },
  {
    number: '03',
    title: 'All Interviews',
    journey: 'Recruiter',
    summary:
      'Separated the full interview list from the home dashboard so recruiters can search by candidate name, filter by status, sort records, and page through cohorts without crowding the main view.',
    sketch: {
      id: 'all-interviews-sketch',
      stageBadge: '01. Early Paper Sketch',
      title: 'All Interviews: Hand-drawn sketch',
      src: `${assetBase}/sketches/all-interviews.png`,
      width: 1280,
      height: 878,
      alt: 'Hand-drawn low-fidelity sketch of All Interviews directory with search bar, status filter, table, and pagination',
      caption: 'Early paper layout separating full-list filtering and 1 to 5 of 20 pagination from the dashboard view.',
    },
    wireframe: {
      id: 'all-interviews-wireframe',
      stageBadge: '02. Digital Wireframe',
      title: 'All Interviews: Digital wireframe',
      src: `${assetBase}/wireframes/all-interviews.png`,
      width: 1440,
      height: 900,
      alt: 'Digital low-fidelity wireframe of All Interviews showing search, All Status and Sort By controls, status badges, and Previous/Page 1/Page 2/Next pagination',
      caption: 'Digital wireframe clarifying row states (View Details, View Session, Open Link) and desktop table alignment.',
    },
  },
  {
    number: '04',
    title: 'Interview Details & AI Feedback',
    journey: 'Recruiter',
    summary:
      'Arranged post-interview review into four blocks: a candidate details bar, scored AI Feedback Details bars, Detailed Feedback notes, and an Interview Recording player with Download and Report buttons.',
    sketch: {
      id: 'interview-details-sketch',
      stageBadge: '01. Early Paper Sketch',
      title: 'Interview Details & AI Feedback: Hand-drawn sketch',
      src: `${assetBase}/sketches/interview-details.png`,
      width: 1280,
      height: 881,
      alt: 'Hand-drawn low-fidelity sketch of Interview Details & AI Feedback showing score bars, Detailed Feedback box, and audio recording player',
      caption: 'Paper layout pairing Communication, Technical, Problem Solving, and Overall scores beside written feedback and audio playback.',
    },
    wireframe: {
      id: 'interview-details-wireframe',
      stageBadge: '02. Digital Wireframe',
      title: 'Interview Details & AI Feedback: Digital wireframe',
      src: `${assetBase}/wireframes/interview-details.png`,
      width: 1440,
      height: 900,
      alt: 'Digital low-fidelity wireframe of Interview Details showing Back to All Interviews breadcrumb, candidate summary strip, AI Feedback bars, and recording controls',
      caption: 'Digital wireframe setting card placement, score-bar proportions, and Download / Report buttons.',
    },
  },
];

const candidateExplorations: WireframeScreen[] = [
  {
    number: '05',
    title: 'Candidate Interview: Instructions',
    journey: 'Candidate',
    summary:
      'Removed recruiter sidebar links in favour of a quiet Candidate Interview Portal header, session summary bar, 5 numbered steps, a Microphone & Audio Check box, and one Start AI Voice Interview button.',
    wireframe: {
      id: 'candidate-instructions-wireframe',
      stageBadge: '02. Digital Wireframe (Single Preserved Artifact)',
      title: 'Candidate Interview Instructions: Digital wireframe',
      src: `${assetBase}/wireframes/candidate-interview-instructions.png`,
      width: 1440,
      height: 901,
      alt: 'Digital low-fidelity wireframe of Candidate Interview Instructions showing Welcome heading, 5 Before You Begin steps, Microphone & Audio Check, and Start AI Voice Interview CTA',
      caption: 'Low-fidelity digital wireframe showing mic checks and clear preparation steps before voice capture begins.',
    },
    missingNote:
      'Original paper sketch unavailable in the project archive (a previously misplaced live-interview sketch belongs to 06, Candidate Voice Interview: Live).',
  },
  {
    number: '06',
    title: 'Candidate Voice Interview: Live',
    journey: 'Candidate',
    summary:
      'This screen saw the biggest layout shift during exploration. An earlier paper draft still had the recruiter sidebar and Back to interviews link around the live voice view. Removing that recruiter menu in the revised sketch left a simpler candidate stage centered on AI speaking state and mic controls.',
    sketch: {
      id: 'candidate-live-revised-sketch',
      stageBadge: '01. Revised Candidate Sketch',
      title: 'Candidate Voice Interview (Live): Revised candidate-only sketch',
      src: `${assetBase}/sketches/candidate-interview.png`,
      width: 1280,
      height: 900,
      alt: 'Hand-drawn low-fidelity sketch of Candidate Voice Interview Live without recruiter sidebar, showing header timer, candidate strip, AI is speaking waveform, mic status, and End Interview',
      caption: 'Candidate-only paper sketch after removing the recruiter sidebar, keeping only timer and status, AI is speaking waveform, mic toggle, and End Interview.',
    },
    wireframe: {
      id: 'candidate-live-wireframe',
      stageBadge: '02. Digital Wireframe',
      title: 'Candidate Voice Interview (Live): Digital wireframe',
      src: `${assetBase}/wireframes/candidate-voice-interview.png`,
      width: 1440,
      height: 901,
      alt: 'Digital low-fidelity wireframe of Candidate Voice Interview Live showing top timer and In Progress badges, STATE: AI SPEAKING banner, central AI stage, Mic On, Pause Interview, and End Interview',
      caption: 'Digital wireframe carrying forward the simpler candidate stage with a STATE: AI SPEAKING banner and Pause / End controls.',
    },
    earlierIteration: {
      id: 'candidate-live-earlier-sketch',
      stageBadge: 'Earlier Paper Draft (Recruiter Sidebar Later Removed)',
      title: 'Candidate Voice Interview: Earlier paper draft with recruiter sidebar',
      src: `${assetBase}/sketches/candidate-voice-interview.png`,
      width: 1280,
      height: 899,
      alt: 'Earlier hand-drawn sketch titled Candidate Voice Interview that still included the recruiter left sidebar, Back to interviews link, AI Interview in progress panel, and Tips box',
      caption:
        'Earlier paper exploration of the live voice view that still included the recruiter sidebar and Back to interviews link. Removed in the revised candidate-only sketch above.',
    },
  },
  {
    number: '07',
    title: 'Interview Completed',
    journey: 'Candidate',
    summary:
      'Designed a calm closing confirmation card so candidates know right away that their voice answers were recorded and submitted, along with role details and a Back to Home button.',
    wireframe: {
      id: 'interview-completed-wireframe',
      stageBadge: '02. Digital Wireframe (Single Preserved Artifact)',
      title: 'Interview Completed: Digital wireframe',
      src: `${assetBase}/wireframes/interview-completed.png`,
      width: 1440,
      height: 900,
      alt: 'Digital low-fidelity wireframe of Interview Completed confirmation card showing checkmark, Candidate Aditi Kulkarni, Position Data Analyst, Status Completed, submission notice, and Back to Home button',
      caption: 'Digital wireframe closing the session with a role summary card, submission message, and Back to Home link.',
    },
    missingNote:
      'Original paper sketch unavailable in the project archive. Only the digital wireframe was saved before creating Section 07 (Final UI).',
  },
];

const allScreens = [...recruiterExplorations, ...candidateExplorations];

const allArtifacts: WireframeArtifact[] = allScreens.flatMap((screen) => {
  const list: WireframeArtifact[] = [];
  if (screen.sketch) list.push(screen.sketch);
  if (screen.wireframe) list.push(screen.wireframe);
  if (screen.earlierIteration) list.push(screen.earlierIteration);
  return list;
});

const sketchWireframeGallery: LightboxImage[] = allArtifacts.map((item) => ({
  src: item.src,
  alt: item.alt,
  title: item.title,
  caption: item.caption,
}));

function getGalleryIndex(id: string) {
  const index = allArtifacts.findIndex((item) => item.id === id);
  return index >= 0 ? index : 0;
}

function ArtifactFrame({ artifact, labelTone = 'default' }: { artifact: WireframeArtifact; labelTone?: 'default' | 'muted' }) {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <figure className="flex min-w-0 flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`font-hand text-lg ${
            labelTone === 'muted' ? 'text-[#D9B7A5]' : 'text-[#E9D18E]'
          }`}
        >
          {artifact.stageBadge}
        </span>
      </div>
      <button
        type="button"
        onClick={(event) => openGallery(sketchWireframeGallery, getGalleryIndex(artifact.id), event.currentTarget)}
        aria-label={`Inspect ${artifact.title} in full view`}
        className="group relative block w-full cursor-zoom-in overflow-hidden border border-[#b9a898] bg-[#fffaf1] p-1.5 text-left shadow-[0_14px_26px_-20px_rgba(0,0,0,.75)] transition-shadow duration-300 hover:shadow-[0_18px_32px_-20px_rgba(0,0,0,.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9D18E]"
      >
        <img
          src={artifact.src}
          alt={artifact.alt}
          width={artifact.width}
          height={artifact.height}
          loading="lazy"
          className="block h-auto w-full object-contain transition-opacity duration-200 group-hover:opacity-95"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#b9a898]/80 bg-[#fffaf1]/95 px-2.5 py-1 font-hand text-sm text-[#34312f] shadow-sm transition-transform duration-200 group-hover:scale-105"
        >
          <ZoomIn className="size-3.5" />
          Inspect
        </span>
      </button>
      <figcaption className="text-xs leading-relaxed text-[#d5cec5]">{artifact.caption}</figcaption>
    </figure>
  );
}

function ScreenExplorationCard({ screen }: { screen: WireframeScreen }) {
  const hasPair = Boolean(screen.sketch && screen.wireframe);
  const singleArtifact = !hasPair ? screen.sketch ?? screen.wireframe : undefined;

  return (
    <div className="flex min-w-0 flex-col gap-5 border border-white/15 bg-[#221d19] p-4 sm:p-6">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-hand text-lg text-[#e6c7a8]">
            {screen.number} · {screen.journey} Journey
          </span>
          {hasPair ? (
            <span className="inline-flex items-center gap-1.5 border border-[#E9D18E]/40 bg-[#2a2420] px-2.5 py-0.5 font-hand text-sm text-[#E9D18E]">
              Early Sketch
              <ArrowRight className="size-3.5" aria-hidden="true" />
              Digital Wireframe
            </span>
          ) : (
            <span className="inline-flex items-center border border-white/15 bg-[#2a2420] px-2.5 py-0.5 font-hand text-sm text-[#e6c7a8]">
              {screen.sketch ? 'Early Sketch Only · Wireframe Unavailable' : 'Digital Wireframe Only · Sketch Unavailable'}
            </span>
          )}
        </div>
        <h3 className="font-serif-display text-2xl text-[#f5efe5] md:text-3xl">{screen.title}</h3>
        <Paragraph>{screen.summary}</Paragraph>
      </div>

      {hasPair && screen.sketch && screen.wireframe ? (
        <div className="grid min-w-0 gap-6 md:grid-cols-2">
          <ArtifactFrame artifact={screen.sketch} />
          <ArtifactFrame artifact={screen.wireframe} />
        </div>
      ) : singleArtifact ? (
        <div className="max-w-3xl">
          <ArtifactFrame artifact={singleArtifact} />
        </div>
      ) : null}

      {screen.earlierIteration ? (
        <div className="mt-1 border-t border-dashed border-white/15 pt-5">
          <div className="case-note mb-4 max-w-3xl bg-[#fffaf1] p-4 text-sm leading-relaxed text-[#4a4239]">
            <p className="font-hand text-lg !text-[#8a5e4b]">why this earlier sketch changed</p>
            <p className="mt-1">
              In the first paper pass below, the Candidate Voice Interview still sat inside the recruiter sidebar and carried a &ldquo;Back to interviews&rdquo; link. Separating candidate sessions from recruiter navigation prevented candidates from seeing workspace controls meant only for recruiters.
            </p>
          </div>
          <div className="max-w-2xl">
            <ArtifactFrame artifact={screen.earlierIteration} labelTone="muted" />
          </div>
        </div>
      ) : null}

      {screen.missingNote ? (
        <div className="case-note max-w-3xl bg-[#fffaf1] px-4 py-3 text-xs leading-relaxed text-[#625c55]">
          <span className="font-hand text-base !text-[#8a5e4b]">archive note: </span>
          {screen.missingNote}{' '}
          <a href="#final-ui" className="underline underline-offset-2 !text-[#8a5e4b] hover:!text-[#6c4333]">
            View Section 07 (Final UI) →
          </a>
        </div>
      ) : null}
    </div>
  );
}

export function SketchesAndWireframesSection() {
  return (
    <CaseSection id="wireframing" number="05" title="Wireframing">
      <Paragraph>
        Once the system and user flows were clear, I sketched rough layouts on paper first to decide what information belonged on each screen. Then I built digital low-fidelity wireframes in Figma to check desktop spacing, layout hierarchy, and how Recruiter and Candidate screens stay separate.
      </Paragraph>

      <div className="flex min-w-0 flex-col gap-12">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StickyNote>Recruiter Workspace · 01-04</StickyNote>
            <p className="font-hand text-base text-[#e6c7a8]">
              Paper sketches testing layout density → digital desktop wireframes
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-8">
            {recruiterExplorations.map((screen) => (
              <ScreenExplorationCard key={screen.number} screen={screen} />
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StickyNote>Candidate Experience · 05-07</StickyNote>
            <p className="font-hand text-base text-[#e6c7a8]">
              Removing recruiter navigation → focused voice interview screens
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-8">
            {candidateExplorations.map((screen) => (
              <ScreenExplorationCard key={screen.number} screen={screen} />
            ))}
          </div>
        </div>
      </div>

      <Paragraph>
        Comparing the paper sketches with the digital wireframes showed me where forms felt crowded and confirmed that candidate voice screens needed to drop recruiter navigation before moving into high-fidelity UI.
      </Paragraph>
    </CaseSection>
  );
}

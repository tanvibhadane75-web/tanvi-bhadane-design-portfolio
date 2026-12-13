'use client';

import { useState } from 'react';
import { ArrowRight, ZoomIn } from 'lucide-react';
import { CaseSection, CaseSubsection, Paragraph } from './primitives';
import { SystemUserFlowsDiagram } from './flow-diagrams';
import { useCaseStudyLightbox, type LightboxImage } from './image-lightbox';

const assetBase = '/projects/ai-recruiting-agent';

type WireframeArtifact = {
  id: string;
  stageLabel: string;
  title: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

type PlannedScreen = {
  number: string;
  title: string;
  journey: 'Recruiter' | 'Candidate';
  sketch?: WireframeArtifact;
  wireframe?: WireframeArtifact;
  earlierDraft?: WireframeArtifact;
  shortNote?: string;
};

const plannedScreens: PlannedScreen[] = [
  {
    number: '01',
    title: 'Recruiter Dashboard',
    journey: 'Recruiter',
    sketch: {
      id: 'sk-01',
      stageLabel: 'Paper Sketch',
      title: '01. Recruiter Dashboard (Paper Sketch)',
      src: `${assetBase}/sketches/recruiter-dashboard.png`,
      width: 1280,
      height: 935,
      alt: 'Hand-drawn sketch of Recruiter Dashboard with sidebar navigation, 4 summary cards, and Recent Interviews table',
      caption: 'Planned the sidebar menu, 4 summary boxes, and the recent interviews list.',
    },
    wireframe: {
      id: 'wf-01',
      stageLabel: 'Low-Fi Wireframe',
      title: '01. Recruiter Dashboard (Wireframe)',
      src: `${assetBase}/wireframes/recruiter-dashboard.png`,
      width: 1440,
      height: 900,
      alt: 'Digital wireframe of Recruiter Dashboard showing sidebar links, stat boxes, + Create Interview button, and table rows',
      caption: 'Added the + Create Interview button at the top and action links on each row.',
    },
  },
  {
    number: '02',
    title: 'Create Interview',
    journey: 'Recruiter',
    sketch: {
      id: 'sk-02',
      stageLabel: 'Paper Sketch',
      title: '02. Create Interview (Paper Sketch)',
      src: `${assetBase}/sketches/create-interview.png`,
      width: 1280,
      height: 907,
      alt: 'Hand-drawn sketch of Create Interview screen showing job details, settings, and AI tone pills',
      caption: 'Grouped job details, interview settings, and submit buttons in one simple form.',
    },
    shortNote: 'Moved straight from this paper sketch into the visual screen design in Section 06.',
  },
  {
    number: '03',
    title: 'All Interviews',
    journey: 'Recruiter',
    sketch: {
      id: 'sk-03',
      stageLabel: 'Paper Sketch',
      title: '03. All Interviews (Paper Sketch)',
      src: `${assetBase}/sketches/all-interviews.png`,
      width: 1280,
      height: 878,
      alt: 'Hand-drawn sketch of All Interviews directory with search bar, status filter, and page controls',
      caption: 'Separated the full candidate list with search and filters from the home dashboard.',
    },
    wireframe: {
      id: 'wf-03',
      stageLabel: 'Low-Fi Wireframe',
      title: '03. All Interviews (Wireframe)',
      src: `${assetBase}/wireframes/all-interviews.png`,
      width: 1440,
      height: 900,
      alt: 'Digital wireframe of All Interviews showing search bar, status dropdown, candidate table, and page buttons',
      caption: 'Checked table spacing, status badges, and Previous / Next pagination.',
    },
  },
  {
    number: '04',
    title: 'Interview Details & Feedback',
    journey: 'Recruiter',
    sketch: {
      id: 'sk-04',
      stageLabel: 'Paper Sketch',
      title: '04. Interview Details (Paper Sketch)',
      src: `${assetBase}/sketches/interview-details.png`,
      width: 1280,
      height: 881,
      alt: 'Hand-drawn sketch of Interview Details showing scores, feedback notes, and audio recording controls',
      caption: 'Placed scores, written feedback, and recording playback together on one page.',
    },
    wireframe: {
      id: 'wf-04',
      stageLabel: 'Low-Fi Wireframe',
      title: '04. Interview Details (Wireframe)',
      src: `${assetBase}/wireframes/interview-details.png`,
      width: 1440,
      height: 900,
      alt: 'Digital wireframe of Interview Details with breadcrumb, score bars, feedback section, and recording bar',
      caption: 'Refined the card spacing and placed Download and Report buttons below.',
    },
  },
  {
    number: '05',
    title: 'Candidate Instructions',
    journey: 'Candidate',
    wireframe: {
      id: 'wf-05',
      stageLabel: 'Low-Fi Wireframe',
      title: '05. Candidate Instructions (Wireframe)',
      src: `${assetBase}/wireframes/candidate-interview-instructions.png`,
      width: 1440,
      height: 901,
      alt: 'Digital wireframe of Candidate Instructions showing welcome message, 5 steps, mic check, and Start button',
      caption: 'Removed the recruiter menu and showed simple preparation steps with a mic check.',
    },
  },
  {
    number: '06',
    title: 'Live Voice Interview',
    journey: 'Candidate',
    sketch: {
      id: 'sk-06',
      stageLabel: 'Revised Paper Sketch',
      title: '06. Live Voice Interview (Candidate-only Sketch)',
      src: `${assetBase}/sketches/candidate-interview.png`,
      width: 1280,
      height: 900,
      alt: 'Clean hand-drawn sketch of Candidate Voice Interview without recruiter sidebar, showing AI speaking area and mic controls',
      caption: 'Kept only the voice stage, mic button, and End Interview button.',
    },
    wireframe: {
      id: 'wf-06',
      stageLabel: 'Low-Fi Wireframe',
      title: '06. Live Voice Interview (Wireframe)',
      src: `${assetBase}/wireframes/candidate-voice-interview.png`,
      width: 1440,
      height: 901,
      alt: 'Digital wireframe of Live Voice Interview showing AI Speaking state banner, center stage, and Pause / End controls',
      caption: 'Added a clear AI Speaking state label and large mic controls in the center.',
    },
    earlierDraft: {
      id: 'sk-06-early',
      stageLabel: 'Earlier Draft (Changed)',
      title: '06. Live Voice Interview (Earlier Draft With Sidebar)',
      src: `${assetBase}/sketches/candidate-voice-interview.png`,
      width: 1280,
      height: 899,
      alt: 'Earlier paper sketch that mistakenly kept the recruiter left sidebar on the candidate voice screen',
      caption: 'My first sketch still had the recruiter sidebar. I removed it so candidates would not feel distracted.',
    },
  },
  {
    number: '07',
    title: 'Interview Completed',
    journey: 'Candidate',
    wireframe: {
      id: 'wf-07',
      stageLabel: 'Low-Fi Wireframe',
      title: '07. Interview Completed (Wireframe)',
      src: `${assetBase}/wireframes/interview-completed.png`,
      width: 1440,
      height: 900,
      alt: 'Digital wireframe of Interview Completed screen showing green checkmark, summary details, and Back to Home button',
      caption: 'Showed a simple confirmation message so candidates know their answers were saved.',
    },
  },
];

const allArtifacts: WireframeArtifact[] = plannedScreens.flatMap((screen) => {
  const list: WireframeArtifact[] = [];
  if (screen.sketch) list.push(screen.sketch);
  if (screen.wireframe) list.push(screen.wireframe);
  if (screen.earlierDraft) list.push(screen.earlierDraft);
  return list;
});

const galleryItems: LightboxImage[] = allArtifacts.map((item) => ({
  src: item.src,
  alt: item.alt,
  title: item.title,
  caption: item.caption,
}));

function getGalleryIndex(id: string) {
  const idx = allArtifacts.findIndex((item) => item.id === id);
  return idx >= 0 ? idx : 0;
}

function ArtifactTile({ artifact }: { artifact: WireframeArtifact }) {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <span className="font-hand text-base text-[#E9D18E]">{artifact.stageLabel}</span>
      <button
        type="button"
        onClick={(event) => openGallery(galleryItems, getGalleryIndex(artifact.id), event.currentTarget)}
        aria-label={`Inspect ${artifact.title}`}
        className="group relative block w-full cursor-zoom-in overflow-hidden border border-[#b9a898] bg-[#fffaf1] p-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9D18E]"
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
          className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 border border-[#b9a898]/80 bg-[#fffaf1]/95 px-2 py-0.5 font-hand text-xs text-[#34312f]"
        >
          <ZoomIn className="size-3" />
          Zoom
        </span>
      </button>
      <figcaption className="text-xs leading-relaxed text-[#d5cec5]">{artifact.caption}</figcaption>
    </figure>
  );
}

type RoleFilter = 'all' | 'Recruiter' | 'Candidate';

export function SketchesAndWireframesSection() {
  const [filter, setFilter] = useState<RoleFilter>('all');

  const visibleScreens =
    filter === 'all' ? plannedScreens : plannedScreens.filter((s) => s.journey === filter);

  return (
    <CaseSection id="planning-the-screens" number="04" title="Planning the Screens">
      <Paragraph>
        I mapped the recruiter and candidate journeys first so each screen only showed what that
        person needed. Then I drew quick paper sketches and low-fidelity wireframes to plan where
        buttons, tables, and voice prompts should go.
      </Paragraph>

      <CaseSubsection title="User Flows: Recruiter &amp; Candidate Journeys">
        <SystemUserFlowsDiagram />
      </CaseSubsection>

      <CaseSubsection title="Early Paper Sketches &amp; Low-Fidelity Wireframes">
        <div role="group" aria-label="Filter sketches and wireframes by user" className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, label: 'All Screens (01–07)' },
            { id: 'Recruiter' as const, label: 'Recruiter (01–04)' },
            { id: 'Candidate' as const, label: 'Candidate (05–07)' },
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

        <div className="flex flex-col gap-6">
          {visibleScreens.map((screen) => {
            const hasPair = Boolean(screen.sketch && screen.wireframe);
            return (
              <div
                key={screen.number}
                className="flex flex-col gap-4 border border-white/15 bg-[#221d19] p-4 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif-display text-xl text-[#f5efe5] md:text-2xl">
                    {screen.number}. {screen.title}
                  </h4>
                  <span className="inline-flex items-center gap-1.5 border border-white/15 bg-[#2a2420] px-2.5 py-0.5 font-hand text-sm text-[#D9B7A5]">
                    {screen.journey}
                    {hasPair ? (
                      <>
                        <span aria-hidden="true">·</span>
                        Sketch <ArrowRight className="size-3" aria-hidden="true" /> Wireframe
                      </>
                    ) : null}
                  </span>
                </div>

                <div
                  className={`grid gap-5 ${
                    hasPair ? 'md:grid-cols-2' : 'max-w-2xl'
                  }`}
                >
                  {screen.sketch ? <ArtifactTile artifact={screen.sketch} /> : null}
                  {screen.wireframe ? <ArtifactTile artifact={screen.wireframe} /> : null}
                </div>

                {screen.earlierDraft ? (
                  <div className="border-t border-dashed border-white/15 pt-4">
                    <div className="max-w-xl">
                      <ArtifactTile artifact={screen.earlierDraft} />
                    </div>
                  </div>
                ) : null}

                {screen.shortNote ? (
                  <p className="text-xs italic text-[#e6c7a8]">{screen.shortNote}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </CaseSubsection>
    </CaseSection>
  );
}

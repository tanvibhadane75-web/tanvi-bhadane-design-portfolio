'use client';

import { useState, type KeyboardEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import type { LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';
import {
  overallSystemFlow,
  problemPoints,
  projectOverviewFacts,
  roleCards,
  systemMapRoles,
  userFlows,
  type BioTrackRole,
} from './data';
import { CaseSection, CaseSubsection, JournalNote, Paragraph, ZoomableFigure } from './primitives';

const heroPreview: LightboxImage = {
  src: '/images/projects/biotrack/hospital-staff-dashboard-high.png',
  alt: 'High-fidelity Hospital Staff Dashboard concept for BioTrack created in Google Stitch, showing registered containers, scheduled pickups, delayed alerts, and recent registered containers table',
  title: 'Hospital Staff Dashboard (Retrospective Stitch UI Concept)',
  caption:
    'High-fidelity Hospital Staff Dashboard created in Google Stitch. Numbers shown (128 registered, 14 scheduled, 112 collected/disposed, 2 delayed) are illustrative sample data.',
};

const roleGallery: LightboxImage[] = roleCards.map((card) => ({
  src: card.previewSrc,
  alt: card.previewAlt,
  title: card.previewTitle,
  caption: card.previewCaption,
}));

const flowGallery: LightboxImage[] = [overallSystemFlow, ...userFlows].map((flow) => ({
  src: flow.src,
  alt: flow.alt,
  title: `${flow.number}: ${flow.title}`,
  caption: flow.caption,
}));

export function HeroAndOverviewSection() {
  return (
    <header className="mt-10 flex min-w-0 flex-col gap-10">
      <div className="flex flex-col gap-4">
        <p className="font-hand text-xl text-[#D9B7A5]">
          case file 03 · ux/ui design case study · academic project &amp; retrospective stitch redesign
        </p>
        <h1 className="font-serif-display text-4xl leading-tight text-[#f5efe5] md:text-6xl">
          Smart Biomedical Waste Management System
        </h1>
        <p className="max-w-2xl font-serif-display text-xl leading-snug text-[#E9D18E] md:text-2xl">
          Designing a clearer way to manage biomedical waste collection and tracking.
        </p>
        <div className="mt-2 flex max-w-2xl flex-col gap-3 text-base leading-relaxed text-[#d5cec5]">
          <p>
            BioTrack is a concept for managing biomedical waste collection across hospitals, drivers and administrators.
          </p>
          <p>
            The project explores how QR-based container identification, collection records and role-based interfaces can bring different parts of the process into one system.
          </p>
          <p>
            I used this project to explore how each user role could access the information and actions relevant to their work.
          </p>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-4">
          <a
            href="https://www.figma.com/design/pQcHPQ8Dj1rwQ7u72P71ih/Workspace?node-id=1-1833&t=hJfdfHu3UiIChulR-1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5]"
          >
            View Figma Design <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <ZoomableFigure
        src={heroPreview.src}
        alt={heroPreview.alt}
        caption="Hospital Staff Dashboard (high-fidelity concept created in Google Stitch, showing illustrative sample data). Click to inspect full screen."
        width={1280}
        height={1024}
        galleryItems={[heroPreview]}
        galleryIndex={0}
        priority
      />
    </header>
  );
}

export function OverviewSection() {
  return (
    <section id="overview" aria-labelledby="overview-heading" className="mt-4 pt-2">
      <p className="font-hand text-2xl text-[#E9D18E]">01</p>
      <h2 id="overview-heading" className="scroll-mt-24 mt-2 font-serif-display text-3xl leading-tight text-[#f5efe5] md:text-4xl">
        Project Information
      </h2>

      <dl className="mt-6 grid gap-x-8 gap-y-5 border-y border-white/15 py-6 sm:grid-cols-2 lg:grid-cols-3">
        {projectOverviewFacts.map((item) => (
          <div key={item.label}>
            <dt className="font-hand text-lg text-[#D9B7A5]">{item.label}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[#f5efe5]">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function OriginalContextSection() {
  return (
    <CaseSection id="context" number="02" title="Original project context vs. retrospective UX/UI exploration">
      <Paragraph>
        BioTrack began as an academic Smart Biomedical Waste Management System concept focused on QR-based container identification, collection status tracking, waste handoff records and monitoring across hospital staff, collection drivers and administrators.
      </Paragraph>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="border border-white/15 bg-[#221d19] p-5">
          <p className="font-hand text-lg text-[#D9B7A5]">1. original academic project</p>
          <p className="mt-2 text-sm leading-relaxed text-[#d5cec5]">
            Focused on the underlying concept of assigning QR identifiers to biomedical waste containers and recording handoffs across hospital, pickup, and oversight stages.
          </p>
        </div>
        <div className="border border-white/15 bg-[#221d19] p-5">
          <p className="font-hand text-lg text-[#E9D18E]">2. retrospective ux/ui exploration (google stitch)</p>
          <p className="mt-2 text-sm leading-relaxed text-[#d5cec5]">
            Created separately in Google Stitch to work out information hierarchy, wireframes, and high-fidelity screens across 8 screen pairs and 4 flowcharts. The driver mobile scanner is a proposed concept, and all displayed hospital names, metrics, and people are illustrative samples.
          </p>
        </div>
      </div>

      <JournalNote label="how qr tracking supports physical handoffs">
        <p>
          In physical biomedical waste handling, a container moves from a hospital ward or lab to a collection vehicle and then to disposal. Tying each container to a QR code at registration allows the physical handoff to update the digital status (Scheduled, In Transit, Collected, Disposed) without re-typing container details at every step.
        </p>
      </JournalNote>
    </CaseSection>
  );
}

export function ProblemSection() {
  return (
    <CaseSection id="problem" number="03" title="Why does waste tracking need better visibility?">
      <div className="flex max-w-3xl flex-col gap-4">
        <Paragraph>
          Biomedical waste passes through different stages of handling and collection. When information is recorded manually or is difficult to access, it becomes harder to follow the status of a container.
        </Paragraph>
        <Paragraph>This project explores a way to make that process easier to monitor.</Paragraph>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {problemPoints.map((point) => (
          <div key={point.num} className="flex flex-col gap-2 border border-white/15 bg-[#221d19] p-5">
            <span className="font-hand text-lg text-[#E9D18E]">{point.num}</span>
            <h3 className="font-serif-display text-xl text-[#f5efe5]">{point.title}</h3>
            <p className="text-sm leading-relaxed text-[#d5cec5]">{point.description}</p>
          </div>
        ))}
      </div>
    </CaseSection>
  );
}

export function ProposedApproachSection() {
  return (
    <CaseSection id="users" number="04" title="Users, their needs and why each role has its own interface">
      <Paragraph>
        The proposed system uses QR codes to identify waste containers and record collection information. Because hospital staff, collection drivers and administrators work in different environments and carry out different tasks, putting every module into one shared dashboard would add unnecessary clutter. Instead, each interface is organised around what that role needs to do.
      </Paragraph>

      <div className="grid gap-6 md:grid-cols-3">
        {roleCards.map((card, index) => (
          <article key={card.id} className="flex min-w-0 flex-col justify-between gap-4 border border-white/15 bg-[#221d19] p-5">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif-display text-2xl text-[#f5efe5]">{card.role}</h3>
                <span className="border border-[#E9D18E]/40 bg-[#2a2420] px-2.5 py-0.5 font-hand text-sm text-[#E9D18E]">
                  {card.badge}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#d5cec5]">{card.description}</p>
              <div className="case-note border border-[#e2d9ce] bg-[#fffaf1] p-3.5 text-xs leading-relaxed text-[#4a4239]">
                <p>
                  <span className="font-hand text-base !text-[#8a5e4b]">User need: </span>
                  {card.userNeed}
                </p>
                <p className="mt-1.5">
                  <span className="font-hand text-base !text-[#8a5e4b]">Interface focus: </span>
                  {card.interfaceFocus}
                </p>
              </div>
            </div>

            <ZoomableFigure
              src={card.previewSrc}
              alt={card.previewAlt}
              caption={card.previewCaption}
              width={card.isMobile ? 390 : 1280}
              height={card.isMobile ? 884 : 1024}
              galleryItems={roleGallery}
              galleryIndex={index}
              isMobileScreen={card.isMobile}
            />
          </article>
        ))}
      </div>
    </CaseSection>
  );
}

export function OverallSystemFlowSection() {
  const [selectedRole, setSelectedRole] = useState<BioTrackRole>('hospital-staff');
  const activeStage =
    systemMapRoles.find((item) => item.id === selectedRole) ?? systemMapRoles[0];

  const handleStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const idx = systemMapRoles.findIndex((item) => item.id === selectedRole);
    if (idx === -1) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSelectedRole(systemMapRoles[(idx + 1) % systemMapRoles.length].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSelectedRole(
        systemMapRoles[(idx - 1 + systemMapRoles.length) % systemMapRoles.length].id,
      );
    }
  };

  const activeStageGallery: LightboxImage[] = [
    {
      src: activeStage.flowSrc,
      alt: activeStage.flowAlt,
      title: activeStage.flowTitle,
      caption: activeStage.mainTask,
    },
    {
      src: activeStage.screenPreviewSrc,
      alt: activeStage.screenPreviewAlt,
      title: `${activeStage.roleTitle} Preview`,
      caption: activeStage.designReasoning,
    },
  ];

  return (
    <CaseSection id="system-flow" number="05" title="How the different roles connect">
      <Paragraph>
        The system flow connects container registration, QR scanning, collection records and administrative monitoring across three handoff stages.
      </Paragraph>

      <div className="max-w-4xl">
        <ZoomableFigure
          src={overallSystemFlow.src}
          alt={overallSystemFlow.alt}
          caption={overallSystemFlow.caption}
          width={overallSystemFlow.width}
          height={overallSystemFlow.height}
          galleryItems={flowGallery}
          galleryIndex={0}
        />
      </div>

      <CaseSubsection title="Interactive handoff map: Hospital Staff to Collection Driver to Administrator">
        <Paragraph>
          Select any stage in the waste handoff sequence to inspect that role&apos;s responsibility, primary task, user flow diagram, representative high-fidelity screen, and design reasoning.
        </Paragraph>

        <div className="flex flex-col gap-5 border border-white/15 bg-[#221d19] p-4 sm:p-6">
          <div
            role="tablist"
            aria-label="BioTrack handoff chain roles"
            onKeyDown={handleStageKeyDown}
            className="flex flex-col gap-2 md:flex-row md:items-center"
          >
            {systemMapRoles.map((stage, index) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <div key={stage.id} className="flex flex-1 items-center gap-2">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedRole(stage.id)}
                    className={`flex min-h-[60px] w-full flex-col items-start justify-center border px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                      isSelected
                        ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                        : 'border-white/15 bg-[#2a2420] text-[#f5efe5] hover:border-[#E9D18E]/60'
                    }`}
                  >
                    <span
                      className={`font-hand text-sm ${
                        isSelected ? '!text-[#6b4836]' : 'text-[#D9B7A5]'
                      }`}
                    >
                      {stage.stepNumber} · {stage.handoffStage}
                    </span>
                    <span className="mt-0.5 font-serif-display text-lg font-medium">
                      {stage.roleTitle}
                    </span>
                  </button>
                  {index < systemMapRoles.length - 1 ? (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden size-5 shrink-0 text-[#E9D18E] md:block"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="case-note grid gap-6 border border-[#e2d9ce] bg-[#fffaf1] p-5 text-[#4a4239] md:grid-cols-12 md:p-6"
          >
            <div className="flex flex-col gap-4 md:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2d9ce] pb-3">
                <div>
                  <p className="font-hand text-lg !text-[#8a5e4b]">{activeStage.stepNumber}</p>
                  <h4 className="font-serif-display text-2xl !text-[#221d19]">
                    {activeStage.roleTitle}
                  </h4>
                </div>
                {activeStage.isProposedMobile ? (
                  <span className="border border-[#8a5e4b]/40 bg-[#f6f1e8] px-2.5 py-0.5 font-hand text-sm !text-[#8a5e4b]">
                    Proposed Mobile Concept
                  </span>
                ) : null}
              </div>

              <div>
                <p className="font-hand text-base !text-[#8a5e4b]">User responsibility</p>
                <p className="mt-1 text-sm leading-relaxed !text-[#4a4239]">
                  {activeStage.responsibility}
                </p>
              </div>
              <div>
                <p className="font-hand text-base !text-[#8a5e4b]">Main task</p>
                <p className="mt-1 text-sm font-medium leading-relaxed !text-[#221d19]">
                  {activeStage.mainTask}
                </p>
              </div>
              <div>
                <p className="font-hand text-base !text-[#8a5e4b]">Corresponding screens</p>
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {activeStage.screenTitles.map((title) => (
                    <li
                      key={title}
                      className="border border-[#d8cbbd] bg-white px-2.5 py-1 text-xs font-medium !text-[#221d19]"
                    >
                      {title}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-[#e2d9ce] pt-3">
                <p className="font-hand text-base !text-[#8a5e4b]">Design reasoning</p>
                <p className="mt-1 text-sm leading-relaxed !text-[#4a4239]">
                  {activeStage.designReasoning}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 md:col-span-6">
              <ZoomableFigure
                badge={activeStage.flowTitle}
                src={activeStage.flowSrc}
                alt={activeStage.flowAlt}
                width={activeStage.flowWidth}
                height={activeStage.flowHeight}
                galleryItems={activeStageGallery}
                galleryIndex={0}
              />
              <ZoomableFigure
                badge={
                  activeStage.isProposedMobile
                    ? 'Screen Preview · Proposed Mobile Concept'
                    : 'Screen Preview · High-Fi Concept'
                }
                src={activeStage.screenPreviewSrc}
                alt={activeStage.screenPreviewAlt}
                width={activeStage.screenPreviewWidth}
                height={activeStage.screenPreviewHeight}
                galleryItems={activeStageGallery}
                galleryIndex={1}
                isMobileScreen={activeStage.isProposedMobile}
              />
            </div>
          </div>
        </div>
      </CaseSubsection>
    </CaseSection>
  );
}

export function UserFlowsSection() {
  return (
    <CaseSection id="user-flows" number="06" title="Mapping the main tasks">
      <Paragraph>
        Before arranging the screens, I mapped the main actions for each role. This helped keep the interfaces focused on what each person needs to do.
      </Paragraph>

      <div className="flex flex-col gap-12">
        {userFlows.map((flow, index) => (
          <CaseSubsection
            key={flow.id}
            title={flow.title}
            badge={flow.isProposed ? 'Proposed Mobile Concept' : undefined}
          >
            <Paragraph>{flow.caption}</Paragraph>
            {flow.reasoning ? (
              <JournalNote label="design reasoning">
                <p>{flow.reasoning}</p>
              </JournalNote>
            ) : null}
            <div className="max-w-4xl">
              <ZoomableFigure
                src={flow.src}
                alt={flow.alt}
                width={flow.width}
                height={flow.height}
                galleryItems={flowGallery}
                galleryIndex={index + 1}
              />
            </div>
          </CaseSubsection>
        ))}
      </div>
    </CaseSection>
  );
}

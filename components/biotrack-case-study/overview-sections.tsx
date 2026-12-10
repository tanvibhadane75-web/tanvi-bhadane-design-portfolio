'use client';

import type { LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';
import {
  overallSystemFlow,
  problemPoints,
  projectOverviewFacts,
  roleCards,
  sectionNavLinks,
  userFlows,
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
          case file 03 · academic project · retrospective ui/ux concept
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

      <nav aria-label="Case study sections" className="border-y border-white/15 py-4">
        <ul className="flex flex-wrap gap-2">
          {sectionNavLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex items-center gap-1.5 border border-white/15 bg-[#221d19] px-3 py-1.5 text-xs tracking-wide text-[#e6c7a8] transition-colors hover:border-[#E9D18E] hover:text-[#E9D18E]"
              >
                <span className="font-hand text-sm text-[#E9D18E]">{item.num}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="overview" aria-labelledby="overview-heading" className="pt-2">
        <p className="font-hand text-2xl text-[#E9D18E]">01</p>
        <h2 id="overview-heading" className="mt-2 font-serif-display text-3xl leading-tight text-[#f5efe5] md:text-4xl">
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

        <div className="mt-6">
          <JournalNote label="a note on scope and status">
            <p>
              The wireframes, high-fidelity screens, design system and flowcharts in this case study were created in Google Stitch as a retrospective UI design exercise around the BioTrack academic project concept. The driver mobile interface is a proposed concept rather than an implemented app, and all numbers shown inside the screens are illustrative sample data.
            </p>
          </JournalNote>
        </div>
      </section>
    </header>
  );
}

export function ProblemSection() {
  return (
    <CaseSection id="problem" number="02" title="Why does waste tracking need better visibility?">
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
    <CaseSection id="approach" number="03" title="One connected process for three user roles">
      <Paragraph>
        The proposed system uses QR codes to identify waste containers and record collection information. Each user role has a different responsibility, so the interface is organised around the tasks they need to complete.
      </Paragraph>

      <div className="grid gap-6 md:grid-cols-3">
        {roleCards.map((card, index) => (
          <article key={card.id} className="flex min-w-0 flex-col justify-between gap-4 border border-white/15 bg-[#221d19] p-5">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif-display text-2xl text-[#f5efe5]">{card.role}</h3>
                <span className="border border-[#E9D18E]/40 bg-[#2a2420] px-2.5 py-0.5 font-hand text-sm text-[#E9D18E]">
                  {card.badge}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#d5cec5]">{card.description}</p>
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
  return (
    <CaseSection id="system-flow" number="04" title="How the different roles connect">
      <Paragraph>
        The system flow connects container registration, QR scanning, collection records and administrative monitoring.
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
    </CaseSection>
  );
}

export function UserFlowsSection() {
  return (
    <CaseSection id="user-flows" number="05" title="Mapping the main tasks">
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

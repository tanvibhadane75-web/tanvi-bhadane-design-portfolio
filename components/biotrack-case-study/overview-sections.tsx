'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  Building2,
  ClipboardList,
  Clock,
  EyeOff,
  FileWarning,
  Shield,
  Smartphone,
} from 'lucide-react';
import type { LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';
import {
  BIOTRACK_FIGMA_URL,
  flowcharts,
  projectOverviewFacts,
  screenConcepts,
} from './data';
import { CaseSection, CaseSubsection, JournalNote, Paragraph, ZoomableFigure } from './primitives';

const heroPreview: LightboxImage = {
  src: '/images/projects/biotrack/hospital-staff-dashboard-high.png',
  alt: 'High-fidelity Hospital Staff Dashboard concept for BioTrack created in Google Stitch with illustrative sample data',
  title: '01. Hospital Staff Dashboard (Retrospective Stitch Concept)',
  caption:
    'Created later in Google Stitch. Displayed metrics, hospital names, and IDs are illustrative sample data.',
};

const problemPoints = [
  {
    num: '01',
    icon: EyeOff,
    title: 'Hard to check container status',
    text: 'Hospital staff may find it difficult to know the current collection status of waste containers.',
  },
  {
    num: '02',
    icon: FileWarning,
    title: 'Errors from manual logs',
    text: 'Recording container details and collection updates manually can lead to mistakes.',
  },
  {
    num: '03',
    icon: Clock,
    title: 'Delayed pickups go unnoticed',
    text: 'Missed or delayed pickups are harder to spot when status updates are not easy to access.',
  },
];

const userRoles = [
  {
    role: 'Hospital Staff',
    badge: 'Desktop Portal',
    icon: Building2,
    tasks: [
      'Register biomedical waste containers.',
      'Enter container information.',
      'Check collection status.',
    ],
    note: 'Uses a quick dashboard and side-by-side QR form.',
  },
  {
    role: 'Collection Drivers',
    badge: 'Proposed Mobile Concept',
    icon: Smartphone,
    tasks: [
      'Scan container QR codes during collection.',
      'Confirm container details.',
      'Record collection updates.',
    ],
    note: 'Proposed mobile concept, not an implemented application.',
  },
  {
    role: 'Administrators',
    badge: 'Desktop Portal',
    icon: Shield,
    tasks: [
      'Manage hospital and driver information.',
      'Review collection records.',
      'Monitor reports and collection activity.',
    ],
    note: 'Keeps hospitals, drivers, reports, and roles in clear sidebar sections.',
  },
];

const flowGallery: LightboxImage[] = flowcharts.map((f) => ({
  src: f.src,
  alt: f.alt,
  title: `${f.number}: ${f.title}`,
  caption: f.caption,
}));

const wireframeGallery: LightboxImage[] = screenConcepts.map((s) => ({
  src: s.lowFi.src,
  alt: s.lowFi.alt,
  title: `Low-Fidelity Wireframe · ${s.number}. ${s.title}${s.isProposedMobile ? ' (Proposed Mobile)' : ''}`,
  caption: s.lowFi.caption,
}));

export function HeroAndOverviewSection() {
  return (
    <>
      <header className="mt-10 flex min-w-0 flex-col gap-10">
        <div className="flex flex-col gap-5">
          <p className="font-hand text-xl text-[#D9B7A5]">
            case file 03 · ux/ui design case study · retrospective google stitch exploration
          </p>
          <h1 className="font-serif-display text-4xl leading-tight text-[#f5efe5] md:text-6xl">
            Smart Biomedical Waste Management System
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-[#d5cec5]">
            BioTrack explores a clearer system for managing biomedical waste collection across
            hospitals, drivers, and administrators using QR container IDs and digital collection
            records.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={BIOTRACK_FIGMA_URL}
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
          caption="Hospital Staff Dashboard (retrospective Google Stitch concept with sample data). Click to zoom."
          width={1280}
          height={1024}
          galleryItems={[heroPreview]}
          galleryIndex={0}
          priority
        />
      </header>

      {/* 01 — OVERVIEW */}
      <CaseSection id="overview" number="01" title="Overview">
        <Paragraph>
          BioTrack began as an academic team project around QR-based biomedical waste tracking.
          Afterwards, I created the flows, wireframes, eight UI screen concepts, and design system
          in Google Stitch as a retrospective UX/UI design exploration.
        </Paragraph>

        <dl className="grid gap-x-8 gap-y-5 border-y border-white/15 py-6 sm:grid-cols-2 lg:grid-cols-3">
          {projectOverviewFacts.map((item) => (
            <div key={item.label}>
              <dt className="font-hand text-lg text-[#D9B7A5]">{item.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#f5efe5]">{item.value}</dd>
            </div>
          ))}
        </dl>

        <JournalNote label="important distinction · academic project vs. retrospective exploration">
          <p>
            The user flows, eight wireframes, eight high-fidelity screens, and design system shown
            on this page were created retrospectively in Google Stitch. They are design concepts
            rather than screenshots of the original implemented college project, and all numbers and
            names inside the screens are sample data.
          </p>
        </JournalNote>
      </CaseSection>
    </>
  );
}

export function ProblemAndUsersSection() {
  return (
    <>
      {/* 02 — THE PROBLEM */}
      <CaseSection id="the-problem" number="02" title="The Problem">
        <Paragraph>
          Biomedical waste passes through hospital staff, pickup drivers, and administrators. When
          records are kept by hand, it becomes hard to track where each container is.
        </Paragraph>
        <Paragraph>
          This project explores a clearer way to monitor waste container tracking across every step.
        </Paragraph>

        <div className="grid gap-5 md:grid-cols-3">
          {problemPoints.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="flex flex-col gap-3 border border-white/15 bg-[#221d19] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-hand text-xl text-[#E9D18E]">{item.num}</span>
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center border border-white/15 bg-[#2a2420] text-[#E9D18E]"
                  >
                    <Icon className="size-5" />
                  </span>
                </div>
                <h3 className="font-serif-display text-2xl text-[#f5efe5]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#d5cec5]">{item.text}</p>
              </div>
            );
          })}
        </div>
      </CaseSection>

      {/* 03 — UNDERSTANDING THE USERS */}
      <CaseSection id="understanding-the-users" number="03" title="Understanding the Users">
        <Paragraph>
          Each person involved in biomedical waste collection needs different tools on screen. Formal
          user interviews and usability tests were not carried out for this project.
        </Paragraph>

        <div className="grid gap-5 md:grid-cols-3">
          {userRoles.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.role}
                className="case-note flex flex-col justify-between gap-4 border border-[#e2d9ce] bg-[#fffaf1] p-5 md:p-6"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="grid size-10 place-items-center border border-[#d7cabc] bg-[#f3ece2] text-[#00514F]"
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="border border-[#d8cbbd] bg-[#f6f1e8] px-2.5 py-0.5 text-[11px] font-medium text-[#5e564d]">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-2xl text-[#221d19]">{card.role}</h3>
                  <ul className="flex flex-col gap-2 text-sm text-[#4a4239]">
                    {card.tasks.map((task) => (
                      <li key={task} className="flex gap-2">
                        <span aria-hidden="true" className="text-[#00514F]">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="border-t border-[#e2d9ce] pt-3 text-xs font-medium text-[#8a5e4b]">
                  {card.note}
                </p>
              </div>
            );
          })}
        </div>
      </CaseSection>
    </>
  );
}

type WireframeFilter = 'all' | 'hospital-staff' | 'driver' | 'admin';

export function PlanningScreensSection() {
  const [roleFilter, setRoleFilter] = useState<WireframeFilter>('all');

  const staffWfs = screenConcepts.filter((s) => s.role === 'hospital-staff');
  const driverWfs = screenConcepts.filter((s) => s.role === 'driver');
  const adminWfs = screenConcepts.filter((s) => s.role === 'admin');

  return (
    <CaseSection id="planning-the-screens" number="04" title="Planning the Screens">
      <Paragraph>
        First, I mapped four flowcharts to see how hospital staff, collection drivers, and
        administrators connect. Then I sketched eight low-fidelity wireframes to arrange tables,
        forms, and scan actions before adding colour.
      </Paragraph>

      {/* Part A: 4 Flowcharts */}
      <CaseSubsection title="System &amp; User Flows (4 Flowcharts)">
        <div className="grid gap-6 md:grid-cols-2">
          {flowcharts.map((flow, index) => (
            <div
              key={flow.id}
              className="flex flex-col gap-3 border border-white/15 bg-[#221d19] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-hand text-lg text-[#E9D18E]">
                  {flow.number} · {flow.title}
                </span>
                {flow.isProposed ? (
                  <span className="border border-[#E9D18E]/40 bg-[#2a2420] px-2 py-0.5 text-[11px] text-[#E9D18E]">
                    Proposed Concept
                  </span>
                ) : null}
              </div>
              <ZoomableFigure
                src={flow.src}
                alt={flow.alt}
                caption={flow.caption}
                width={flow.width}
                height={flow.height}
                galleryItems={flowGallery}
                galleryIndex={index}
              />
            </div>
          ))}
        </div>
      </CaseSubsection>

      {/* Part B: 8 Low-Fidelity Wireframes */}
      <CaseSubsection title="Low-Fidelity Wireframes (Grouped by Role)">
        <div role="group" aria-label="Filter wireframes by role" className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, label: 'All 8 Wireframes' },
            { id: 'hospital-staff' as const, label: 'Hospital Staff (2)' },
            { id: 'driver' as const, label: 'Driver Concept (1)' },
            { id: 'admin' as const, label: 'Administrator (5)' },
          ].map((tab) => {
            const active = roleFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setRoleFilter(tab.id)}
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

        {(roleFilter === 'all' || roleFilter === 'hospital-staff') ? (
          <div className="flex flex-col gap-3">
            <h4 className="font-hand text-xl text-[#D9B7A5]">Hospital Staff Wireframes</h4>
            <div className="grid gap-5 md:grid-cols-2">
              {staffWfs.map((s) => {
                const idx = screenConcepts.findIndex((i) => i.id === s.id);
                return (
                  <div key={s.id} className="flex flex-col gap-2 border border-white/15 bg-[#221d19] p-4">
                    <p className="font-serif-display text-lg text-[#f5efe5]">
                      {s.number}. {s.title}
                    </p>
                    <ZoomableFigure
                      src={s.lowFi.src}
                      alt={s.lowFi.alt}
                      caption={s.lowFi.caption}
                      width={s.lowFi.width}
                      height={s.lowFi.height}
                      galleryItems={wireframeGallery}
                      galleryIndex={idx}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {(roleFilter === 'all' || roleFilter === 'driver') ? (
          <div className="flex flex-col gap-3">
            <h4 className="font-hand text-xl text-[#E9D18E]">
              Collection Driver Wireframe · Proposed Mobile Concept
            </h4>
            <div className="max-w-sm">
              {driverWfs.map((s) => {
                const idx = screenConcepts.findIndex((i) => i.id === s.id);
                return (
                  <div key={s.id} className="flex flex-col gap-2 border border-white/15 bg-[#221d19] p-4">
                    <p className="font-serif-display text-lg text-[#f5efe5]">
                      {s.number}. {s.title} (Proposed Mobile Concept)
                    </p>
                    <ZoomableFigure
                      src={s.lowFi.src}
                      alt={s.lowFi.alt}
                      caption={s.lowFi.caption}
                      width={s.lowFi.width}
                      height={s.lowFi.height}
                      galleryItems={wireframeGallery}
                      galleryIndex={idx}
                      isMobileScreen
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {(roleFilter === 'all' || roleFilter === 'admin') ? (
          <div className="flex flex-col gap-3">
            <h4 className="font-hand text-xl text-[#D9B7A5]">Administrator Wireframes</h4>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {adminWfs.map((s) => {
                const idx = screenConcepts.findIndex((i) => i.id === s.id);
                return (
                  <div key={s.id} className="flex flex-col gap-2 border border-white/15 bg-[#221d19] p-4">
                    <p className="font-serif-display text-lg text-[#f5efe5]">
                      {s.number}. {s.title}
                    </p>
                    <ZoomableFigure
                      src={s.lowFi.src}
                      alt={s.lowFi.alt}
                      caption={s.lowFi.caption}
                      width={s.lowFi.width}
                      height={s.lowFi.height}
                      galleryItems={wireframeGallery}
                      galleryIndex={idx}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </CaseSubsection>
    </CaseSection>
  );
}

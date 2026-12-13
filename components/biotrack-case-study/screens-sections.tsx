'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';
import { screenConcepts, type BioTrackRole } from './data';
import { CaseSection, JournalNote, Paragraph, ZoomableFigure } from './primitives';

const galleryItems: LightboxImage[] = screenConcepts.flatMap((pair) => [
  {
    src: pair.lowFi.src,
    alt: pair.lowFi.alt,
    title: `${pair.number}. ${pair.title} (Low-Fi Wireframe)`,
    caption: pair.lowFi.caption,
  },
  {
    src: pair.highFi.src,
    alt: pair.highFi.alt,
    title: `${pair.number}. ${pair.title}${pair.isProposedMobile ? ' (Proposed Mobile Concept)' : ' (Retrospective Stitch UI)'}`,
    caption: `${pair.whatUserCanDo} ${pair.designDecision}`,
  },
]);

type RoleFilter = 'all' | BioTrackRole;

const filters: { id: RoleFilter; label: string }[] = [
  { id: 'all', label: 'All 8 Screens' },
  { id: 'hospital-staff', label: 'Hospital Staff (2)' },
  { id: 'driver', label: 'Driver Concept (1)' },
  { id: 'admin', label: 'Administrator (5)' },
];

export function HighFidelityUiSection() {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');

  const visibleScreens =
    roleFilter === 'all'
      ? screenConcepts
      : screenConcepts.filter((s) => s.role === roleFilter);

  return (
    <CaseSection id="final-designs" number="06" title="Final Designs">
      <Paragraph>
        These eight high-fidelity screen concepts are my retrospective UI/UX redesign in Google
        Stitch, shown side by side with their matching wireframes. They are not implemented screens
        from the original academic project.
      </Paragraph>

      <JournalNote label="sample data &amp; proposed concept notice">
        <p>
          All hospital names, people names, container IDs, and numbers shown in these designs are{' '}
          <strong>illustrative sample data</strong>. The Driver QR Scanner mobile screen is a{' '}
          <strong>proposed concept</strong> rather than a built mobile app.
        </p>
      </JournalNote>

      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-3.5">
        <div role="group" aria-label="Filter screens by user role" className="flex flex-wrap gap-2">
          {filters.map((tab) => {
            const active = roleFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRoleFilter(tab.id)}
                aria-pressed={active}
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
      </div>

      <div className="flex flex-col gap-10">
        {visibleScreens.map((screen) => {
          const fullIdx = screenConcepts.findIndex((i) => i.id === screen.id);
          const lowGalleryIdx = fullIdx * 2;
          const highGalleryIdx = fullIdx * 2 + 1;

          return (
            <article
              key={screen.id}
              className="flex min-w-0 flex-col gap-5 border border-white/15 bg-[#221d19] p-4 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-hand text-lg text-[#D9B7A5]">{screen.roleLabel}</p>
                  <h3 className="mt-0.5 font-serif-display text-2xl text-[#f5efe5] md:text-3xl">
                    {screen.number}. {screen.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {screen.isProposedMobile ? (
                    <span className="border border-[#E9D18E]/60 bg-[#E9D18E] px-2.5 py-0.5 font-hand text-sm !text-[#2b2620]">
                      Proposed Mobile Concept
                    </span>
                  ) : null}
                  <span className="border border-white/15 bg-[#2a2420] px-2.5 py-0.5 text-[11px] text-[#d5cec5]">
                    Retrospective Stitch UI · Sample data
                  </span>
                  <span className="inline-flex items-center gap-1 border border-white/15 bg-[#2a2420] px-2.5 py-0.5 font-hand text-sm text-[#e6c7a8]">
                    Wireframe
                    <ArrowRight className="size-3" aria-hidden="true" />
                    Design
                  </span>
                </div>
              </div>

              <div className="grid min-w-0 gap-6 md:grid-cols-2">
                <ZoomableFigure
                  badge="Low-Fidelity Wireframe"
                  src={screen.lowFi.src}
                  alt={screen.lowFi.alt}
                  caption={screen.lowFi.caption}
                  width={screen.lowFi.width}
                  height={screen.lowFi.height}
                  galleryItems={galleryItems}
                  galleryIndex={lowGalleryIdx}
                  isMobileScreen={screen.isProposedMobile}
                />
                <ZoomableFigure
                  badge={
                    screen.isProposedMobile
                      ? 'High-Fidelity Concept (Proposed Mobile)'
                      : 'High-Fidelity Design (Google Stitch)'
                  }
                  src={screen.highFi.src}
                  alt={screen.highFi.alt}
                  caption={screen.highFi.caption}
                  width={screen.highFi.width}
                  height={screen.highFi.height}
                  galleryItems={galleryItems}
                  galleryIndex={highGalleryIdx}
                  isMobileScreen={screen.isProposedMobile}
                />
              </div>

              <dl className="case-note grid gap-4 border border-[#e2d9ce] bg-[#fffaf1] p-4 text-sm leading-relaxed text-[#4a4239] md:grid-cols-2 md:gap-6 md:p-5">
                <div>
                  <dt className="font-hand text-lg !text-[#8a5e4b]">What the user can do</dt>
                  <dd className="mt-1">{screen.whatUserCanDo}</dd>
                </div>
                <div>
                  <dt className="font-hand text-lg !text-[#8a5e4b]">One key design decision &amp; why</dt>
                  <dd className="mt-1">{screen.designDecision}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
    </CaseSection>
  );
}

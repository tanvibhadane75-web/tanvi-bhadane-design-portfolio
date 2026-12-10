'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';
import { screenPairs, type BioTrackRole } from './data';
import { CaseSection, CaseSubsection, Paragraph, StickyNote, ZoomableFigure } from './primitives';

const wireframeGallery: LightboxImage[] = screenPairs.map((pair) => ({
  src: pair.lowFi.src,
  alt: pair.lowFi.alt,
  title: `Low-Fidelity Wireframe · ${pair.number}. ${pair.title}${pair.isProposedMobile ? ' (Proposed Mobile)' : ''}`,
  caption: pair.lowFi.caption,
}));

const comparisonGallery: LightboxImage[] = screenPairs.flatMap((pair) => [
  {
    src: pair.lowFi.src,
    alt: pair.lowFi.alt,
    title: `${pair.number}. ${pair.title}: Low-Fidelity Wireframe`,
    caption: pair.lowFi.caption,
  },
  {
    src: pair.highFi.src,
    alt: pair.highFi.alt,
    title: `${pair.number}. ${pair.title}: High-Fidelity UI${pair.isProposedMobile ? ' (Proposed Mobile Concept)' : ''}`,
    caption: pair.comparisonCaption,
  },
]);

function getLowFiIndex(id: string) {
  return Math.max(
    0,
    screenPairs.findIndex((item) => item.id === id)
  );
}

const staffScreens = screenPairs.filter((pair) => pair.role === 'hospital-staff');
const driverScreens = screenPairs.filter((pair) => pair.role === 'driver');
const adminScreens = screenPairs.filter((pair) => pair.role === 'admin');

export function LowFidelityWireframesSection() {
  return (
    <CaseSection id="wireframes" number="07" title="Working out the structure first">
      <Paragraph>
        I started by organising the information and actions on each screen. The wireframes helped define where the navigation, forms, tables and key actions should sit before applying the visual design.
      </Paragraph>

      <div className="flex flex-col gap-12">
        <CaseSubsection title="Hospital Staff">
          <div className="grid gap-6 md:grid-cols-2">
            {staffScreens.map((screen) => (
              <div key={screen.id} className="flex min-w-0 flex-col gap-3 border border-white/15 bg-[#221d19] p-4 sm:p-5">
                <p className="font-hand text-xl text-[#e6c7a8]">
                  {screen.number}. {screen.title}
                </p>
                <ZoomableFigure
                  src={screen.lowFi.src}
                  alt={screen.lowFi.alt}
                  caption={screen.lowFi.caption}
                  width={screen.lowFi.width}
                  height={screen.lowFi.height}
                  galleryItems={wireframeGallery}
                  galleryIndex={getLowFiIndex(screen.id)}
                />
              </div>
            ))}
          </div>
        </CaseSubsection>

        <CaseSubsection title="Driver" badge="Proposed mobile wireframe">
          <div className="max-w-md">
            {driverScreens.map((screen) => (
              <div key={screen.id} className="flex min-w-0 flex-col gap-3 border border-white/15 bg-[#221d19] p-4 sm:p-5">
                <p className="font-hand text-xl text-[#e6c7a8]">
                  {screen.number}. {screen.title} (Proposed Mobile Wireframe)
                </p>
                <ZoomableFigure
                  src={screen.lowFi.src}
                  alt={screen.lowFi.alt}
                  caption={screen.lowFi.caption}
                  width={screen.lowFi.width}
                  height={screen.lowFi.height}
                  galleryItems={wireframeGallery}
                  galleryIndex={getLowFiIndex(screen.id)}
                  isMobileScreen
                />
              </div>
            ))}
          </div>
        </CaseSubsection>

        <CaseSubsection title="Administrator">
          <div className="grid gap-6 md:grid-cols-2">
            {adminScreens.map((screen) => (
              <div key={screen.id} className="flex min-w-0 flex-col gap-3 border border-white/15 bg-[#221d19] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-hand text-xl text-[#e6c7a8]">
                    {screen.number}. {screen.title}
                  </p>
                  {screen.hasIllustrativeData ? (
                    <span className="border border-white/15 bg-[#2a2420] px-2 py-0.5 text-[11px] text-[#d5cec5]">
                      Illustrative sample data
                    </span>
                  ) : null}
                </div>
                <ZoomableFigure
                  src={screen.lowFi.src}
                  alt={screen.lowFi.alt}
                  caption={screen.lowFi.caption}
                  width={screen.lowFi.width}
                  height={screen.lowFi.height}
                  galleryItems={wireframeGallery}
                  galleryIndex={getLowFiIndex(screen.id)}
                />
              </div>
            ))}
          </div>
        </CaseSubsection>
      </div>
    </CaseSection>
  );
}

type RoleFilter = 'all' | BioTrackRole;

const roleFilters: { id: RoleFilter; label: string }[] = [
  { id: 'all', label: 'All 8 Pairs' },
  { id: 'hospital-staff', label: 'Hospital Staff (2)' },
  { id: 'driver', label: 'Driver Concept (1)' },
  { id: 'admin', label: 'Administrator (5)' },
];

export function HighFidelityUiSection() {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');

  const visiblePairs =
    roleFilter === 'all' ? screenPairs : screenPairs.filter((pair) => pair.role === roleFilter);

  return (
    <CaseSection id="high-fidelity-ui" number="08" title="Bringing the screens together">
      <Paragraph>
        Once the screen structure was defined, I applied a consistent visual system across all eight screens in Google Stitch using clinical teal surfaces, clear status badges, and explicit data labels. All facility names, user names, and collection figures shown inside the screens are illustrative sample data.
      </Paragraph>

      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-3.5">
        <StickyNote>Low-Fidelity → High-Fidelity Comparisons (All 8 Screens)</StickyNote>
        <div role="group" aria-label="Filter screen comparisons by user role" className="flex flex-wrap gap-2">
          {roleFilters.map((tab) => {
            const isActive = roleFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRoleFilter(tab.id)}
                aria-pressed={isActive}
                className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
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

      <div className="flex flex-col gap-10">
        {visiblePairs.map((pair) => {
          const fullPairIndex = screenPairs.findIndex((item) => item.id === pair.id);
          const lowGalleryIndex = fullPairIndex * 2;
          const highGalleryIndex = fullPairIndex * 2 + 1;

          return (
            <article key={pair.id} className="flex min-w-0 flex-col gap-5 border border-white/15 bg-[#221d19] p-4 sm:p-6">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-hand text-lg text-[#D9B7A5]">
                    {pair.number} · {pair.roleLabel}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {pair.id === 'container-registration' ? (
                      <span className="border border-[#E9D18E]/60 bg-[#E9D18E] px-2.5 py-0.5 font-hand text-sm !text-[#2b2620]">
                        Featured Comparison
                      </span>
                    ) : null}
                    {pair.isProposedMobile ? (
                      <span className="border border-[#E9D18E]/45 bg-[#2a2420] px-2.5 py-0.5 font-hand text-sm text-[#E9D18E]">
                        Proposed Mobile Concept
                      </span>
                    ) : null}
                    {pair.hasIllustrativeData ? (
                      <span className="border border-white/15 bg-[#2a2420] px-2.5 py-0.5 text-[11px] text-[#d5cec5]">
                        Illustrative sample data
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1.5 border border-white/15 bg-[#2a2420] px-2.5 py-0.5 font-hand text-sm text-[#e6c7a8]">
                      Low-Fi
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                      High-Fi
                    </span>
                  </div>
                </div>
                <h3 className="font-serif-display text-2xl text-[#f5efe5] md:text-3xl">{pair.title}</h3>
                <p className="text-sm leading-relaxed text-[#d5cec5]">{pair.comparisonCaption}</p>
              </div>

              <dl className="case-note grid gap-3 border border-[#e2d9ce] bg-[#fffaf1] p-4 text-xs leading-relaxed text-[#4a4239] sm:grid-cols-2 lg:grid-cols-3 md:gap-4">
                <div>
                  <dt className="font-hand text-base !text-[#8a5e4b]">User</dt>
                  <dd className="mt-1">{pair.roleLabel}</dd>
                </div>
                <div>
                  <dt className="font-hand text-base !text-[#8a5e4b]">Purpose</dt>
                  <dd className="mt-1">{pair.purpose}</dd>
                </div>
                <div>
                  <dt className="font-hand text-base !text-[#8a5e4b]">Key action</dt>
                  <dd className="mt-1 font-medium text-[#181C1C]">{pair.keyAction}</dd>
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <dt className="font-hand text-base !text-[#8a5e4b]">Main information</dt>
                  <dd className="mt-1">{pair.mainInformation}</dd>
                </div>
                <div className="sm:col-span-2 lg:col-span-2">
                  <dt className="font-hand text-base !text-[#8a5e4b]">Layout &amp; design reasoning</dt>
                  <dd className="mt-1">
                    <span className="font-medium text-[#181C1C]">{pair.layoutStructure}</span> {pair.designReasoning}
                  </dd>
                </div>
                <div className="border-t border-[#e2d9ce] pt-3 sm:col-span-2 lg:col-span-3">
                  <dt className="font-hand text-base !text-[#8a5e4b]">What changed from Low-Fi to High-Fi &amp; why</dt>
                  <dd className="mt-1 font-medium text-[#181C1C]">{pair.whatChanged}</dd>
                </div>
              </dl>

              <div className="grid min-w-0 gap-6 md:grid-cols-2">
                <ZoomableFigure
                  badge="Low-Fidelity Wireframe"
                  src={pair.lowFi.src}
                  alt={pair.lowFi.alt}
                  width={pair.lowFi.width}
                  height={pair.lowFi.height}
                  galleryItems={comparisonGallery}
                  galleryIndex={lowGalleryIndex}
                  isMobileScreen={pair.isProposedMobile}
                />
                <ZoomableFigure
                  badge={pair.isProposedMobile ? 'High-Fidelity UI (Proposed Mobile)' : 'High-Fidelity UI'}
                  src={pair.highFi.src}
                  alt={pair.highFi.alt}
                  width={pair.highFi.width}
                  height={pair.highFi.height}
                  galleryItems={comparisonGallery}
                  galleryIndex={highGalleryIndex}
                  isMobileScreen={pair.isProposedMobile}
                />
              </div>
            </article>
          );
        })}
      </div>
    </CaseSection>
  );
}

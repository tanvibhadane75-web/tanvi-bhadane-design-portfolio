'use client';

import { useState, type KeyboardEvent } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { accessibilityRationale, exceptionScenarios } from './data';
import { CaseSection, CaseSubsection, JournalNote, Paragraph } from './primitives';

export function ExceptionsAndAccessibilitySection() {
  const [selectedId, setSelectedId] = useState<string>(exceptionScenarios[0].id);
  const activeScenario =
    exceptionScenarios.find((item) => item.id === selectedId) ?? exceptionScenarios[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = exceptionScenarios.findIndex((item) => item.id === selectedId);
    if (currentIndex === -1) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSelectedId(
        exceptionScenarios[(currentIndex + 1) % exceptionScenarios.length].id,
      );
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSelectedId(
        exceptionScenarios[
          (currentIndex - 1 + exceptionScenarios.length) % exceptionScenarios.length
        ].id,
      );
    }
  };

  return (
    <CaseSection
      id="exceptions"
      number="11"
      title="Operational edge cases and accessibility reasoning"
    >
      <Paragraph>
        In day-to-day waste handling, physical handoffs do not always follow the ideal path. While the core Stitch screens show standard flows, I explored how BioTrack should respond when QR labels, container records, or pickup timing break down.
      </Paragraph>

      <JournalNote label="proposed design exploration (not implemented in original project)">
        <p>
          The five exception workflows below are proposed design explorations extending the retrospective Stitch concepts. They document intended interface behaviour and were not implemented or field-tested in the academic system.
        </p>
      </JournalNote>

      <CaseSubsection
        title="Proposed exception scenarios"
        badge="Proposed Exploration"
      >
        <div
          role="tablist"
          aria-label="BioTrack proposed exception scenarios"
          onKeyDown={handleKeyDown}
          className="flex flex-wrap gap-2"
        >
          {exceptionScenarios.map((scenario, index) => {
            const isSelected = scenario.id === activeScenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(scenario.id)}
                className={`min-h-[40px] border px-3.5 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                  isSelected
                    ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                    : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E]'
                }`}
              >
                <span className="font-hand text-sm mr-1.5">0{index + 1}.</span>
                {scenario.title}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="case-note flex flex-col gap-5 border border-[#e2d9ce] bg-[#fffaf1] p-5 text-[#4a4239] md:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2d9ce] pb-3.5">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="size-5 shrink-0 !text-[#8a5e4b]" aria-hidden="true" />
              <h4 className="font-serif-display text-2xl !text-[#221d19]">
                {activeScenario.title}
              </h4>
            </div>
            <span className="border border-[#d8cbbd] bg-[#f6f1e8] px-3 py-1 text-xs font-medium !text-[#34312f]">
              {activeScenario.roleAffected}
            </span>
          </div>

          <dl className="grid gap-4 md:grid-cols-2">
            <div className="border border-[#e2d9ce] bg-white p-4">
              <dt className="font-hand text-base !text-[#8a5e4b]">Situation / trigger</dt>
              <dd className="mt-1 text-sm leading-relaxed !text-[#4a4239]">
                {activeScenario.trigger}
              </dd>
            </div>
            <div className="border border-[#e2d9ce] bg-white p-4">
              <dt className="font-hand text-base !text-[#8a5e4b]">
                Proposed interface response
              </dt>
              <dd className="mt-1 text-sm leading-relaxed !text-[#221d19]">
                {activeScenario.proposedInterfaceResponse}
              </dd>
            </div>
            <div className="border border-[#e2d9ce] bg-white p-4">
              <dt className="font-hand text-base !text-[#8a5e4b]">User recovery action</dt>
              <dd className="mt-1 text-sm leading-relaxed !text-[#4a4239]">
                {activeScenario.recoveryAction}
              </dd>
            </div>
            <div className="border border-[#e2d9ce] bg-white p-4">
              <dt className="font-hand text-base !text-[#8a5e4b]">Record integrity note</dt>
              <dd className="mt-1 text-sm leading-relaxed !text-[#4a4239]">
                {activeScenario.auditTrailNote}
              </dd>
            </div>
          </dl>
        </div>
      </CaseSubsection>

      <CaseSubsection
        title="Accessibility and operational clarity choices"
        badge="Design Rationale"
      >
        <Paragraph>
          Hospital wards, collection areas, and administrative desks vary in lighting and urgency. These five principles guide the BioTrack tokens and proposed screens rather than claiming verified WCAG audit sign-off on a shipped deployment.
        </Paragraph>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {accessibilityRationale.map((item) => (
            <div
              key={item.num}
              className="flex flex-col gap-2 border border-white/15 bg-[#221d19] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-hand text-lg text-[#E9D18E]">{item.num}</span>
                <CheckCircle2 className="size-4 text-[#D9B7A5]" aria-hidden="true" />
              </div>
              <h4 className="font-serif-display text-xl text-[#f5efe5]">{item.title}</h4>
              <p className="text-sm leading-relaxed text-[#d5cec5]">{item.detail}</p>
            </div>
          ))}
        </div>
      </CaseSubsection>
    </CaseSection>
  );
}

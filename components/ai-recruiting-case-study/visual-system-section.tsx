'use client';

import { useState } from 'react';
import { Bell, Check, Copy, Mic, Plus, Search } from 'lucide-react';
import { CaseSection, CaseSubsection, Paragraph } from './primitives';
import { ImagePlaceholder } from './image-placeholder';
import type { LightboxImage } from './image-lightbox';

const assetBase = '/projects/ai-recruiting-agent/visual-system';

const visualSystemGallery: LightboxImage[] = [
  {
    src: `${assetBase}/brand-assets.png`,
    alt: 'Brand assets board showing typography, color tokens, voice turn motifs, and iconography for AI Recruiter Voice Agent',
    title: 'Brand Assets',
    caption: 'Product wordmark, four-bar audio-wave mark, voice-turn pills, and uniform-stroke iconography guidelines.',
  },
  {
    src: `${assetBase}/components.png`,
    alt: 'Reusable UI component library including buttons, semantic status badges, search/filter inputs, KPI card, and data table',
    title: 'Components',
    caption: 'Canonical UI kit shared across recruiter pipeline tables, KPI cards, filters, and candidate voice controls.',
  },
  {
    src: `${assetBase}/design-system.png`,
    alt: 'Design system overview uniting color tokens, Inter typography scale, spacing rhythm, 240px sidebar shell, and WCAG AA+ accessibility guidelines',
    title: 'Design System',
    caption: 'Color tokens, Inter type hierarchy, 4px/8px spacing, semantic status tokens, and WCAG AA+ contrast specifications.',
  },
];

type PaletteToken = {
  token: string;
  hex: string;
  role: string;
  lightSampleText: string;
};

const paletteTokens: PaletteToken[] = [
  {
    token: 'brand-purple',
    hex: '#8B78F5',
    role: 'Active icons, focus rings (ring-2), and voice accent highlights.',
    lightSampleText: '#FFFFFF',
  },
  {
    token: 'light-primary',
    hex: '#5C47C2',
    role: 'Primary CTAs and white-text buttons (verified 6.1:1 WCAG AA+ contrast).',
    lightSampleText: '#FFFFFF',
  },
  {
    token: 'deep-navy',
    hex: '#25243B',
    role: 'Primary headings, dark lockup surfaces, and high-emphasis data.',
    lightSampleText: '#FFFFFF',
  },
  {
    token: 'light-surface',
    hex: '#F7F8FC',
    role: 'Product app canvas, standby panels, and disabled input fills.',
    lightSampleText: '#25243B',
  },
  {
    token: 'lavender-tint',
    hex: '#F1EEFE',
    role: 'Active sidebar states, scheduled badges, and live question cards.',
    lightSampleText: '#5C47C2',
  },
];

const semanticTokens = [
  { label: 'Completed', hex: '#006C49', bg: '#D1FAE5', text: '#065F46', border: '#A7F3D0' },
  { label: 'Scheduled', hex: '#8B78F5', bg: '#F1EEFE', text: '#5C47C2', border: '#8B78F5' },
  { label: 'Pending', hex: '#855300', bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' },
  { label: 'Error', hex: '#BA1A1A', bg: '#FFDAD6', text: '#93000A', border: '#FCA5A5' },
  { label: 'Disabled / Standby', hex: '#5D5C76', bg: '#F7F8FC', text: '#5D5C76', border: '#E6E4F0' },
];

type TypeSpec = {
  role: string;
  size: string;
  weight: string;
  px: number;
  numericWeight: number;
  recruiterExample: string;
  candidateExample: string;
  usageNote: string;
};

const typeScale: TypeSpec[] = [
  {
    role: 'Display Large',
    size: '36px',
    weight: '700',
    px: 36,
    numericWeight: 700,
    recruiterExample: 'Good morning, Tanvi!',
    candidateExample: 'Interview Completed!',
    usageNote: 'Top greeting and completion headlines anchoring page entry.',
  },
  {
    role: 'Headline Large',
    size: '24px',
    weight: '600',
    px: 24,
    numericWeight: 600,
    recruiterExample: '128 · Total Interviews',
    candidateExample: 'Welcome, Aditi!',
    usageNote: 'KPI stat figures and secondary view headings.',
  },
  {
    role: 'Headline Medium',
    size: '18px',
    weight: '600',
    px: 18,
    numericWeight: 600,
    recruiterExample: 'Weekly Interview Activity',
    candidateExample: 'Can you walk through a UX problem?',
    usageNote: 'Panel headings and active candidate interview prompts.',
  },
  {
    role: 'Title Medium',
    size: '16px',
    weight: '600',
    px: 16,
    numericWeight: 600,
    recruiterExample: 'Recent Interviews',
    candidateExample: 'AI Interviewer',
    usageNote: 'Card headers, form section titles, and interviewer stage labels.',
  },
  {
    role: 'Body Medium',
    size: '14px',
    weight: '400',
    px: 14,
    numericWeight: 400,
    recruiterExample: 'Search candidates, roles, or review feedback.',
    candidateExample: 'Your microphone will activate after the AI speaks.',
    usageNote: 'Primary interface copy, minimum interactive button copy, and table cells.',
  },
  {
    role: 'Label Medium',
    size: '12px',
    weight: '500',
    px: 12,
    numericWeight: 500,
    recruiterExample: 'CANDIDATE NAME · STATUS',
    candidateExample: 'Interview Progress: 2 of 5',
    usageNote: 'Table column headers, status pills, and compact progress captions.',
  },
];

const spacingSteps = [
  { token: 'gutter-xs', px: 4, use: 'Tight icon-to-label gaps and compact badge spacing.' },
  { token: 'gutter-sm', px: 8, use: 'Inline control spacing and stacked helper text.' },
  { token: 'gutter-md', px: 16, use: 'Sidebar internal padding and card content rhythm.' },
  { token: 'gutter-lg', px: 24, use: 'Standard gap between dashboard cards and form sections.' },
  { token: 'gutter-xl', px: 32, use: 'Outer page margins across 1440px desktop containers.' },
];

const shapeScale = [
  { token: 'sm', px: '6px', target: 'Table action buttons & compact tags' },
  { token: 'base', px: '8px', target: 'Inputs, buttons & segmented controls' },
  { token: 'md', px: '12px', target: 'KPI cards, tables & prompt containers' },
  { token: 'lg', px: '16px', target: 'Featured voice stage & modal surfaces' },
];

type DocumentedButtonState = 'Default' | 'Hover' | 'Focus' | 'Disabled';
type InterviewFocus = 'Technical' | 'Behavioral' | 'Experience';
type TableFilter = 'All' | 'Completed' | 'Scheduled' | 'Pending';

const sampleRows = [
  {
    name: 'Aditi Kulkarni',
    role: 'UI/UX Designer',
    date: 'Dec 2, 2026',
    status: 'Completed' as const,
    action: 'View Feedback',
  },
  {
    name: 'Rohan Sharma',
    role: 'Software Engineer',
    date: 'Dec 3, 2026',
    status: 'Scheduled' as const,
    action: 'View Details',
  },
  {
    name: 'Arjun Deshmukh',
    role: 'Frontend Developer',
    date: 'Dec 1, 2026',
    status: 'Pending' as const,
    action: 'Send Reminder',
  },
];

export function VisualSystemSection() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [typeContext, setTypeContext] = useState<'recruiter' | 'candidate'>('recruiter');
  const [buttonState, setButtonState] = useState<DocumentedButtonState>('Default');
  const [selectedFocus, setSelectedFocus] = useState<InterviewFocus>('Technical');
  const [voiceTurn, setVoiceTurn] = useState<'ai' | 'candidate'>('ai');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<TableFilter>('All');

  function handleCopyHex(hex: string) {
    setCopiedHex(hex);
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    window.setTimeout(() => {
      setCopiedHex((current) => (current === hex ? null : current));
    }, 1800);
  }

  const filteredRows = sampleRows.filter((row) => {
    const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query || row.name.toLowerCase().includes(query) || row.role.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });

  return (
    <CaseSection id="design-system" number="06" title="Visual Design System">
      <Paragraph>
        Moving from low-fidelity wireframes into high-fidelity UI highlighted a clear structural tension: recruiters needed scannable pipeline tables and status signals, while candidates needed a calm, non-intimidating voice interface. Rather than presenting static style sheets alone, the interactive system below documents the exact palette, Inter type hierarchy, 4px/8px spacing rhythm, component states, and `120ms ease-out` transitions behind the final screens.
      </Paragraph>

      {/* 1. Documented Color Palette */}
      <CaseSubsection title="1. Color Palette &amp; Semantic Tokens">
        <Paragraph>
          Built around a `#F7F8FC` neutral surface so white cards (`#FFFFFF`) and soft lavender cues (`#F1EEFE`) organize dense tables without visual fatigue. `#5C47C2` handles white-text buttons (`6.1:1` WCAG AA+ contrast), while `#8B78F5` stays reserved for icons and keyboard focus rings. Click any swatch to copy its hex value.
        </Paragraph>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {paletteTokens.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                aria-label={`Copy ${swatch.token} hex ${swatch.hex}`}
                className="group flex flex-col overflow-hidden border border-white/15 bg-[#221d19] text-left transition duration-[120ms] ease-out hover:-translate-y-0.5 hover:border-[#E9D18E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E] motion-reduce:transition-none"
              >
                <div
                  className="flex h-24 w-full items-end justify-between p-3"
                  style={{ backgroundColor: swatch.hex, color: swatch.lightSampleText }}
                >
                  <span className="font-mono text-xs font-semibold tracking-wide">{swatch.hex}</span>
                  <span className="inline-flex items-center gap-1 rounded bg-black/15 px-1.5 py-0.5 text-[11px] font-medium">
                    {isCopied ? (
                      <>
                        <Check className="size-3" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3 opacity-80" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-1 p-3.5">
                  <span className="font-mono text-xs text-[#E9D18E]">{swatch.token}</span>
                  <span className="text-xs leading-relaxed text-[#d5cec5]">{swatch.role}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="case-note bg-[#fffaf1] p-4 sm:p-5">
          <p className="font-hand text-lg !text-[#8a5e4b]">documented semantic status roles (light mode surfaces)</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {semanticTokens.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium"
                style={{ backgroundColor: item.bg, color: item.text, borderColor: item.border }}
              >
                <span className="size-1.5 rounded-full" style={{ backgroundColor: item.hex }} aria-hidden="true" />
                {item.label}
                <span className="font-mono text-[11px] opacity-80">{item.hex}</span>
              </span>
            ))}
          </div>
        </div>
      </CaseSubsection>

      {/* 2. Documented Inter Typography Scale */}
      <CaseSubsection title="2. Inter Typography Scale in Context">
        <Paragraph>
          A six-step Inter scale separates top-level dashboard orientation from scannable table cells and live voice prompts. Switch between Recruiter and Candidate contexts to inspect how each size functions in practice.
        </Paragraph>

        <div className="border border-white/15 bg-[#221d19] p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
            <span className="font-hand text-lg text-[#e6c7a8]">Inter · 36px → 12px documented scale</span>
            <div role="group" aria-label="Switch typography context" className="inline-flex border border-white/15 p-1">
              <button
                type="button"
                onClick={() => setTypeContext('recruiter')}
                aria-pressed={typeContext === 'recruiter'}
                className={`px-3 py-1.5 text-xs font-medium transition duration-[120ms] ease-out motion-reduce:transition-none ${
                  typeContext === 'recruiter'
                    ? 'bg-[#E9D18E] !text-[#2b2620]'
                    : 'text-[#d5cec5] hover:text-[#E9D18E]'
                }`}
              >
                Recruiter Workspace
              </button>
              <button
                type="button"
                onClick={() => setTypeContext('candidate')}
                aria-pressed={typeContext === 'candidate'}
                className={`px-3 py-1.5 text-xs font-medium transition duration-[120ms] ease-out motion-reduce:transition-none ${
                  typeContext === 'candidate'
                    ? 'bg-[#E9D18E] !text-[#2b2620]'
                    : 'text-[#d5cec5] hover:text-[#E9D18E]'
                }`}
              >
                Candidate Voice Room
              </button>
            </div>
          </div>

          <div className="divide-y divide-white/10 rounded-md bg-[#F7F8FC] p-4 text-[#25243B] sm:p-5">
            {typeScale.map((row) => (
              <div key={row.role} className="grid gap-2 py-3.5 first:pt-1 last:pb-1 md:grid-cols-[180px_1fr] md:items-baseline md:gap-6">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-[#5C47C2]">{row.role}</span>
                  <span className="font-mono text-[11px] text-[#5D5C76]">
                    {row.size} / weight {row.weight}
                  </span>
                </div>
                <div className="min-w-0">
                  <p
                    className="truncate !text-[#25243B]"
                    style={{ fontSize: `${Math.min(row.px, 32)}px`, fontWeight: row.numericWeight, lineHeight: 1.25 }}
                  >
                    {typeContext === 'recruiter' ? row.recruiterExample : row.candidateExample}
                  </p>
                  <p className="mt-1 text-xs !text-[#5D5C76]">{row.usageNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CaseSubsection>

      {/* 3. Spacing, Radius & Layout Shells */}
      <CaseSubsection title="3. Spacing Rhythm (4px / 8px) &amp; Dual Layout Shells">
        <Paragraph>
          Consistent `4px`/`8px` increments (`4px`, `8px`, `16px`, `24px`, `32px`) govern padding, card gutters, and outer page margins alongside a `6px–16px` radius scale. Recruiter pages anchor inside a fixed `240px` sidebar shell, whereas Candidate screens drop sidebar chrome into a centered `max-w-5xl` container.
        </Paragraph>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="border border-white/15 bg-[#221d19] p-5">
            <p className="font-hand text-lg text-[#E9D18E]">4px / 8px Spacing Rhythm</p>
            <div className="mt-4 flex flex-col gap-3.5">
              {spacingSteps.map((step) => (
                <div key={step.token} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[#f5efe5]">{step.token}</span>
                    <span className="font-mono text-[#E9D18E]">{step.px}px</span>
                  </div>
                  <div className="h-2.5 w-full rounded-sm bg-[#8B78F5]/20">
                    <div
                      className="h-full rounded-sm bg-[#8B78F5]"
                      style={{ width: `${Math.min(100, step.px * 3)}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#d5cec5]">{step.use}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 border border-white/15 bg-[#221d19] p-5">
            <div>
              <p className="font-hand text-lg text-[#E9D18E]">Shape Scale &amp; Shell Structure</p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {shapeScale.map((radius) => (
                  <div
                    key={radius.token}
                    className="border border-[#8B78F5]/40 bg-[#F7F8FC] p-3 text-[#25243B]"
                    style={{ borderRadius: radius.px }}
                  >
                    <p className="font-mono text-xs font-semibold !text-[#5C47C2]">
                      {radius.token} · {radius.px}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug !text-[#5D5C76]">{radius.target}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-white/15 bg-[#F7F8FC] p-3.5 text-[#25243B]">
              <p className="font-mono text-[11px] font-semibold !text-[#5C47C2]">
                1440px Desktop Shell · 32px margin · 24px card gap
              </p>
              <div className="mt-2.5 grid grid-cols-[64px_1fr] gap-2.5">
                <div className="flex flex-col justify-between rounded-md border border-[#E6E4F0] bg-white p-2 text-[10px]">
                  <span className="font-semibold text-[#5C47C2]">240px Nav</span>
                  <span className="text-[#5D5C76]">40px items</span>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4].map((box) => (
                      <div key={box} className="rounded border border-[#E6E4F0] bg-white py-1.5 text-center font-mono text-[10px] text-[#25243B]">
                        KPI {box}
                      </div>
                    ))}
                  </div>
                  <div className="rounded-md border border-[#E6E4F0] bg-white p-2 text-[10px] text-[#5D5C76]">
                    Main table / candidate voice stage (`max-w-5xl`)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CaseSubsection>

      {/* 4. Interactive Documented Components & 120ms Ease-Out Motion */}
      <CaseSubsection title="4. Documented UI Components &amp; 120ms Ease-Out States">
        <Paragraph>
          Inspect the components documented on the source boards (`components.png`, `brand-assets.png`, `design-system.png`) — including button states, segmented interview-type pills, voice-turn cues, and the filterable interview table. All interactive controls use the documented `120ms ease-out` transition timing.
        </Paragraph>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Buttons & Motion States */}
          <div className="flex flex-col gap-4 border border-white/15 bg-[#221d19] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-hand text-lg text-[#E9D18E]">Buttons &amp; State Transitions (120ms ease-out)</p>
            </div>
            <div role="group" aria-label="Inspect documented button state" className="flex flex-wrap gap-1.5">
              {(['Default', 'Hover', 'Focus', 'Disabled'] as DocumentedButtonState[]).map((state) => (
                <button
                  key={state}
                  type="button"
                  onClick={() => setButtonState(state)}
                  aria-pressed={buttonState === state}
                  className={`border px-2.5 py-1 text-xs font-medium transition duration-[120ms] ease-out motion-reduce:transition-none ${
                    buttonState === state
                      ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                      : 'border-white/15 text-[#d5cec5] hover:border-[#E9D18E]'
                  }`}
                >
                  {state}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 rounded-lg bg-[#FFFFFF] p-4 text-[#25243B]">
              <button
                type="button"
                disabled={buttonState === 'Disabled'}
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-sm font-medium transition duration-[120ms] ease-out motion-reduce:transition-none ${
                  buttonState === 'Disabled'
                    ? 'cursor-not-allowed border border-[#E6E4F0] bg-[#F7F8FC] text-[#5D5C76]'
                    : buttonState === 'Focus'
                      ? 'bg-[#5C47C2] text-white ring-2 ring-[#8B78F5] ring-offset-2'
                      : buttonState === 'Hover'
                        ? 'bg-[#5C47C2]/95 text-white shadow-sm'
                        : 'bg-[#5C47C2] text-white hover:opacity-95'
                }`}
              >
                <Plus className="size-4" aria-hidden="true" />
                Create Interview
              </button>
              <button
                type="button"
                disabled={buttonState === 'Disabled'}
                className={`inline-flex h-10 items-center rounded-lg px-3.5 text-xs font-medium transition duration-[120ms] ease-out motion-reduce:transition-none ${
                  buttonState === 'Disabled'
                    ? 'cursor-not-allowed border border-[#E6E4F0] bg-[#F7F8FC] text-[#5D5C76]'
                    : buttonState === 'Focus'
                      ? 'bg-[#F1EEFE] text-[#5C47C2] ring-2 ring-[#8B78F5]'
                      : 'bg-[#F1EEFE] text-[#5C47C2] hover:bg-[#e5dffb]'
                }`}
              >
                View Feedback
              </button>
              <button
                type="button"
                aria-label="Notification button specimen"
                disabled={buttonState === 'Disabled'}
                className={`inline-flex size-10 items-center justify-center rounded-lg border transition duration-[120ms] ease-out motion-reduce:transition-none ${
                  buttonState === 'Focus'
                    ? 'border-[#8B78F5] bg-[#F7F8FC] text-[#5C47C2] ring-2 ring-[#8B78F5]'
                    : 'border-[#E6E4F0] bg-white text-[#25243B]'
                }`}
              >
                <Bell className="size-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs text-[#d5cec5]">
              Active spec: <span className="font-mono text-[#E9D18E]">{buttonState}</span> — crisp state feedback in `120ms ease-out` with `40px` (`h-10`) minimum control height.
            </p>
          </div>

          {/* Voice Indicators & Segmented Pills */}
          <div className="flex flex-col gap-4 border border-white/15 bg-[#221d19] p-5">
            <p className="font-hand text-lg text-[#E9D18E]">Voice Turn Motifs &amp; Segmented Focus Pills</p>

            <div className="flex flex-col gap-3 rounded-lg bg-[#FFFFFF] p-4 text-[#25243B]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#5D5C76]">Voice Interview Turn State</span>
                <button
                  type="button"
                  onClick={() => setVoiceTurn((prev) => (prev === 'ai' ? 'candidate' : 'ai'))}
                  className="rounded-md border border-[#E6E4F0] bg-[#F7F8FC] px-2.5 py-1 text-xs font-medium text-[#5C47C2] transition duration-[120ms] ease-out hover:bg-[#F1EEFE] motion-reduce:transition-none"
                >
                  Toggle Turn State
                </button>
              </div>
              {voiceTurn === 'ai' ? (
                <div className="flex items-center justify-between rounded-lg border border-[#8B78F5]/50 bg-[#F1EEFE] px-3.5 py-2.5 text-[#5C47C2] transition duration-[120ms] ease-out motion-reduce:transition-none">
                  <span className="text-xs font-semibold">AI is speaking</span>
                  <span className="inline-flex items-end gap-0.5" aria-hidden="true">
                    <span className="h-2 w-0.5 rounded-full bg-[#5C47C2]" />
                    <span className="h-3.5 w-0.5 rounded-full bg-[#5C47C2]" />
                    <span className="h-2.5 w-0.5 rounded-full bg-[#5C47C2]" />
                    <span className="h-3 w-0.5 rounded-full bg-[#5C47C2]" />
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between rounded-lg border border-[#A7F3D0] bg-[#D1FAE5] px-3.5 py-2.5 text-[#065F46] transition duration-[120ms] ease-out motion-reduce:transition-none">
                  <span className="text-xs font-semibold">Listening to your response</span>
                  <Mic className="size-4 text-[#006C49]" aria-hidden="true" />
                </div>
              )}

              <div className="border-t border-[#E6E4F0] pt-3">
                <span className="mb-2 block text-xs font-semibold text-[#5D5C76]">Interview Type Selector</span>
                <div role="radiogroup" aria-label="Interview type options" className="grid grid-cols-3 gap-2">
                  {(['Technical', 'Behavioral', 'Experience'] as InterviewFocus[]).map((option) => {
                    const isActive = selectedFocus === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => setSelectedFocus(option)}
                        className={`rounded-lg border px-2 py-2 text-xs font-medium transition duration-[120ms] ease-out motion-reduce:transition-none ${
                          isActive
                            ? 'border-[#8B78F5] bg-[#F1EEFE] text-[#5C47C2]'
                            : 'border-[#E6E4F0] bg-white text-[#5D5C76] hover:bg-[#F7F8FC]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="text-xs text-[#d5cec5]">
              Visual distinction separates AI speech output (`#F1EEFE`) from active candidate microphone capture (`#D1FAE5`).
            </p>
          </div>
        </div>

        {/* KPI Elevated Card & Live Filterable Data Table Specimen */}
        <div className="border border-white/15 bg-[#221d19] p-4 sm:p-6">
          <p className="mb-4 font-hand text-lg text-[#E9D18E]">KPI Card, Search Input &amp; Data Table Kit</p>
          <div className="grid gap-4 rounded-xl bg-[#F7F8FC] p-4 text-[#25243B] lg:grid-cols-[240px_1fr]">
            <div className="flex flex-col justify-between rounded-xl border border-[#E6E4F0] bg-white p-4 shadow-xs">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-medium text-[#5D5C76]">Total Interviews</span>
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#F1EEFE] text-[#8B78F5]">
                  <Mic className="size-4" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-2xl font-bold text-[#25243B]">128</span>
                <span className="rounded-full bg-[#D1FAE5] px-2 py-0.5 text-[11px] font-semibold text-[#065F46]">
                  +12%
                </span>
              </div>
            </div>

            <div className="min-w-0 rounded-xl border border-[#E6E4F0] bg-white p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="relative min-w-[180px] flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-[#5D5C76]" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search candidates, roles..."
                    aria-label="Filter specimen table by candidate or role"
                    className="h-9 w-full rounded-lg border border-[#E6E4F0] bg-white pr-3 pl-8 text-xs text-[#25243B] placeholder:text-[#5D5C76] focus:border-[#8B78F5] focus:outline-none"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value as TableFilter)}
                  aria-label="Filter specimen table by interview status"
                  className="h-9 rounded-lg border border-[#E6E4F0] bg-white px-2.5 text-xs text-[#25243B] focus:border-[#8B78F5] focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Completed">Completed</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E6E4F0] text-[11px] font-medium text-[#5D5C76]">
                      <th className="py-2 pr-3">Candidate Name</th>
                      <th className="py-2 pr-3">Job Position</th>
                      <th className="py-2 pr-3">Status</th>
                      <th className="py-2 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E4F0]">
                    {filteredRows.length > 0 ? (
                      filteredRows.map((row) => {
                        const badgeClass =
                          row.status === 'Completed'
                            ? 'bg-[#D1FAE5] text-[#065F46]'
                            : row.status === 'Scheduled'
                              ? 'bg-[#F1EEFE] text-[#5C47C2]'
                              : 'bg-[#FEF3C7] text-[#92400E]';
                        return (
                          <tr key={row.name}>
                            <td className="py-2.5 pr-3 font-medium text-[#25243B]">{row.name}</td>
                            <td className="py-2.5 pr-3 text-[#5D5C76]">{row.role}</td>
                            <td className="py-2.5 pr-3">
                              <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${badgeClass}`}>
                                • {row.status}
                              </span>
                            </td>
                            <td className="py-2.5 text-right">
                              <span className="inline-flex rounded-md bg-[#F1EEFE] px-2.5 py-1 text-[11px] font-medium text-[#5C47C2]">
                                {row.action}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-4 text-center text-xs text-[#5D5C76]">
                          No matching sample candidates. Clear search or switch status filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </CaseSubsection>

      {/* Preserved Original Design System Boards */}
      <CaseSubsection title="Original Figma System Boards (Click to Inspect)">
        <Paragraph>
          The complete Brand Assets, Component Kit, and System boards below remain preserved in full resolution — click any board to inspect tokens, Material Symbols stroke rules, and layout diagrams in the lightbox.
        </Paragraph>
        <div className="grid gap-6 md:grid-cols-3">
          {visualSystemGallery.map((board, index) => (
            <div key={board.src} className="flex min-w-0 flex-col gap-2.5">
              <p className="font-hand text-lg text-[#e6c7a8]">{board.title}</p>
              <ImagePlaceholder
                label={board.title}
                src={board.src}
                alt={board.alt}
                caption={board.caption}
                aspectClassName="aspect-[16/10]"
                galleryItems={visualSystemGallery}
                galleryIndex={index}
              />
              <p className="text-xs leading-relaxed text-[#d5cec5]">{board.caption}</p>
            </div>
          ))}
        </div>
      </CaseSubsection>

      <Paragraph>
        With these visual tokens, interactive states, and dual layout shells established, I applied the system across seven 1440px desktop screens spanning both journeys.
      </Paragraph>
    </CaseSection>
  );
}

'use client';

import { useState } from 'react';
import { Check, Copy, Mic, Search } from 'lucide-react';
import { CaseSection, CaseSubsection, Paragraph } from './primitives';
import { ImagePlaceholder } from './image-placeholder';
import type { LightboxImage } from './image-lightbox';

const assetBase = '/projects/ai-recruiting-agent/visual-system';

const designBoards: LightboxImage[] = [
  {
    src: `${assetBase}/brand-assets.png`,
    alt: 'Brand assets board showing logo, voice wave mark, colour swatches, and icons',
    title: 'Brand Assets',
    caption: 'Logo mark, colours, voice indicator pills, and icons.',
  },
  {
    src: `${assetBase}/components.png`,
    alt: 'Reusable UI components board including buttons, badges, inputs, and table rows',
    title: 'Interface Elements',
    caption: 'Reusable buttons, status badges, search fields, and table cards.',
  },
  {
    src: `${assetBase}/design-system.png`,
    alt: 'Full visual design system overview showing colours, typography, and layout spacing',
    title: 'Design System Overview',
    caption: 'Colour tokens, Inter font sizes, and spacing guide.',
  },
];

const paletteSwatches = [
  { name: 'Primary Purple', hex: '#5C47C2', text: '#FFFFFF', role: 'Main action buttons' },
  { name: 'Voice Violet', hex: '#8B78F5', text: '#FFFFFF', role: 'Active icons and focus rings' },
  { name: 'Deep Navy', hex: '#25243B', text: '#FFFFFF', role: 'Headings and dark text' },
  { name: 'Light Page', hex: '#F7F8FC', text: '#25243B', role: 'Clean app background' },
  { name: 'Soft Lavender', hex: '#F1EEFE', text: '#5C47C2', role: 'Active menu and question cards' },
];

const statusTags = [
  { label: 'Completed', bg: '#D1FAE5', text: '#065F46', dot: '#006C49' },
  { label: 'Scheduled', bg: '#F1EEFE', text: '#5C47C2', dot: '#8B78F5' },
  { label: 'Pending', bg: '#FEF3C7', text: '#92400E', dot: '#855300' },
  { label: 'Error', bg: '#FFDAD6', text: '#93000A', dot: '#BA1A1A' },
];

const typeSteps = [
  { role: 'Page Greeting', size: '36px · Bold', px: 28, sample: 'Good morning, Tanvi!' },
  { role: 'Key Numbers', size: '24px · SemiBold', px: 22, sample: '128 Total Interviews' },
  { role: 'Question / Card Title', size: '18px · SemiBold', px: 18, sample: 'Tell me about a UX problem you solved.' },
  { role: 'Body & Table Text', size: '14px · Regular', px: 14, sample: 'Review candidate responses and scores.' },
  { role: 'Small Labels', size: '12px · Medium', px: 12, sample: 'Question 2 of 5 · Mic On' },
];

export function VisualSystemSection() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [micActive, setMicActive] = useState(true);

  function copyHex(hex: string) {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((cur) => (cur === hex ? null : cur));
    }, 1500);
  }

  return (
    <CaseSection id="visual-design" number="05" title="Visual Design">
      <Paragraph>
        Before polishing the final Figma screens, I set up a simple visual system with calm purple
        accents, clear Inter fonts, and reusable cards so recruiter and candidate screens felt like
        one product.
      </Paragraph>

      {/* 1. Saved Design Boards */}
      <div className="grid gap-5 md:grid-cols-3">
        {designBoards.map((board, index) => (
          <figure key={board.title} className="case-note flex flex-col gap-2.5 bg-[#fffaf1] p-4">
            <p className="font-hand text-lg text-[#8a5e4b]">{board.title}</p>
            <ImagePlaceholder
              label={board.title}
              src={board.src}
              alt={board.alt}
              caption={board.caption}
              aspectClassName="aspect-[16/10]"
              galleryItems={designBoards}
              galleryIndex={index}
            />
            <figcaption className="text-xs text-[#625c55]">{board.caption}</figcaption>
          </figure>
        ))}
      </div>

      {/* 2. Colour Palette */}
      <CaseSubsection title="Colour Palette">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {paletteSwatches.map((item) => {
            const isCopied = copiedHex === item.hex;
            return (
              <button
                key={item.hex}
                type="button"
                onClick={() => copyHex(item.hex)}
                className="flex flex-col overflow-hidden border border-white/15 bg-[#221d19] text-left transition-colors hover:border-[#E9D18E] focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
              >
                <div
                  className="flex h-20 w-full items-end justify-between p-3"
                  style={{ backgroundColor: item.hex, color: item.text }}
                >
                  <span className="font-mono text-xs font-semibold">{item.hex}</span>
                  <span className="inline-flex items-center gap-1 rounded bg-black/15 px-1.5 py-0.5 text-[11px]">
                    {isCopied ? <Check className="size-3" /> : <Copy className="size-3" />}
                    {isCopied ? 'Copied' : 'Copy'}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-semibold text-[#f5efe5]">{item.name}</p>
                  <p className="mt-0.5 text-[11px] text-[#d5cec5]">{item.role}</p>
                </div>
              </button>
            );
          })}
        </div>
      </CaseSubsection>

      {/* 3. Typography & Reusable Components */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="case-note flex flex-col gap-4 bg-[#fffaf1] p-5 md:p-6">
          <div className="flex items-baseline justify-between border-b border-[#e2d9ce] pb-2">
            <h3 className="font-serif-display text-2xl text-[#25243B]">Typography · Inter</h3>
            <span className="font-hand text-base text-[#8a5e4b]">clean and easy to read</span>
          </div>
          <div className="flex flex-col gap-3">
            {typeSteps.map((t) => (
              <div key={t.role} className="border-b border-[#ece4d9] pb-2.5 last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between text-[11px] text-[#7a7066]">
                  <span className="font-medium text-[#5C47C2]">{t.role}</span>
                  <span className="font-mono">{t.size}</span>
                </div>
                <p
                  className="mt-1 font-semibold leading-snug text-[#25243B]"
                  style={{ fontSize: `${t.px}px` }}
                >
                  {t.sample}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border border-white/15 bg-[#221d19] p-5 md:p-6">
          <div className="flex items-baseline justify-between border-b border-white/15 pb-2">
            <h3 className="font-serif-display text-2xl text-[#f5efe5]">Buttons &amp; UI Elements</h3>
            <span className="font-hand text-base text-[#E9D18E]">reused across screens</span>
          </div>

          <div className="rounded bg-[#F7F8FC] p-4 text-[#25243B]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5D5C76]">Buttons</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="inline-flex min-h-9 items-center rounded bg-[#5C47C2] px-3.5 text-xs font-semibold text-white">
                + Create Interview
              </span>
              <span className="inline-flex min-h-9 items-center rounded border border-[#E6E4F0] bg-white px-3.5 text-xs font-medium text-[#25243B]">
                Cancel
              </span>
              <span className="inline-flex min-h-9 items-center rounded bg-[#BA1A1A] px-3.5 text-xs font-semibold text-white">
                End Interview
              </span>
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#5D5C76]">
              Status Labels
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {statusTags.map((tag) => (
                <span
                  key={tag.label}
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
                  style={{ backgroundColor: tag.bg, color: tag.text }}
                >
                  <span className="size-1.5 rounded-full" style={{ backgroundColor: tag.dot }} />
                  {tag.label}
                </span>
              ))}
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#5D5C76]">
              Search &amp; Mic Control
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <div className="flex flex-1 items-center gap-2 rounded border border-[#E6E4F0] bg-white px-3 py-1.5 text-xs text-[#5D5C76]">
                <Search className="size-3.5 text-[#8B78F5]" />
                <span>Search candidate name...</span>
              </div>
              <button
                type="button"
                onClick={() => setMicActive((m) => !m)}
                aria-pressed={micActive}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded px-3 text-xs font-semibold transition-colors ${
                  micActive ? 'bg-[#D1FAE5] text-[#065F46]' : 'bg-[#FFDAD6] text-[#93000A]'
                }`}
              >
                <Mic className="size-3.5" />
                {micActive ? 'Mic On' : 'Muted'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </CaseSection>
  );
}

'use client';

import { useState } from 'react';
import { Check, Copy, LayoutDashboard, Plus, QrCode, Truck } from 'lucide-react';
import { corePalette, statusColours } from './data';
import { CaseSection, CaseSubsection, Paragraph } from './primitives';

const BT_DISPLAY_FONT = '"Poppins", var(--font-sans), sans-serif';
const BT_BODY_FONT = '"Lato", var(--font-sans), sans-serif';
const BT_MONO_FONT = '"Source Code Pro", ui-monospace, SFMono-Regular, Menlo, monospace';

const fontsUsed = [
  { name: 'Poppins', role: 'Screen titles and summary numbers', sample: 'Hospital Staff Dashboard · 128', cls: 'text-xl font-semibold' },
  { name: 'Lato', role: 'Forms, table rows, and body labels', sample: 'Infectious Waste · Surgical Ward B', cls: 'text-sm' },
  { name: 'Source Code Pro', role: 'Container IDs and timestamps', sample: 'BT-2026-0412 · 14:30', cls: 'text-xs font-medium' },
];

export function DesignSystemSection() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  function copyHex(hex: string) {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex((c) => (c === hex ? null : c)), 1500);
  }

  return (
    <CaseSection id="visual-design" number="05" title="Visual Design">
      <Paragraph>
        BioTrack uses calm clinical teal, dark green, and light neutral backgrounds so tables stay
        easy to read, while clear status colours highlight scheduled and delayed pickups right away.
      </Paragraph>

      {/* Main Colour Palette & Status Labels */}
      <CaseSubsection title="Colours &amp; Status Labels">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {corePalette.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => copyHex(swatch.hex)}
                className="flex flex-col overflow-hidden border border-white/15 bg-[#221d19] text-left transition-colors hover:border-[#E9D18E]"
              >
                <div
                  className="flex h-20 w-full items-end justify-between border-b border-[#C9D3D1]/40 p-3"
                  style={{ backgroundColor: swatch.hex, color: swatch.text }}
                >
                  <span className="font-mono text-xs font-semibold">{swatch.hex}</span>
                  <span className="inline-flex items-center gap-1 rounded bg-black/15 px-1.5 py-0.5 text-[11px]">
                    {isCopied ? <Check className="size-3" /> : <Copy className="size-3" />}
                    {isCopied ? 'Copied' : 'Copy'}
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="text-sm font-semibold text-[#f5efe5]">{swatch.name}</p>
                  <p className="mt-1 text-xs text-[#d5cec5]">{swatch.role}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border border-[#C9D3D1] bg-white p-4 sm:p-5">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[#3E4948]">
            Collection Status Colours (Text + Tint)
          </p>
          <div className="flex flex-wrap gap-2.5">
            {statusColours.map((s) => (
              <span
                key={s.label}
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold"
                style={{ backgroundColor: s.bg, color: s.hex }}
              >
                <span className="size-2 rounded-full" style={{ backgroundColor: s.hex }} />
                {s.label}
              </span>
            ))}
          </div>
        </div>
      </CaseSubsection>

      {/* Typography + Reusable UI Elements */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-[#C9D3D1] bg-[#F7FAF9] p-5 text-[#181C1C]">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[#00514F]">Typography</p>
          <div className="divide-y divide-[#C9D3D1]">
            {fontsUsed.map((f) => (
              <div key={f.name} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-[#00514F]">{f.name}</span>
                  <span className="text-xs text-[#3E4948]">{f.role}</span>
                </div>
                <p
                  className={`mt-1 truncate text-[#181C1C] ${f.cls}`}
                  style={{
                    fontFamily:
                      f.name === 'Poppins'
                        ? BT_DISPLAY_FONT
                        : f.name === 'Source Code Pro'
                          ? BT_MONO_FONT
                          : BT_BODY_FONT,
                  }}
                >
                  {f.sample}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-lg border border-[#C9D3D1] bg-[#F7FAF9] p-5 text-[#181C1C]" style={{ fontFamily: BT_BODY_FONT }}>
          <p className="text-xs font-bold uppercase tracking-wide text-[#00514F]">
            Buttons, Forms, Navigation &amp; Tables
          </p>

          <div className="flex flex-wrap gap-2">
            <span className="inline-flex min-h-9 items-center gap-1.5 rounded bg-[#00514F] px-3.5 text-xs font-bold text-white">
              <Plus className="size-3.5" aria-hidden="true" />
              Register Container
            </span>
            <span className="inline-flex min-h-9 items-center rounded border border-[#C9D3D1] bg-white px-3.5 text-xs font-bold text-[#00514F]">
              Clear Form
            </span>
            <span className="inline-flex min-h-9 items-center gap-1.5 rounded bg-[#28503E] px-3 text-xs font-bold text-white">
              <QrCode className="size-3.5" aria-hidden="true" />
              Scan QR Code
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
            <div className="flex flex-col gap-1 rounded border border-[#C9D3D1] bg-white p-2 text-xs">
              <div className="flex items-center gap-1.5 rounded bg-[#D4EEEC] px-2 py-1.5 font-bold text-[#003735]">
                <LayoutDashboard className="size-3.5" aria-hidden="true" />
                Dashboard
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1.5 text-[#3E4948]">
                <Truck className="size-3.5" aria-hidden="true" />
                Tracking
              </div>
            </div>

            <div className="overflow-hidden rounded border border-[#C9D3D1] bg-white">
              <div className="border-b border-[#C9D3D1] bg-[#F1F4F3] px-3 py-1.5 text-[11px] font-bold text-[#3E4948]">
                Sample Collection Row
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs">
                <span style={{ fontFamily: BT_MONO_FONT }}>BT-2026-0412</span>
                <span className="rounded-full bg-[#D8ECF6] px-2 py-0.5 text-[11px] font-bold text-[#103950]">
                  Scheduled
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CaseSection>
  );
}

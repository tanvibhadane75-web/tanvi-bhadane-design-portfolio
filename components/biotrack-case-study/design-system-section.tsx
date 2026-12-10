'use client';

import { useState } from 'react';
import { Check, Copy, LayoutDashboard, Plus, QrCode, Search, Truck } from 'lucide-react';
import { corePalette, layoutTokens, statusPalette } from './data';
import { CaseSection, CaseSubsection, Paragraph } from './primitives';

const BT_DISPLAY_FONT = '"Poppins", var(--font-sans), sans-serif';
const BT_BODY_FONT = '"Lato", var(--font-sans), sans-serif';
const BT_MONO_FONT = '"Source Code Pro", ui-monospace, SFMono-Regular, Menlo, monospace';

const typographySpecimens = [
  {
    family: 'Poppins',
    cssVar: BT_DISPLAY_FONT,
    weightLabel: '600 SemiBold · tabular-nums',
    role: 'Headings and metric figures',
    sample: 'Hospital Staff Dashboard · 128',
    sampleClass: 'text-xl font-semibold tracking-tight tabular-nums',
  },
  {
    family: 'Lato',
    cssVar: BT_BODY_FONT,
    weightLabel: '400 Regular / 700 Bold',
    role: 'Tables, labels and body text',
    sample: 'Mercy General Hospital · Infectious Waste · 12.5 kg',
    sampleClass: 'text-sm font-normal',
  },
  {
    family: 'Source Code Pro',
    cssVar: BT_MONO_FONT,
    weightLabel: '500 Medium',
    role: 'Container IDs and timestamps',
    sample: 'BT-2026-0412 · 2026-12-10 · 14:30',
    sampleClass: 'text-xs font-medium',
  },
];

export function DesignSystemSection() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  function handleCopyHex(hex: string) {
    setCopiedHex(hex);
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    window.setTimeout(() => {
      setCopiedHex((current) => (current === hex ? null : current));
    }, 1800);
  }

  return (
    <CaseSection id="design-system" number="09" title="A visual language for operational work">
      <Paragraph>
        I wanted the interface to feel calm and organised, while making important statuses easy to recognise.
      </Paragraph>

      {/* Colours */}
      <CaseSubsection title="Colours">
        <Paragraph>
          The palette pairs deep clinical teal (#00514F) and dark forest green (#28503E) with a light neutral canvas (#F7FAF9) and white surfaces (#FFFFFF). Status colours are reserved for collection lifecycle states and delayed pickup alerts.
        </Paragraph>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {corePalette.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                aria-label={`Copy ${swatch.name} hex ${swatch.hex}`}
                className="group flex flex-col overflow-hidden border border-white/15 bg-[#221d19] text-left transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#E9D18E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E]"
              >
                <div
                  className="flex h-20 w-full items-end justify-between border-b border-[#C9D3D1]/50 p-3"
                  style={{ backgroundColor: swatch.hex, color: swatch.textHex }}
                >
                  <span className="font-mono text-xs font-semibold">{swatch.hex}</span>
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
                  <span className="text-sm font-semibold text-[#f5efe5]">{swatch.name}</span>
                  <span className="font-mono text-[11px] text-[#E9D18E]">{swatch.token}</span>
                  <span className="mt-0.5 text-xs leading-relaxed text-[#d5cec5]">{swatch.usage}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border border-[#C9D3D1] bg-[#FFFFFF] p-4 sm:p-5">
          <div className="mb-3 text-xs font-bold tracking-wide text-[#3E4948] uppercase">
            Supporting Status Colours
          </div>
          <div className="flex flex-wrap gap-2.5">
            {statusPalette.map((status) => (
              <span
                key={status.label}
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold"
                style={{
                  backgroundColor: status.bgHex,
                  color: status.textHex,
                  borderColor: `${status.hex}40`,
                }}
              >
                <span className="size-2 rounded-full" style={{ backgroundColor: status.hex }} aria-hidden="true" />
                <span>{status.label}</span>
                <span className="font-mono text-[11px] font-medium opacity-85">{status.hex}</span>
              </span>
            ))}
          </div>
        </div>
      </CaseSubsection>

      {/* Typography */}
      <CaseSubsection title="Typography">
        <div className="divide-y divide-[#C9D3D1] rounded-lg border border-[#C9D3D1] bg-[#F7FAF9] p-4 sm:p-6">
          {typographySpecimens.map((item) => (
            <div key={item.family} className="grid gap-2 py-4 first:pt-1 last:pb-1 md:grid-cols-[220px_1fr] md:items-baseline md:gap-6">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-[#00514F]">{item.family}</span>
                <span className="text-xs text-[#3E4948]">{item.role}</span>
                <span className="mt-0.5 font-mono text-[11px] text-[#6F7978]">{item.weightLabel}</span>
              </div>
              <div className="min-w-0">
                <p
                  className={`truncate !text-[#181C1C] ${item.sampleClass}`}
                  style={{ fontFamily: item.cssVar }}
                >
                  {item.sample}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CaseSubsection>

      {/* Components */}
      <CaseSubsection title="Components">
        <Paragraph>
          Selected component patterns from the design system and HTML exports, rendered on BioTrack&apos;s light operational surfaces (#F7FAF9 and #FFFFFF).
        </Paragraph>

        <div className="grid gap-5 rounded-lg border border-[#C9D3D1] bg-[#F7FAF9] p-4 text-[#181C1C] sm:p-6 md:grid-cols-2" style={{ fontFamily: BT_BODY_FONT }}>
          {/* Buttons & Status Badges */}
          <div className="flex flex-col gap-4 rounded-md border border-[#C9D3D1] bg-[#FFFFFF] p-4">
            <div className="border-b border-[#C9D3D1] pb-2 text-xs font-bold tracking-wide text-[#3E4948] uppercase">
              Buttons &amp; Status Badges
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex min-h-[40px] items-center gap-2 rounded-[6px] bg-[#00514F] px-4 py-2 text-sm font-bold text-[#FFFFFF]">
                <Plus className="size-4" aria-hidden="true" />
                Register Container
              </span>
              <span className="inline-flex min-h-[40px] items-center rounded-[6px] border border-[#C9D3D1] bg-[#FFFFFF] px-4 py-2 text-sm font-bold text-[#00514F]">
                Clear Form
              </span>
              <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[6px] bg-[#28503E] px-3.5 py-2 text-xs font-bold text-[#FFFFFF]">
                <QrCode className="size-3.5" aria-hidden="true" />
                Scan QR Code
              </span>
            </div>
            <div className="flex flex-wrap gap-2 border-t border-[#EBEEED] pt-3">
              {statusPalette.map((status) => (
                <span
                  key={status.label}
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold"
                  style={{ backgroundColor: status.bgHex, color: status.textHex }}
                >
                  {status.label}
                </span>
              ))}
            </div>
          </div>

          {/* Inputs & Alerts */}
          <div className="flex flex-col gap-4 rounded-md border border-[#C9D3D1] bg-[#FFFFFF] p-4">
            <div className="border-b border-[#C9D3D1] pb-2 text-xs font-bold tracking-wide text-[#3E4948] uppercase">
              Inputs &amp; Alert Banner
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-[#181C1C]">Department or Ward</span>
                <div className="rounded-[6px] border border-[#C9D3D1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#181C1C]">
                  Surgical Ward B
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-[#181C1C]">Search</span>
                <div className="flex items-center justify-between rounded-[6px] border border-[#C9D3D1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#6F7978]">
                  <span>Search ID...</span>
                  <Search className="size-4 text-[#3E4948]" aria-hidden="true" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-md border border-[#C9D3D1] bg-[#FDE8C8] px-3 py-2.5 text-xs text-[#5C3600]">
              <span>
                <strong>Delayed Pickup:</strong> Container BT-2026-0408 exceeded 13:00 window.
              </span>
              <span className="shrink-0 rounded-full bg-[#FFDAD6] px-2 py-0.5 text-[11px] font-bold text-[#7A0909]">
                Delayed
              </span>
            </div>
          </div>

          {/* Navigation & KPI Card */}
          <div className="flex flex-col gap-4 rounded-md border border-[#C9D3D1] bg-[#FFFFFF] p-4">
            <div className="border-b border-[#C9D3D1] pb-2 text-xs font-bold tracking-wide text-[#3E4948] uppercase">
              Sidebar Navigation &amp; Metric Card
            </div>
            <div className="grid gap-3 sm:grid-cols-[190px_1fr]">
              <div className="flex flex-col gap-1 rounded-md border border-[#C9D3D1] bg-[#FFFFFF] p-2.5">
                <div className="flex items-center gap-2 rounded-[6px] bg-[#D4EEEC] px-2.5 py-2 text-xs font-bold text-[#003735]">
                  <LayoutDashboard className="size-4" aria-hidden="true" />
                  <span>Dashboard</span>
                </div>
                <div className="flex items-center gap-2 rounded-[6px] px-2.5 py-2 text-xs text-[#3E4948]">
                  <Truck className="size-4" aria-hidden="true" />
                  <span>Collection Tracking</span>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-md border border-[#C9D3D1] bg-[#FFFFFF] p-4">
                <span className="text-xs font-bold text-[#3E4948]">Registered Containers</span>
                <span
                  className="mt-2 text-3xl font-semibold text-[#181C1C] tabular-nums"
                  style={{ fontFamily: BT_DISPLAY_FONT }}
                >
                  128
                </span>
                <span className="mt-1 text-xs text-[#6F7978]">Illustrative sample data</span>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="flex flex-col gap-3 rounded-md border border-[#C9D3D1] bg-[#FFFFFF] p-4">
            <div className="border-b border-[#C9D3D1] pb-2 text-xs font-bold tracking-wide text-[#3E4948] uppercase">
              Data Table Row Pattern
            </div>
            <div className="overflow-x-auto rounded-[6px] border border-[#C9D3D1]">
              <table className="w-full min-w-[320px] border-collapse text-left text-xs">
                <thead className="border-b border-[#C9D3D1] bg-[#F1F4F3] text-[#3E4948]">
                  <tr>
                    <th className="px-3 py-2 font-bold">Container ID</th>
                    <th className="px-3 py-2 font-bold">Category</th>
                    <th className="px-3 py-2 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C9D3D1]">
                  <tr>
                    <td className="px-3 py-2.5 font-medium text-[#181C1C]" style={{ fontFamily: BT_MONO_FONT }}>
                      BT-2026-0412
                    </td>
                    <td className="px-3 py-2.5 text-[#181C1C]">Infectious Waste</td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex rounded-full bg-[#D8ECF6] px-2 py-0.5 text-[11px] font-bold text-[#103950]">
                        Scheduled
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-medium text-[#181C1C]" style={{ fontFamily: BT_MONO_FONT }}>
                      BT-2026-0409
                    </td>
                    <td className="px-3 py-2.5 text-[#181C1C]">Infectious Waste</td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex rounded-full bg-[#D7F0E1] px-2 py-0.5 text-[11px] font-bold text-[#0E3721]">
                        Disposed
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </CaseSubsection>

      {/* Layout */}
      <CaseSubsection title="Layout &amp; Spacing">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="border border-white/15 bg-[#221d19] p-5">
            <p className="font-hand text-lg text-[#E9D18E]">4px / 8px Spacing Base</p>
            <div className="mt-4 flex flex-col gap-3">
              {layoutTokens.map((item) => (
                <div key={item.token} className="flex items-center justify-between gap-4 border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0">
                  <div>
                    <span className="font-mono text-xs text-[#f5efe5]">{item.token}</span>
                    <p className="text-xs text-[#d5cec5]">{item.note}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-semibold text-[#E9D18E]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border border-white/15 bg-[#221d19] p-5">
            <div>
              <p className="font-hand text-lg text-[#E9D18E]">240px Desktop Sidebar &amp; 12-Column Grid</p>
              <p className="mt-2 text-sm leading-relaxed text-[#d5cec5]">
                Desktop screens use a persistent 240px left sidebar beside a fluid 1280px target content area with 24px page padding and 16px to 24px gutters. The proposed driver mobile screen uses a 390px single-column frame with 16px padding and 48px minimum button height.
              </p>
            </div>

            <div className="rounded-md border border-[#C9D3D1] bg-[#F7FAF9] p-3 text-[#181C1C]">
              <div className="grid grid-cols-[72px_1fr] gap-2.5">
                <div className="flex flex-col justify-between rounded border border-[#C9D3D1] bg-[#FFFFFF] p-2 text-[10px]">
                  <span className="font-bold text-[#00514F]">240px Nav</span>
                  <span className="text-[#3E4948]">Role links</span>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4].map((box) => (
                      <div key={box} className="rounded border border-[#C9D3D1] bg-[#FFFFFF] py-1.5 text-center font-mono text-[10px] text-[#181C1C]">
                        Card {box}
                      </div>
                    ))}
                  </div>
                  <div className="rounded border border-[#C9D3D1] bg-[#FFFFFF] p-2 text-[10px] text-[#3E4948]">
                    Fluid 12-column content area · 24px padding
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CaseSubsection>
    </CaseSection>
  );
}

import Link from 'next/link';
import { BookOpen, Download, ExternalLink } from 'lucide-react';
import { projects } from '@/lib/content';
import { ThemeToggle } from '@/components/theme-toggle';
import { StickyChapterNav, type ChapterLink } from '@/components/case-study/sticky-chapter-nav';
import { behindThePagesNotes, newsletterMeta } from './data';
import { FlipbookViewer } from './flipbook-viewer';

const chapterLinks: ChapterLink[] = [
  { href: '#introduction', num: '01', label: 'Introduction' },
  { href: '#flipbook', num: '02', label: 'Interactive Flipbook' },
  { href: '#behind-the-pages', num: '03', label: 'Behind the Pages' },
  { href: '#reflection', num: '04', label: 'Reflection' },
];

const overviewFacts = [
  { label: 'Organisation', value: newsletterMeta.organisation },
  { label: 'Issue', value: `Yearly Magazine · ${newsletterMeta.academicYear}` },
  { label: 'Category', value: newsletterMeta.category },
  { label: 'Tool', value: newsletterMeta.tool },
  { label: 'My Role', value: newsletterMeta.role },
  { label: 'Responsibilities', value: newsletterMeta.responsibilities },
];

export function I2icNewsletterPage() {
  const firstCaseStudy = projects[0];

  return (
    <main className="case-file grid-paper min-h-svh overflow-x-clip px-5 py-10 md:px-8 md:py-16">
      <article className="mx-auto w-full min-w-0 max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#editorial-work"
            className="theme-link font-hand text-xl"
          >
            ← Back to Home
          </Link>
          <ThemeToggle />
        </div>

        {/* SECTION A — PROJECT INTRODUCTION */}
        <header className="mt-10 flex min-w-0 flex-col gap-10">
          <div className="flex flex-col gap-4">
            <p className="theme-accent font-hand text-xl">
              beyond interfaces · editorial &amp; visual communication · canva
            </p>
            <h1 className="theme-ink-primary font-serif-display text-4xl leading-tight md:text-6xl">
              {newsletterMeta.title}
            </h1>
            <p className="theme-ink-secondary max-w-3xl text-base leading-relaxed md:text-lg">
              A 28-page yearly magazine created for the Institute to Industry Interaction Cell (I2IC)
              at VIIT for academic year 2023–2024, bringing together leadership messages, committee
              rosters, placement records, and reports from 15 industry-interaction events into one
              structured publication.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Project metadata + context */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 border border-white/15 bg-[#221d19] p-5 sm:grid-cols-2 sm:p-6">
                {overviewFacts.map((fact) => (
                  <div key={fact.label} className="border-t border-white/10 pt-3 first:border-t-0 first:pt-0 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(2)]:pt-0">
                    <p className="text-xs uppercase tracking-wider !text-[#c4b9ac]">{fact.label}</p>
                    <p className="mt-1 text-sm leading-relaxed !text-[#f5efe5]">{fact.value}</p>
                  </div>
                ))}
              </div>

              <div className="case-note border border-[#e2d9ce] bg-[#fffaf1] p-5 text-sm leading-relaxed text-[#4a4239] md:p-6">
                <p className="font-hand text-xl text-[#9c604e]">about this publication</p>
                <p className="mt-2">
                  Unlike digital product interfaces, a 28-page yearly magazine asks the reader to
                  scan placement tables, committee portraits, and multi-paragraph event summaries
                  page after page without losing visual rhythm. Credited on printed page 26 as a
                  Design Team Member (separate from my later overall tenure as I2IC Design Lead in
                  2024–2025), I contributed to formatting and laying out pages in Canva so the issue
                  felt cohesive from cover to final credits.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#flipbook"
                  className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5]"
                >
                  <BookOpen className="size-4" aria-hidden="true" />
                  Open Interactive Flipbook ↓
                </a>
                <a
                  href={newsletterMeta.pdfPath}
                  download={newsletterMeta.pdfFilename}
                  className="theme-panel theme-divider inline-flex min-h-11 items-center gap-2 border px-4 py-2.5 text-sm font-medium transition-colors hover:border-[#8a5e4b]"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download Original PDF
                </a>
                <a
                  href={newsletterMeta.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-link inline-flex min-h-11 items-center gap-1.5 border-b border-current/40 pb-0.5 text-sm"
                >
                  Open PDF in new tab <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Original newsletter cover preview */}
            <div className="lg:col-span-5">
              <div className="relative border border-[#d7cabc] bg-[#fffaf1] p-3 shadow-[0_22px_45px_-22px_rgba(0,0,0,0.5)]">
                <span aria-hidden="true" className="tape -top-3 left-8 -rotate-2" />
                <div className="relative aspect-[1132/1600] w-full overflow-hidden border border-[#e5ddd2] bg-white">
                  <img
                    src={newsletterMeta.coverSrc}
                    alt="Original cover preview of the I2IC VIIT A.Y. 2023-2024 Yearly Magazine"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 text-xs text-[#5e564d]">
                  <span className="font-hand text-base text-[#5e564d]">original issue cover · page 1 of 28</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#8a5e4b]">Canva</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <StickyChapterNav sections={chapterLinks} label="I2IC Newsletter sections" />

        {/* Overview anchor target for StickyChapterNav 01 */}
        <section id="introduction" aria-label="Introduction summary" className="sr-only" />

        {/* SECTION B — INTERACTIVE DIGITAL FLIPBOOK */}
        <section aria-labelledby="flipbook" className="theme-divider mt-16 scroll-mt-24 border-t border-dashed pt-10 md:mt-20 md:pt-12">
          <div className="flex flex-col gap-2">
            <p className="theme-accent font-hand text-2xl">02</p>
            <h2 id="flipbook" className="theme-ink-primary scroll-mt-28 font-serif-display text-3xl leading-tight md:text-4xl">
              Read the Yearly Magazine
            </h2>
            <p className="theme-ink-secondary max-w-2xl text-sm leading-relaxed md:text-base">
              Start from the closed cover and open the magazine to browse page by page. On desktop,
              pages appear as a two-page magazine spread; on smaller screens, pages switch to a
              comfortable single-page view.
            </p>
          </div>

          <div className="mt-8">
            <FlipbookViewer />
          </div>
        </section>

        {/* SECTION C — BEHIND THE PAGES */}
        <section
          aria-labelledby="behind-the-pages"
          className="theme-divider mt-20 scroll-mt-24 border-t border-dashed pt-10 md:mt-24 md:pt-12"
        >
          <div className="flex flex-col gap-2">
            <p className="theme-accent font-hand text-2xl">03</p>
            <h2
              id="behind-the-pages"
              className="theme-ink-primary scroll-mt-28 font-serif-display text-3xl leading-tight md:text-4xl"
            >
              Behind the Pages
            </h2>
            <p className="theme-ink-secondary max-w-2xl text-sm leading-relaxed md:text-base">
              Visual and editorial decisions visible across the 28-page A.Y. 2023–2024 publication.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {behindThePagesNotes.map((item, idx) => (
              <div
                key={item.title}
                className="border border-white/15 bg-[#221d19] p-5 md:p-6"
              >
                <p className="font-hand text-lg !text-[#D9B7A5]">0{idx + 1}</p>
                <h3 className="mt-1 font-serif-display text-xl !text-[#f5efe5]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed !text-[#d5cec5]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION D — REFLECTION */}
        <section
          aria-labelledby="reflection"
          className="theme-divider mt-20 scroll-mt-24 border-t border-dashed pt-10 md:mt-24 md:pt-12"
        >
          <div className="flex flex-col gap-2">
            <p className="theme-accent font-hand text-2xl">04</p>
            <h2
              id="reflection"
              className="theme-ink-primary scroll-mt-28 font-serif-display text-3xl leading-tight md:text-4xl"
            >
              What editorial design taught me
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <div className="case-note border border-[#e2d9ce] bg-[#fffaf1] p-6 text-sm leading-relaxed text-[#4a4239] md:col-span-8 md:p-7 md:text-base">
              <p>
                Working across 28 pages of real event photos, long student name rosters, and formal
                academic tables taught me that visual consistency comes from small, repeatable
                constraints rather than decorating every page from scratch.
              </p>
              <p className="mt-4">
                When photos varied in resolution and framing—some wide classroom workshops, others
                formal team portraits—using a shared grid, repeated corner anchors, and predictable
                heading hierarchy kept the magazine readable even when the density changed from page
                to page. Those same habits carried directly into how I now think about UI
                hierarchy, spacing rhythm, and component consistency in digital products.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-4 border border-white/15 bg-[#221d19] p-6 md:col-span-4">
              <div>
                <p className="font-hand text-xl !text-[#D9B7A5]">team credit</p>
                <p className="mt-2 text-sm leading-relaxed !text-[#d5cec5]">
                  Produced collaboratively by the I2IC VIIT Editorial, Content, Documentation,
                  Photography, and Design teams for A.Y. 2023–2024 (see page 28 / printed p. 26 for
                  full credits).
                </p>
              </div>
              <Link
                href="#flipbook"
                className="w-fit font-hand text-lg !text-[#E9D18E] underline decoration-[#E9D18E]/40 underline-offset-4 hover:!text-[#f5efe5]"
              >
                Back to flipbook ↑
              </Link>
            </div>
          </div>
        </section>

        {/* FOOTER NAVIGATION */}
        <nav
          className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-8"
          aria-label="Explore portfolio projects"
        >
          <div className="flex flex-col justify-between gap-4 border border-white/15 bg-[#221d19] p-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="font-hand text-lg !text-[#D9B7A5]">ux/ui product case studies · start from 01</p>
              <p className="mt-1 font-serif-display text-2xl !text-[#f5efe5]">
                {firstCaseStudy.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed !text-[#d5cec5]">
                {firstCaseStudy.description}
              </p>
            </div>
            <Link
              href={`/projects/${firstCaseStudy.slug}`}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#f5efe5]"
            >
              Read Case Study →
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/work" className="theme-link w-fit font-hand text-lg">
              ← Back to Work Archive
            </Link>
            <Link href="/" className="theme-link w-fit font-hand text-lg">
              Home ↗
            </Link>
          </div>
        </nav>
      </article>
    </main>
  );
}

import Link from 'next/link';
import { BookOpen } from 'lucide-react';

export function BeyondInterfacesSection() {
  return (
    <section
      id="editorial-work"
      className="theme-divider scroll-mt-24 border-t px-5 py-20 md:px-8 md:py-24"
      aria-labelledby="beyond-interfaces-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="reveal is-visible max-w-2xl">
          <p className="section-label font-hand text-xl">
            <span className="section-label-star" aria-hidden="true" />
            visual &amp; editorial design
          </p>
          <h2
            id="beyond-interfaces-heading"
            className="mt-3 font-serif-display text-4xl md:text-5xl"
          >
            Beyond Interfaces — Visual &amp; Editorial Design
          </h2>
          <p className="mt-3 leading-relaxed">
            Publication and layout design alongside my product work, focusing on hierarchy,
            pacing, and visual communication across printed and digital pages.
          </p>
        </div>

        <article className="reveal mt-12">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
            {/* Editorial Copy Side */}
            <div className="md:order-2 md:col-span-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs tracking-wide">
                <span className="theme-accent font-hand text-lg">
                  Editorial Design · Visual Communication · Canva
                </span>
                <span className="theme-ink-muted">I2IC VIIT · A.Y. 2023–2024</span>
              </div>

              <h3 className="mt-2 font-serif-display text-3xl leading-snug md:text-4xl">
                <Link
                  href="/projects/i2ic-newsletter"
                  className="!text-[var(--ink-primary)] transition-colors hover:underline decoration-[#b77c64]/60 underline-offset-4"
                >
                  I2IC Yearly Magazine — Editorial Design
                </Link>
              </h3>

              <p className="mt-4 text-sm leading-relaxed md:text-base">
                A 28-page student-industry publication created in Canva, bringing together event
                reports, committee rosters, placement tables, and layout hierarchy.
              </p>

              <p className="theme-divider mt-4 border-l-2 pl-3.5 text-sm leading-relaxed">
                <span className="theme-accent font-hand text-base">editorial role: </span>
                Credited as Design Team Member on this A.Y. 2023–2024 issue for page layout and
                formatting in Canva (prior to later serving as I2IC Design Lead in 2024–2025).
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
                <span className="theme-panel theme-divider inline-flex items-center gap-1.5 border px-3 py-1.5 font-medium">
                  <BookOpen className="size-3.5 text-[#9c604e]" aria-hidden="true" />
                  Interactive Flipbook · 28 Pages
                </span>
                <span className="theme-panel theme-divider border px-3 py-1.5">
                  Original PDF Included
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects/i2ic-newsletter"
                  className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5]"
                >
                  <BookOpen className="size-4" aria-hidden="true" />
                  Explore Interactive Flipbook <span aria-hidden="true">→</span>
                </Link>
                <a
                  href="/projects/i2ic-newsletter/i2ic-newsletter.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-link inline-flex min-h-11 items-center gap-1 border-b border-current/40 pb-0.5 text-sm"
                >
                  View original PDF <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>

            {/* Cover Visual Side */}
            <div className="md:order-1 md:col-span-6 lg:col-span-5">
              <Link
                href="/projects/i2ic-newsletter"
                aria-label="Open I2IC Yearly Magazine — Editorial Design interactive flipbook"
                className="group relative block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c604e]"
              >
                <span aria-hidden="true" className="tape tape-pink -top-3 left-8 -rotate-2" />
                <div className="relative overflow-hidden border border-[#d7cabc] bg-[#fffaf1] p-4 shadow-[0_20px_42px_-22px_rgba(39,37,34,0.42)] transition-transform duration-300 group-hover:-translate-y-1 sm:p-5">
                  <div className="mb-3 flex items-center justify-between border-b border-[#ece3d6] pb-2">
                    <span className="font-hand text-sm text-[#5e564d]">
                      I2IC VIIT · Yearly Magazine
                    </span>
                    <span className="inline-flex items-center gap-1 bg-[#E9D18E]/45 px-2 py-0.5 font-hand text-xs font-medium text-[#2b2620]">
                      <BookOpen className="size-3" aria-hidden="true" />
                      Flipbook · 28p
                    </span>
                  </div>

                  {/* Book cover with subtle curl on hover */}
                  <div className="flipbook-stage flex justify-center bg-[#f3ece2] p-4 sm:p-5">
                    <div className="flipbook-cover-curl relative aspect-[1132/1600] w-[72%] max-w-[260px] overflow-hidden border border-[#d7cabc] bg-white shadow-[0_14px_26px_-12px_rgba(0,0,0,0.35)]">
                      <img
                        src="/projects/i2ic-newsletter/pages/page-01.webp"
                        alt="I2IC Yearly Magazine — Editorial Design original cover page"
                        className="h-full w-full object-contain"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 top-0 h-0 w-0 border-l-[18px] border-t-[18px] border-l-transparent border-t-[#E9D18E] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between pt-1">
                    <p className="font-hand text-base text-[#5e564d]">
                      open the issue &amp; turn the pages
                    </p>
                    <span className="font-hand text-sm text-[#8a5e4b]">Interactive 3D · Canva</span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

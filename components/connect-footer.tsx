'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { profile } from '@/lib/content';

export function ConnectFooter() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer id="contact" className="grid-paper theme-divider scroll-mt-24 border-t px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="paper-card paper-edge relative overflow-visible p-7 md:p-11">
          <span className="tape tape-pink -top-3 left-10 -rotate-2" aria-hidden="true" />
          <span className="paper-clip -right-2 -top-3" aria-hidden="true" />

          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="font-hand text-xl text-[#8a5e4b]">let&apos;s connect</p>
              <h2 className="mt-2 font-serif-display text-3xl leading-tight text-[#34312f] md:text-4xl">
                Let&apos;s talk, collaborate or just say hello!
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5e564d] md:text-base">
                Whether it&apos;s an opportunity, an interesting project or simply a conversation, my inbox is open.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex min-h-11 items-center gap-2 border border-[#34312f]/20 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide text-[#2b2620] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D9B7A5] motion-reduce:transform-none"
                >
                  <Mail className="size-4 transition-transform duration-300 group-hover:-rotate-6" aria-hidden="true" />
                  <span>Send an email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-11 items-center gap-2 border border-[#d7cabc] bg-[#faf6ef] px-4 py-2.5 text-sm text-[#34312f] transition-colors hover:border-[#8a5e4b] hover:bg-[#f3ece0]"
                >
                  {copied ? (
                    <>
                      <Check className="size-4 text-[#4f6550]" aria-hidden="true" />
                      <span className="font-medium text-[#4f6550]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-4 text-[#8a5e4b]" aria-hidden="true" />
                      <span>Copy {profile.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="group flex flex-col justify-between gap-5 border-t border-[#e2dbd0] pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div className="flex items-center justify-between">
                <p className="font-hand text-xl text-[#8a5e4b]">notes &amp; profiles</p>
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full border border-[#e2dbd0] bg-[#faf6ef] text-[#8a5e4b] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
                >
                  <Send className="size-4" />
                </span>
              </div>

              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 font-medium text-[#34312f] underline decoration-[#d9b7a5] underline-offset-4 transition-colors hover:text-[#8a5e4b]"
                  >
                    <span>Email: {profile.email}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#34312f] underline decoration-[#a9bbd0] underline-offset-4 transition-colors hover:text-[#3d5a73]"
                  >
                    <span>LinkedIn — Tanvi Bhadane</span>
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#34312f] underline decoration-[#e9d18e] underline-offset-4 transition-colors hover:text-[#8a5e4b]"
                  >
                    <span>GitHub — tanvibhadane75-web</span>
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="theme-divider mt-12 flex flex-col justify-between gap-4 border-t pt-6 text-sm sm:flex-row sm:items-center">
          <div className="theme-ink-muted flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/" className="theme-link">Home</Link>
            <Link href="/work" className="theme-link">Work</Link>
            <Link href="/about" className="theme-link">About</Link>
            <Link href="/resume" className="theme-link">Resume</Link>
          </div>
          <p className="theme-accent font-hand text-lg">Made with curiosity and a little chai. ♡</p>
        </div>
      </div>
    </footer>
  );
}

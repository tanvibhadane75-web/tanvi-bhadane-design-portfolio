'use client';

import type { ReactNode } from 'react';
import { ZoomIn } from 'lucide-react';
import { useCaseStudyLightbox, type LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';

export function CaseSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-20 min-w-0 border-t border-dashed border-white/20 pt-10 md:mt-24 md:pt-12">
      <div className="flex flex-col gap-2.5">
        <p className="font-hand text-2xl text-[#E9D18E]">{number}</p>
        <h2 id={id} className="scroll-mt-24 font-serif-display text-3xl leading-tight text-[#f5efe5] md:text-5xl">
          {title}
        </h2>
      </div>
      <div className="mt-8 flex min-w-0 flex-col gap-7">{children}</div>
    </section>
  );
}

export function CaseSubsection({
  title,
  badge,
  children,
}: {
  title: string;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="font-serif-display text-2xl text-[#f5efe5] md:text-3xl">{title}</h3>
        {badge ? (
          <span className="border border-[#E9D18E]/40 bg-[#221d19] px-2.5 py-0.5 font-hand text-base text-[#E9D18E]">
            {badge}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export function Paragraph({ children }: { children: ReactNode }) {
  return <p className="max-w-3xl text-base leading-relaxed text-[#d5cec5]">{children}</p>;
}

export function StickyNote({ children }: { children: ReactNode }) {
  return (
    <p className="w-fit -rotate-1 bg-[#E9D18E] px-4 py-1.5 font-hand text-lg leading-snug !text-[#2b2620] shadow-[0_10px_18px_-14px_rgba(0,0,0,.7)]">
      {children}
    </p>
  );
}

export function JournalNote({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className="case-note max-w-3xl border border-[#e2d9ce] bg-[#fffaf1] p-5 text-sm leading-relaxed text-[#4a4239] md:p-6 md:text-base">
      {label ? <p className="mb-1.5 font-hand text-xl !text-[#8a5e4b]">{label}</p> : null}
      {children}
    </div>
  );
}

export function ZoomableFigure({
  src,
  alt,
  caption,
  width,
  height,
  galleryItems,
  galleryIndex,
  badge,
  isMobileScreen = false,
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  galleryItems: LightboxImage[];
  galleryIndex: number;
  badge?: string;
  isMobileScreen?: boolean;
  priority?: boolean;
}) {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <figure className="flex min-w-0 flex-col gap-2.5">
      {badge ? <span className="font-hand text-lg text-[#E9D18E]">{badge}</span> : null}
      <button
        type="button"
        onClick={(event) => openGallery(galleryItems, galleryIndex, event.currentTarget)}
        aria-label={`Inspect ${alt} in full view`}
        className={`group relative block w-full cursor-zoom-in overflow-hidden border border-[#d7cabc] bg-[#ffffff] text-left shadow-[0_14px_26px_-20px_rgba(0,0,0,.65)] transition-shadow duration-200 hover:shadow-[0_18px_32px_-18px_rgba(0,0,0,.75)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9D18E] ${
          isMobileScreen ? 'bg-[#F7FAF9] p-4 sm:p-6' : 'p-1.5'
        }`}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          className={
            isMobileScreen
              ? 'mx-auto block h-auto max-h-[540px] w-auto max-w-full rounded-md border border-[#C9D3D1] object-contain shadow-sm transition-opacity duration-200 group-hover:opacity-95'
              : 'block h-auto w-full object-contain transition-opacity duration-200 group-hover:opacity-95'
          }
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#b9a898]/85 bg-[#fffaf1]/95 px-2.5 py-1 font-hand text-sm !text-[#34312f] shadow-sm transition-transform duration-200 group-hover:scale-105"
        >
          <ZoomIn className="size-3.5" />
          Inspect
        </span>
      </button>
      {caption ? <figcaption className="text-xs leading-relaxed text-[#d5cec5] sm:text-sm">{caption}</figcaption> : null}
    </figure>
  );
}

'use client';

import { ZoomIn } from 'lucide-react';
import { useCaseStudyLightbox, type LightboxImage } from './image-lightbox';

type ImagePlaceholderProps = {
  label: string;
  src?: string;
  alt?: string;
  caption?: string;
  aspectClassName?: string;
  galleryItems?: LightboxImage[];
  galleryIndex?: number;
};

export function ImagePlaceholder({
  label,
  src,
  alt,
  caption,
  aspectClassName = 'aspect-[4/3]',
  galleryItems,
  galleryIndex = 0,
}: ImagePlaceholderProps) {
  const { openGallery } = useCaseStudyLightbox();

  if (src) {
    const resolvedAlt = alt ?? label;
    const items = galleryItems ?? [{ src, alt: resolvedAlt, title: label, caption }];

    return (
      <button
        type="button"
        onClick={(event) => openGallery(items, galleryIndex, event.currentTarget)}
        aria-label={`Enlarge ${label}`}
        className={`group relative block w-full overflow-hidden border border-[#b9a898] bg-[#fffaf1] text-left transition-shadow duration-300 hover:shadow-[0_18px_30px_-22px_rgba(0,0,0,.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9D18E] ${aspectClassName}`}
      >
        <img src={src} alt={resolvedAlt} loading="lazy" className="h-full w-full object-contain p-2 sm:p-3" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 border border-[#b9a898]/70 bg-[#fffaf1]/95 px-2.5 py-1 font-hand text-sm text-[#5b4639] shadow-sm transition-transform duration-200 group-hover:scale-105"
        >
          <ZoomIn className="size-3.5" />
          Inspect
        </span>
      </button>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label}`}
      className={`${aspectClassName} flex items-center justify-center border border-dashed border-[#b9a898] bg-[#fffaf1] p-6 text-center`}
    >
      <p className="font-hand text-lg leading-snug text-[#8a5e4b]">Image placeholder: {label}</p>
    </div>
  );
}

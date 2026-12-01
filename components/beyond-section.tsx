'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { beyond, bookNotes } from '@/lib/content';

type JournalPhoto = {
  src: string;
  alt: string;
  caption: string;
  aspect: 'portrait' | 'landscape' | 'wide';
  fit?: 'cover' | 'contain';
};

const photos: JournalPhoto[] = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%2010.04.43%20PM-EbkN1jWJnPMku2oTBVAIkVQPjoHkzS.jpeg',
    alt: 'A ukulele held outdoors as the sky turns orange at sunset.',
    caption: 'Strum gently.',
    aspect: 'portrait',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%209.48.28%20PM-W7XjAF1yzmyP7W3ckMBP67JAi8fFzH.jpeg',
    alt: 'The sun rising above a layered green hillside, with a person looking out at the view.',
    caption: 'First light.',
    aspect: 'portrait',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%209.48.30%20PM-OWjbiPl2VzFKmVADAPoes2Z4WqG0tr.jpeg',
    alt: 'A palm tree and other trees silhouetted against a glowing evening sky.',
    caption: 'Last light.',
    aspect: 'landscape',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%209.48.37%20PM-zVN8uKXkCSWalTNAANhOJmtn3P8tFv.jpeg',
    alt: 'A low sun setting over a field and distant tree line.',
    caption: 'Golden hour.',
    aspect: 'portrait',
    fit: 'contain',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%209.48.35%20PM-iDDR3kH3kKpODVG5xvePLfuhvoVs84.jpeg',
    alt: 'A person sitting by the water as sunlight reflects across the river.',
    caption: 'A quiet morning.',
    aspect: 'portrait',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%209.48.22%20PM-WvrsEvBDgn466gLb2rAYHQbdZR46Nu.jpeg',
    alt: 'The sun near the horizon above a green field, palm trees and a soft evening sky.',
    caption: 'Evening in the fields.',
    aspect: 'landscape',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%209.48.23%20PM-yRnuMNNpf5UAbPvu41r2WOgGSXaTqe.jpeg',
    alt: 'A calm lake under a blue twilight sky with clouds and lights along the shore.',
    caption: 'Blue hour.',
    aspect: 'wide',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%209.48.25%20PM-I6tBGwdvclZp0PjND4qQU12S0LPoaJ.jpeg',
    alt: 'A warm sunrise above a hazy city viewed from a hillside.',
    caption: 'A new page.',
    aspect: 'portrait',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%2010.03.37%20PM-NMT4mHaBz8iRkLkmYMlIyFoNk6aqJO.jpeg',
    alt: 'A pencil sketch of an anime character on a sheet of paper.',
    caption: 'Pencil, paper, patience.',
    aspect: 'portrait',
    fit: 'contain',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-26%20at%2010.03.36%20PM%20%281%29-vliT7U3OTc6JXUZz0voRATRqy7P7Zr.jpeg',
    alt: 'An open book resting in someone’s hands during a quiet reading moment.',
    caption: 'A little reading time.',
    aspect: 'portrait',
    fit: 'contain',
  },
];

const musicPhotoIndices = [0];
const sunsetPhotoIndices = [1, 2, 3, 4, 5, 6, 7];
const artPhotoIndices = [8];
const readingPhotoIndices = [9];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label font-hand text-xl text-[#8a5e4b]"><span className="section-label-star" aria-hidden="true" />{children}</p>;
}

function PhotoCard({ photo, index, onOpen }: { photo: JournalPhoto; index: number; onOpen: (index: number) => void }) {
  const aspectClass = photo.aspect === 'wide' ? 'aspect-[16/10]' : photo.aspect === 'landscape' ? 'aspect-[4/3]' : 'aspect-[4/5]';
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className="journal-photo group block w-full -rotate-1 bg-[#fffaf1] p-2.5 pb-4 text-left shadow-[0_12px_24px_-18px_rgba(39,37,34,.5)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c604e] motion-reduce:transition-none motion-reduce:hover:transform-none"
      aria-label={`Open photograph: ${photo.alt}`}
    >
      <span className={`relative block ${aspectClass} overflow-hidden bg-[#e8e1d7]`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          unoptimized
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 42vw, 25vw"
          className={`transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transition-none ${photo.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        />
      </span>
      <span className="mt-2 block text-center font-hand text-lg text-[#625c55]">{photo.caption}</span>
    </button>
  );
}

function PhotoGrid({ indices, onOpen, layout = 'grid' }: { indices: number[]; onOpen: (index: number) => void; layout?: 'grid' | 'single' }) {
  return (
    <div className={layout === 'single' ? 'mx-auto grid w-full max-w-xs gap-4' : 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4'}>
      {indices.map((index) => <PhotoCard key={photos[index].src} photo={photos[index]} index={index} onOpen={onOpen} />)}
    </div>
  );
}

export function BeyondSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const activePhoto = activePhotoIndex === null ? null : photos[activePhotoIndex];

  function openPhoto(index: number) {
    setActivePhotoIndex(index);
    dialogRef.current?.showModal();
  }

  function closePhoto() {
    dialogRef.current?.close();
    setActivePhotoIndex(null);
  }

  function movePhoto(direction: -1 | 1) {
    setActivePhotoIndex((current) => current === null ? current : (current + direction + photos.length) % photos.length);
  }

  function handleLightboxKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      movePhoto(-1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      movePhoto(1);
    }
  }

  return (
    <section id="beyond" className="scroll-mt-24 border-y border-[var(--line)] px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <header className="reveal flex flex-wrap items-end justify-between gap-5">
          <div>
            <SectionLabel>chapter seven — beyond the screen</SectionLabel>
            <h2 className="mt-3 font-serif-display text-4xl md:text-5xl">{beyond.heading}</h2>
          </div>
          <p className="max-w-sm font-hand text-xl text-[#d5cec5]">A few things that make me, me.</p>
        </header>

        <article className="paper-card paper-edge reveal relative mt-12 overflow-hidden p-6 md:p-9">
          <span className="tape -top-3 left-14 -rotate-3" aria-hidden="true" />
          <div className="grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <SectionLabel>01 — music is my happy place</SectionLabel>
              <h3 className="mt-3 font-serif-display text-3xl text-[#34312f] md:text-4xl">A little ukulele, a little singing.</h3>
              <p className="mt-4 leading-relaxed text-[#625c55]">Some feelings are better expressed through music. A little music, a little singing, a lot of happiness.</p>
              <p className="mt-5 font-hand text-xl text-[#8a5e4b]">Strum gently. · Little joyful breaks. · A song for the in-between moments.</p>
            </div>
            <PhotoGrid indices={musicPhotoIndices} onOpen={openPhoto} layout="single" />
          </div>
        </article>

        <article className="paper-card paper-edge reveal relative mt-8 bg-[#f2e4dc] p-6 md:p-9">
          <SectionLabel>02 — chasing sunsets</SectionLabel>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-serif-display text-3xl text-[#34312f] md:text-4xl">A photography journal.</h3>
            <span className="font-hand text-lg text-[#8a5e4b]">sunrise · golden hour · last light</span>
          </div>
          <p className="mt-3 max-w-2xl leading-relaxed text-[#625c55]">I love capturing the sky as the day turns over. Here are a few frames from my own sunrise and sunset photographs.</p>
          <div className="mt-7"><PhotoGrid indices={sunsetPhotoIndices} onOpen={openPhoto} /></div>
          <p className="mt-5 text-xs tracking-[0.16em] text-[#766c62]">A FEW MOMENTS FROM MY CAMERA ROLL</p>
        </article>

        <article className="paper-card paper-edge reveal relative mt-8 bg-[#e5ebe2] p-6 md:p-9">
          <div className="grid gap-8 md:grid-cols-[.75fr_1.25fr] md:items-center">
            <div>
              <SectionLabel>03 — a sketchbook habit</SectionLabel>
              <h3 className="mt-3 font-serif-display text-3xl text-[#34312f] md:text-4xl">Art, one page at a time.</h3>
              <p className="mt-3 leading-relaxed text-[#625c55]">Drawing portraits, sketching and painting are a lovely way to slow down and notice the little details.</p>
              <p className="mt-5 font-hand text-lg text-[#766c62]">A page, a pencil, a little patience.</p>
            </div>
            <PhotoGrid indices={artPhotoIndices} onOpen={openPhoto} layout="single" />
          </div>
        </article>

        <article className="paper-card paper-edge reveal relative mt-8 bg-[#e8e5eb] p-6 md:p-9">
          <SectionLabel>04 — a little book obsession</SectionLabel>
          <div className="mt-3 grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div>
              <h3 className="font-serif-display text-3xl text-[#34312f] md:text-4xl">Stories, mythology &amp; ideas.</h3>
              <p className="mt-3 leading-relaxed text-[#625c55]">I love reading, mythology, stories and following an interesting idea down a rabbit hole.</p>
              <div className="mt-7"><PhotoGrid indices={readingPhotoIndices} onOpen={openPhoto} layout="single" /></div>
            </div>
            <div>
              <p className="font-hand text-lg text-[#766c62]">A shelf for stories I&apos;ve read, want to read, or want to remember.</p>
              <div className="book-shelf mt-5 flex min-h-[174px] items-end justify-center gap-3 border-b-[10px] border-[#aa9783] px-2 pb-0 sm:gap-5">
                {bookNotes.map((book) => (
                  <details className={`book-card ${book.tone}`} key={book.label}>
                    <summary aria-label={`${book.label}: open book note`}>
                      <span className="book-title">{book.title || book.label}</span>
                      <span className="book-mark" aria-hidden="true" />
                    </summary>
                    <div className="book-note" aria-label={`Book note: ${book.label}`}>
                      <dl className="flex flex-col gap-2 text-left">
                        <div><dt className="font-hand text-sm text-[#8a5e4b]">Title</dt><dd className="text-sm text-[#34312f]">{book.title || 'Add a book title in lib/content.ts.'}</dd></div>
                        <div><dt className="font-hand text-sm text-[#8a5e4b]">Author</dt><dd className="text-sm text-[#34312f]">{book.author || 'Add an author in lib/content.ts.'}</dd></div>
                        <div><dt className="font-hand text-sm text-[#8a5e4b]">A thought to keep</dt><dd className="text-sm text-[#34312f]">{book.thought || 'Add your own personal note in lib/content.ts.'}</dd></div>
                        <div><dt className="font-hand text-sm text-[#8a5e4b]">Favourite quote</dt><dd className="text-sm text-[#34312f]">{book.quote || 'Add a quote you choose in lib/content.ts.'}</dd></div>
                      </dl>
                    </div>
                  </details>
                ))}
              </div>
              <p className="mt-6 font-hand text-lg text-[#766c62]">Tap a book to open its note. The editable entries live together in <code className="text-sm">lib/content.ts</code>.</p>
            </div>
          </div>
        </article>

        <p className="reveal mt-14 text-center font-hand text-2xl text-[#d5cec5]">{beyond.closing}</p>
      </div>

      <dialog
        ref={dialogRef}
        className="photo-lightbox"
        aria-label={activePhoto ? `Enlarged photograph: ${activePhoto.alt}` : 'Enlarged photograph'}
        onClose={() => setActivePhotoIndex(null)}
        onKeyDown={handleLightboxKeyDown}
        onClick={(event) => { if (event.target === event.currentTarget) closePhoto(); }}
      >
        {activePhoto ? (
          <figure className="photo-lightbox-frame relative">
            <button type="button" onClick={closePhoto} className="absolute -right-3 -top-3 z-10 grid size-11 place-items-center rounded-full bg-[#34312f] text-[#f5efe5] shadow-lg transition-colors hover:bg-[#b77c64] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E]" aria-label="Close photograph">
              <span aria-hidden="true">×</span>
            </button>
            <div className="relative grid h-[min(72svh,42rem)] w-[min(86vw,40rem)] place-items-center bg-[#d5cec5]">
              <Image src={activePhoto.src} alt={activePhoto.alt} fill unoptimized sizes="(max-width: 768px) 86vw, 640px" className="object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 pt-3 text-center font-hand text-xl text-[#34312f]">
              <button type="button" onClick={() => movePhoto(-1)} className="min-h-11 px-2 text-sm text-[#625c55] hover:text-[#9c604e]" aria-label="Previous photograph">← Previous</button>
              <span>{activePhoto.caption}</span>
              <button type="button" onClick={() => movePhoto(1)} className="min-h-11 px-2 text-sm text-[#625c55] hover:text-[#9c604e]" aria-label="Next photograph">Next →</button>
            </figcaption>
          </figure>
        ) : null}
      </dialog>
    </section>
  );
}

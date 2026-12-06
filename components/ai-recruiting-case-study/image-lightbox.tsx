'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

export type LightboxImage = {
  src: string;
  alt: string;
  title: string;
  caption?: string;
};

type LightboxContextValue = {
  openGallery: (items: LightboxImage[], startIndex: number, trigger?: HTMLElement | null) => void;
};

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useCaseStudyLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) {
    throw new Error('useCaseStudyLightbox must be used within CaseStudyLightboxProvider');
  }
  return ctx;
}

export function CaseStudyLightboxProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const [items, setItems] = useState<LightboxImage[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  const handleDialogClose = useCallback(() => {
    setActiveIndex(null);
    setIsZoomed(false);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const closeGallery = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      handleDialogClose();
    }
  }, [handleDialogClose]);

  const openGallery = useCallback((nextItems: LightboxImage[], startIndex: number, trigger?: HTMLElement | null) => {
    if (!nextItems.length) return;
    triggerRef.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    const bounded = Math.max(0, Math.min(startIndex, nextItems.length - 1));
    setItems(nextItems);
    setActiveIndex(bounded);
    setIsZoomed(false);
  }, []);

  const moveSlide = useCallback(
    (direction: -1 | 1) => {
      if (items.length <= 1) return;
      setIsZoomed(false);
      setActiveIndex((current) => {
        if (current === null) return 0;
        return (current + direction + items.length) % items.length;
      });
    },
    [items.length]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => closeButtonRef.current?.focus());

      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [isOpen]);

  function handleDialogCancel(event: React.SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    closeGallery();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeGallery();
      return;
    }
    if (event.key === 'ArrowLeft' && hasMultiple) {
      event.preventDefault();
      moveSlide(-1);
      return;
    }
    if (event.key === 'ArrowRight' && hasMultiple) {
      event.preventDefault();
      moveSlide(1);
      return;
    }
    if (event.key === 'z' || event.key === 'Z' || event.key === '+' || event.key === '=') {
      event.preventDefault();
      setIsZoomed((prev) => !prev);
    }
  }

  return (
    <LightboxContext.Provider value={{ openGallery }}>
      {children}
      <dialog
        ref={dialogRef}
        className="photo-lightbox w-[min(95vw,76rem)] max-h-[94svh] p-0"
        aria-modal="true"
        aria-label={activeItem ? `Inspecting ${activeItem.title}` : 'Image preview'}
        onCancel={handleDialogCancel}
        onClose={handleDialogClose}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeGallery();
          }
        }}
      >
        {activeItem ? (
          <div className="flex max-h-[92svh] flex-col overflow-hidden border border-white/15 bg-[#1d1916] text-[#f5efe5] shadow-[0_30px_70px_rgba(0,0,0,0.75)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#241f1b] px-4 py-3 sm:px-5">
              <div className="min-w-0 flex-1">
                <p className="font-hand text-base text-[#E9D18E] sm:text-lg">
                  {hasMultiple ? `${(activeIndex ?? 0) + 1} / ${items.length} · ` : ''}
                  {activeItem.title}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  aria-pressed={isZoomed}
                  className="inline-flex min-h-10 items-center gap-1.5 border border-white/20 bg-[#2c2621] px-3 py-1.5 text-xs tracking-wide text-[#f5efe5] transition-colors hover:border-[#E9D18E] hover:text-[#E9D18E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E]"
                >
                  {isZoomed ? <ZoomOut className="size-4" aria-hidden="true" /> : <ZoomIn className="size-4" aria-hidden="true" />}
                  <span>{isZoomed ? 'Fit view' : 'Zoom in'}</span>
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeGallery}
                  aria-label="Close image preview"
                  className="inline-flex min-h-10 min-w-10 items-center justify-center border border-white/20 bg-[#2c2621] text-[#f5efe5] transition-colors hover:border-[#E9D18E] hover:bg-[#9c604e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E]"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className={`relative flex-1 bg-[#14110f] p-3 sm:p-5 ${
                isZoomed ? 'overflow-auto' : 'flex items-center justify-center overflow-hidden'
              }`}
              style={{ maxHeight: 'calc(92svh - 8.5rem)' }}
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                onClick={() => setIsZoomed((prev) => !prev)}
                className={
                  isZoomed
                    ? 'mx-auto block h-auto w-[170%] max-w-none cursor-zoom-out bg-[#fffaf1] sm:w-[140%] md:w-[130%]'
                    : 'mx-auto block h-auto max-h-[68svh] w-auto max-w-full cursor-zoom-in bg-[#fffaf1] object-contain'
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-[#241f1b] px-4 py-3 sm:px-5">
              <p className="min-w-0 flex-1 text-xs leading-relaxed text-[#d5cec5] sm:text-sm">
                {activeItem.caption ?? activeItem.alt}
                <span className="ml-2 hidden text-xs text-[#a59b8f] md:inline">
                  (Click image or press Z to {isZoomed ? 'fit' : 'zoom'} · Esc to close)
                </span>
              </p>
              {hasMultiple ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => moveSlide(-1)}
                    aria-label="Previous image"
                    className="inline-flex min-h-10 items-center gap-1 border border-white/20 bg-[#2c2621] px-3 py-1.5 text-xs text-[#f5efe5] transition-colors hover:border-[#E9D18E] hover:text-[#E9D18E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E]"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSlide(1)}
                    aria-label="Next image"
                    className="inline-flex min-h-10 items-center gap-1 border border-white/20 bg-[#2c2621] px-3 py-1.5 text-xs text-[#f5efe5] transition-colors hover:border-[#E9D18E] hover:text-[#E9D18E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D18E]"
                  >
                    <span>Next</span>
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </LightboxContext.Provider>
  );
}

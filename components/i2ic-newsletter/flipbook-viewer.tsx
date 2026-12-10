'use client';

import Link from 'next/link';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Grid2x2,
  List,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  newsletterMeta,
  newsletterPages,
  newsletterSectionJumps,
  type NewsletterPage,
} from './data';

type SpreadTuple = [NewsletterPage | null, NewsletterPage | null];

type FlipAnimation = {
  id: number;
  direction: 'next' | 'prev';
  frontPage: NewsletterPage | null;
  backPage: NewsletterPage | null;
  baseLeft: NewsletterPage | null;
  baseRight: NewsletterPage | null;
};

type SingleFlipAnimation = {
  id: number;
  direction: 'next' | 'prev';
  outgoingPage: NewsletterPage;
};

const TOTAL_PAGES = newsletterPages.length; // 28
const MAX_SPREAD_INDEX = 14; // 0 = Cover, 1..13 = [2,3]..[26,27], 14 = [28, null]

function getPage(pdfPage: number | null): NewsletterPage | null {
  if (!pdfPage || pdfPage < 1 || pdfPage > TOTAL_PAGES) return null;
  return newsletterPages[pdfPage - 1] ?? null;
}

function getSpreadPages(spreadIndex: number): SpreadTuple {
  if (spreadIndex <= 0) return [null, getPage(1)];
  if (spreadIndex >= MAX_SPREAD_INDEX) return [getPage(28), null];
  const leftNum = spreadIndex * 2;
  const rightNum = leftNum + 1;
  return [getPage(leftNum), getPage(rightNum)];
}

function pdfPageToSpreadIndex(pdfPage: number): number {
  if (pdfPage <= 1) return 0;
  return Math.min(MAX_SPREAD_INDEX, Math.floor(pdfPage / 2));
}

function getActiveSectionLabel(pdfPage: number): string {
  const page = getPage(pdfPage);
  if (!page) return 'I2IC Newsletter';
  return page.section === page.title ? page.title : `${page.section} · ${page.title}`;
}

export function FlipbookViewer() {
  const [isDesktop, setIsDesktop] = useState(true);
  const [isClosed, setIsClosed] = useState(true);
  const [spreadIndex, setSpreadIndex] = useState(0); // desktop 0..14
  const [singlePage, setSinglePage] = useState(1); // mobile 1..28
  const [viewMode, setViewMode] = useState<'flipbook' | 'grid'>('flipbook');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenZoom, setFullscreenZoom] = useState(false);
  const [contentsOpen, setContentsOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const [flipAnim, setFlipAnim] = useState<FlipAnimation | null>(null);
  const [singleFlipAnim, setSingleFlipAnim] = useState<SingleFlipAnimation | null>(null);

  const animTimerRef = useRef<number | null>(null);
  const animCounterRef = useRef(0);
  const dragStartXRef = useRef<number | null>(null);
  const dragStartYRef = useRef<number | null>(null);
  const suppressNextClickRef = useRef(false);
  const stageFocusRef = useRef<HTMLDivElement | null>(null);
  const flipbookWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', checkViewport);
      motionQuery.removeEventListener('change', onMotionChange);
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    };
  }, []);

  // Smart preload of nearby pages
  useEffect(() => {
    const anchor = isClosed ? 1 : isDesktop ? Math.max(2, spreadIndex * 2) : singlePage;
    const toPreload: number[] = [];
    for (let offset = -2; offset <= 4; offset++) {
      const candidate = anchor + offset;
      if (candidate >= 1 && candidate <= TOTAL_PAGES) toPreload.push(candidate);
    }
    toPreload.forEach((pNum) => {
      const p = getPage(pNum);
      if (!p) return;
      const img = new window.Image();
      img.src = p.src;
    });
  }, [isClosed, isDesktop, spreadIndex, singlePage]);

  // Body scroll lock & Escape handler for fullscreen
  useEffect(() => {
    if (!isFullscreen) {
      setFullscreenZoom(false);
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isFullscreen]);

  const clearPendingAnim = useCallback(() => {
    if (animTimerRef.current) {
      window.clearTimeout(animTimerRef.current);
      animTimerRef.current = null;
    }
    setFlipAnim(null);
    setSingleFlipAnim(null);
  }, []);

  const triggerDesktopFlip = useCallback(
    (fromIdx: number, toIdx: number, direction: 'next' | 'prev') => {
      if (prefersReducedMotion) {
        setSpreadIndex(toIdx);
        return;
      }

      clearPendingAnim();
      const [fromL, fromR] = getSpreadPages(fromIdx);
      const [toL, toR] = getSpreadPages(toIdx);
      const id = ++animCounterRef.current;

      if (direction === 'next') {
        // Right leaf turns from 0deg -> -180deg revealing toLeft on back
        setFlipAnim({
          id,
          direction: 'next',
          frontPage: fromIdx === 0 ? getPage(1) : fromR,
          backPage: toL,
          baseLeft: fromIdx === 0 ? toL : fromL,
          baseRight: toR,
        });
      } else {
        // Left leaf lifts from -180deg -> 0deg revealing toRight on front
        setFlipAnim({
          id,
          direction: 'prev',
          frontPage: toR,
          backPage: fromL,
          baseLeft: toL,
          baseRight: fromR,
        });
      }

      setSpreadIndex(toIdx);
      animTimerRef.current = window.setTimeout(() => {
        setFlipAnim(null);
        animTimerRef.current = null;
      }, 580);
    },
    [clearPendingAnim, prefersReducedMotion]
  );

  const triggerMobileFlip = useCallback(
    (fromPageNum: number, toPageNum: number, direction: 'next' | 'prev') => {
      if (prefersReducedMotion) {
        setSinglePage(toPageNum);
        return;
      }
      clearPendingAnim();
      const out = getPage(fromPageNum);
      if (out) {
        setSingleFlipAnim({
          id: ++animCounterRef.current,
          direction,
          outgoingPage: out,
        });
      }
      setSinglePage(toPageNum);
      animTimerRef.current = window.setTimeout(() => {
        setSingleFlipAnim(null);
        animTimerRef.current = null;
      }, 430);
    },
    [clearPendingAnim, prefersReducedMotion]
  );

  const openFromCover = useCallback(() => {
    setContentsOpen(false);
    setViewMode('flipbook');
    setIsClosed(false);
    setSinglePage(2);
    if (isDesktop) {
      triggerDesktopFlip(0, 1, 'next');
    } else {
      triggerMobileFlip(1, 2, 'next');
    }
  }, [isDesktop, triggerDesktopFlip, triggerMobileFlip]);

  const closeToCover = useCallback(() => {
    clearPendingAnim();
    setContentsOpen(false);
    setIsClosed(true);
    setSpreadIndex(0);
    setSinglePage(1);
    setFullscreenZoom(false);
  }, [clearPendingAnim]);

  const goNext = useCallback(() => {
    setContentsOpen(false);
    if (isClosed) {
      openFromCover();
      return;
    }
    if (isDesktop) {
      if (spreadIndex < MAX_SPREAD_INDEX) {
        const nextIdx = spreadIndex + 1;
        setSinglePage(Math.min(TOTAL_PAGES, nextIdx * 2));
        triggerDesktopFlip(spreadIndex, nextIdx, 'next');
      }
    } else {
      if (singlePage < TOTAL_PAGES) {
        const nextP = singlePage + 1;
        setSpreadIndex(pdfPageToSpreadIndex(nextP));
        triggerMobileFlip(singlePage, nextP, 'next');
      }
    }
  }, [isClosed, isDesktop, openFromCover, singlePage, spreadIndex, triggerDesktopFlip, triggerMobileFlip]);

  const goPrev = useCallback(() => {
    setContentsOpen(false);
    if (isClosed) return;
    if (isDesktop) {
      if (spreadIndex <= 1) {
        closeToCover();
      } else {
        const prevIdx = spreadIndex - 1;
        setSinglePage(Math.max(2, prevIdx * 2));
        triggerDesktopFlip(spreadIndex, prevIdx, 'prev');
      }
    } else {
      if (singlePage <= 2) {
        closeToCover();
      } else {
        const prevP = singlePage - 1;
        setSpreadIndex(pdfPageToSpreadIndex(prevP));
        triggerMobileFlip(singlePage, prevP, 'prev');
      }
    }
  }, [closeToCover, isClosed, isDesktop, singlePage, spreadIndex, triggerDesktopFlip, triggerMobileFlip]);

  const jumpToPdfPage = useCallback(
    (targetPage: number) => {
      clearPendingAnim();
      setContentsOpen(false);
      setViewMode('flipbook');
      if (targetPage <= 1) {
        setIsClosed(true);
        setSpreadIndex(0);
        setSinglePage(1);
        return;
      }
      setIsClosed(false);
      setSinglePage(targetPage);
      setSpreadIndex(pdfPageToSpreadIndex(targetPage));
    },
    [clearPendingAnim]
  );

  // Keyboard navigation when stage is focused or in fullscreen
  const handleKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLDivElement>) => {
      if (viewMode !== 'flipbook') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        closeToCover();
      } else if (e.key === 'End') {
        e.preventDefault();
        jumpToPdfPage(TOTAL_PAGES);
      } else if (e.key === 'Escape') {
        if (contentsOpen) {
          e.preventDefault();
          setContentsOpen(false);
        } else if (isFullscreen) {
          e.preventDefault();
          setIsFullscreen(false);
        } else if (!isClosed) {
          e.preventDefault();
          closeToCover();
        }
      }
    },
    [closeToCover, contentsOpen, goNext, goPrev, isClosed, isFullscreen, jumpToPdfPage, viewMode]
  );

  // Global Escape key listener when fullscreen is active
  useEffect(() => {
    if (!isFullscreen) return;
    const onGlobalKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [goNext, goPrev, isFullscreen]);

  // Drag / Swipe pointer handlers on book spread / page
  const onBookPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    suppressNextClickRef.current = false;
  };

  const onBookPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null || dragStartYRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    const dy = e.clientY - dragStartYRef.current;
    dragStartXRef.current = null;
    dragStartYRef.current = null;

    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      suppressNextClickRef.current = true;
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const [currentLeft, currentRight] = getSpreadPages(spreadIndex);
  const currentMobilePage = getPage(singlePage) ?? newsletterPages[0];
  const displayAnchorPage = isClosed ? 1 : isDesktop ? currentLeft?.pdfPage ?? currentRight?.pdfPage ?? 1 : singlePage;

  const pageCounterText = isClosed
    ? `Cover · ${TOTAL_PAGES} pages`
    : isDesktop
      ? currentLeft && currentRight
        ? `Pages ${currentLeft.pdfPage}–${currentRight.pdfPage} of ${TOTAL_PAGES}`
        : `Page ${currentLeft?.pdfPage ?? TOTAL_PAGES} of ${TOTAL_PAGES}`
      : `Page ${singlePage} of ${TOTAL_PAGES}`;

  const canGoPrev = !isClosed;
  const canGoNext = isClosed || (isDesktop ? spreadIndex < MAX_SPREAD_INDEX : singlePage < TOTAL_PAGES);

  const activeSectionName = getActiveSectionLabel(displayAnchorPage);

  const renderSpreadBody = (expandedFullscreen: boolean) => {
    if (viewMode === 'grid') {
      return (
        <div className="p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <p className="text-xs !text-[#e6dfd6]">
              All {TOTAL_PAGES} pages in sequence — select any page to open the flipbook there.
            </p>
            <button
              type="button"
              onClick={() => setViewMode('flipbook')}
              className="inline-flex min-h-9 items-center gap-1.5 bg-[#E9D18E] px-3 py-1.5 text-xs font-medium !text-[#2b2620] hover:bg-[#D9B7A5]"
            >
              <BookOpen className="size-3.5" aria-hidden="true" />
              Back to Flipbook
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {newsletterPages.map((pg) => {
              const isSelected = pg.pdfPage === displayAnchorPage;
              return (
                <button
                  key={pg.pdfPage}
                  type="button"
                  onClick={() => jumpToPdfPage(pg.pdfPage)}
                  className={`group flex flex-col border bg-[#1b1815] p-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#E9D18E] ${
                    isSelected ? 'border-[#E9D18E]' : 'border-white/15 hover:border-[#D9B7A5]'
                  }`}
                >
                  <div className="relative aspect-[1132/1600] w-full overflow-hidden bg-white">
                    <img
                      src={pg.src}
                      alt={pg.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-1 text-[11px]">
                    <span className="font-hand text-sm !text-[#E9D18E]">p. {pg.pdfPage}</span>
                    <span className="truncate !text-[#c4b9ac]">{pg.printedPage}</span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs !text-[#f5efe5]">{pg.title}</p>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // CLOSED COVER STATE
    if (isClosed) {
      return (
        <div className="flipbook-stage flex flex-col items-center justify-center px-4 py-8 sm:px-8 sm:py-12">
          <button
            type="button"
            onClick={openFromCover}
            aria-label="Open the I2IC Yearly Magazine interactive flipbook to explore all 28 pages"
            className="flipbook-cover-trigger group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#E9D18E]"
          >
            {/* Closed book stack + shadow */}
            <div
              className={`flipbook-cover-curl flipbook-book-shadow relative bg-white ${
                expandedFullscreen ? 'w-[min(82vw,440px)]' : 'w-[min(80vw,340px)] sm:w-[360px]'
              } aspect-[1132/1600] overflow-hidden border border-[#d7cabc]`}
            >
              <img
                src={newsletterMeta.coverSrc}
                alt={newsletterPages[0].alt}
                className="h-full w-full object-contain"
              />
              {/* Spine crease highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/20 via-white/15 to-transparent"
              />
              {/* Right paper thickness edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-1.5 border-l border-[#d4cec4] bg-gradient-to-l from-[#dfd8cc] to-white/90"
              />
              {/* Subtle top-right interactive corner fold prompt */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-0 w-0 border-l-[22px] border-t-[22px] border-l-transparent border-t-[#E9D18E]/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </div>

            <div className="mt-6 flex flex-col items-center gap-2 text-center">
              <span className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] shadow-md transition-colors group-hover:bg-[#f5efe5]">
                <BookOpen className="size-4" aria-hidden="true" />
                Open the magazine to explore
              </span>
              <span className="font-hand text-lg !text-[#D9B7A5]">
                28 pages · click the cover or press Right Arrow
              </span>
            </div>
          </button>
        </div>
      );
    }

    // OPEN FLIPBOOK — DESKTOP TWO-PAGE SPREAD
    if (isDesktop) {
      const displayLeft = flipAnim ? flipAnim.baseLeft : currentLeft;
      const displayRight = flipAnim ? flipAnim.baseRight : currentRight;
      const spreadWidthClass = expandedFullscreen
        ? fullscreenZoom
          ? 'w-[1260px]'
          : 'w-[min(92vw,1060px)]'
        : 'w-full max-w-[920px]';

      return (
        <div
          className={`flipbook-stage flex w-full justify-center ${
            expandedFullscreen && fullscreenZoom ? 'overflow-auto py-4' : 'px-3 py-5 sm:px-6 sm:py-8'
          }`}
          onPointerDown={onBookPointerDown}
          onPointerUp={onBookPointerUp}
        >
          <div className={`flipbook-book-shadow relative grid ${spreadWidthClass} shrink-0 grid-cols-2 bg-[#ebe4d8] select-none`}>
            {/* LEFT PAGE SLOT */}
            <div className="relative aspect-[1132/1600] w-full overflow-hidden border-r border-[#cbc2b4] bg-white">
              {displayLeft ? (
                <img
                  src={displayLeft.src}
                  alt={displayLeft.alt}
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-[#f6f1e8] p-8 text-center text-sm text-[#5e564d]">
                  Front inside cover
                </div>
              )}

              {/* Subtle center spine inner shadow on left page */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/[0.11] via-black/[0.03] to-transparent"
              />

              {/* Left clickable edge overlay to turn backward */}
              <button
                type="button"
                onClick={() => {
                  if (suppressNextClickRef.current) return;
                  goPrev();
                }}
                aria-label={
                  spreadIndex <= 1 ? 'Close back to front cover' : 'Turn to previous spread'
                }
                title={spreadIndex <= 1 ? 'Close cover' : 'Previous pages (Left Arrow)'}
                className="group/edge absolute inset-0 flex items-center justify-start focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E9D18E]"
              >
                <span className="ml-2 flex size-9 items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition-opacity group-hover/edge:opacity-100">
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </span>
              </button>
            </div>

            {/* RIGHT PAGE SLOT */}
            <div className="relative aspect-[1132/1600] w-full overflow-hidden bg-white">
              {displayRight ? (
                <img
                  src={displayRight.src}
                  alt={displayRight.alt}
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#221d19] p-8 text-center text-[#f5efe5]">
                  <p className="font-hand text-2xl text-[#E9D18E]">End of A.Y. 2023–24 Issue</p>
                  <p className="max-w-xs text-xs leading-relaxed text-[#d5cec5]">
                    You&apos;ve reached the final credit spread of the I2IC VIIT Yearly Magazine.
                  </p>
                  <button
                    type="button"
                    onClick={closeToCover}
                    className="inline-flex min-h-10 items-center gap-2 border border-[#E9D18E]/60 px-4 py-2 text-xs font-medium text-[#E9D18E] hover:bg-[#E9D18E] hover:text-[#2b2620]"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    Close to Front Cover
                  </button>
                </div>
              )}

              {/* Subtle center spine inner shadow on right page */}
              {displayRight ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/[0.11] via-black/[0.03] to-transparent"
                />
              ) : null}

              {/* Right clickable edge overlay to turn forward */}
              {displayRight && spreadIndex < MAX_SPREAD_INDEX ? (
                <button
                  type="button"
                  onClick={() => {
                    if (suppressNextClickRef.current) return;
                    goNext();
                  }}
                  aria-label="Turn to next spread"
                  title="Next pages (Right Arrow)"
                  className="group/edge absolute inset-0 flex items-center justify-end focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E9D18E]"
                >
                  <span className="mr-2 flex size-9 items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition-opacity group-hover/edge:opacity-100">
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </span>
                </button>
              ) : null}
            </div>

            {/* 3D ANIMATED TURNING LEAF OVERLAY */}
            {flipAnim ? (
              <div
                key={flipAnim.id}
                aria-hidden="true"
                className={`flipbook-sheet-preserve pointer-events-none absolute inset-y-0 left-1/2 z-20 w-1/2 ${
                  flipAnim.direction === 'next' ? 'flipbook-animate-forward' : 'flipbook-animate-backward'
                }`}
              >
                {/* FRONT OF TURNING LEAF */}
                <div className="flipbook-face absolute inset-0 overflow-hidden border-l border-[#cbc2b4] bg-white">
                  {flipAnim.frontPage ? (
                    <img
                      src={flipAnim.frontPage.src}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  ) : null}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/[0.12] via-transparent to-black/[0.05]" />
                </div>

                {/* BACK OF TURNING LEAF */}
                <div className="flipbook-face-back absolute inset-0 overflow-hidden border-r border-[#cbc2b4] bg-white">
                  {flipAnim.backPage ? (
                    <img
                      src={flipAnim.backPage.src}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  ) : null}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/[0.12] via-transparent to-black/[0.05]" />
                </div>
              </div>
            ) : null}

            {/* Center binding line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-black/25"
            />
          </div>
        </div>
      );
    }

    // OPEN FLIPBOOK — MOBILE / NARROW VIEW SINGLE-PAGE MODE
    return (
      <div
        className="flipbook-stage flex w-full justify-center px-3 py-4"
        onPointerDown={onBookPointerDown}
        onPointerUp={onBookPointerUp}
      >
        <div className="flipbook-book-shadow relative aspect-[1132/1600] w-full max-w-[440px] overflow-hidden border border-[#d7cabc] bg-white select-none">
          <img
            src={currentMobilePage.src}
            alt={currentMobilePage.alt}
            decoding="async"
            draggable={false}
            className="h-full w-full object-contain"
          />

          {/* Mobile left spine shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/15 to-transparent"
          />

          {/* Mobile 3D turning leaf */}
          {singleFlipAnim ? (
            <div
              key={singleFlipAnim.id}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-20 overflow-hidden bg-white shadow-xl ${
                singleFlipAnim.direction === 'next'
                  ? 'flipbook-animate-single-forward'
                  : 'flipbook-animate-single-backward'
              }`}
            >
              <img
                src={singleFlipAnim.outgoingPage.src}
                alt=""
                className="h-full w-full object-contain"
              />
            </div>
          ) : null}

          {/* Tap left third for previous, right third for next */}
          <button
            type="button"
            onClick={() => {
              if (suppressNextClickRef.current) return;
              goPrev();
            }}
            aria-label={singlePage <= 2 ? 'Close back to front cover' : 'Previous page'}
            className="absolute inset-y-0 left-0 w-1/3 focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
          />
          {singlePage < TOTAL_PAGES ? (
            <button
              type="button"
              onClick={() => {
                if (suppressNextClickRef.current) return;
                goNext();
              }}
              aria-label="Next page"
              className="absolute inset-y-0 right-0 w-1/3 focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
            />
          ) : null}
        </div>
      </div>
    );
  };

  const renderToolbar = (expandedFullscreen: boolean) => (
    <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 bg-[#1b1815] px-3 py-2.5 sm:px-5">
      {/* Left group: Contents jump + View switch */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <button
            type="button"
            onClick={() => setContentsOpen((open) => !open)}
            aria-expanded={contentsOpen}
            aria-controls="newsletter-contents-menu"
            className="inline-flex min-h-9 items-center gap-1.5 border border-white/25 bg-[#26211c] px-3 py-1.5 text-xs font-medium !text-[#f5efe5] transition-colors hover:border-[#E9D18E] focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
          >
            <List className="size-3.5 text-[#E9D18E]" aria-hidden="true" />
            Contents
          </button>

          {contentsOpen ? (
            <div
              id="newsletter-contents-menu"
              role="menu"
              aria-label="Newsletter sections"
              className="absolute left-0 top-full z-40 mt-2 w-64 border border-white/25 bg-[#1f1b18] p-2 shadow-2xl"
            >
              <p className="px-2 py-1 font-hand text-base !text-[#D9B7A5]">Jump to section</p>
              <div className="mt-1 flex flex-col gap-0.5">
                {newsletterSectionJumps.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    role="menuitem"
                    onClick={() => jumpToPdfPage(item.pdfPage)}
                    className="flex w-full items-center justify-between gap-2 px-2.5 py-2 text-left text-xs !text-[#f5efe5] transition-colors hover:bg-[#2c2620] hover:!text-[#E9D18E] focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
                  >
                    <span>{item.label}</span>
                    <span className="shrink-0 font-mono text-[10px] !text-[#c4b9ac]">
                      {item.printedRange}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => {
            setContentsOpen(false);
            setViewMode((m) => (m === 'flipbook' ? 'grid' : 'flipbook'));
          }}
          className="inline-flex min-h-9 items-center gap-1.5 border border-white/25 bg-[#26211c] px-3 py-1.5 text-xs font-medium !text-[#e6dfd6] transition-colors hover:border-[#D9B7A5] hover:!text-[#f5efe5] focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
        >
          {viewMode === 'flipbook' ? (
            <>
              <Grid2x2 className="size-3.5 text-[#D9B7A5]" aria-hidden="true" />
              All Pages
            </>
          ) : (
            <>
              <BookOpen className="size-3.5 text-[#E9D18E]" aria-hidden="true" />
              Flipbook View
            </>
          )}
        </button>
      </div>

      {/* Center: Status counter */}
      <div className="flex flex-col items-center text-center">
        <span className="text-xs font-medium !text-[#f5efe5]" aria-live="polite">
          {pageCounterText}
        </span>
        <span className="hidden text-[11px] !text-[#c4b9ac] sm:inline">{activeSectionName}</span>
      </div>

      {/* Right group: Prev / Next / Close / Fullscreen */}
      <div className="flex items-center gap-1.5">
        {viewMode === 'flipbook' ? (
          <>
            <button
              type="button"
              onClick={goPrev}
              disabled={!canGoPrev}
              aria-label="Previous page"
              className="inline-flex min-h-9 min-w-9 items-center justify-center border border-white/25 bg-[#26211c] !text-[#f5efe5] transition-colors hover:border-[#E9D18E] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext}
              aria-label={isClosed ? 'Open newsletter' : 'Next page'}
              className="inline-flex min-h-9 min-w-9 items-center justify-center border border-white/25 bg-[#26211c] !text-[#f5efe5] transition-colors hover:border-[#E9D18E] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </>
        ) : null}

        {!isClosed ? (
          <button
            type="button"
            onClick={closeToCover}
            aria-label="Close back to cover"
            title="Close back to cover"
            className="inline-flex min-h-9 items-center gap-1 border border-white/25 bg-[#26211c] px-2.5 py-1.5 text-xs !text-[#e6dfd6] transition-colors hover:border-[#D9B7A5] hover:!text-[#f5efe5] focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Cover</span>
          </button>
        ) : null}

        {expandedFullscreen && !isClosed && isDesktop && viewMode === 'flipbook' ? (
          <button
            type="button"
            onClick={() => setFullscreenZoom((z) => !z)}
            aria-label={fullscreenZoom ? 'Fit spread to screen' : 'Zoom in for detailed reading'}
            className="inline-flex min-h-9 items-center gap-1 border border-white/25 bg-[#26211c] px-2.5 py-1.5 text-xs !text-[#f5efe5] transition-colors hover:border-[#E9D18E] focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
          >
            {fullscreenZoom ? (
              <>
                <ZoomOut className="size-3.5" aria-hidden="true" />
                <span>Fit</span>
              </>
            ) : (
              <>
                <ZoomIn className="size-3.5" aria-hidden="true" />
                <span>Zoom</span>
              </>
            )}
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => setIsFullscreen((fs) => !fs)}
          aria-label={expandedFullscreen ? 'Exit full-screen reader' : 'Open full-screen reader'}
          className="inline-flex min-h-9 items-center gap-1.5 border border-[#E9D18E]/60 bg-[#26211c] px-2.5 py-1.5 text-xs font-medium !text-[#E9D18E] transition-colors hover:bg-[#E9D18E] hover:!text-[#2b2620] focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
        >
          {expandedFullscreen ? (
            <>
              <X className="size-3.5" aria-hidden="true" />
              <span>Close</span>
            </>
          ) : (
            <>
              <Maximize2 className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Full screen</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  const renderBottomBar = () => (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-[#1b1815] px-4 py-3 text-xs !text-[#c4b9ac] sm:px-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="!text-[#c4b9ac]">
          {isClosed
            ? 'Click the cover to open · swipe, drag, click page edges, or use arrow keys'
            : isDesktop
              ? 'Click left/right page edges, drag across pages, or press ← / →'
              : 'Swipe left/right or tap Prev / Next to turn pages'}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <a
          href={newsletterMeta.pdfPath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 !text-[#E9D18E] underline decoration-[#E9D18E]/40 underline-offset-4 hover:!text-[#f5efe5]"
        >
          <ExternalLink className="size-3.5" aria-hidden="true" />
          Open Original PDF
        </a>
        <a
          href={newsletterMeta.pdfPath}
          download={newsletterMeta.pdfFilename}
          className="inline-flex items-center gap-1.5 !text-[#e6dfd6] underline decoration-white/30 underline-offset-4 hover:!text-[#f5efe5]"
        >
          <Download className="size-3.5" aria-hidden="true" />
          Download PDF
        </a>
      </div>
    </div>
  );

  return (
    <div ref={flipbookWrapperRef} className="w-full">
      {/* Main inline flipbook studio frame */}
      <div
        ref={stageFocusRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="I2IC Yearly Magazine interactive digital flipbook"
        className="overflow-hidden border border-white/15 bg-[#161310] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
      >
        {renderToolbar(false)}
        <div className="bg-[radial-gradient(circle_at_center,rgba(233,209,142,0.06)_0%,rgba(22,19,16,0.92)_75%)]">
          {renderSpreadBody(false)}
        </div>
        {renderBottomBar()}
      </div>

      {/* Quick jump mobile-friendly controls below when open */}
      {!isClosed && viewMode === 'flipbook' ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={!canGoPrev}
              className="theme-panel theme-divider inline-flex min-h-11 items-center gap-1.5 border px-4 py-2 text-xs font-medium transition-colors hover:border-[#8a5e4b] disabled:opacity-40"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              {isDesktop && spreadIndex <= 1 ? 'Close cover' : 'Previous'}
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext}
              className="inline-flex min-h-11 items-center gap-1.5 bg-[#E9D18E] px-4 py-2 text-xs font-medium !text-[#2b2620] transition-colors hover:bg-[#D9B7A5] disabled:opacity-40"
            >
              Next
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
          <Link
            href="#behind-the-pages"
            className="theme-accent font-hand text-lg underline decoration-current/40 underline-offset-4"
          >
            Jump to design notes ↓
          </Link>
        </div>
      ) : null}

      {/* FULLSCREEN READING OVERLAY */}
      {isFullscreen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen I2IC Yearly Magazine reader"
          className="fixed inset-0 z-[100] flex flex-col bg-[#12100e]/95 backdrop-blur-sm"
        >
          {renderToolbar(true)}
          <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto">
            {renderSpreadBody(true)}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-[#1b1815] px-4 py-2 text-xs !text-[#c4b9ac]">
            <span>Press Esc to exit full screen · ← / → to turn pages</span>
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="inline-flex min-h-9 items-center gap-1 !text-[#E9D18E] hover:!text-[#f5efe5]"
            >
              <Minimize2 className="size-3.5" aria-hidden="true" />
              Exit full screen
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';

export type ChapterLink = {
  href: string;
  num: string;
  label: string;
};

type StickyChapterNavProps = {
  sections: ChapterLink[];
  label?: string;
};

export function StickyChapterNav({
  sections,
  label = 'Case study chapters',
}: StickyChapterNavProps) {
  const [activeId, setActiveId] = useState<string>(() =>
    sections[0] ? sections[0].href.replace(/^#/, '') : '',
  );

  useEffect(() => {
    const ids = sections.map((section) => section.href.replace(/^#/, ''));
    const targetToId = new WeakMap<Element, string>();
    const observedTargets: Element[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const target = el.closest('section') ?? el;
      if (!targetToId.has(target)) {
        targetToId.set(target, id);
        observedTargets.push(target);
      }
    });

    if (observedTargets.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const id = targetToId.get(visible[0].target);
          if (id) {
            setActiveId(id);
          }
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: [0, 0.1],
      },
    );

    observedTargets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
    };
  }, [sections]);

  if (sections.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label={label}
      className="sticky top-3 z-30 mb-12 border border-white/15 bg-[#221d19]/95 px-3 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.22)] backdrop-blur-md"
    >
      <div className="flex items-center gap-3 overflow-x-auto pb-0.5 [scrollbar-width:thin]">
        <span className="shrink-0 font-hand text-base text-[#D9B7A5] pl-1">
          Chapters:
        </span>
        <ul className="flex items-center gap-1.5" role="list">
          {sections.map((section) => {
            const id = section.href.replace(/^#/, '');
            const isActive = activeId === id;

            return (
              <li key={section.href} className="shrink-0">
                <a
                  href={section.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setActiveId(id)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#221d19] ${
                    isActive
                      ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                      : 'border-white/15 bg-[#2a2420] text-[#e6c7a8] hover:border-[#E9D18E]/45 hover:text-[#f5efe5]'
                  }`}
                >
                  <span
                    className={`font-hand text-sm leading-none ${
                      isActive ? '!text-[#5a3b2a]' : 'text-[#D9B7A5]'
                    }`}
                  >
                    {section.num}
                  </span>
                  <span>{section.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

import type { ReactNode } from 'react';

export function CaseSection({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-24 min-w-0 border-t border-dashed border-white/20 pt-12 md:mt-28 md:pt-14">
      <div className="flex flex-col gap-3">
        <p className="font-hand text-2xl text-[#E9D18E]">{number}</p>
        <h2 id={id} className="scroll-mt-24 font-serif-display text-4xl leading-tight text-[#f5efe5] md:text-5xl">
          {title}
        </h2>
      </div>
      <div className="mt-10 flex min-w-0 flex-col gap-8">{children}</div>
    </section>
  );
}

export function CaseSubsection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <h3 className="font-serif-display text-2xl text-[#f5efe5]">{title}</h3>
      {children}
    </div>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="max-w-3xl font-serif-display text-2xl leading-snug text-[#f5efe5] md:text-3xl">{children}</p>;
}

export function Paragraph({ children }: { children: ReactNode }) {
  return <p className="max-w-3xl text-base leading-relaxed text-[#d5cec5]">{children}</p>;
}

export function StickyNote({ children }: { children: ReactNode }) {
  return (
    <p className="w-fit -rotate-2 bg-[#E9D18E] px-4 py-2 font-hand text-lg leading-snug !text-[#2b2620] shadow-[0_10px_18px_-14px_rgba(0,0,0,.7)]">
      {children}
    </p>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="case-note flex max-w-3xl flex-col gap-3 bg-[#fffaf1] p-5 md:p-6">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#625c55]">
          <span aria-hidden="true" className="mt-1 font-hand text-lg text-[#9c604e]">✳</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

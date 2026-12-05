import type { ReactNode } from 'react';

export function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-16 border-t border-white/15 pt-10">
      <h2 id={id} className="font-serif-display text-3xl leading-tight text-[#f5efe5] md:text-4xl">
        {title}
      </h2>
      <div className="mt-8 flex flex-col gap-6">{children}</div>
    </section>
  );
}

export function CaseSubsection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-serif-display text-2xl text-[#f5efe5]">{title}</h3>
      {children}
    </div>
  );
}

export function CaseDetail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="font-serif-display text-xl text-[#f5efe5]">{title}</h4>
      {children}
    </div>
  );
}

export function Paragraph({ children }: { children: ReactNode }) {
  return <p className="max-w-3xl text-base leading-relaxed text-[#d5cec5]">{children}</p>;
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

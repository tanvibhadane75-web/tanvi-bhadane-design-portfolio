import { CaseSection, CaseSubsection, Paragraph } from '@/components/ai-recruiting-case-study/primitives';

const roleColours = [
  {
    name: 'Light Canvas',
    swatch: 'bg-[#fcfbff] border border-[#dcd6eb]',
    role: 'Main page background',
    why: 'Keeps study pages bright and friendly instead of heavy dark tables.',
  },
  {
    name: 'Student Violet',
    swatch: 'bg-gradient-to-r from-[#7c3aed] to-[#ec4899]',
    role: 'Student portal & main buttons',
    why: 'Feels encouraging for Classes 4–9 and highlights primary study actions.',
  },
  {
    name: 'Teacher Cyan',
    swatch: 'bg-gradient-to-r from-[#06b6d4] to-[#3b82f6]',
    role: 'Teacher portal & grading',
    why: 'Separates teacher course tools from student views clearly.',
  },
  {
    name: 'Institution Amber',
    swatch: 'bg-gradient-to-r from-[#f59e0b] to-[#f97316]',
    role: 'School progress overview',
    why: 'Sets school-level reporting apart at a glance.',
  },
  {
    name: 'Admin Emerald',
    swatch: 'bg-gradient-to-r from-[#10b981] to-[#14b8a6]',
    role: 'Approvals & verified status',
    why: 'Shows trusted moderation and approval actions clearly.',
  },
];

export function LmsDesignAndBuildSections() {
  return (
    <CaseSection id="visual-design" number="05" title="Visual Design">
      <Paragraph>
        NextGen School uses a light background and soft rounded corners paired with four different
        colour accents so students, teachers, schools, and admins can tell their workspace apart
        right away.
      </Paragraph>

      <CaseSubsection title="Main Colours &amp; Role Accents">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {roleColours.map((item) => (
            <div key={item.name} className="case-note flex flex-col bg-[#fffaf1] p-4">
              <div className={`h-14 w-full rounded ${item.swatch}`} />
              <p className="mt-3 font-serif-display text-lg text-[#221d19]">{item.name}</p>
              <p className="text-xs font-medium text-[#8a5e4b]">{item.role}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5e564d]">{item.why}</p>
            </div>
          ))}
        </div>
      </CaseSubsection>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Typography specimen */}
        <div className="case-note flex flex-col gap-4 bg-[#fffaf1] p-5 md:p-6">
          <div className="flex items-baseline justify-between border-b border-[#e2d9ce] pb-2">
            <h3 className="font-serif-display text-2xl text-[#221d19]">Typography · Nunito</h3>
            <span className="font-hand text-base text-[#8a5e4b]">rounded and friendly</span>
          </div>
          <div className="flex flex-col gap-3 text-[#2c2723]">
            <div>
              <p className="text-[11px] font-medium text-[#7c3aed]">Hero Heading</p>
              <p className="text-2xl font-bold leading-snug">Fun Video Lessons for Classes 4–9</p>
            </div>
            <div className="border-t border-[#ece4d9] pt-2.5">
              <p className="text-[11px] font-medium text-[#7c3aed]">Course Card Title</p>
              <p className="text-base font-semibold">Class 6 Science · Electricity &amp; Circuits</p>
            </div>
            <div className="border-t border-[#ece4d9] pt-2.5">
              <p className="text-[11px] font-medium text-[#7c3aed]">Body &amp; Status Labels</p>
              <p className="text-sm text-[#5e564d]">Complete each lesson module to unlock the quiz and certificate.</p>
            </div>
          </div>
        </div>

        {/* Reusable UI preview */}
        <div className="flex flex-col gap-4 border border-white/15 bg-[#221d19] p-5 md:p-6">
          <div className="flex items-baseline justify-between border-b border-white/15 pb-2">
            <h3 className="font-serif-display text-2xl text-[#f5efe5]">Buttons, Cards &amp; Navigation</h3>
            <span className="font-hand text-base text-[#E9D18E]">shared UI style</span>
          </div>

          <div className="rounded-lg bg-[#fcfbff] p-4 text-[#2c2723]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6d6580]">Buttons &amp; Role Tabs</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="inline-flex min-h-9 items-center rounded-lg bg-[#7c3aed] px-3.5 text-xs font-semibold text-white">
                Start Learning Now
              </span>
              <span className="inline-flex min-h-9 items-center rounded-lg border border-[#d6cde8] bg-white px-3.5 text-xs font-medium text-[#2c2723]">
                Browse Courses
              </span>
              <span className="inline-flex min-h-9 items-center rounded-lg bg-[#e0f2fe] px-3 text-xs font-semibold text-[#0369a1]">
                Teacher Portal
              </span>
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#6d6580]">
              Course Card &amp; Status Pill
            </p>
            <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-[#e5e0f0] bg-white p-3">
              <div>
                <p className="text-xs font-bold text-[#2c2723]">Class 5 Mathematics</p>
                <p className="text-[11px] text-[#6d6580]">4 video lessons · 1 MCQ quiz</p>
              </div>
              <span className="rounded-full bg-[#d1fae5] px-2.5 py-0.5 text-[11px] font-semibold text-[#065f46]">
                Completed
              </span>
            </div>
          </div>
        </div>
      </div>
    </CaseSection>
  );
}

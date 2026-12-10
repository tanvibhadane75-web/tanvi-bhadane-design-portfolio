'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CaseSection, CaseSubsection, Paragraph, BulletList } from '@/components/ai-recruiting-case-study/primitives';

const screenPlanningNotes = [
  {
    surface: 'Public Entry (/ · /login · /register)',
    focus: 'Single-column centered auth cards with pastel gradients, clear role tabs (Student & Teacher vs Institution), and adaptive form fields.',
  },
  {
    surface: 'Student Study Flow (/courses · /[courseId] · /quizzes/[id])',
    focus: 'Class-level grouping headers (Class 4-9), video player paired with module checklist, and simple step-by-step MCQ quiz cards.',
  },
  {
    surface: 'Educator & Management Flows (/teacher · /institution · /admin)',
    focus: 'Consistent sidebar shell (`DashboardLayout`) with summary stat cards, pending approval queues, and Recharts cohort analytics.',
  },
];

const colorTokens = [
  {
    name: 'Primary Violet',
    token: '--primary · oklch(0.55 0.25 285)',
    sampleClass: 'bg-[#7c3aed]',
    usage: 'Core learner CTA buttons, focus rings, Student identity anchors',
  },
  {
    name: 'Bright Canvas',
    token: '--background · oklch(0.99 0.005 280)',
    sampleClass: 'bg-[#fcfbff] border border-[#ded8eb]',
    usage: 'Light, spacious surface avoiding dark enterprise fatigue',
  },
  {
    name: 'Teacher Cyan',
    token: 'from-cyan-500 to-blue-500',
    sampleClass: 'bg-gradient-to-r from-[#06b6d4] to-[#3b82f6]',
    usage: 'Course authoring, grading actions & teacher portal accents',
  },
  {
    name: 'Institution Amber',
    token: 'from-amber-500 to-orange-500',
    sampleClass: 'bg-gradient-to-r from-[#f59e0b] to-[#f97316]',
    usage: 'Cohort metrics, alerts & institution oversight views',
  },
  {
    name: 'Admin Emerald',
    token: 'from-emerald-500 to-teal-500',
    sampleClass: 'bg-gradient-to-r from-[#10b981] to-[#14b8a6]',
    usage: 'Approval controls, verified certificate badges & admin settings',
  },
];

const designDecisions = [
  {
    id: 'student-hierarchy',
    decision: 'Why student interfaces use a more encouraging visual hierarchy',
    tag: 'Learner Focus',
    rationale:
      'Grade 4 to 9 students need clear visual entry points rather than heavy table headers. Using violet accent buttons, card spacing, XP/progress cues, and step-by-step quiz cards makes the next learning action obvious right away.',
    tradeoff:
      'Assumes visual encouragement cues help younger students follow lessons without distracting from course quizzes and deadlines.',
  },
  {
    id: 'distinct-role-identity',
    decision: 'Why roles have distinct navigation and visual identity',
    tag: 'Role Separation',
    rationale:
      'Across Student (Violet/Pink), Teacher (Cyan/Blue), Institution (Amber/Orange), and Admin (Emerald/Teal), shared DashboardLayout structure keeps ergonomics familiar while tailored navItems and color themes stop role overlap during demos or shared computer sessions.',
    tradeoff:
      'Requires keeping role navigation tables synchronized when adding new App Router subpages.',
  },
  {
    id: 'class-grouping',
    decision: 'Why courses are grouped by class (Class 4-9)',
    tag: 'Information Architecture',
    rationale:
      'Younger learners think in terms of their school grade ("Class 5", "Class 8") first. Grouping catalog results under grade sections alongside search controls prevents students from scanning irrelevant classes.',
    tradeoff:
      'Cross-grade enrichment topics still need a single assigned class tag unless multi-class tagging is introduced later.',
  },
  {
    id: 'approval-gate',
    decision: 'Why teacher and institution accounts have an approval state',
    tag: 'Trust & Access Control',
    rationale:
      'Separating signup behavior and routing teachers and partner institutions to /pending-approval prevents unverified accounts from publishing courses to school students, while surfacing the notice upfront avoids surprise after registration.',
    tradeoff:
      'Adds an administrative wait step between email OTP verification and first educator dashboard entry.',
  },
  {
    id: 'progress-feedback',
    decision: 'How forms, feedback and navigation communicate progress',
    tag: 'Interaction Feedback',
    rationale:
      'From the 3-step signup + 6-digit OTP verification flow down to YouTube module completion toggles, assignment status badges (Graded, Pending Review, Overdue, Pending), and active sidebar states, every transition shows explicit status text rather than color alone.',
    tradeoff:
      'Still needs real classroom testing to verify whether OTP recovery and approval messages remain clear for younger students and non-technical staff.',
  },
];

const frontendArchitecture = [
  'Frontend screen routing structured around /dashboard/student, /dashboard/teacher, /dashboard/institution, and /dashboard/admin (access protection connects to NextAuth v5 session & middleware from collaborative team engineering).',
  'Reusable DashboardLayout component driving role navigation items (roleNavItems), mobile drawer transitions, user session menus, and role-scoped NotificationBell polling UI.',
  'Form validation and multi-step onboarding (register → 6-digit email OTP verification → success state) plus forgot-password OTP recovery views across account types.',
  'Interactive learning UIs: YouTube embed URL normalization & module completion state, step-by-step MCQ quiz progress, assignment status badges (Graded, Pending Review, Overdue, Pending), and completion milestone feedback.',
  'Recharts area, line, and bar chart integrations alongside PDF certificate view triggers and public /verify-certificate/[certNumber] lookup presentation.',
];

export function LmsDesignAndBuildSections() {
  const [openDecisionId, setOpenDecisionId] = useState<string>(designDecisions[0].id);
  return (
    <>
      <CaseSection id="wireframes" number="05" title="Wireframes and Screen Planning">
        <Paragraph>
          Screen planning focused on keeping shared layouts predictable across roles while adjusting page density to each task: spacious and encouraging for public entry and student lessons, compact and scannable for approvals and analytics.
        </Paragraph>

        <div className="grid gap-5 md:grid-cols-3">
          {screenPlanningNotes.map((note) => (
            <div key={note.surface} className="border border-white/15 bg-[#221d19] p-5">
              <p className="font-hand text-lg text-[#E9D18E]">{note.surface}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#d5cec5]">{note.focus}</p>
            </div>
          ))}
        </div>

        <CaseSubsection title="Wireframe &amp; layout planning status">
          <div className="case-note max-w-3xl bg-[#fffaf1] p-5 text-sm leading-relaxed text-[#4a4239] md:p-6">
            <p className="font-hand text-xl !text-[#8a5e4b]">artifact transparency note</p>
            <p className="mt-2">
              Separate low-fidelity wireframe files were not archived outside the codebase for this build, as layout structure was iterated directly across shared React shell components (`DashboardLayout`, public auth cards and course views). Rather than presenting recreated mockups as original wireframes, the three layout skeletons above document how information hierarchy and navigation boundaries were planned before styling.
            </p>
          </div>
        </CaseSubsection>
      </CaseSection>

      <CaseSection id="ui-design" number="06" title="UI Design and Design Decisions">
        <Paragraph>
          The visual style pairs rounded typography (Nunito and 0.75rem card radii) with an oklch light palette in violet, cyan, amber, and emerald, giving school learners an inviting interface while keeping each role easy to tell apart.
        </Paragraph>

        <CaseSubsection title="Verified colour tokens &amp; role palette system">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {colorTokens.map((swatch) => (
              <div key={swatch.name} className="case-note bg-[#fffaf1] p-4">
                <div className={`h-14 w-full ${swatch.sampleClass}`} />
                <p className="mt-3 font-serif-display text-lg text-[#221d19]">{swatch.name}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[#8a5e4b]">{swatch.token}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#625c55]">{swatch.usage}</p>
              </div>
            ))}
          </div>
        </CaseSubsection>

        <CaseSubsection title="Key UI &amp; UX design decisions (expand any decision)">
          <div className="flex flex-col gap-3">
            {designDecisions.map((item, index) => {
              const isOpen = openDecisionId === item.id;
              const panelId = `lms-decision-${item.id}`;
              return (
                <div key={item.id} className="border border-white/15 bg-[#221d19]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenDecisionId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E]"
                  >
                    <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                      <span className="font-hand text-lg text-[#D9B7A5]">0{index + 1}.</span>
                      <span className="font-serif-display text-xl text-[#f5efe5]">{item.decision}</span>
                      <span className="w-fit border border-white/15 bg-[#2a2420] px-2.5 py-0.5 text-[11px] font-medium text-[#e6c7a8]">
                        {item.tag}
                      </span>
                    </div>
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-5 shrink-0 text-[#E9D18E] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <div
                      id={panelId}
                      className="case-note grid gap-4 border-t border-white/15 bg-[#fffaf1] p-5 text-sm leading-relaxed text-[#4a4239] md:grid-cols-2"
                    >
                      <div>
                        <p className="font-hand text-base !text-[#8a5e4b]">Design rationale</p>
                        <p className="mt-1 !text-[#4a4239]">{item.rationale}</p>
                      </div>
                      <div>
                        <p className="font-hand text-base !text-[#8a5e4b]">Tradeoff &amp; assumption</p>
                        <p className="mt-1 !text-[#625c55]">{item.tradeoff}</p>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </CaseSubsection>
      </CaseSection>

      <CaseSection id="frontend" number="07" title="Frontend Development">
        <Paragraph>
          Beyond static UI design, I contributed directly to implementing frontend interfaces and interactive flows inside the Next.js codebase so design structure and component behavior stayed tightly coupled.
        </Paragraph>
        <BulletList items={frontendArchitecture} />
      </CaseSection>
    </>
  );
}

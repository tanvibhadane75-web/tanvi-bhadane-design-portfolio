import { CaseSection, CaseSubsection, Paragraph, BulletList } from '@/components/ai-recruiting-case-study/primitives';
import { ImagePlaceholder } from '@/components/ai-recruiting-case-study/image-placeholder';

const screenPlanningNotes = [
  {
    surface: 'Public Entry (/ · /login · /register)',
    focus: 'Single-column centered auth cards with pastel gradients, clear role tabs (Student & Teacher vs Institution), and adaptive form fields.',
  },
  {
    surface: 'Student Study Flow (/courses · /[courseId] · /quizzes/[id])',
    focus: 'Class-level grouping headers (Class 4–9), video player paired with module checklist, and distraction-reduced step-by-step MCQ quiz cards.',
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
    decision: 'Why four role-specific gradient themes instead of one neutral palette',
    rationale:
      'In demos, shared school computers, or multi-account testing, immediately distinguishing Student (Violet/Pink), Teacher (Cyan/Blue), Institution (Amber/Orange), and Admin (Emerald/Teal) reduces role confusion across screens that share one layout shell.',
  },
  {
    decision: 'Why courses are grouped by Class (Class 4–9) with search & filter controls',
    rationale:
      'Younger learners respond better to explicit grade anchors ("Class 4", "Class 5" section headers) rather than filtering a flat catalogue by metadata tags alone.',
  },
  {
    decision: 'Why public discovery stops at Login / Register instead of an open catalog',
    rationale:
      'Because enrollments and institute affiliations are role- and class-gated, "Start Learning Now" and "Browse Courses" route straight into authentication while keeping core value legible on the landing page.',
  },
  {
    decision: 'Why Teacher & Institution signups surface an approval notice upfront',
    rationale:
      'Hiding Class/Institute inputs and immediately showing "Note: Teacher and Institution accounts require admin approval" prevents failed expectations before users reach /pending-approval.',
  },
];

const frontendArchitecture = [
  'App Router architecture with role-protected routes under /dashboard/student, /dashboard/teacher, /dashboard/institution, and /dashboard/admin enforced by NextAuth v5 middleware.',
  'Reusable DashboardLayout component driving role navigation items (roleNavItems), mobile drawer transitions, user session menu, and role-scoped NotificationBell polling.',
  'Form validation and multi-step onboarding (register → 6-digit email OTP verification → success state) plus forgot-password OTP recovery across account types.',
  'Interactive learning UIs: YouTube embed URL normalization & module completion state, step-by-step MCQ quiz progress, assignment status badges (Graded, Pending Review, Overdue, Pending), and confetti milestones.',
  'Recharts area, line, and bar charts for institution performance trends and admin analytics alongside @react-pdf/renderer certificate downloads and public /verify-certificate/[certNumber] lookup.',
];

export function LmsDesignAndBuildSections() {
  return (
    <>
      <CaseSection id="wireframes" number="05" title="Wireframes and Screen Planning">
        <Paragraph>
          Screen planning focused on keeping shared structural patterns predictable across roles while letting each flow adapt its density to the task at hand — spacious and encouraging for public entry and student lessons, compact and scannable for approvals and analytics.
        </Paragraph>

        <div className="grid gap-5 md:grid-cols-3">
          {screenPlanningNotes.map((note) => (
            <div key={note.surface} className="border border-white/15 bg-[#221d19] p-5">
              <p className="font-hand text-lg text-[#E9D18E]">{note.surface}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#d5cec5]">{note.focus}</p>
            </div>
          ))}
        </div>

        <CaseSubsection title="Wireframe &amp; IA artifact slots">
          <Paragraph>
            Early wireframe scans and Figma low-fidelity boards can be added directly below once exported; clean placeholders are preserved rather than substituting recreated mockups.
          </Paragraph>
          <div className="grid gap-6 md:grid-cols-2">
            <ImagePlaceholder
              label="Early user-flow sketch or low-fidelity Figma wireframe — Onboarding &amp; Student Workspace"
              aspectClassName="aspect-[16/10]"
            />
            <ImagePlaceholder
              label="Low-fidelity screen plan — Teacher Course Authoring &amp; Approval Queues"
              aspectClassName="aspect-[16/10]"
            />
          </div>
        </CaseSubsection>
      </CaseSection>

      <CaseSection id="ui-design" number="06" title="UI Design and Design Decisions">
        <Paragraph>
          The visual language pairs rounded geometric readability (Nunito typography and generous `0.75rem` card radii) with an `oklch`-based light palette anchored in vibrant violet, bright cyan, warm amber, and emerald — giving school learners an inviting interface while coding each portal role clearly.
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

        <CaseSubsection title="Key UI &amp; UX reasoning">
          <div className="grid gap-5 md:grid-cols-2">
            {designDecisions.map((item) => (
              <div key={item.decision} className="border border-white/15 bg-[#221d19] p-6">
                <h4 className="font-serif-display text-2xl text-[#f5efe5]">{item.decision}</h4>
                <p className="mt-3 text-sm leading-relaxed text-[#d5cec5]">{item.rationale}</p>
              </div>
            ))}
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

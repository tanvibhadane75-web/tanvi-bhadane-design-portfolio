'use client';

import { CaseSection, CaseSubsection, Paragraph, BulletList } from '@/components/ai-recruiting-case-study/primitives';
import { ImagePlaceholder } from '@/components/ai-recruiting-case-study/image-placeholder';
import type { LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';

const publicScreens = [
  {
    src: '/projects/nextgen-school-lms/01-landing-hero.png',
    title: '01. Public Landing Hero (/)',
    alt: 'NextGen School public landing page hero with Grades 4-9 badge, Start Learning Now, and Browse Courses buttons',
    caption: 'Top navigation (Login, Get Started) and Grades 4-9 hero framing leading users directly into onboarding.',
  },
  {
    src: '/projects/nextgen-school-lms/02-landing-features-stats.png',
    title: '02. Core Features & Platform Highlights (/)',
    alt: 'Four core NextGen School feature cards covering Fun Video Lessons, Interactive Quizzes, Earn Certificates, and Track Progress',
    caption: 'Four feature pillars introducing video lessons, quizzes, certificates, and progress tracking before signup.',
  },
  {
    src: '/projects/nextgen-school-lms/03-landing-ai-teaser-cta.png',
    title: '03. AI Buddy Teaser & Role Entry CTAs (/)',
    alt: 'Meet Buddy Coming Soon card paired with Create Free Account and Join as Teacher call-to-action buttons',
    caption: 'Coming Soon AI buddy teaser above role-split registration actions (Student account vs Join as Teacher).',
  },
  {
    src: '/projects/nextgen-school-lms/04-login-screen.png',
    title: '04. Role-Split Login Screen (/login)',
    alt: 'NextGen School Login screen with Student & Teacher tab vs Institution tab and Admin Login link',
    caption: 'Unified login card separating Student & Teacher credentials from Institution login and Admin entry.',
  },
  {
    src: '/projects/nextgen-school-lms/05-register-student.png',
    title: '05. Adaptive Student Registration (/register)',
    alt: 'NextGen School registration form showing role selector, optional Institute dropdown, Class 4-9 selector, and password guidance',
    caption: 'Adaptive signup form revealing optional Institute and Class 4-9 fields for students before OTP verification.',
  },
];

const publicGallery: LightboxImage[] = publicScreens.map((screen) => ({
  src: screen.src,
  alt: screen.alt,
  title: screen.title,
  caption: screen.caption,
}));

const authPortalSlots = [
  {
    label: 'Student Dashboard & Class-Grouped Courses (/dashboard/student · /courses)',
    note: 'Auth-gated workspace implementing course enrollment progress, XP/streak/badges summary, and Class 4-9 course sections.',
  },
  {
    label: 'Video Course Player & Interactive MCQ Quiz (/courses/[courseId] · /quizzes/[id])',
    note: 'Auth-gated learning view combining embedded YouTube modules, completion toggles, sequential quiz cards, and certificate unlocks.',
  },
  {
    label: 'Teacher Course Builder & Enrollment Approvals (/dashboard/teacher · /enrollments)',
    note: 'Auth-gated educator tools for creating class-tagged courses, building quizzes/assignments, and approving student enrollments.',
  },
  {
    label: 'Institution Trends & Admin Approvals Queue (/dashboard/institution · /dashboard/admin/approvals)',
    note: 'Auth-gated Recharts cohort analytics and admin moderation queue approving teacher/institution accounts and courses.',
  },
];

const individualContributions = [
  'User flow mapping across public discovery, 3-step OTP registration, role-split login, and four authenticated portal roles.',
  'UI structure, visual hierarchy, and role-based visual differentiation across Student, Teacher, Institution, and Admin screens.',
  'Frontend screen development using Next.js 15 App Router, React, TypeScript, Tailwind CSS v4, and reusable UI components.',
  'Interactive layout implementation for multi-step onboarding forms, role navigation shells, course views, and quiz interfaces.',
];

const teamBoundary = [
  'My focus: UI design, user flow structure, frontend layout & interactive React/Next.js screen implementation.',
  'Collaborative team engineering: NextAuth session & role middleware configuration, Neon PostgreSQL queries, API routes, OTP mailer, PDF generation, and Vercel deployment.',
];

const keyLearnings = [
  'Designing across Classes 4 to 9 means keeping typography, feedback states, and navigation labels encouraging without hiding academic structure.',
  'Separating user flows by permission boundary early prevents crowded screens where students, teachers, and admins compete for space.',
  'Building frontend components directly in Next.js exposes edge states right away, such as Teacher/Institution approval waits, OTP retry states, and empty enrollment queues.',
  'Keeping consistent shared shells (like DashboardLayout) lets four distinct roles share predictable layouts while keeping clear visual cues per role.',
];

export function LmsWalkthroughAndReflectionSections() {
  return (
    <>
      <CaseSection id="walkthrough" number="08" title="Final Screens and Product Walkthrough">
        <Paragraph>
          The screens below show the publicly accessible production flows verified live at{' '}
          <a
            href="https://lms-school-rust.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[#e6c7a8] text-[#e6c7a8] hover:text-[#E9D18E]"
          >
            lms-school-rust.vercel.app ↗
          </a>
          . Authenticated workspaces (/dashboard/student, /teacher, /institution, /admin) are protected by NextAuth middleware and documented alongside their planned screenshot slots.
        </Paragraph>

        <CaseSubsection title="Verified live public screens (click any screen to inspect)">
          <div className="grid gap-6 md:grid-cols-2">
            {publicScreens.map((screen, index) => (
              <figure key={screen.src} className="case-note flex flex-col gap-3 bg-[#fffaf1] p-4">
                <p className="font-serif-display text-xl text-[#221d19]">{screen.title}</p>
                <ImagePlaceholder
                  label={screen.title}
                  src={screen.src}
                  alt={screen.alt}
                  caption={screen.caption}
                  aspectClassName="aspect-[16/10]"
                  galleryItems={publicGallery}
                  galleryIndex={index}
                />
                <figcaption className="text-xs leading-relaxed text-[#625c55]">{screen.caption}</figcaption>
              </figure>
            ))}
          </div>
        </CaseSubsection>

        <CaseSubsection title="Authenticated portal routes (protected by NextAuth)">
          <Paragraph>
            Because all four role dashboards require authenticated session credentials (with Teacher and Institution portals gated by Admin approval), live screenshots of logged-in views are omitted here. Below is the verified route and interface breakdown implemented in the NextGen School codebase:
          </Paragraph>
          <div className="grid gap-4 md:grid-cols-2">
            {authPortalSlots.map((slot) => (
              <div key={slot.label} className="case-note flex flex-col gap-2 border border-[#e2d9ce] bg-[#fffaf1] p-5">
                <p className="font-hand text-base !text-[#8a5e4b]">auth-gated workspace</p>
                <h4 className="font-serif-display text-lg text-[#221d19]">{slot.label}</h4>
                <p className="text-xs leading-relaxed text-[#625c55]">{slot.note}</p>
              </div>
            ))}
          </div>
        </CaseSubsection>
      </CaseSection>

      <CaseSection id="contribution" number="09" title="My Contribution">
        <Paragraph>
          NextGen School was developed as a collaborative team project. Rather than claiming sole ownership of backend infrastructure or full-system architecture, my work centred on product UX, UI design, and frontend interface implementation:
        </Paragraph>
        <BulletList items={individualContributions} />

        <CaseSubsection title="Separating design, frontend &amp; team engineering">
          <BulletList items={teamBoundary} />
        </CaseSubsection>
      </CaseSection>

      <CaseSection id="reflection" number="10" title="Reflection and Learnings">
        <CaseSubsection title="What I took away from building NextGen School">
          <BulletList items={keyLearnings} />
        </CaseSubsection>
        <CaseSubsection title="What I would validate next">
          <Paragraph>
            Because this project focused on design and frontend integration across four roles rather than formal classroom field trials, the natural next step would be moderated walkthroughs with Class 4-9 students and school teachers to test class switching, quiz pacing, and enrollment-approval clarity.
          </Paragraph>
          <p className="max-w-3xl text-sm italic leading-relaxed text-[#e6c7a8]">
            Note: No formal user interviews, usability study metrics, or post-launch outcome figures are claimed in this case study; all documented routes and UI behaviours come directly from the NextGen School codebase and live deployment.
          </p>
        </CaseSubsection>
      </CaseSection>
    </>
  );
}

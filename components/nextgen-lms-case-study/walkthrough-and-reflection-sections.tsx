'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Lock, ZoomIn } from 'lucide-react';
import { CaseSection, CaseSubsection, Paragraph, BulletList } from '@/components/ai-recruiting-case-study/primitives';
import { ImagePlaceholder } from '@/components/ai-recruiting-case-study/image-placeholder';
import { useCaseStudyLightbox, type LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';

const publicScreens = [
  {
    src: '/projects/nextgen-school-lms/01-landing-hero.png',
    title: '01. Public Landing Hero (/)',
    route: '/',
    surfaceLabel: 'Live public screen',
    alt: 'NextGen School public landing page hero with Grades 4-9 badge, Start Learning Now, and Browse Courses buttons',
    caption: 'Top navigation (Login, Get Started) and Grades 4-9 hero framing leading users directly into onboarding.',
  },
  {
    src: '/projects/nextgen-school-lms/02-landing-features-stats.png',
    title: '02. Core Features & Platform Highlights (/)',
    route: '/#features',
    surfaceLabel: 'Live public screen',
    alt: 'Four core NextGen School feature cards covering Fun Video Lessons, Interactive Quizzes, Earn Certificates, and Track Progress',
    caption: 'Four feature pillars introducing video lessons, quizzes, certificates, and progress tracking before signup.',
  },
  {
    src: '/projects/nextgen-school-lms/03-landing-ai-teaser-cta.png',
    title: '03. AI Buddy Teaser & Role Entry CTAs (/)',
    route: '/#cta',
    surfaceLabel: 'Live public screen',
    alt: 'Meet Buddy Coming Soon card paired with Create Free Account and Join as Teacher call-to-action buttons',
    caption: 'Coming Soon AI buddy teaser above role-split registration actions (Student account vs Join as Teacher).',
  },
  {
    src: '/projects/nextgen-school-lms/04-login-screen.png',
    title: '04. Role-Split Login Screen (/login)',
    route: '/login',
    surfaceLabel: 'Live public screen',
    alt: 'NextGen School Login screen with Student & Teacher tab vs Institution tab and Admin Login link',
    caption: 'Unified login card separating Student & Teacher credentials from Institution login and Admin entry.',
  },
  {
    src: '/projects/nextgen-school-lms/05-register-student.png',
    title: '05. Adaptive Student Registration (/register)',
    route: '/register',
    surfaceLabel: 'Live public screen',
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
    surfaceLabel: 'Authenticated screen · Descriptive route documentation',
    note: 'Auth-gated workspace implementing course enrollment progress, XP/streak/badges summary, and Class 4-9 course sections.',
  },
  {
    label: 'Video Course Player & Interactive MCQ Quiz (/courses/[courseId] · /quizzes/[id])',
    surfaceLabel: 'Authenticated screen · Descriptive route documentation',
    note: 'Auth-gated learning view combining embedded YouTube modules, completion toggles, sequential quiz cards, and certificate unlocks.',
  },
  {
    label: 'Teacher Course Builder & Enrollment Approvals (/dashboard/teacher · /enrollments)',
    surfaceLabel: 'Authenticated screen · Descriptive route documentation',
    note: 'Auth-gated educator tools for creating class-tagged courses, building quizzes/assignments, and approving student enrollments.',
  },
  {
    label: 'Institution Trends & Admin Approvals Queue (/dashboard/institution · /dashboard/admin/approvals)',
    surfaceLabel: 'Authenticated screen · Descriptive route documentation',
    note: 'Auth-gated Recharts cohort analytics and admin moderation queue approving teacher/institution accounts and courses.',
  },
];

const captureChecklist = [
  'Student logged-in dashboard showing Class 4-9 course sections (/dashboard/student)',
  'Lesson player with embedded video and sequential quiz step (/courses/[courseId] or /quizzes/[id])',
  'Teacher enrollments approval queue (/dashboard/teacher/enrollments)',
  'Admin pending approvals queue or Institution analytics dashboard (/dashboard/admin or /dashboard/institution)',
];

const individualContributions = [
  'User flow mapping across public discovery, 3-step OTP registration, role-split login, and four authenticated portal roles.',
  'UI structure, visual hierarchy, and role-based visual differentiation across Student, Teacher, Institution, and Admin screens.',
  'Frontend screen development using Next.js 15 App Router, React, TypeScript, Tailwind CSS v4, and reusable UI components (including DashboardLayout navigation and learning flows).',
  'Interactive layout implementation for multi-step onboarding forms, role navigation shells, course views, and quiz interfaces.',
];

const teamBoundary = [
  'My focus: UI design, user flow structure, frontend screen implementation, reusable interface components (DashboardLayout), and interactive client-side behaviour.',
  'Collaborative team engineering: Backend API routes, Neon PostgreSQL database queries, NextAuth v5 authentication middleware, email OTP mailer, and server-side PDF rendering.',
];

const keyLearnings = [
  'Designing across Classes 4 to 9 means keeping typography, feedback states, and navigation labels encouraging without hiding academic structure.',
  'Separating user flows by permission boundary early prevents crowded screens where students, teachers, and admins compete for space.',
  'Building frontend components directly in Next.js exposes edge states right away, such as Teacher/Institution approval waits, OTP retry states, and empty enrollment queues.',
  'Keeping consistent shared shells (like DashboardLayout) lets four distinct roles share predictable layouts while keeping clear visual cues per role.',
];

export function LmsWalkthroughAndReflectionSections() {
  const { openGallery } = useCaseStudyLightbox();
  const [walkthroughIndex, setWalkthroughIndex] = useState(0);

  const activeScreen = publicScreens[walkthroughIndex] ?? publicScreens[0];

  return (
    <>
      <CaseSection id="walkthrough" number="08" title="Final Screens and Product Walkthrough">
        <Paragraph>
          The interactive walkthrough below steps through the publicly accessible routes verified live at{' '}
          <a
            href="https://lms-school-rust.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[#e6c7a8] text-[#e6c7a8] hover:text-[#E9D18E]"
          >
            lms-school-rust.vercel.app ↗
          </a>
          . Logged-in workspaces under /dashboard/[role] are protected behind authentication and kept strictly separate as documented route summaries until authenticated screenshots are captured.
        </Paragraph>

        {/* Compact Guided Walkthrough of Verified Live Public Routes */}
        <CaseSubsection title="Guided public route walkthrough (5 live captures)">
          <div className="flex flex-col gap-4 border border-white/15 bg-[#2a2420] p-4 sm:p-6">
            <div className="flex flex-wrap gap-2">
              {publicScreens.map((screen, index) => {
                const isSelected = index === walkthroughIndex;
                return (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => setWalkthroughIndex(index)}
                    aria-pressed={isSelected}
                    className={`min-h-[38px] border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                      isSelected
                        ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                        : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E]'
                    }`}
                  >
                    {screen.title}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.35fr_0.95fr] lg:items-start">
              <button
                type="button"
                onClick={(event) => openGallery(publicGallery, walkthroughIndex, event.currentTarget)}
                aria-label={`Inspect ${activeScreen.title} screenshot`}
                className="group relative aspect-[16/10] w-full overflow-hidden border border-[#e2d9ce] bg-[#fffaf1] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E]"
              >
                <img
                  src={activeScreen.src}
                  alt={activeScreen.alt}
                  loading="lazy"
                  className="h-full w-full object-contain p-2 transition-transform duration-200 group-hover:scale-[1.01]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#b9a898]/85 bg-[#fffaf1]/95 px-2.5 py-1 font-hand text-xs text-[#34312f]"
                >
                  <ZoomIn className="size-3.5" />
                  Zoom full capture
                </span>
              </button>

              <div className="case-note flex flex-col gap-3 bg-[#fffaf1] p-5 text-[#4a4239]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2d9ce] pb-2.5">
                  <span className="font-mono text-xs !text-[#8a5e4b]">{activeScreen.route}</span>
                  <span className="border border-[#d8cbbd] bg-[#f6f1e8] px-2.5 py-0.5 text-[11px] font-medium !text-[#34312f]">
                    {activeScreen.surfaceLabel}
                  </span>
                </div>
                <h4 className="font-serif-display text-xl !text-[#221d19]">{activeScreen.title}</h4>
                <p className="text-sm leading-relaxed !text-[#4a4239]">{activeScreen.caption}</p>

                <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#e2d9ce] pt-3">
                  <button
                    type="button"
                    onClick={() => setWalkthroughIndex((prev) => Math.max(0, prev - 1))}
                    disabled={walkthroughIndex === 0}
                    className="inline-flex min-h-[38px] items-center gap-1 border border-[#b9a898] bg-[#f6f1e8] px-3 py-1.5 text-xs font-medium !text-[#34312f] hover:bg-[#E9D18E] disabled:opacity-45"
                  >
                    <ChevronLeft className="size-3.5" aria-hidden="true" />
                    Previous
                  </button>
                  <span className="font-hand text-sm !text-[#625c55]">
                    {walkthroughIndex + 1} of {publicScreens.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setWalkthroughIndex((prev) => Math.min(publicScreens.length - 1, prev + 1))
                    }
                    disabled={walkthroughIndex === publicScreens.length - 1}
                    className="inline-flex min-h-[38px] items-center gap-1 border border-[#b9a898] bg-[#f6f1e8] px-3 py-1.5 text-xs font-medium !text-[#34312f] hover:bg-[#E9D18E] disabled:opacity-45"
                  >
                    Next
                    <ChevronRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </CaseSubsection>

        <CaseSubsection title="All verified live public screens (click any image to zoom)">
          <div className="grid gap-6 md:grid-cols-2">
            {publicScreens.map((screen, index) => (
              <figure key={screen.src} className="case-note flex flex-col gap-3 bg-[#fffaf1] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-serif-display text-xl text-[#221d19]">{screen.title}</p>
                  <span className="border border-[#d8cbbd] bg-[#f6f1e8] px-2 py-0.5 text-[11px] font-medium !text-[#625c55]">
                    {screen.surfaceLabel}
                  </span>
                </div>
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

        <CaseSubsection title="Authenticated screens &amp; descriptive route documentation">
          <Paragraph>
            Because all four role dashboards require authenticated session credentials (with Teacher and Institution portals gated by Admin approval), no simulated or mock screenshots are shown here. Below is the verified route architecture and the list of genuine logged-in screens reserved for future captures:
          </Paragraph>
          <div className="grid gap-4 md:grid-cols-2">
            {authPortalSlots.map((slot) => (
              <div key={slot.label} className="case-note flex flex-col gap-2 border border-[#e2d9ce] bg-[#fffaf1] p-5">
                <div className="inline-flex w-fit items-center gap-1.5 font-hand text-base !text-[#8a5e4b]">
                  <Lock className="size-3.5" aria-hidden="true" />
                  {slot.surfaceLabel}
                </div>
                <h4 className="font-serif-display text-lg text-[#221d19]">{slot.label}</h4>
                <p className="text-xs leading-relaxed text-[#625c55]">{slot.note}</p>
              </div>
            ))}
          </div>

          <div className="border border-dashed border-white/25 bg-[#221d19] p-5">
            <p className="font-hand text-lg text-[#E9D18E]">
              Reserved authenticated screenshot slots (to capture cleanly from live sessions)
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {captureChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#d5cec5]">
                  <span aria-hidden="true" className="text-[#D9B7A5]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </CaseSubsection>
      </CaseSection>

      <CaseSection id="contribution" number="09" title="My Contribution">
        <Paragraph>
          NextGen School was developed as a collaborative team project. Rather than claiming sole ownership of backend infrastructure or access-control middleware, my work centred on product UX, UI design, and frontend screen implementation:
        </Paragraph>
        <BulletList items={individualContributions} />

        <CaseSubsection title="Separating design, frontend &amp; collaborative engineering">
          <BulletList items={teamBoundary} />
          <div className="case-note max-w-3xl border border-[#D9B7A5]/50 bg-[#fffaf1] p-4 text-xs leading-relaxed text-[#4a4239]">
            <p className="font-hand text-base !text-[#8a5e4b]">collaboration boundary</p>
            <p className="mt-1">
              NextGen School was built as a shared team codebase. My contribution stayed centered on UI design, user flow structure, reusable interface components, and interactive frontend screens, while database schema, email services, and auth infrastructure were part of collaborative engineering.
            </p>
          </div>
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

'use client';

import { useState, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  ClipboardList,
  GraduationCap,
  Lock,
  ShieldCheck,
  Users,
  ZoomIn,
} from 'lucide-react';
import { CaseSection, CaseSubsection, Lead, Paragraph } from '@/components/ai-recruiting-case-study/primitives';
import { useCaseStudyLightbox, type LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';

const problemCards = [
  {
    num: '01',
    icon: BookOpen,
    title: 'Organised study for students',
    text: 'Students from Classes 4 to 9 need a simple, organised space to find lessons and courses matched to their class.',
  },
  {
    num: '02',
    icon: ClipboardList,
    title: 'Course & quiz tools for teachers',
    text: 'Teachers need clear screens to set up courses, run quizzes and assignments, and review student enrollment requests.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Separate views for schools & admins',
    text: 'Institutions and admins need their own spaces to review progress and handle approvals without crowding student screens.',
  },
];

const userTypes = [
  {
    role: 'Student',
    sub: 'Classes 4–9',
    accent: 'bg-[#ede9fe] text-[#5b21b6]',
    icon: GraduationCap,
    tasks: [
      'Browse courses for their class.',
      'Watch lessons and attempt quizzes.',
      'Track learning progress.',
    ],
  },
  {
    role: 'Teacher',
    sub: 'Course & Class Management',
    accent: 'bg-[#e0f2fe] text-[#0369a1]',
    icon: Users,
    tasks: [
      'Create and manage courses.',
      'Manage quizzes and assignments.',
      'Review student activity and enrollment requests.',
    ],
  },
  {
    role: 'Institution',
    sub: 'School Oversight',
    accent: 'bg-[#fef3c7] text-[#b45309]',
    icon: Building2,
    tasks: [
      'View institution-level learning progress.',
      'Manage relevant student and institutional information.',
    ],
  },
  {
    role: 'Admin',
    sub: 'Platform Approvals',
    accent: 'bg-[#d1fae5] text-[#047857]',
    icon: ShieldCheck,
    tasks: [
      'Manage platform users and approvals.',
      'Oversee platform activity.',
    ],
  },
];

type JourneyKey = 'student' | 'teacher' | 'institution' | 'admin';

const roleJourneys: Record<
  JourneyKey,
  {
    label: string;
    colourNote: string;
    steps: string[];
    layoutNote: string;
    screenshotSrc?: string;
    screenshotAlt?: string;
    screenshotCaption?: string;
  }
> = {
  student: {
    label: 'Student Journey',
    colourNote: 'Violet accent theme',
    steps: [
      'Sign up with Class (4–9)',
      'Verify email OTP',
      'Pick class courses',
      'Watch videos & take quiz',
      'Download certificate',
    ],
    layoutNote:
      'Grouped courses by class inside a friendly card layout so young students know what to open next.',
    screenshotSrc: '/projects/nextgen-school-lms/05-register-student.png',
    screenshotAlt: 'NextGen School live Student registration screen showing Class 4-9 selector',
    screenshotCaption: 'Live public screen: Student signup asks for Class 4–9 right at the start.',
  },
  teacher: {
    label: 'Teacher Journey',
    colourNote: 'Cyan-to-blue accent theme',
    steps: [
      'Sign up & verify OTP',
      'Wait for Admin approval',
      'Open Teacher Dashboard',
      'Build courses & quizzes',
      'Approve student requests',
    ],
    layoutNote:
      'Separated enrollment approvals and grading queues in a sidebar workspace away from student pages.',
    screenshotSrc: '/projects/nextgen-school-lms/04-login-screen.png',
    screenshotAlt: 'NextGen School live login card showing Student & Teacher login tab',
    screenshotCaption: 'Live public screen: Student & Teacher login sits cleanly beside Institution entry.',
  },
  institution: {
    label: 'Institution Journey',
    colourNote: 'Amber-to-orange accent theme',
    steps: [
      'Register school account',
      'Wait for Admin approval',
      'Log in via Institution tab',
      'View student cohorts',
      'Check completion reports',
    ],
    layoutNote:
      'Gave schools summary numbers and progress charts without mixing in individual quiz editing.',
    screenshotSrc: '/projects/nextgen-school-lms/04-login-screen.png',
    screenshotAlt: 'NextGen School Login page highlighting the Institution login tab',
    screenshotCaption: 'Live public screen: Dedicated Institution tab separates school login clearly.',
  },
  admin: {
    label: 'Admin Journey',
    colourNote: 'Emerald-to-teal accent theme',
    steps: [
      'Sign in via /admin-login',
      'Open Approvals queue',
      'Approve teachers & schools',
      'Review submitted courses',
      'Check platform activity',
    ],
    layoutNote:
      'Kept admin login on a separate route and highlighted pending account and course approvals first.',
  },
};

const layoutStructureCards = [
  {
    area: 'Public Entry Pages (/ · /login · /register)',
    layout: 'Centered onboarding card layout with clear tabs for each role and step-by-step verification.',
  },
  {
    area: 'Student Study Area (/courses · /quizzes)',
    layout: 'Class headers (Classes 4–9), video lesson checklist, and single-question quiz cards.',
  },
  {
    area: 'Teacher, Institution & Admin Workspaces',
    layout: 'Shared sidebar layout with summary cards, approval lists, and simple activity charts.',
  },
];

export function LmsDiscoverySections() {
  const { openGallery } = useCaseStudyLightbox();
  const [selectedJourney, setSelectedJourney] = useState<JourneyKey>('student');
  const journeyKeys: JourneyKey[] = ['student', 'teacher', 'institution', 'admin'];
  const activeJourney = roleJourneys[selectedJourney];

  function onJourneyKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const idx = journeyKeys.indexOf(selectedJourney);
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSelectedJourney(journeyKeys[(idx + 1) % journeyKeys.length]);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSelectedJourney(journeyKeys[(idx - 1 + journeyKeys.length) % journeyKeys.length]);
    }
  }

  return (
    <>
      {/* 02 — THE PROBLEM */}
      <CaseSection id="the-problem" number="02" title="The Problem">
        <Lead>
          A school platform has to feel clear for children in Classes 4 to 9 while still giving
          teachers, schools, and admins the tools they need to manage courses and approvals.
        </Lead>
        <Paragraph>
          These three design challenges came from the project requirements rather than formal user
          research interviews:
        </Paragraph>

        <div className="grid gap-5 md:grid-cols-3">
          {problemCards.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="flex flex-col gap-3 border border-white/15 bg-[#221d19] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-hand text-xl text-[#E9D18E]">{item.num}</span>
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center border border-white/15 bg-[#2a2420] text-[#E9D18E]"
                  >
                    <Icon className="size-5" />
                  </span>
                </div>
                <h3 className="font-serif-display text-2xl text-[#f5efe5]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#d5cec5]">{item.text}</p>
              </div>
            );
          })}
        </div>
      </CaseSection>

      {/* 03 — UNDERSTANDING THE USERS */}
      <CaseSection id="understanding-the-users" number="03" title="Understanding the Users">
        <Paragraph>
          The platform supports four user roles with different daily goals. Formal user interviews
          and usability tests were not conducted for this project.
        </Paragraph>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {userTypes.map((u) => {
            const Icon = u.icon;
            return (
              <div
                key={u.role}
                className="case-note flex flex-col gap-4 border border-[#e2d9ce] bg-[#fffaf1] p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={`grid size-10 place-items-center rounded ${u.accent}`} aria-hidden="true">
                    <Icon className="size-5" />
                  </span>
                  <span className="border border-[#d8cbbd] bg-[#f6f1e8] px-2 py-0.5 text-[11px] font-medium text-[#5e564d]">
                    {u.sub}
                  </span>
                </div>
                <h3 className="font-serif-display text-2xl text-[#221d19]">{u.role}</h3>
                <ul className="flex flex-col gap-2 text-xs leading-relaxed text-[#4a4239]">
                  {u.tasks.map((task) => (
                    <li key={task} className="flex gap-2">
                      <span aria-hidden="true" className="text-[#9c604e]">•</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </CaseSection>

      {/* 04 — PLANNING THE SCREENS */}
      <CaseSection id="planning-the-screens" number="04" title="Planning the Screens">
        <Paragraph>
          I mapped how each of the four roles signs in and reaches their main tasks. Separate
          low-fidelity wireframe files were not archived for this project, so the layouts were
          planned directly around the platform&apos;s main screen areas and reusable UI groups.
        </Paragraph>

        <CaseSubsection title="Role Journeys">
          <div className="flex flex-col gap-5 border border-white/15 bg-[#221d19] p-4 sm:p-6">
            <div
              role="tablist"
              aria-label="Inspect user journey by role"
              onKeyDown={onJourneyKeyDown}
              className="flex flex-wrap gap-2"
            >
              {journeyKeys.map((key) => {
                const selected = key === selectedJourney;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedJourney(key)}
                    className={`min-h-[38px] border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                      selected
                        ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                        : 'border-white/15 bg-[#2a2420] text-[#d5cec5] hover:border-[#E9D18E]'
                    }`}
                  >
                    {roleJourneys[key].label}
                  </button>
                );
              })}
            </div>

            <div className="case-note grid gap-6 bg-[#fffaf1] p-5 md:grid-cols-12">
              <div className="flex flex-col gap-4 md:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2d9ce] pb-2.5">
                  <h4 className="font-serif-display text-2xl text-[#221d19]">
                    {activeJourney.label}
                  </h4>
                  <span className="border border-[#d8cbbd] bg-[#f6f1e8] px-2.5 py-0.5 text-xs font-medium text-[#5e564d]">
                    {activeJourney.colourNote}
                  </span>
                </div>

                <ol className="flex flex-wrap items-center gap-2">
                  {activeJourney.steps.map((step, i) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className="border border-[#d7cabc] bg-[#f3ece2] px-3 py-1.5 text-xs font-medium text-[#34312f]">
                        {i + 1}. {step}
                      </span>
                      {i < activeJourney.steps.length - 1 ? (
                        <ArrowRight className="size-3.5 text-[#9c604e]" aria-hidden="true" />
                      ) : null}
                    </li>
                  ))}
                </ol>

                <p className="text-sm leading-relaxed text-[#4a4239]">
                  <span className="font-hand text-base text-[#8a5e4b]">How layout helps: </span>
                  {activeJourney.layoutNote}
                </p>
              </div>

              <div className="md:col-span-5">
                {activeJourney.screenshotSrc ? (
                  <button
                    type="button"
                    onClick={(event) => {
                      const img: LightboxImage = {
                        src: activeJourney.screenshotSrc!,
                        alt: activeJourney.screenshotAlt ?? activeJourney.label,
                        title: activeJourney.label,
                        caption: activeJourney.screenshotCaption,
                      };
                      openGallery([img], 0, event.currentTarget);
                    }}
                    className="group relative block w-full overflow-hidden border border-[#d7cabc] bg-white text-left focus-visible:outline-2 focus-visible:outline-[#9c604e]"
                  >
                    <div className="relative aspect-[16/10] w-full bg-[#fcfbff]">
                      <img
                        src={activeJourney.screenshotSrc}
                        alt={activeJourney.screenshotAlt}
                        loading="lazy"
                        className="h-full w-full object-contain p-1.5"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-[#e2d9ce] px-3 py-2 text-[11px] text-[#5e564d]">
                      <span className="truncate">{activeJourney.screenshotCaption}</span>
                      <ZoomIn className="size-3.5 shrink-0 text-[#8a5e4b]" aria-hidden="true" />
                    </div>
                  </button>
                ) : (
                  <div className="flex h-full flex-col justify-center gap-2 border border-dashed border-[#c7b7a5] bg-[#f6f1e8] p-5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8a5e4b]">
                      <Lock className="size-3.5" aria-hidden="true" />
                      Behind login
                    </div>
                    <p className="text-xs leading-relaxed text-[#5e564d]">
                      The admin dashboard sits behind /admin-login, so no public screenshot is shown.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CaseSubsection>

        <CaseSubsection title="How Page Layouts Were Organised (No Archived Wireframes)">
          <div className="grid gap-4 md:grid-cols-3">
            {layoutStructureCards.map((card) => (
              <div key={card.area} className="border border-white/15 bg-[#221d19] p-5">
                <p className="font-hand text-lg text-[#E9D18E]">{card.area}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#d5cec5]">{card.layout}</p>
              </div>
            ))}
          </div>
        </CaseSubsection>
      </CaseSection>
    </>
  );
}

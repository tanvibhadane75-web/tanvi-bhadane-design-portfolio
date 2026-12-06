'use client';

import { useState } from 'react';
import { CaseSection, CaseSubsection, Lead, Paragraph, StickyNote, BulletList } from '@/components/ai-recruiting-case-study/primitives';

type RoleKey = 'student' | 'teacher' | 'institution' | 'admin';

const requirementCards = [
  {
    number: '01',
    title: 'Class-grouped learning (Classes 4–9)',
    detail:
      'Students choose their class during signup and browse courses grouped cleanly by grade level (Class 4 through Class 9) instead of scrolling through one flat catalog.',
  },
  {
    number: '02',
    title: 'Role-gated onboarding & verification',
    detail:
      'Registration uses a three-step email OTP verification flow. Student accounts enter directly after verification, while Teacher and Institution accounts wait for Admin approval.',
  },
  {
    number: '03',
    title: 'Closed-loop course, quiz & grading lifecycle',
    detail:
      'Teachers publish modular video courses, MCQ quizzes, and assignments; teachers approve student enrollments; completed students earn PDF certificates verifiable on a public URL.',
  },
  {
    number: '04',
    title: 'Institutional & admin visibility without clutter',
    detail:
      'Institutions track cohort trends and certificate readiness, while Admins moderate user approvals, course publishing, and platform growth charts in dedicated views.',
  },
];

const roleDefinitions: Record<
  RoleKey,
  {
    label: string;
    accentClass: string;
    badgeText: string;
    summary: string;
    navItems: string[];
    flowSteps: string[];
    primaryRoutes: string;
  }
> = {
  student: {
    label: 'Student (Grades 4–9)',
    accentClass: 'bg-[#d8cdf5] text-[#2c2146]',
    badgeText: 'Violet → Pink theme',
    summary:
      'Focused on clarity and encouragement: students browse courses by class, track lesson completion, take timed quizzes, submit assignments, and download verifiable certificates.',
    navItems: ['Dashboard', 'My Courses', 'Quizzes', 'Assignments', 'Certificates'],
    flowSteps: [
      'Register with Name, Email, optional Institute & Class (4–9)',
      'Verify account via 6-digit email OTP',
      'Browse & request course enrollment',
      'Watch YouTube/video modules & mark completion',
      'Attempt MCQ quizzes & submit assignments',
      'Request 100% completion certificate PDF',
    ],
    primaryRoutes: '/dashboard/student · /courses · /courses/[courseId] · /quizzes/[id] · /assignments · /certificates',
  },
  teacher: {
    label: 'Teacher',
    accentClass: 'bg-[#cdebf5] text-[#173947]',
    badgeText: 'Cyan → Blue theme',
    summary:
      'Built around curriculum publishing and classroom follow-up: teachers author courses for specific classes, review enrollment requests, and grade student work.',
    navItems: ['Dashboard', 'My Courses', 'Create Course', 'Quizzes', 'Assignments', 'Enrollments'],
    flowSteps: [
      'Register as Teacher → verify OTP → await Admin approval',
      'Create new course with target Class (4–9)',
      'Add video modules, quizzes & assignment briefs',
      'Review & approve or reject student enrollment requests',
      'Grade assignment submissions & track quiz results',
    ],
    primaryRoutes: '/dashboard/teacher · /courses · /courses/new · /courses/[id]/edit · /quizzes · /assignments · /enrollments',
  },
  institution: {
    label: 'Institution',
    accentClass: 'bg-[#fae3c6] text-[#452811]',
    badgeText: 'Amber → Orange theme',
    summary:
      'Gives partner schools oversight of their student cohort: monitoring enrollment counts, engagement trends, completion rates, and course performance.',
    navItems: ['Dashboard', 'Students', 'Performance', 'Courses', 'Reports'],
    flowSteps: [
      'Register as Institution → verify OTP → await Admin approval',
      'Sign in via Institution tab on /login',
      'Monitor active students, average progress & low-engagement flags',
      'Create or track institution-linked courses & performance charts',
      'Inspect completion reports & issued certificates',
    ],
    primaryRoutes: '/dashboard/institution · /students · /performance · /courses · /reports',
  },
  admin: {
    label: 'Admin',
    accentClass: 'bg-[#ccefe2] text-[#113d2e]',
    badgeText: 'Emerald → Teal theme',
    summary:
      'Governs trust and quality across the platform: approving educator and institution accounts, moderating pending courses, and inspecting growth trends via a separate login.',
    navItems: ['Dashboard', 'Users', 'Approvals', 'Courses', 'Analytics', 'Settings'],
    flowSteps: [
      'Authenticate through dedicated /admin-login portal',
      'Review pending Teachers, Institutions & pending Courses queue',
      'Approve or reject accounts to unlock protected dashboards',
      'Manage platform users & audit role distribution charts',
      'Maintain platform-wide configuration in Settings',
    ],
    primaryRoutes: '/admin-login · /dashboard/admin · /users · /approvals · /courses · /analytics · /settings',
  },
};

const onboardingFlowSteps = [
  {
    step: '01',
    title: 'Landing & Discovery (/)',
    detail: 'Grades 4–9 messaging, 4 feature cards, platform highlights, and role-specific links into Login or Registration.',
  },
  {
    step: '02',
    title: 'Role-Split Login (/login)',
    detail: 'Switches cleanly between Student & Teacher email login, Institution login, Forgot Password, and Admin Login link.',
  },
  {
    step: '03',
    title: '3-Step Signup + OTP (/register)',
    detail: 'Adapts form fields dynamically when switching between Student (Class + optional Institute) and Teacher/Institution.',
  },
  {
    step: '04',
    title: 'Approval & Middleware Gate',
    detail: 'NextAuth v5 middleware routes unapproved teachers/institutions to /pending-approval and shields /dashboard/[role].',
  },
];

export function LmsDiscoverySections() {
  const [selectedRole, setSelectedRole] = useState<RoleKey>('student');
  const activeRole = roleDefinitions[selectedRole];

  return (
    <>
      <CaseSection id="problem" number="02" title="Problem and Project Context">
        <Lead>
          A school LMS cannot behave like a generic enterprise portal — nor can it sacrifice teacher and admin control just to look playful.
        </Lead>
        <Paragraph>
          NextGen School was built as a collaborative web application serving school learners in Grades 4–9 alongside teachers, partner institutions, and platform administrators. Most learning tools either lean too heavily into dense enterprise tables that overwhelm younger learners, or simplify the experience to the point where educators and schools lose visibility over enrollments and approvals.
        </Paragraph>
        <BulletList
          items={[
            'Young students need clear visual hierarchy, encouraging feedback, and structured Class 4–9 course organization.',
            'Teachers need straightforward workflows to publish modules, approve course enrollments, create quizzes, and grade assignments.',
            'Institutions need cohort progress and certificate visibility without managing individual classroom mechanics.',
            'Administrators need strict account and course approval gates separated from student and teacher flows.',
          ]}
        />
        <StickyNote>
          Challenge: keep four roles aligned inside one shared codebase without letting one role&apos;s complexity spill into another&apos;s workspace.
        </StickyNote>
      </CaseSection>

      <CaseSection id="requirements" number="03" title="Understanding the Requirements">
        <Paragraph>
          Before laying out interfaces and component structures, the system requirements were broken down around how accounts enter the platform, how learning content moves from teachers to students, and where verification gates belong.
        </Paragraph>
        <div className="grid gap-5 md:grid-cols-2">
          {requirementCards.map((card) => (
            <div key={card.number} className="case-note bg-[#fffaf1] p-6">
              <p className="font-hand text-2xl text-[#9c604e]">{card.number}</p>
              <h3 className="mt-1 font-serif-display text-2xl text-[#221d19]">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#625c55]">{card.detail}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection id="roles-and-flows" number="04" title="User Roles and User Flows">
        <Paragraph>
          Rather than placing every user inside one overloaded dashboard, the information architecture splits authentication and workspace navigation across four distinct roles. Select any role below to inspect its verified navigation structure and end-to-end flow.
        </Paragraph>

        <CaseSubsection title="Onboarding &amp; authentication entry flow">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {onboardingFlowSteps.map((item) => (
              <div key={item.step} className="border border-white/15 bg-[#221d19] p-5">
                <p className="font-hand text-lg text-[#E9D18E]">step {item.step}</p>
                <h4 className="mt-1 font-serif-display text-xl text-[#f5efe5]">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#d5cec5]">{item.detail}</p>
              </div>
            ))}
          </div>
        </CaseSubsection>

        <CaseSubsection title="Interactive role flow explorer (4 portal roles)">
          <div role="tablist" aria-label="NextGen School platform roles" className="flex flex-wrap gap-2">
            {(Object.keys(roleDefinitions) as RoleKey[]).map((key) => {
              const isActive = selectedRole === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedRole(key)}
                  className={`min-h-11 border px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                      : 'border-white/15 bg-[#221d19] text-[#e6c7a8] hover:border-[#E9D18E]'
                  }`}
                >
                  {roleDefinitions[key].label}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="case-note bg-[#fffaf1] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5dacd] pb-4">
              <div>
                <p className="font-hand text-lg text-[#9c604e]">verified portal architecture</p>
                <h4 className="font-serif-display text-3xl text-[#221d19]">{activeRole.label}</h4>
              </div>
              <span className={`px-3 py-1 text-xs font-semibold ${activeRole.accentClass}`}>
                {activeRole.badgeText}
              </span>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#5c554e]">{activeRole.summary}</p>

            <div className="mt-6 grid gap-6 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="font-hand text-lg text-[#9c604e]">Sidebar navigation items</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {activeRole.navItems.map((nav) => (
                    <li
                      key={nav}
                      className="border border-[#d8cbbd] bg-white px-3 py-1.5 text-xs font-medium text-[#2c2620]"
                    >
                      {nav}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[11px] leading-relaxed text-[#766e66]">
                  Routes: {activeRole.primaryRoutes}
                </p>
              </div>

              <div className="md:col-span-8">
                <p className="font-hand text-lg text-[#9c604e]">Sequential role user flow</p>
                <ol className="mt-2 grid gap-2 sm:grid-cols-2">
                  {activeRole.flowSteps.map((flowStep, index) => (
                    <li
                      key={flowStep}
                      className="flex items-start gap-2.5 border border-[#e5dacd] bg-white/80 p-3 text-sm text-[#3c3630]"
                    >
                      <span className="font-hand text-base text-[#9c604e]">0{index + 1}.</span>
                      <span>{flowStep}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </CaseSubsection>
      </CaseSection>
    </>
  );
}

'use client';

import { useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Lock, ZoomIn } from 'lucide-react';
import { CaseSection, CaseSubsection, Lead, Paragraph, StickyNote, BulletList } from '@/components/ai-recruiting-case-study/primitives';
import { useCaseStudyLightbox, type LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';

type RoleKey = 'student' | 'teacher' | 'institution' | 'admin';

const requirementCards = [
  {
    number: '01',
    title: 'Class-grouped learning (Classes 4-9)',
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

type RoleDefinition = {
  label: string;
  accentClass: string;
  badgeText: string;
  responsibility: string;
  importantTasks: string[];
  navItems: string[];
  designReasoning: string;
  representativeScreen: {
    kind: 'live-public' | 'auth-documented';
    title: string;
    route: string;
    src?: string;
    alt?: string;
    note: string;
  };
  primaryRoutes: string;
};

const roleDefinitions: Record<RoleKey, RoleDefinition> = {
  student: {
    label: 'Student (Grades 4-9)',
    accentClass: 'bg-[#d8cdf5] text-[#2c2146]',
    badgeText: 'Violet → Pink theme',
    responsibility:
      'Complete class-appropriate lessons, attempt quizzes and assignments, track personal learning progress, and earn verified completion certificates.',
    importantTasks: [
      'Register with Class (4-9) and optional Institute affiliation, then confirm 6-digit email OTP',
      'Browse and request enrollment across Class 4-9 courses',
      'Watch embedded video modules, mark lesson completion, and attempt step-by-step MCQ quizzes',
      'Submit assignments and download 100% completion PDF certificates',
    ],
    navItems: ['Dashboard', 'My Courses', 'Quizzes', 'Assignments', 'Certificates'],
    designReasoning:
      'Uses warm violet-to-pink highlights, rounded card geometry, and grade-level grouping so school learners see clear next steps rather than dense administrative tables.',
    representativeScreen: {
      kind: 'live-public',
      title: 'Live public entry: Adaptive Student Registration',
      route: '/register · leads to auth-gated /dashboard/student',
      src: '/projects/nextgen-school-lms/05-register-student.png',
      alt: 'NextGen School live registration form showing Student role selector, optional Institute dropdown, and Class 4-9 selector',
      note: 'Public registration captures Class 4-9 upfront; logged-in /dashboard/student requires verified authentication.',
    },
    primaryRoutes: '/dashboard/student · /courses · /courses/[courseId] · /quizzes/[id] · /assignments · /certificates',
  },
  teacher: {
    label: 'Teacher',
    accentClass: 'bg-[#cdebf5] text-[#173947]',
    badgeText: 'Cyan → Blue theme',
    responsibility:
      'Build modular courses tagged by class, moderate student enrollment requests, author quizzes and assignments, and grade submitted student work.',
    importantTasks: [
      'Register as Teacher, verify email OTP, and wait for Admin account approval via /pending-approval',
      'Create Class 4-9 courses paired with YouTube video lessons and module checklists',
      'Approve or reject student enrollment requests inside the Enrollments queue',
      'Review assignment submissions and track Pending Review, Graded, and Overdue states',
    ],
    navItems: ['Dashboard', 'My Courses', 'Create Course', 'Quizzes', 'Assignments', 'Enrollments'],
    designReasoning:
      'Shifts into a focused Cyan-to-Blue theme and highlights action queues (Enrollments, Pending Review) so educators move smoothly between content creation and grading.',
    representativeScreen: {
      kind: 'live-public',
      title: 'Live public entry: Role-Split Login (Student & Teacher tab)',
      route: '/login · leads to auth-gated /dashboard/teacher',
      src: '/projects/nextgen-school-lms/04-login-screen.png',
      alt: 'NextGen School Login screen showing Student & Teacher login tab cleanly separated from Institution and Admin entry',
      note: 'After OTP verification and Admin approval, teachers enter the dedicated /dashboard/teacher sidebar workspace.',
    },
    primaryRoutes: '/dashboard/teacher · /courses · /courses/new · /courses/[id]/edit · /quizzes · /assignments · /enrollments',
  },
  institution: {
    label: 'Institution',
    accentClass: 'bg-[#fae3c6] text-[#452811]',
    badgeText: 'Amber → Orange theme',
    responsibility:
      'Oversee enrolled student cohorts from a partner school, monitor course completion trends, spot low-engagement drops, and track issued certificates.',
    importantTasks: [
      'Register as Institution, verify OTP, and pass Admin approval before sign-in',
      'Log in from the dedicated Institution tab on /login',
      'Inspect active students, average completion metrics, and Recharts trend graphs',
      'Monitor institution-linked courses and verify completion reports',
    ],
    navItems: ['Dashboard', 'Students', 'Performance', 'Courses', 'Reports'],
    designReasoning:
      'Separates school-level monitoring into an Amber-to-Orange oversight shell with cohort summary cards and Recharts charts, avoiding clutter from individual grading controls.',
    representativeScreen: {
      kind: 'live-public',
      title: 'Live public entry: Dedicated Institution Tab (/login)',
      route: '/login (Institution tab) · leads to /dashboard/institution',
      src: '/projects/nextgen-school-lms/04-login-screen.png',
      alt: 'NextGen School Login card highlighting the separate Institution login tab',
      note: 'Uses the same live /login entrypoint with a dedicated Institution tab routing approved partner schools to /dashboard/institution.',
    },
    primaryRoutes: '/dashboard/institution · /students · /performance · /courses · /reports',
  },
  admin: {
    label: 'Admin',
    accentClass: 'bg-[#ccefe2] text-[#113d2e]',
    badgeText: 'Emerald → Teal theme',
    responsibility:
      'Protect platform integrity by moderating Teacher and Institution account approvals, reviewing pending courses, managing users, and inspecting system analytics.',
    importantTasks: [
      'Sign in through the separate /admin-login portal rather than standard user tabs',
      'Review pending Teacher and Institution accounts in the Approvals queue',
      'Approve or reject newly submitted courses before learners see them',
      'Inspect platform growth analytics and adjust global Settings',
    ],
    navItems: ['Dashboard', 'Users', 'Approvals', 'Courses', 'Analytics', 'Settings'],
    designReasoning:
      'Isolates authentication onto /admin-login and pairs it with a distinct Emerald-to-Teal palette so approval and moderation controls never blur into classroom interfaces.',
    representativeScreen: {
      kind: 'auth-documented',
      title: 'Documented protected portal: /admin-login → /dashboard/admin',
      route: '/admin-login · auth-gated /dashboard/admin/approvals',
      note: 'No live public admin screenshot is shown because admin moderation screens are protected behind /admin-login authentication.',
    },
    primaryRoutes: '/admin-login · /dashboard/admin · /users · /approvals · /courses · /analytics · /settings',
  },
};

type GuidedJourneyStep = {
  stepNumber: string;
  title: string;
  route: string;
  surfaceType: 'Live public screen' | 'Auth-gated route documentation';
  actionSummary: string;
  uiBehavior: string;
  screenshotSrc?: string;
  screenshotAlt?: string;
};

const studentJourneySteps: GuidedJourneyStep[] = [
  {
    stepNumber: 'Step 01',
    title: 'Register and verify',
    route: '/register → 6-digit email OTP confirmation',
    surfaceType: 'Live public screen',
    actionSummary: 'Select Student role, choose optional Institute and Class (4-9), submit credentials, and enter the 6-digit email OTP.',
    uiBehavior:
      'The adaptive form reveals Class and Institute selectors specifically for learners and guides them through a three-step signup flow with password validation hints.',
    screenshotSrc: '/projects/nextgen-school-lms/05-register-student.png',
    screenshotAlt: 'NextGen School live Student registration screen showing Class 4-9 selector and OTP onboarding start',
  },
  {
    stepNumber: 'Step 02',
    title: 'Explore class-based courses',
    route: '/dashboard/student · /courses',
    surfaceType: 'Auth-gated route documentation',
    actionSummary: 'Filter and browse published courses organized by Class 4 through Class 9 sections and submit an enrollment request.',
    uiBehavior:
      'Courses appear inside explicit grade sections paired with search and filter controls inside DashboardLayout rather than an unstructured list.',
  },
  {
    stepNumber: 'Step 03',
    title: 'Open a video lesson',
    route: '/courses/[courseId]',
    surfaceType: 'Auth-gated route documentation',
    actionSummary: 'Play embedded YouTube course modules in sequence and mark individual modules complete.',
    uiBehavior:
      'Combines YouTube embed URL normalization with module checklist tracking so students can see how far along a course sits.',
  },
  {
    stepNumber: 'Step 04',
    title: 'Complete a quiz',
    route: '/quizzes/[id]',
    surfaceType: 'Auth-gated route documentation',
    actionSummary: 'Answer sequential MCQ quiz cards, submit answers, and view recorded score feedback.',
    uiBehavior:
      'Step-by-step MCQ progression keeps one prompt in focus at a time instead of exposing long scrollable test sheets.',
  },
  {
    stepNumber: 'Step 05',
    title: 'View certificate completion',
    route: '/certificates · /verify-certificate/[certNumber]',
    surfaceType: 'Auth-gated route documentation',
    actionSummary: 'Generate a completion PDF once course requirements reach 100% and verify authenticity on a public lookup link.',
    uiBehavior:
      'Milestones trigger completion feedback and unlock @react-pdf/renderer certificate downloads alongside verifiable certificate numbers.',
  },
];

const teacherJourneySteps: GuidedJourneyStep[] = [
  {
    stepNumber: 'Step 01',
    title: 'Access the teacher workspace',
    route: '/login (Student & Teacher tab) → /pending-approval → /dashboard/teacher',
    surfaceType: 'Live public screen',
    actionSummary: 'Log in from the role-split sign-in card after email OTP verification and Admin approval.',
    uiBehavior:
      'Unapproved teachers are held at /pending-approval with clear status framing; approved teachers enter the Cyan-accented DashboardLayout shell.',
    screenshotSrc: '/projects/nextgen-school-lms/04-login-screen.png',
    screenshotAlt: 'NextGen School live role-split Login page showing Student & Teacher entry tab',
  },
  {
    stepNumber: 'Step 02',
    title: 'Create or manage a course',
    route: '/courses · /courses/new · /courses/[id]/edit',
    surfaceType: 'Auth-gated route documentation',
    actionSummary: 'Define course title, target Class (4-9), module structure, YouTube lesson links, and supporting prompts.',
    uiBehavior:
      'Requires explicit class selection during creation so every published course maps directly into Student Class 4-9 groups.',
  },
  {
    stepNumber: 'Step 03',
    title: 'Review enrollment requests',
    route: '/enrollments',
    surfaceType: 'Auth-gated route documentation',
    actionSummary: 'Inspect incoming student enrollment requests and approve or reject class access.',
    uiBehavior:
      'Gives teachers clear queue controls over who joins each course before students unlock lessons and quizzes.',
  },
  {
    stepNumber: 'Step 04',
    title: 'Manage assignments or grading',
    route: '/quizzes · /assignments',
    surfaceType: 'Auth-gated route documentation',
    actionSummary: 'Author class quizzes, review submitted assignments, and update status between Pending Review, Graded, and Overdue.',
    uiBehavior:
      'Color-plus-text status badges make it quick to spot pending grading work without scanning every course manually.',
  },
];

const onboardingFlowSteps = [
  {
    step: '01',
    title: 'Landing & Discovery (/)',
    detail: 'Grades 4-9 messaging, 4 feature cards, platform highlights, and role-specific links into Login or Registration.',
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
  const { openGallery } = useCaseStudyLightbox();
  const [selectedRole, setSelectedRole] = useState<RoleKey>('student');
  const [activeJourney, setActiveJourney] = useState<'student' | 'teacher'>('student');
  const [journeyStepIndex, setJourneyStepIndex] = useState<{ student: number; teacher: number }>({
    student: 0,
    teacher: 0,
  });

  const activeRole = roleDefinitions[selectedRole];
  const roleKeys = Object.keys(roleDefinitions) as RoleKey[];

  const currentJourneySteps =
    activeJourney === 'student' ? studentJourneySteps : teacherJourneySteps;
  const activeStepIdx = journeyStepIndex[activeJourney];
  const currentStep = currentJourneySteps[activeStepIdx] ?? currentJourneySteps[0];

  const setStepIndex = (nextIdx: number) => {
    const bounded = Math.max(0, Math.min(currentJourneySteps.length - 1, nextIdx));
    setJourneyStepIndex((prev) => ({
      ...prev,
      [activeJourney]: bounded,
    }));
  };

  const handleRoleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIdx = roleKeys.indexOf(selectedRole);
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSelectedRole(roleKeys[(currentIdx + 1) % roleKeys.length]);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSelectedRole(roleKeys[(currentIdx - 1 + roleKeys.length) % roleKeys.length]);
    }
  };

  return (
    <>
      <CaseSection id="problem" number="02" title="Problem and Project Context">
        <Lead>
          A school LMS cannot behave like a dense enterprise dashboard, nor can it sacrifice teacher and admin controls just to look playful.
        </Lead>
        <Paragraph>
          NextGen School was built as a collaborative web application serving school learners in Grades 4 to 9 alongside teachers, partner institutions, and platform administrators. Most learning tools either lean too heavily into dense tables that overwhelm younger students, or simplify things to the point where educators and schools lose track of enrollments and approvals.
        </Paragraph>
        <BulletList
          items={[
            'Young students need clear visual hierarchy, encouraging feedback, and structured Class 4-9 course organization.',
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

      <CaseSection id="roles-and-flows" number="04" title="User Roles, Flows and Guided Journeys">
        <Paragraph>
          Rather than placing every user inside one overloaded dashboard, the information architecture splits authentication and workspace navigation across four distinct roles. Explore each role below and step through the Student and Teacher journeys.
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

        <CaseSubsection title="Four-role architecture explorer">
          <div
            role="tablist"
            aria-label="NextGen School platform roles"
            onKeyDown={handleRoleKeyDown}
            className="flex flex-wrap gap-2"
          >
            {roleKeys.map((key) => {
              const isActive = selectedRole === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedRole(key)}
                  className={`min-h-11 border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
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

            <div className="mt-5 grid gap-6 lg:grid-cols-12">
              <div className="flex flex-col gap-5 lg:col-span-7">
                <div>
                  <p className="font-hand text-lg text-[#9c604e]">Main responsibility</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#3c3630]">{activeRole.responsibility}</p>
                </div>

                <div>
                  <p className="font-hand text-lg text-[#9c604e]">Important user tasks</p>
                  <ol className="mt-2 grid gap-2 sm:grid-cols-2">
                    {activeRole.importantTasks.map((task, index) => (
                      <li
                        key={task}
                        className="flex items-start gap-2.5 border border-[#e5dacd] bg-white/85 p-3 text-xs leading-relaxed text-[#3c3630]"
                      >
                        <span className="font-hand text-base text-[#9c604e]">0{index + 1}.</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <p className="font-hand text-lg text-[#9c604e]">Verified sidebar navigation &amp; routes</p>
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
                  <p className="mt-3 font-mono text-[11px] leading-relaxed text-[#766e66]">
                    Routes: {activeRole.primaryRoutes}
                  </p>
                </div>

                <div className="border-t border-[#e5dacd] pt-4">
                  <p className="font-hand text-lg text-[#9c604e]">Interface design reasoning</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#4a4239]">{activeRole.designReasoning}</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <p className="font-hand text-lg text-[#9c604e]">Representative screen evidence</p>
                {activeRole.representativeScreen.kind === 'live-public' &&
                activeRole.representativeScreen.src ? (
                  <div className="flex flex-col gap-2.5 border border-[#d8cbbd] bg-white p-3">
                    <button
                      type="button"
                      onClick={(event) => {
                        const img: LightboxImage = {
                          src: activeRole.representativeScreen.src!,
                          alt: activeRole.representativeScreen.alt ?? activeRole.representativeScreen.title,
                          title: activeRole.representativeScreen.title,
                          caption: activeRole.representativeScreen.note,
                        };
                        openGallery([img], 0, event.currentTarget);
                      }}
                      className="group relative aspect-[16/10] w-full overflow-hidden border border-[#e5dacd] bg-[#fcfbff] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a5e4b]"
                    >
                      <img
                        src={activeRole.representativeScreen.src}
                        alt={activeRole.representativeScreen.alt ?? activeRole.representativeScreen.title}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 border border-[#b9a898] bg-[#fffaf1]/95 px-2 py-0.5 font-hand text-xs text-[#34312f]"
                      >
                        <ZoomIn className="size-3" />
                        Zoom
                      </span>
                    </button>
                    <p className="text-xs font-semibold text-[#221d19]">
                      {activeRole.representativeScreen.title}
                    </p>
                    <p className="font-mono text-[11px] text-[#8a5e4b]">
                      {activeRole.representativeScreen.route}
                    </p>
                    <p className="text-xs leading-relaxed text-[#5c554e]">
                      {activeRole.representativeScreen.note}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3 border border-dashed border-[#c7b7a5] bg-[#f7f2ea] p-5">
                    <div className="inline-flex w-fit items-center gap-1.5 border border-[#c7b7a5] bg-white px-2.5 py-1 text-xs font-medium text-[#625c55]">
                      <Lock className="size-3.5" aria-hidden="true" />
                      Auth-gated portal route
                    </div>
                    <p className="font-serif-display text-lg text-[#221d19]">
                      {activeRole.representativeScreen.title}
                    </p>
                    <p className="font-mono text-[11px] text-[#8a5e4b]">
                      {activeRole.representativeScreen.route}
                    </p>
                    <p className="text-xs leading-relaxed text-[#5c554e]">
                      {activeRole.representativeScreen.note}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CaseSubsection>

        <CaseSubsection title="Guided Student &amp; Teacher Journeys">
          <Paragraph>
            Step through the verified Student learning loop (5 stages) or Teacher course management flow (4 stages). Live public screenshots appear where public routes exist; post-login stages document the implemented App Router paths honestly without fabricated screenshots.
          </Paragraph>

          <div className="flex flex-col gap-5 border border-white/15 bg-[#2a2420] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
              <div role="tablist" aria-label="Choose guided LMS journey" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeJourney === 'student'}
                  onClick={() => setActiveJourney('student')}
                  className={`min-h-[40px] border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                    activeJourney === 'student'
                      ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                      : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E]'
                  }`}
                >
                  Student Journey (5 Steps)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeJourney === 'teacher'}
                  onClick={() => setActiveJourney('teacher')}
                  className={`min-h-[40px] border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                    activeJourney === 'teacher'
                      ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                      : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E]'
                  }`}
                >
                  Teacher Journey (4 Steps)
                </button>
              </div>
              <span className="border border-white/15 bg-[#221d19] px-3 py-1 font-hand text-sm text-[#E9D18E]">
                Verified App Router paths &amp; live public screens
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {currentJourneySteps.map((step, index) => {
                const isSelected = index === activeStepIdx;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setStepIndex(index)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[56px] flex-col items-start justify-center border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D18E] ${
                      isSelected
                        ? 'border-[#E9D18E] bg-[#E9D18E] !text-[#2b2620]'
                        : 'border-white/15 bg-[#221d19] text-[#d5cec5] hover:border-[#E9D18E]/60'
                    }`}
                  >
                    <span
                      className={`font-hand text-sm ${
                        isSelected ? '!text-[#6b4836]' : 'text-[#D9B7A5]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <span className="mt-0.5 text-xs font-semibold">{step.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="case-note grid gap-6 bg-[#fffaf1] p-5 text-[#4a4239] md:grid-cols-12 md:p-6">
              <div className="flex flex-col gap-3 md:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-hand text-lg !text-[#8a5e4b]">{currentStep.stepNumber}</span>
                  <span className="border border-[#d8cbbd] bg-[#f6f1e8] px-2.5 py-0.5 text-[11px] font-medium !text-[#34312f]">
                    {currentStep.surfaceType}
                  </span>
                </div>
                <h4 className="font-serif-display text-2xl !text-[#221d19]">{currentStep.title}</h4>
                <p className="font-mono text-xs !text-[#8a5e4b]">{currentStep.route}</p>
                <p className="text-sm leading-relaxed !text-[#4a4239]">
                  <strong className="font-semibold text-[#221d19]">Action: </strong>
                  {currentStep.actionSummary}
                </p>
                <p className="text-sm leading-relaxed !text-[#4a4239]">
                  <strong className="font-semibold text-[#221d19]">UI behavior: </strong>
                  {currentStep.uiBehavior}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setStepIndex(activeStepIdx - 1)}
                    disabled={activeStepIdx === 0}
                    className="inline-flex min-h-[38px] items-center gap-1 border border-[#b9a898] bg-[#f6f1e8] px-3 py-1.5 text-xs font-medium !text-[#34312f] hover:bg-[#E9D18E] disabled:opacity-45"
                  >
                    <ChevronLeft className="size-3.5" aria-hidden="true" />
                    Previous step
                  </button>
                  <button
                    type="button"
                    onClick={() => setStepIndex(activeStepIdx + 1)}
                    disabled={activeStepIdx === currentJourneySteps.length - 1}
                    className="inline-flex min-h-[38px] items-center gap-1 border border-[#b9a898] bg-[#f6f1e8] px-3 py-1.5 text-xs font-medium !text-[#34312f] hover:bg-[#E9D18E] disabled:opacity-45"
                  >
                    Next step
                    <ChevronRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-5">
                {currentStep.screenshotSrc ? (
                  <button
                    type="button"
                    onClick={(event) => {
                      const img: LightboxImage = {
                        src: currentStep.screenshotSrc!,
                        alt: currentStep.screenshotAlt ?? currentStep.title,
                        title: `${currentStep.stepNumber}: ${currentStep.title}`,
                        caption: `${currentStep.route} — ${currentStep.actionSummary}`,
                      };
                      openGallery([img], 0, event.currentTarget);
                    }}
                    className="group relative aspect-[16/10] w-full overflow-hidden border border-[#d8cbbd] bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a5e4b]"
                  >
                    <img
                      src={currentStep.screenshotSrc}
                      alt={currentStep.screenshotAlt ?? currentStep.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 border border-[#b9a898] bg-[#fffaf1]/95 px-2.5 py-1 font-hand text-xs text-[#34312f]"
                    >
                      <ZoomIn className="size-3.5" />
                      Zoom screenshot
                    </span>
                  </button>
                ) : (
                  <div className="flex h-full flex-col justify-center gap-2.5 border border-dashed border-[#c7b7a5] bg-[#f6f1e8] p-5">
                    <div className="inline-flex w-fit items-center gap-1.5 border border-[#c7b7a5] bg-white px-2.5 py-1 text-xs font-medium !text-[#34312f]">
                      <Lock className="size-3.5" aria-hidden="true" />
                      Authenticated workspace route
                    </div>
                    <p className="font-serif-display text-lg !text-[#221d19]">
                      Logged-in route documented cleanly
                    </p>
                    <p className="text-xs leading-relaxed !text-[#5c554e]">
                      No fake screenshot is shown here because {currentStep.route} requires verified session login in the live application.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CaseSubsection>
      </CaseSection>
    </>
  );
}
